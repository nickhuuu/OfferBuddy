"use client";

import { useEffect, useState } from "react";

import { DEMO_MODE } from "@/lib/demo";
import s from "./DemoNoticeModal.module.css";

const SESSION_KEY = "offerbuddy_demo_notice_seen_v1";
const GITHUB_URL = "https://github.com/nickhuuu/OfferBuddy";

export default function DemoNoticeModal({
  forceOpen = false,
  onForceClose,
}: {
  forceOpen?: boolean;
  onForceClose?: () => void;
} = {}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!DEMO_MODE) return;
    try {
      if (!sessionStorage.getItem(SESSION_KEY)) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const visible = DEMO_MODE && (open || forceOpen);

  function close() {
    setOpen(false);
    onForceClose?.();
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={s.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-notice-title"
      onClick={close}
    >
      <div className={`animate-fade-up ${s.modal}`} onClick={(e) => e.stopPropagation()}>
        <div className={s.hazardStripe} aria-hidden="true" />

        <div className={s.header}>
          <div className={s.rivetRow} aria-hidden="true">
            <span className={s.rivet} />
            <span className={s.wipTag}>
              <span className={s.wipDot} />
              UNDER CONSTRUCTION · PREVIEW
            </span>
            <span className={s.rivet} />
          </div>

          <div className={s.ledBoard}>
            <span className={s.warnBadge} aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M12 3.2 21.5 19.5a1 1 0 0 1-.86 1.5H3.36a1 1 0 0 1-.86-1.5L12 3.2Z" strokeLinejoin="round" />
                <path d="M12 9.5v4.8" strokeLinecap="round" />
                <circle cx="12" cy="17.2" r="1.15" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <div className={s.ledTitleWrap}>
              <h2 id="demo-notice-title" className={s.ledTitle}>
                功能预览模式
              </h2>
              <div className={s.ledSub}>CAUTION // FRONTEND INTERACTION ONLY</div>
            </div>
          </div>
        </div>

        <div className={s.body}>
          <p className={s.message}>
            当前仅展示前端交互，后端算力服务尚未开启，部分功能可能不可用。
          </p>
          <p className={s.message}>完整版部署请见 GitHub。</p>
          <p className={s.messageWarn}>预览效果不代表最终品质！</p>

          <div className={s.actions}>
            <div className={s.starGroup}>
              <span className={s.starNudge}>
                <span>🥹感谢点亮🌟</span>
                <span className={s.starArrow} aria-hidden="true">→</span>
              </span>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className={s.btnGithub}
              >
                查看 GitHub 完整版
              </a>
            </div>
            <button type="button" onClick={close} className={s.btnPrimary}>
              我知道了
            </button>
          </div>
        </div>

        <div className={s.hazardStripe} aria-hidden="true" />
      </div>
    </div>
  );
}
