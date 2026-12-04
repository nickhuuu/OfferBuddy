"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Card, IconPlug, IconSliders, btnCls } from "@/components/ui";
import { ApiError, api } from "@/lib/api";

type Model = {
  id: string;
  name: string;
  input_price_per_m: number;
  output_price_per_m: number;
  off_peak_input?: number;
  off_peak_output?: number;
  recommended?: boolean;
  tag?: string;
};

type Provider = {
  id: string;
  name: string;
  base_url: string;
  doc_url?: string;
  key_hint?: string;
  key_prefix?: string;
  note?: string;
  models: Model[];
};

type LlmSetting = {
  provider: string;
  model: string;
  use_default: boolean;
  catalog_version?: number;
  catalog_updated?: string;
  providers: Provider[];
  custom_base_url?: string;
  custom_model?: string;
};

const INPUT_CLS =
  "h-11 w-full rounded-xl border border-slate-200/90 bg-white/95 px-3.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20";

function formatPrice(m: Model) {
  if (m.input_price_per_m === 0 && m.output_price_per_m === 0) {
    return "免费";
  }
  let text = `输入 ¥${m.input_price_per_m}/百万 · 输出 ¥${m.output_price_per_m}/百万`;
  if (m.off_peak_input != null && m.off_peak_output != null) {
    text += `（闲时约 ¥${m.off_peak_input}/¥${m.off_peak_output}）`;
  }
  return text;
}

type Me = {
  platform_quota: number;
  feishu_bound?: boolean;
  feishu_name?: string;
};

export default function SettingsPage() {
  return (
    <Suspense>
      <SettingsBody />
    </Suspense>
  );
}

function SettingsBody() {
  const params = useSearchParams();
  const [data, setData] = useState<LlmSetting | null>(null);
  const [provider, setProvider] = useState("deepseek");
  const [model, setModel] = useState("deepseek-v4-flash");
  const [apiKey, setApiKey] = useState("");
  const [customBaseUrl, setCustomBaseUrl] = useState("");
  const [customModel, setCustomModel] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [platformQuota, setPlatformQuota] = useState<number | null>(null);
  const [me, setMe] = useState<Me | null>(null);
  const [feishuBusy, setFeishuBusy] = useState(false);
  const [feishuOn, setFeishuOn] = useState(false);
  const [mcpUrl, setMcpUrl] = useState("https://minutes.qwennote.cn/mcp");
  const [mcpToken, setMcpToken] = useState("");
  const [mcpConnected, setMcpConnected] = useState(false);
  const [mcpHasToken, setMcpHasToken] = useState(false);
  const [mcpToolCount, setMcpToolCount] = useState(0);
  const [mcpBusy, setMcpBusy] = useState(false);

  useEffect(() => {
    api<Me>("/api/auth/me")
      .then((row) => {
        setPlatformQuota(row.platform_quota);
        setMe(row);
      })
      .catch(() => {});
    api<{ enabled: boolean }>("/api/auth/feishu/config")
      .then((d) => setFeishuOn(Boolean(d.enabled)))
      .catch(() => setFeishuOn(false));
    api<{ mcp_url: string; connected: boolean; has_token: boolean; tools?: unknown[] }>("/api/minutes/config")
      .then((m) => {
        setMcpUrl(m.mcp_url || "https://minutes.qwennote.cn/mcp");
        setMcpConnected(Boolean(m.connected));
        setMcpHasToken(Boolean(m.has_token));
        setMcpToolCount(Array.isArray(m.tools) ? m.tools.length : 0);
      })
      .catch(() => {});
    if (params.get("feishu") === "1") {
      setOk("绑定成功");
    }
    reloadSettings();
  }, [params]);

  function reloadSettings() {
    api<LlmSetting>("/api/settings/llm")
      .then((d) => {
        setData(d);
        setProvider(d.provider);
        setModel(d.model);
        setCustomBaseUrl(d.custom_base_url ?? "");
        setCustomModel(d.custom_model ?? (d.provider === "custom" ? d.model : ""));
      })
      .catch((e) => {
        if (e instanceof ApiError && e.status === 401) {
          window.location.assign("/login");
        } else {
          setError(e instanceof Error ? e.message : "加载失败");
        }
      });
  }

  const providers = data?.providers ?? [];
  const current = providers.find((p) => p.id === provider);
  const currentModel = current?.models.find((m) => m.id === model);

  async function save() {
    setError("");
    setOk("");
    setSaving(true);
    try {
      const res = await api<LlmSetting>("/api/settings/llm", {
        method: "PUT",
        body: JSON.stringify({
          provider,
          model: provider === "custom" ? customModel : model,
          api_key: apiKey,
          custom_base_url: customBaseUrl,
          custom_model: customModel,
        }),
      });
      setData(res);
      setApiKey("");
      setOk(res.use_default ? "已切换为系统默认模型" : "已保存，后续面试将使用你的模型");
    } catch (e) {
      setError(e instanceof Error ? e.message : "保存失败");
    }
    setSaving(false);
  }

  async function bindFeishu() {
    setError("");
    setFeishuBusy(true);
    try {
      const res = await api<{ authorize_url: string }>("/api/auth/feishu/start?mode=bind");
      window.location.href = res.authorize_url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "无法开始飞书绑定");
      setFeishuBusy(false);
    }
  }

  async function unbindFeishu() {
    setError("");
    setOk("");
    setFeishuBusy(true);
    try {
      const row = await api<Me>("/api/auth/feishu/unbind", { method: "POST" });
      setMe(row);
      setOk("已解除飞书绑定");
    } catch (e) {
      setError(e instanceof Error ? e.message : "解绑失败");
    }
    setFeishuBusy(false);
  }

  async function saveMcp() {
    setError("");
    setOk("");
    setMcpBusy(true);
    try {
      const res = await api<{ mcp_url: string; connected: boolean; has_token: boolean; tools?: unknown[] }>(
        "/api/minutes/config",
        {
          method: "PUT",
          body: JSON.stringify({
            mcp_url: mcpUrl.trim() || "https://minutes.qwennote.cn/mcp",
            auth_mode: mcpToken.trim() ? "bearer" : "oauth",
            bearer_token: mcpToken.trim(),
          }),
        }
      );
      setMcpUrl(res.mcp_url);
      setMcpConnected(Boolean(res.connected));
      setMcpHasToken(Boolean(res.has_token));
      setMcpToolCount(Array.isArray(res.tools) ? res.tools.length : 0);
      setMcpToken("");
      setOk("钉钉闪记 MCP 配置已保存");
    } catch (e) {
      setError(e instanceof Error ? e.message : "保存 MCP 配置失败");
    } finally {
      setMcpBusy(false);
    }
  }

  async function startMcpOAuth() {
    setError("");
    setMcpBusy(true);
    try {
      const res = await api<{ authorize_url: string }>("/api/minutes/mcp/oauth/start", {
        method: "POST",
        body: JSON.stringify({
          mcp_url: mcpUrl.trim() || "https://minutes.qwennote.cn/mcp",
          frontend_origin: window.location.origin,
        }),
      });
      window.location.href = res.authorize_url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "无法发起钉钉闪记 OAuth 授权");
      setMcpBusy(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-6 py-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          模型设置
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          选择服务商与模型，填入 API Key 即可使用；也支持自定义 OpenAI 兼容接口
          {data?.catalog_updated ? (
            <span className="ml-2 text-xs text-zinc-400">
              · 模型目录 {data.catalog_updated}
            </span>
          ) : null}
        </p>
      </div>

      {platformQuota != null && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            platformQuota > 0
              ? "border-sky-200 bg-sky-50 text-sky-800"
              : "border-amber-200 bg-amber-50 text-amber-800"
          }`}
        >
          {platformQuota > 0 ? (
            <>
              平台试用剩余 <strong>{platformQuota}</strong> 场（使用系统默认 Key
              时每创建一场扣 1 次；填写自己的 Key 不扣次）
            </>
          ) : (
            <>
              平台试用已用完。请在下方填写自己的 API Key，或联系管理员发放额度后继续使用系统默认模型。
            </>
          )}
        </div>
      )}

      {error && (
        <div className="animate-fade-in rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-400">
          {error}
        </div>
      )}
      {ok && (
        <div className="animate-fade-in rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-400">
          {ok}
        </div>
      )}

      {feishuOn ? (
        <Card id="feishu" className="flex flex-col gap-3 p-6">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">飞书面试通道</div>
          <p className="text-sm leading-6 text-zinc-500">
            绑定后可在飞书中进行模拟面试。
            {me?.feishu_bound ? ` 已绑定${me.feishu_name ? `（${me.feishu_name}）` : ""}。` : ""}
          </p>
          <div className="flex justify-end gap-2">
            {me?.feishu_bound ? (
              <button type="button" disabled={feishuBusy} onClick={() => void unbindFeishu()} className={btnCls("secondary")}>
                {feishuBusy ? "处理中…" : "解除绑定"}
              </button>
            ) : (
              <button type="button" disabled={feishuBusy} onClick={() => void bindFeishu()} className={btnCls("primary")}>
                {feishuBusy ? "跳转中…" : "绑定飞书"}
              </button>
            )}
          </div>
        </Card>
      ) : null}

      {!data ? (
        <div className="flex flex-1 items-center justify-center text-zinc-500">加载中…</div>
      ) : (
        <Card className="flex flex-col gap-5 p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400">
              <IconSliders className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                当前状态
              </div>
              <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {data.use_default
                  ? "使用系统默认模型（DeepSeek V4-Flash），可配置你自己的 Key 后按需切换"
                  : `使用你的 Key（${data.provider} / ${data.model}）`}
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              模型服务商
            </label>
            <select
              value={provider}
              onChange={(e) => {
                const p = providers.find((x) => x.id === e.target.value);
                setProvider(e.target.value);
                if (e.target.value === "custom") setCustomModel("");
                const preferred =
                  p?.models.find((m) => m.recommended) ?? p?.models[0];
                if (preferred) setModel(preferred.id);
              }}
              className={INPUT_CLS}
            >
              {providers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {current?.doc_url ? (
              <p className="mt-2 text-xs text-zinc-500">
                获取 Key：{" "}
                <a
                  href={current.doc_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-600 hover:underline"
                >
                  {current.doc_url.replace(/^https?:\/\//, "").split("/")[0]}
                </a>
                {current.base_url ? (
                  <span className="ml-2 text-zinc-400">
                    · API {current.base_url}
                  </span>
                ) : null}
              </p>
            ) : null}
            {current?.note ? (
              <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">{current.note}</p>
            ) : null}
          </div>

          {provider === "custom" ? (
            <>
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Base URL
                </label>
                <input
                  type="url"
                  value={customBaseUrl}
                  onChange={(e) => setCustomBaseUrl(e.target.value)}
                  placeholder="https://api.example.com/v1"
                  className={INPUT_CLS}
                  autoComplete="off"
                />
                <p className="mt-1.5 text-xs leading-5 text-zinc-500">
                  填到版本路径（通常是 /v1），系统会自动请求 /chat/completions。
                </p>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  模型名
                </label>
                <input
                  value={customModel}
                  onChange={(e) => setCustomModel(e.target.value)}
                  placeholder="例如 deepseek-chat、qwen-plus 或本地模型名"
                  className={INPUT_CLS}
                  autoComplete="off"
                />
              </div>
            </>
          ) : (
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              模型
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className={INPUT_CLS}
            >
              {current?.models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                  {m.tag ? ` [${m.tag}]` : ""} — {formatPrice(m)}
                </option>
              ))}
            </select>
          </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              API Key
              <span className="ml-2 text-xs font-normal text-zinc-400 dark:text-zinc-500">
                {provider === "custom" ? "自定义本地接口可留空" : "留空并保存 = 使用系统默认模型"}
              </span>
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={
                current?.key_prefix
                  ? `${current.key_prefix}…`
                  : data.use_default
                    ? "粘贴你的 API Key"
                    : "已配置（输入新 Key 可覆盖）"
              }
              className={INPUT_CLS}
              autoComplete="off"
            />
            {current?.key_hint ? (
              <p className="mt-1.5 text-xs leading-5 text-zinc-500">{current.key_hint}</p>
            ) : null}
            {provider !== "custom" && current && currentModel ? (
              <p className="mt-1 text-xs text-zinc-400">
                当前选择：{current.name} · {currentModel.name}
              </p>
            ) : null}
          </div>

          <div className="flex justify-end">
            <button onClick={save} disabled={saving} className={btnCls("primary")}>
              {saving ? "保存中…" : "保存配置"}
            </button>
          </div>
        </Card>
      )}

      <Card id="mcp" className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <IconPlug className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">
                钉钉闪记 / QwenNote MCP 配置
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                {mcpConnected
                  ? `已授权连接（发现 ${mcpToolCount} 个可用工具）`
                  : mcpHasToken
                    ? "已保存令牌，可前往实战复盘页测试连接"
                    : "连接 https://minutes.qwennote.cn/mcp，将实战面试录音与闪记转写接入 AI 复盘"}
              </p>
            </div>
          </div>
          <Link href="/minutes" className={btnCls("ghost", "sm")}>
            前往实战复盘 →
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">MCP 服务地址</label>
            <input
              type="url"
              value={mcpUrl}
              onChange={(e) => setMcpUrl(e.target.value)}
              placeholder="https://minutes.qwennote.cn/mcp"
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Bearer Token（可选，推荐使用 OAuth 一键授权）
            </label>
            <input
              type="password"
              value={mcpToken}
              onChange={(e) => setMcpToken(e.target.value)}
              placeholder={mcpHasToken ? "已保存（填入新 Token 可覆盖）" : "留空则使用 OAuth 2.0 授权"}
              className={INPUT_CLS}
              autoComplete="off"
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" disabled={mcpBusy} onClick={() => void saveMcp()} className={btnCls("secondary")}>
            {mcpBusy ? "保存中…" : "保存 MCP 配置"}
          </button>
          <button type="button" disabled={mcpBusy} onClick={() => void startMcpOAuth()} className={btnCls("primary")}>
            {mcpBusy ? "跳转中…" : "一键 OAuth 授权钉钉闪记"}
          </button>
        </div>
      </Card>
    </div>
  );
}
