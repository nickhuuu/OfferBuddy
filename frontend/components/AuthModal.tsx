"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";

import { Logo } from "@/components/ui";
import { api, setToken } from "@/lib/api";
import { loadRememberedLogin, saveRememberedLogin } from "@/lib/auth-storage";

type Mode = "login" | "register";

const INPUT_CLS =
  "h-11 w-full rounded-xl border border-slate-200 bg-white/95 px-3.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

export default function AuthModal({
  open,
  mode: initialMode = "login",
  onClose,
  onModeChange,
  onLoggedIn,
  initialError = "",
}: {
  open: boolean;
  mode?: Mode;
  onClose: () => void;
  onModeChange?: (m: Mode) => void;
  onLoggedIn?: () => void;
  initialError?: string;
}) {
  const router = useRouter();
  const titleId = useId();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPassword("");
    if (open) {
      setMode(initialMode);
      setError(initialError);
      const saved = loadRememberedLogin();
      if (saved) {
        setUsername(saved.username);
        setRemember(true);
      }
    }
  }, [open, initialMode, initialError]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  function switchMode(m: Mode) {
    setMode(m);
    setPassword("");
    setError("");
    onModeChange?.(m);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (mode === "register") {
      if (username.trim().length < 2) {
        setError("用户名至少 2 位");
        return;
      }
      if (password.length < 6) {
        setError("密码至少 6 位");
        return;
      }
    }
    setLoading(true);
    try {
      const path = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const res = await api<{
        access_token: string;
        user?: { username: string; is_admin?: boolean; platform_quota?: number };
      }>(path, {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      setToken(res.access_token);
      localStorage.setItem("username", res.user?.username || username);
      localStorage.setItem("is_admin", res.user?.is_admin ? "1" : "0");
      if (mode === "login") {
        saveRememberedLogin(username, remember);
      }
      setPassword("");
      onClose();
      if (onLoggedIn) onLoggedIn();
      else router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : mode === "login" ? "登录失败" : "注册失败");
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto px-4 py-6">
      <button
        type="button"
        aria-label="关闭"
        className="fixed inset-0 bg-slate-900/28 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-fade-up relative z-10 w-full max-w-[420px] overflow-hidden rounded-3xl border border-blue-200/80 bg-white/96 p-6 text-slate-900 shadow-[0_28px_80px_-24px_rgba(37,99,235,0.32)] backdrop-blur-xl sm:p-8"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400"
        />
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-xl border border-slate-200/85 bg-slate-100/80 text-slate-500 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          aria-label="关闭弹窗"
        >
          ✕
        </button>
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <h2 id={titleId} className="text-center text-xl font-semibold">
          {mode === "login" ? "欢迎回来" : "创建账号"}
        </h2>
        <p className="mt-2 text-center text-sm text-[var(--offer-muted)]">
          {mode === "login" ? "登录后继续你的面试训练" : "创建账号后即可开始模拟面试"}
        </p>
        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3.5">
          <input
            type="text"
            name="username"
            autoComplete="username"
            placeholder="用户名"
            aria-label="用户名"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoFocus
            className={INPUT_CLS}
          />
          <input
            type="password"
            name="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            placeholder="密码"
            aria-label="密码"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={INPUT_CLS}
          />
          {mode === "login" ? (
            <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--offer-muted)]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 accent-[var(--offer-primary)]"
              />
              记住用户名
            </label>
          ) : null}
          {error && (
            <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm text-rose-700">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="mt-1 h-11 cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(37,99,235,0.55)] transition hover:brightness-105 disabled:opacity-50"
          >
            {loading ? (mode === "login" ? "登录中…" : "注册中…") : mode === "login" ? "登录" : "注册"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-[var(--offer-muted)]">
          {mode === "login" ? (
            <>
              还没有账号？{" "}
              <button
                type="button"
                onClick={() => switchMode("register")}
                className="ml-1 inline-flex cursor-pointer items-center rounded-lg border border-blue-200/80 bg-blue-50/85 px-2.5 py-1 text-xs font-semibold text-blue-700 transition hover:border-blue-400 hover:bg-blue-100"
              >
                注册账号
              </button>
            </>
          ) : (
            <>
              已有账号？{" "}
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="ml-1 inline-flex cursor-pointer items-center rounded-lg border border-blue-200/80 bg-blue-50/85 px-2.5 py-1 text-xs font-semibold text-blue-700 transition hover:border-blue-400 hover:bg-blue-100"
              >
                去登录
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
