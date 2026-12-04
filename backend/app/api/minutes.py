"""实战面试录音、音频上传、钉钉闪记 / QwenNote MCP 接入与 AI 深度复盘 API。"""
from __future__ import annotations

import json
import logging
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import quote

from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, Request, UploadFile, status
from fastapi.responses import FileResponse, RedirectResponse
from pydantic import BaseModel
from sqlalchemy import desc, select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.config import settings
from app.db import get_db
from app.models import InterviewRecording, User, UserMinutesSetting
from app.services.llm.manager import decrypt_key, encrypt_key
from app.services.mcp_minutes import (
    DEFAULT_MCP_URL,
    analyze_interview_transcript,
    complete_mcp_oauth,
    get_or_create_minutes_setting,
    mcp_call_tool,
    mcp_initialize_and_list_tools,
    normalize_mcp_url,
    start_mcp_oauth,
)

log = logging.getLogger("app.api.minutes")

router = APIRouter(prefix="/api/minutes", tags=["minutes"])

_DATA_DIR = Path(__file__).resolve().parents[2] / "data" / "uploads" / "recordings"
ALLOWED_RECORDING_EXTS = {".webm", ".mp3", ".wav", ".m4a", ".ogg", ".flac", ".mp4", ".aac", ".opus"}
MAX_RECORDING_BYTES = 80 * 1024 * 1024  # 80MB


def _safe_json_loads(raw: str | None, default: Any) -> Any:
    if not raw:
        return default
    try:
        return json.loads(raw)
    except Exception:
        return default


def _serialize_config(row: UserMinutesSetting) -> dict[str, Any]:
    tools = _safe_json_loads(row.tools_cache_json, [])
    headers_map = _safe_json_loads(row.custom_headers_json, {})
    has_token = bool((row.access_token_encrypted or "").strip())
    return {
        "mcp_url": row.mcp_url or DEFAULT_MCP_URL,
        "auth_mode": row.auth_mode or "oauth",
        "has_token": has_token,
        "connected": has_token and row.last_status == "connected",
        "last_status": row.last_status or ("configured" if has_token else "unconfigured"),
        "last_error": row.last_error or "",
        "last_tested_at": row.last_tested_at.isoformat() if row.last_tested_at else None,
        "token_expires_at": row.token_expires_at.isoformat() if row.token_expires_at else None,
        "custom_header_keys": list(headers_map.keys()) if isinstance(headers_map, dict) else [],
        "tools": tools if isinstance(tools, list) else [],
        "voice_stt_available": True,
    }


def _serialize_recording(rec: InterviewRecording, *, include_body: bool = True) -> dict[str, Any]:
    analysis = _safe_json_loads(rec.analysis_json, None)
    overall_score = None
    grade = None
    if isinstance(analysis, dict):
        overall_score = analysis.get("overall_score")
        grade = analysis.get("grade")
    out: dict[str, Any] = {
        "id": rec.id,
        "title": rec.title,
        "company": rec.company,
        "target_role": rec.target_role,
        "interview_round": rec.interview_round,
        "source": rec.source,
        "has_audio": bool(rec.audio_filename),
        "audio_mime": rec.audio_mime,
        "audio_size_bytes": rec.audio_size_bytes,
        "duration_seconds": rec.duration_seconds,
        "mcp_note_id": rec.mcp_note_id,
        "status": rec.status,
        "error_message": rec.error_message,
        "overall_score": overall_score,
        "grade": grade,
        "transcript_preview": (rec.transcript or "")[:180],
        "created_at": rec.created_at.isoformat() if rec.created_at else None,
        "updated_at": rec.updated_at.isoformat() if rec.updated_at else None,
    }
    if include_body:
        out["transcript"] = rec.transcript or ""
        out["analysis"] = analysis
    return out


def _user_recording_or_404(db: Session, user_id: int, recording_id: int) -> InterviewRecording:
    rec = db.scalars(
        select(InterviewRecording).where(
            InterviewRecording.id == recording_id,
            InterviewRecording.user_id == user_id,
        )
    ).first()
    if rec is None:
        raise HTTPException(status_code=404, detail="未找到该实战录音记录")
    return rec


def _recording_path(user_id: int, filename: str) -> Path:
    safe_name = Path(filename).name
    return _DATA_DIR / str(user_id) / safe_name


def _callback_url(request: Request) -> str:
    origin = (settings.public_origin or "").strip().rstrip("/")
    if not origin:
        # 兼容本地前端 Next.js 反代 (http://localhost:3000/api/...)
        forwarded_proto = request.headers.get("x-forwarded-proto")
        forwarded_host = request.headers.get("x-forwarded-host")
        if forwarded_host:
            proto = forwarded_proto or "http"
            origin = f"{proto}://{forwarded_host}"
        else:
            origin = str(request.base_url).rstrip("/")
    return f"{origin}/api/minutes/mcp/oauth/callback"


# ---------------- MCP 配置 & OAuth 授权 ----------------


class MinutesConfigIn(BaseModel):
    mcp_url: str = DEFAULT_MCP_URL
    auth_mode: str = "oauth"  # oauth | bearer
    bearer_token: str = ""
    clear_token: bool = False
    custom_headers: dict[str, str] | None = None


class McpCallIn(BaseModel):
    tool_name: str
    arguments: dict[str, Any] = {}


class OAuthStartIn(BaseModel):
    mcp_url: str | None = None
    frontend_origin: str | None = None


@router.get("/config")
def get_minutes_config(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    row = get_or_create_minutes_setting(db, current_user.id)
    db.commit()
    return _serialize_config(row)


@router.put("/config")
def put_minutes_config(
    payload: MinutesConfigIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    row = get_or_create_minutes_setting(db, current_user.id)
    clean_url = normalize_mcp_url(payload.mcp_url)
    if clean_url != row.mcp_url:
        row.mcp_url = clean_url
        row.oauth_client_id = ""
        row.oauth_token_endpoint = ""
    mode = payload.auth_mode if payload.auth_mode in {"oauth", "bearer"} else "oauth"
    row.auth_mode = mode

    if payload.clear_token:
        row.access_token_encrypted = ""
        row.refresh_token_encrypted = ""
        row.token_expires_at = None
        row.tools_cache_json = "[]"
        row.last_status = "unconfigured"
        row.last_error = ""
    elif (payload.bearer_token or "").strip():
        row.access_token_encrypted = encrypt_key(payload.bearer_token.strip())
        row.refresh_token_encrypted = ""
        row.token_expires_at = None
        row.auth_mode = "bearer"
        row.last_status = "configured"
        row.last_error = ""

    if payload.custom_headers is not None:
        cleaned = {
            str(k).strip(): str(v).strip()
            for k, v in payload.custom_headers.items()
            if str(k).strip() and str(v).strip()
        }
        row.custom_headers_json = json.dumps(cleaned, ensure_ascii=False)

    row.updated_at = datetime.now(timezone.utc)
    db.commit()
    return _serialize_config(row)


@router.post("/mcp/oauth/start")
def oauth_start(
    request: Request,
    payload: OAuthStartIn | None = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    row = get_or_create_minutes_setting(db, current_user.id)
    mcp_url = (payload.mcp_url if payload and payload.mcp_url else row.mcp_url) or DEFAULT_MCP_URL

    redirect_uri = _callback_url(request)
    if payload and payload.frontend_origin:
        fo = payload.frontend_origin.strip().rstrip("/")
        if fo.startswith(("http://", "https://")):
            redirect_uri = f"{fo}/api/minutes/mcp/oauth/callback"

    return start_mcp_oauth(db, current_user.id, mcp_url, redirect_uri)


@router.get("/mcp/oauth/callback")
def oauth_callback(
    code: str = Query(default=""),
    state: str = Query(default=""),
    error: str = Query(default=""),
    error_description: str = Query(default=""),
    db: Session = Depends(get_db),
) -> RedirectResponse:
    if error:
        msg = error_description or error
        return RedirectResponse(url=f"/minutes?mcp_error={quote(msg[:200])}", status_code=302)
    if not code or not state:
        return RedirectResponse(url="/minutes?mcp_error=" + quote("缺少授权回调参数"), status_code=302)
    try:
        complete_mcp_oauth(db, code, state)
    except HTTPException as exc:
        return RedirectResponse(url=f"/minutes?mcp_error={quote(str(exc.detail)[:200])}", status_code=302)
    except Exception as exc:
        return RedirectResponse(url=f"/minutes?mcp_error={quote(str(exc)[:200])}", status_code=302)
    return RedirectResponse(url="/minutes?mcp=connected", status_code=302)


@router.post("/mcp/test")
def test_mcp_connection(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    row = get_or_create_minutes_setting(db, current_user.id)
    token = decrypt_key(row.access_token_encrypted) if row.access_token_encrypted else ""
    extra_headers = _safe_json_loads(row.custom_headers_json, {})
    try:
        info = mcp_initialize_and_list_tools(row.mcp_url or DEFAULT_MCP_URL, token, extra_headers)
    except HTTPException as exc:
        row.last_status = "auth_required" if exc.status_code == 401 else "error"
        row.last_error = str(exc.detail)
        row.last_tested_at = datetime.now(timezone.utc)
        db.commit()
        raise
    except Exception as exc:
        row.last_status = "error"
        row.last_error = str(exc)
        row.last_tested_at = datetime.now(timezone.utc)
        db.commit()
        raise HTTPException(status_code=502, detail=f"连接 MCP 失败：{exc}") from exc

    row.tools_cache_json = json.dumps(info.get("tools") or [], ensure_ascii=False)
    row.last_status = "connected"
    row.last_error = ""
    row.last_tested_at = datetime.now(timezone.utc)
    db.commit()
    return {
        "ok": True,
        "server_info": info.get("server_info") or {},
        "protocol_version": info.get("protocol_version") or "",
        "tools": info.get("tools") or [],
        "config": _serialize_config(row),
    }


@router.post("/mcp/call")
def call_mcp_tool(
    payload: McpCallIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    name = (payload.tool_name or "").strip()
    if not name:
        raise HTTPException(status_code=400, detail="请指定要调用的 MCP 工具名称")
    return mcp_call_tool(db, current_user.id, name, payload.arguments)


# ---------------- 实战录音 / 音频上传 / 转写与分析 ----------------


class RecordingFromTextIn(BaseModel):
    title: str = "实战面试复盘"
    company: str = ""
    target_role: str = ""
    interview_round: str = ""
    transcript: str
    source: str = "transcript_paste"  # transcript_paste | mcp_import
    mcp_note_id: str = ""
    mcp_raw_json: str = ""


class RecordingUpdateIn(BaseModel):
    title: str | None = None
    company: str | None = None
    target_role: str | None = None
    interview_round: str | None = None
    transcript: str | None = None


@router.get("/recordings")
def list_recordings(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[dict[str, Any]]:
    rows = db.scalars(
        select(InterviewRecording)
        .where(InterviewRecording.user_id == current_user.id)
        .order_by(desc(InterviewRecording.created_at))
        .limit(50)
    ).all()
    return [_serialize_recording(r, include_body=False) for r in rows]


@router.get("/recordings/{recording_id}")
def get_recording(
    recording_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    rec = _user_recording_or_404(db, current_user.id, recording_id)
    return _serialize_recording(rec, include_body=True)


@router.get("/recordings/{recording_id}/audio")
def stream_recording_audio(
    recording_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rec = _user_recording_or_404(db, current_user.id, recording_id)
    if not rec.audio_filename:
        raise HTTPException(status_code=404, detail="该记录没有音频文件")
    path = _recording_path(current_user.id, rec.audio_filename)
    if not path.is_file():
        raise HTTPException(status_code=404, detail="音频文件不存在")
    return FileResponse(path, media_type=rec.audio_mime or "audio/webm", filename=rec.audio_filename)


@router.post("/recordings/upload")
def upload_recording(
    file: UploadFile = File(...),
    title: str = Form(default=""),
    company: str = Form(default=""),
    target_role: str = Form(default=""),
    interview_round: str = Form(default=""),
    source: str = Form(default="audio_upload"),
    duration_seconds: int = Form(default=0),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    raw_name = file.filename or "recording.webm"
    suffix = Path(raw_name).suffix.lower() or ".webm"
    if suffix not in ALLOWED_RECORDING_EXTS:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail=f"暂不支持 {suffix} 格式，请上传 MP3 / WAV / M4A / WebM / OGG / FLAC 音频",
        )
    content = file.file.read()
    if not content:
        raise HTTPException(status_code=400, detail="上传的音频内容为空")
    if len(content) > MAX_RECORDING_BYTES:
        raise HTTPException(status_code=400, detail="单文件最大支持 80MB，请压缩或分段上传")

    user_dir = _DATA_DIR / str(current_user.id)
    user_dir.mkdir(parents=True, exist_ok=True)
    saved_name = f"{uuid.uuid4().hex}{suffix}"
    saved_path = user_dir / saved_name
    saved_path.write_bytes(content)

    clean_title = title.strip() or Path(raw_name).stem[:120] or "实战面试录音"
    clean_source = source if source in {"browser_record", "audio_upload"} else "audio_upload"

    rec = InterviewRecording(
        user_id=current_user.id,
        title=clean_title[:200],
        company=company.strip()[:128],
        target_role=target_role.strip()[:128],
        interview_round=interview_round.strip()[:64],
        source=clean_source,
        audio_filename=saved_name,
        audio_mime=file.content_type or "audio/webm",
        audio_size_bytes=len(content),
        duration_seconds=max(0, int(duration_seconds or 0)),
        status="uploaded",
    )
    db.add(rec)
    db.commit()
    db.refresh(rec)
    return _serialize_recording(rec, include_body=True)


@router.post("/recordings/from-text")
def create_recording_from_text(
    payload: RecordingFromTextIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    text = (payload.transcript or "").strip()
    if len(text) < 10:
        raise HTTPException(status_code=400, detail="转写内容过短，请粘贴至少 10 个字的面试对话或闪记内容")
    clean_source = payload.source if payload.source in {"transcript_paste", "mcp_import"} else "transcript_paste"
    rec = InterviewRecording(
        user_id=current_user.id,
        title=(payload.title or "实战面试复盘").strip()[:200],
        company=(payload.company or "").strip()[:128],
        target_role=(payload.target_role or "").strip()[:128],
        interview_round=(payload.interview_round or "").strip()[:64],
        source=clean_source,
        mcp_note_id=(payload.mcp_note_id or "").strip()[:256],
        mcp_raw_json=(payload.mcp_raw_json or "")[:100000],
        transcript=text,
        status="transcribed",
    )
    db.add(rec)
    db.commit()
    db.refresh(rec)
    return _serialize_recording(rec, include_body=True)


@router.put("/recordings/{recording_id}")
def update_recording(
    recording_id: int,
    payload: RecordingUpdateIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    rec = _user_recording_or_404(db, current_user.id, recording_id)
    if payload.title is not None:
        rec.title = payload.title.strip()[:200] or rec.title
    if payload.company is not None:
        rec.company = payload.company.strip()[:128]
    if payload.target_role is not None:
        rec.target_role = payload.target_role.strip()[:128]
    if payload.interview_round is not None:
        rec.interview_round = payload.interview_round.strip()[:64]
    if payload.transcript is not None:
        rec.transcript = payload.transcript
        if rec.transcript.strip() and rec.status == "uploaded":
            rec.status = "transcribed"
    rec.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(rec)
    return _serialize_recording(rec, include_body=True)


@router.post("/recordings/{recording_id}/transcribe")
def transcribe_recording(
    recording_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    rec = _user_recording_or_404(db, current_user.id, recording_id)
    if not rec.audio_filename:
        raise HTTPException(status_code=400, detail="该记录没有关联音频文件，可直接编辑转写文本进行分析")
    path = _recording_path(current_user.id, rec.audio_filename)
    if not path.is_file():
        raise HTTPException(status_code=404, detail="音频文件已丢失")

    try:
        from app.services.stt import transcribe

        hint = " ".join(x for x in (rec.company, rec.target_role, rec.title) if x)
        text = transcribe(path, prompt=f"技术面试实战对话：{hint}".strip())
    except Exception as exc:
        log.exception("recording transcribe failed id=%s", recording_id)
        rec.status = "failed"
        rec.error_message = f"语音转写失败：{exc}"
        rec.updated_at = datetime.now(timezone.utc)
        db.commit()
        raise HTTPException(
            status_code=502,
            detail=f"语音转写失败（{exc}）。你也可以在钉钉闪记转写后通过 MCP 导入，或直接粘贴逐字稿进行 AI 复盘。",
        ) from exc

    if not text:
        raise HTTPException(status_code=400, detail="未从音频中识别到清晰语音内容，请检查录音或手动粘贴逐字稿")

    rec.transcript = text
    rec.status = "transcribed"
    rec.error_message = ""
    rec.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(rec)
    return _serialize_recording(rec, include_body=True)


@router.post("/recordings/{recording_id}/analyze")
def analyze_recording(
    recording_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    rec = _user_recording_or_404(db, current_user.id, recording_id)
    if not (rec.transcript or "").strip():
        raise HTTPException(status_code=400, detail="请先完成音频转写或填入面试对话逐字稿，再发起 AI 深度复盘")

    try:
        analysis = analyze_interview_transcript(
            db,
            current_user.id,
            transcript=rec.transcript,
            title=rec.title,
            company=rec.company,
            target_role=rec.target_role,
            interview_round=rec.interview_round,
        )
    except HTTPException:
        raise
    except Exception as exc:
        log.exception("recording analyze failed id=%s", recording_id)
        rec.status = "failed"
        rec.error_message = str(exc)
        rec.updated_at = datetime.now(timezone.utc)
        db.commit()
        raise HTTPException(status_code=502, detail=f"AI 复盘分析失败：{exc}") from exc

    rec.analysis_json = json.dumps(analysis, ensure_ascii=False)
    rec.status = "analyzed"
    rec.error_message = ""
    rec.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(rec)
    return _serialize_recording(rec, include_body=True)


@router.delete("/recordings/{recording_id}")
def delete_recording(
    recording_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    rec = _user_recording_or_404(db, current_user.id, recording_id)
    if rec.audio_filename:
        path = _recording_path(current_user.id, rec.audio_filename)
        path.unlink(missing_ok=True)
    db.delete(rec)
    db.commit()
    return {"deleted": True, "id": recording_id}
