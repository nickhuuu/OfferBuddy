from datetime import datetime, timezone

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base


class UserMinutesSetting(Base):
    """用户的钉钉闪记 / QwenNote MCP 连接配置（令牌加密存储）。"""

    __tablename__ = "user_minutes_settings"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), unique=True, index=True)
    mcp_url: Mapped[str] = mapped_column(String(512), default="https://minutes.qwennote.cn/mcp")
    auth_mode: Mapped[str] = mapped_column(String(16), default="oauth")  # oauth | bearer
    access_token_encrypted: Mapped[str] = mapped_column(Text, default="")
    refresh_token_encrypted: Mapped[str] = mapped_column(Text, default="")
    token_expires_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
    oauth_client_id: Mapped[str] = mapped_column(String(256), default="")
    oauth_token_endpoint: Mapped[str] = mapped_column(String(512), default="")
    custom_headers_json: Mapped[str] = mapped_column(Text, default="{}")
    tools_cache_json: Mapped[str] = mapped_column(Text, default="[]")
    last_status: Mapped[str] = mapped_column(String(32), default="unconfigured")
    last_error: Mapped[str] = mapped_column(Text, default="")
    last_tested_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(timezone.utc)
    )


class InterviewRecording(Base):
    """实战面试录音 / 音频上传 / 钉钉闪记 MCP 导入记录与 AI 复盘结果。"""

    __tablename__ = "interview_recordings"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    title: Mapped[str] = mapped_column(String(200), default="实战面试复盘")
    company: Mapped[str] = mapped_column(String(128), default="")
    target_role: Mapped[str] = mapped_column(String(128), default="")
    interview_round: Mapped[str] = mapped_column(String(64), default="")
    source: Mapped[str] = mapped_column(String(32), default="browser_record")  # browser_record | audio_upload | mcp_import | transcript_paste
    audio_filename: Mapped[str] = mapped_column(String(256), default="")
    audio_mime: Mapped[str] = mapped_column(String(64), default="")
    audio_size_bytes: Mapped[int] = mapped_column(Integer, default=0)
    duration_seconds: Mapped[int] = mapped_column(Integer, default=0)
    mcp_note_id: Mapped[str] = mapped_column(String(256), default="")
    mcp_raw_json: Mapped[str] = mapped_column(Text, default="")
    transcript: Mapped[str] = mapped_column(Text, default="")
    analysis_json: Mapped[str] = mapped_column(Text, default="")
    status: Mapped[str] = mapped_column(String(32), default="uploaded")  # uploaded | transcribed | analyzed | failed
    error_message: Mapped[str] = mapped_column(Text, default="")
    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(timezone.utc), index=True
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(timezone.utc)
    )
