"use client";

import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";

import { DEMO_MODE } from "@/lib/demo";
import s from "./CoderAgentFloat.module.css";

const TARGET_URL = "https://nickhuuu.github.io/PyHarness-Code-Studio/";

function shouldShowOnPath(pathname: string): boolean {
  const clean = pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  if (clean === "" || clean === "/") return true;
  if (
    clean === "/dashboard" ||
    clean === "/minutes" ||
    clean === "/history" ||
    clean === "/growth" ||
    clean === "/feishu" ||
    clean === "/settings" ||
    clean === "/usage"
  ) {
    return true;
  }
  if (clean.startsWith("/report/") || clean.startsWith("/resume")) {
    return true;
  }
  return false;
}

type Burst = { id: number; x: number; y: number };

export default function CoderAgentFloat() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);

  if (!DEMO_MODE || !shouldShowOnPath(pathname)) {
    return null;
  }

  function handleMouseDown(e: MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBursts((prev) => [...prev, { id, x, y }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== id));
    }, 500);
  }

  return (
    <aside
      className={`${s.float} ${collapsed ? s.floatCollapsed : ""}`}
      aria-label="同作者新作 ORION Coder · Coder Agent 入口"
    >
      {collapsed ? (
        <button
          type="button"
          className={s.miniDock}
          onClick={() => setCollapsed(false)}
          aria-label="展开 Coder Agent 新作入口"
        >
          <span style={{ color: "#22d3ee" }}>Coder</span>
          <span>新作</span>
        </button>
      ) : (
        <>
          <button
            type="button"
            className={s.closeBtn}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCollapsed(true);
            }}
            title="收起新作入口"
            aria-label="收起新作入口"
          >
            ×
          </button>

          <a
            className={s.cardLink}
            href={TARGET_URL}
            target="_blank"
            rel="noreferrer"
            onMouseDown={handleMouseDown}
          >
            <span className={s.hoverTip}>&gt; 点击体验 ORION Coder ↗</span>

            <div className={s.monitorWrap}>
              <div className={s.monitor}>
                <div className={s.bezelTop}>
                  <span className={s.bezelDots} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={s.bezelTag}>ORION // CRT</span>
                </div>

                <div className={s.screen}>
                  <svg
                    className={s.pixelSvg}
                    viewBox="0 0 76 44"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="ob-ca-grad-coder" x1="0%" y1="0%" x2="18%" y2="100%">
                        <stop offset="0%" stopColor="#f0f9ff" />
                        <stop offset="28%" stopColor="#22d3ee" />
                        <stop offset="68%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#818cf8" />
                      </linearGradient>

                      <linearGradient id="ob-ca-grad-agent" x1="0%" y1="0%" x2="18%" y2="100%">
                        <stop offset="0%" stopColor="#fefce8" />
                        <stop offset="30%" stopColor="#facc15" />
                        <stop offset="68%" stopColor="#fb923c" />
                        <stop offset="100%" stopColor="#f472b6" />
                      </linearGradient>

                      <g id="ob-ca-geom-coder">
                        <rect x="8" y="5" width="5" height="2" />
                        <rect x="7" y="6" width="2" height="2" />
                        <rect x="12" y="6" width="2" height="2" />
                        <rect x="6" y="7" width="2" height="9" />
                        <rect x="7" y="15" width="2" height="2" />
                        <rect x="12" y="15" width="2" height="2" />
                        <rect x="8" y="16" width="5" height="2" />
                        <rect x="17" y="9" width="5" height="2" />
                        <rect x="16" y="10" width="2" height="7" />
                        <rect x="21" y="10" width="2" height="7" />
                        <rect x="17" y="16" width="5" height="2" />
                        <rect x="29" y="6" width="2" height="12" />
                        <rect x="26" y="9" width="4" height="2" />
                        <rect x="25" y="10" width="2" height="7" />
                        <rect x="26" y="16" width="4" height="2" />
                        <rect x="34" y="9" width="5" height="2" />
                        <rect x="33" y="10" width="2" height="7" />
                        <rect x="38" y="10" width="2" height="4" />
                        <rect x="34" y="12" width="5" height="2" />
                        <rect x="34" y="16" width="5" height="2" />
                        <rect x="42" y="9" width="2" height="9" />
                        <rect x="44" y="10" width="2" height="2" />
                        <rect x="45" y="9" width="3" height="2" />
                      </g>

                      <g id="ob-ca-geom-agent">
                        <rect x="24" y="21" width="5" height="2" />
                        <rect x="23" y="22" width="2" height="3" />
                        <rect x="28" y="22" width="2" height="3" />
                        <rect x="22" y="24" width="2" height="10" />
                        <rect x="29" y="24" width="2" height="10" />
                        <rect x="23" y="28" width="7" height="2" />
                        <rect x="34" y="25" width="5" height="2" />
                        <rect x="33" y="26" width="2" height="6" />
                        <rect x="38" y="26" width="2" height="10" />
                        <rect x="34" y="31" width="5" height="2" />
                        <rect x="34" y="35" width="5" height="2" />
                        <rect x="43" y="25" width="5" height="2" />
                        <rect x="42" y="26" width="2" height="7" />
                        <rect x="47" y="26" width="2" height="4" />
                        <rect x="43" y="28" width="5" height="2" />
                        <rect x="43" y="32" width="5" height="2" />
                        <rect x="51" y="25" width="2" height="9" />
                        <rect x="53" y="25" width="4" height="2" />
                        <rect x="56" y="26" width="2" height="8" />
                        <rect x="61" y="23" width="2" height="10" />
                        <rect x="59" y="26" width="6" height="2" />
                        <rect x="62" y="32" width="4" height="2" />
                      </g>
                    </defs>

                    <g className={s.pixSpark} fill="#ff2a85">
                      <rect x="62" y="6" width="1" height="5" />
                      <rect x="60" y="8" width="5" height="1" />
                    </g>
                    <g className={s.pixSpark2} fill="#22d3ee">
                      <rect x="54" y="13" width="2" height="2" />
                      <rect x="68" y="15" width="1" height="1" fill="#fde047" />
                    </g>
                    <g fill="#4ade80" className={s.pixBlink}>
                      <rect x="6" y="31" width="2" height="2" />
                      <rect x="8" y="33" width="2" height="2" />
                      <rect x="6" y="35" width="2" height="2" />
                      <rect x="11" y="36" width="5" height="2" />
                    </g>

                    <g className={s.pixCoder}>
                      <use href="#ob-ca-geom-coder" transform="translate(2.5,2.5)" fill="#312e81" />
                      <use href="#ob-ca-geom-coder" transform="translate(1.5,1.5)" fill="#2563eb" />
                      <use href="#ob-ca-geom-coder" transform="translate(0.7,0.7)" fill="#06b6d4" />
                      <use href="#ob-ca-geom-coder" fill="url(#ob-ca-grad-coder)" />
                      <rect x="8" y="5" width="4" height="1" fill="#ffffff" opacity="0.85" />
                      <rect x="17" y="9" width="3" height="1" fill="#ffffff" opacity="0.7" />
                      <rect x="29" y="6" width="2" height="1" fill="#ffffff" opacity="0.7" />
                      <rect x="34" y="9" width="3" height="1" fill="#ffffff" opacity="0.7" />
                    </g>

                    <g className={s.pixAgent}>
                      <use href="#ob-ca-geom-agent" transform="translate(2.5,2.5)" fill="#581c87" />
                      <use href="#ob-ca-geom-agent" transform="translate(1.5,1.5)" fill="#be185d" />
                      <use href="#ob-ca-geom-agent" transform="translate(0.7,0.7)" fill="#ea580c" />
                      <use href="#ob-ca-geom-agent" fill="url(#ob-ca-grad-agent)" />
                      <rect x="24" y="21" width="4" height="1" fill="#ffffff" opacity="0.88" />
                      <rect x="34" y="25" width="3" height="1" fill="#ffffff" opacity="0.7" />
                      <rect x="43" y="25" width="3" height="1" fill="#ffffff" opacity="0.7" />
                      <rect x="61" y="23" width="2" height="1" fill="#ffffff" opacity="0.7" />
                    </g>
                  </svg>

                  <span className={s.clickRing} aria-hidden="true" />
                </div>

                <svg
                  className={s.cursor}
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M2 1h2v2h2v2h2v2h2v2h2v2h2v2H9v3H7v-3H5v2H3v2H2V1z" fill="#09090b" />
                  <path d="M3 3h1v2h2v2h2v2h2v2h2v1H8v3H7v-3H5v2H4v1H3V3z" fill="#ffffff" />
                </svg>
              </div>
              <div className={s.standNeck} aria-hidden="true" />
              <div className={s.standBase} aria-hidden="true" />
            </div>

            <div className={s.titleBox}>
              Coder Agent
              <span className={s.titleSub}>ORION Coder 工作台</span>
            </div>

            <div className={s.newBox}>
              <span className={s.newArrow} aria-hidden="true">
                ▶
              </span>
              <span className={s.newPixelText}>新作上线！</span>
            </div>

            {bursts.map((b) => (
              <span
                key={b.id}
                className={s.burstRing}
                style={{ left: b.x, top: b.y }}
                aria-hidden="true"
              />
            ))}
          </a>
        </>
      )}
    </aside>
  );
}
