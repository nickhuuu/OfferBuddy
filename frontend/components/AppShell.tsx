"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import OnboardingModal from "@/components/OnboardingModal";
import { FeedbackProvider, useFeedback } from "@/components/FeedbackProvider";
import { ToastProvider } from "@/components/Toast";
import { IconChart, IconChat, IconHistory, IconMic, IconNotebook, IconReport, IconSliders, IconTarget, IconUpload, IconWaveform, Logo } from "@/components/ui";
import { ApiError, api, clearToken, getToken } from "@/lib/api";
import { DEMO_MODE } from "@/lib/demo";
import { loadRememberedLogin } from "@/lib/auth-storage";
import s from "./Workspace.module.css";

type NavItem = { href: string; label: string; icon: ReactNode; badge?: string };

const NAV: NavItem[] = [
  { href: "/dashboard", label: "工作台", icon: <IconTarget className="h-4.5 w-4.5" /> },
  { href: "/interview/new", label: "开始面试", icon: <IconMic className="h-4.5 w-4.5" /> },
  { href: "/minutes", label: "实战复盘", icon: <IconWaveform className="h-4.5 w-4.5" />, badge: "闪记" },
  { href: "/resume/upload", label: "简历管理", icon: <IconUpload className="h-4.5 w-4.5" /> },
  { href: "/history", label: "面试记录", icon: <IconHistory className="h-4.5 w-4.5" /> },
  { href: "/review-book", label: "错题本", icon: <IconNotebook className="h-4.5 w-4.5" /> },
  { href: "/growth", label: "成长档案", icon: <IconChart className="h-4.5 w-4.5" /> },
  { href: "/feishu", label: "飞书面试", icon: <IconChat className="h-4.5 w-4.5" /> },
  { href: "/settings", label: "模型设置", icon: <IconSliders className="h-4.5 w-4.5" /> },
  { href: "/usage", label: "用量查询", icon: <IconReport className="h-4.5 w-4.5" /> },
];

function isNavActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  if (href === "/resume/upload") return pathname.startsWith("/resume");
  if (href === "/history") return pathname.startsWith("/history");
  return pathname.startsWith(href);
}

const SIDE_NAV = NAV;

function usernameOf(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem("username");
  } catch {
    return null;
  }
}

function isAdminOf(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem("is_admin") === "1";
  } catch {
    return false;
  }
}

function IconMail({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6M3 17l6.5-5M21 17l-6.5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SidebarFeedbackButton() {
  const { openContact } = useFeedback();
  return (
    <button
      type="button"
      onClick={openContact}
      className={s.navItem}
    >
      <IconMail className="h-4.5 w-4.5" />
      意见反馈
    </button>
  );
}

function SampleShell({ children }: { children: ReactNode }) {
  const report = usePathname().startsWith("/report/");
  return (
    <ToastProvider>
      <div lang="en" className="app-canvas flex min-h-screen flex-col">
        <header className="border-b border-[var(--offer-line)] bg-white print:hidden">
          <nav aria-label="Sample interview" className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-4 sm:px-6">
            <Logo size="sm" />
            <div className="flex gap-4 text-sm font-medium sm:ml-auto">
              <Link href="/report/2" aria-current={report ? "page" : undefined} className="text-slate-600 hover:text-blue-700 aria-[current=page]:text-blue-700">
                Interview Report
              </Link>
              <Link href="/review-book" aria-current={!report ? "page" : undefined} className="text-slate-600 hover:text-blue-700 aria-[current=page]:text-blue-700">
                Review List
              </Link>
            </div>
          </nav>
        </header>
        <main id="main-content">{children}</main>
      </div>
    </ToastProvider>
  );
}

function AppShellInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { openContact } = useFeedback();
  const [username, setUsername] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (pathname === "/" || pathname === "/login" || pathname === "/register") return;
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    let active = true;
    const token = getToken();
    api<{ username: string; is_admin?: boolean }>("/api/auth/me")
      .then((me) => {
        if (!active || getToken() !== token) return;
        localStorage.setItem("username", me.username);
        localStorage.setItem("is_admin", me.is_admin ? "1" : "0");
        setUsername(me.username);
        setIsAdmin(Boolean(me.is_admin));
      })
      .catch((err) => {
        if (!active || getToken() !== token || !(err instanceof ApiError) || ![401, 403].includes(err.status)) return;
        clearToken();
        localStorage.removeItem("username");
        localStorage.removeItem("is_admin");
        router.replace("/login");
      });
    return () => { active = false; };
  }, [router, pathname]);

  function logout() {
    clearToken();
    localStorage.removeItem("username");
    localStorage.removeItem("is_admin");
    router.replace("/");
  }

  const navItems = NAV;

  return (
    <div className={`app-canvas ${s.shell}`}>
        <div className={s.mobileHeader}>
          <Link href="/dashboard">
            <Logo size="sm" />
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/review-book" className={s.accountAction}>错题本</Link>
            <button
              type="button"
              onClick={openContact}
              className={s.accountAction}
              aria-label="意见反馈"
            >
              <IconMail className="h-5 w-5" />
            </button>
            <button type="button" onClick={logout} className={s.accountAction}>
              退出
            </button>
          </div>
        </div>

        <aside className={s.sidebar}>
          <div className={s.sidebarBrand}>
            <Link href="/dashboard">
              <Logo size="sm" />
            </Link>
          </div>
          <nav aria-label="主导航" className="mt-7 flex flex-col gap-1">
            {SIDE_NAV.map((item) => {
              const active = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={s.navItem}
                >
                  {item.icon}
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge ? <span className={s.navBadge}>{item.badge}</span> : null}
                </Link>
              );
            })}
            <SidebarFeedbackButton />
          </nav>
          <div className={s.account}>
            <div className="flex items-center gap-2.5 rounded-xl border border-blue-100/80 bg-blue-50/45 px-2.5 py-2">
              <div className={s.avatar}>
                {(username ?? "?")[0]?.toUpperCase()}
              </div>
              <span className="min-w-0 truncate text-sm font-semibold text-slate-800">{username ?? "…"}</span>
            </div>
            {isAdmin ? (
              <Link
                href="/admin"
                className={s.accountAction}
              >
                进入运维后台 →
              </Link>
            ) : null}
            <button
              type="button"
              onClick={logout}
              className={s.accountAction}
            >
              退出登录
            </button>
          </div>
        </aside>

        <nav aria-label="移动端导航" className={s.mobileNavigation}>
          {navItems.slice(0, 5).map((item) => {
            const active = isNavActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={s.mobileItem}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <main id="main-content" className={s.main}>
          {children}
        </main>
        {!DEMO_MODE ? <OnboardingModal /> : null}
      </div>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Remove credentials saved by older versions even for already signed-in users.
    loadRememberedLogin();
  }, []);
  if (DEMO_MODE && (pathname.startsWith("/report/") || pathname.startsWith("/review-book"))) {
    return <SampleShell>{children}</SampleShell>;
  }
  const bare =
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname.startsWith("/admin");
  const fullscreen =
    pathname.startsWith("/interview/") &&
    pathname !== "/interview/new" &&
    pathname !== "/interview/new/";

  if (bare || fullscreen) {
    return (
      <ToastProvider>
        <div
          className={
            fullscreen
              ? "flex h-[100dvh] min-h-0 flex-col overflow-hidden"
              : "flex h-full min-h-0 flex-1 flex-col"
          }
        >
          {children}
        </div>
      </ToastProvider>
    );
  }

  return (
    <ToastProvider>
      <FeedbackProvider>
        <AppShellInner>{children}</AppShellInner>
      </FeedbackProvider>
    </ToastProvider>
  );
}
