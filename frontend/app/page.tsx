"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import AuthModal from "@/components/AuthModal";
import {
  IconArrowRight,
  IconChat,
  IconCode,
  IconMic,
  IconReport,
  IconTarget,
  IconWaveform,
  Logo,
} from "@/components/ui";
import { api, getToken } from "@/lib/api";
import { DEMO_MODE, withBase } from "@/lib/demo";
import s from "./home.module.css";

const NAV_LINKS = [
  { id: "highlights", label: "核心能力" },
  { id: "product", label: "产品全景" },
  { id: "steps", label: "使用流程" },
];

type ShowcaseSlide = {
  key: string;
  shortLabel: string;
  tag: string;
  title: string;
  desc: string;
  src: string;
};

const HERO_SLIDES: ShowcaseSlide[] = [
  {
    key: "interview",
    shortLabel: "项目深挖",
    tag: "Multi-Agent 追问",
    title: "模拟面试 · 简历项目动态深挖",
    desc: "围绕你的项目架构与上一轮回答，实时追问边界条件、技术取舍与故障补偿。",
    src: withBase("/promo/interview.webp"),
  },
  {
    key: "coding",
    shortLabel: "手撕算法",
    tag: "在线判题",
    title: "在线编程 · 函数 / 手撕双模式实测",
    desc: "支持 Python / Java / C++ / Go，实时运行示例用例并配合随机对拍验证边界。",
    src: withBase("/promo/coding.webp"),
  },
  {
    key: "minutes",
    shortLabel: "实战复盘",
    tag: "钉钉闪记 MCP",
    title: "实战复盘 · 真实面试录音与闪记拆解",
    desc: "支持网页录音、音频上传与钉钉闪记一键同步，AI 还原每道题并给出高分话术。",
    src: withBase("/promo/minutes.webp"),
  },
  {
    key: "setup",
    shortLabel: "定制开练",
    tag: "精准定向",
    title: "定制开练 · 岗位方向、大厂企业与 JD 加权",
    desc: "自由选择全流程混合面或单模块专项突击，结合目标公司与 JD 精准召回高频真题。",
    src: withBase("/promo/interview-new.webp"),
  },
  {
    key: "report",
    shortLabel: "能力报告",
    tag: "五维复盘",
    title: "面试报告 · 五维雷达与逐题点评",
    desc: "量化评估表达、深度、项目、边界与解题能力，附参考答案并支持导出 Word / PDF。",
    src: withBase("/promo/report.webp"),
  },
];

const HERO_STATS = [
  { value: "23,000+", label: "大厂真题与场景图谱" },
  { value: "4 阶段", label: "项目 · 八股 · 算法 · HR" },
  { value: "全链路", label: "模拟演练 + 实战录音复盘" },
];

const FEATURES = [
  {
    icon: IconMic,
    tag: "Multi-Agent",
    highlight: false,
    title: "按简历深挖真实项目",
    description:
      "自动解析你的项目经历与技术栈，围绕你的实际回答层层追问方案取舍、高并发边界与线上故障处理。",
  },
  {
    icon: IconCode,
    tag: "多语言判题",
    highlight: false,
    title: "面试现场在线手撕算法",
    description:
      "内置代码编辑器，支持函数模式与 ACM 手撕模式，支持运行示例、随机对拍与 AI 代码点评。",
  },
  {
    icon: IconWaveform,
    tag: "钉钉闪记 MCP",
    highlight: true,
    title: "真实面试录音与闪记复盘",
    description:
      "网页直接录音、上传实战音频或一键接入钉钉闪记，自动转写并逐题拆解失分点与高分重构话术。",
  },
  {
    icon: IconTarget,
    tag: "GraphRAG",
    highlight: false,
    title: "岗位、企业与 JD 精准定向",
    description:
      "结合目标岗位、心仪大厂与真实 JD 关键词召回高频真题，支持全流程模拟或项目/八股/HR 专项突击。",
  },
  {
    icon: IconReport,
    tag: "Word / PDF",
    highlight: false,
    title: "五维能力报告与成长档案",
    description:
      "每场生成五维雷达评分、逐题反馈与参考答案，跨场次追踪分数趋势并自动沉淀薄弱项定向复习。",
  },
  {
    icon: IconChat,
    tag: "语音 + 飞书",
    highlight: false,
    title: "语音沉浸作答与飞书联动",
    description:
      "支持语音转文字自然口述作答与 AI 语音播报，还可绑定飞书把面试演练装进日常节奏。",
  },
];

const GALLERY_ITEMS = [
  {
    caption: "工作台 · 每日一题与成长趋势",
    sub: "一站掌控练习进度与薄弱项",
    src: withBase("/promo/dashboard.webp"),
  },
  {
    caption: "定制开练 · 岗位企业与 JD 定向",
    sub: "全流程混合面 / 专项专场随心选",
    src: withBase("/promo/interview-new.webp"),
  },
  {
    caption: "实战复盘 · 录音与钉钉闪记分析",
    sub: "还原真实面试并生成高分重构话术",
    src: withBase("/promo/minutes.webp"),
  },
  {
    caption: "面试报告 · 五维雷达与逐题点评",
    sub: "逐题复盘反馈 · 一键导出 Word / PDF",
    src: withBase("/promo/report.webp"),
  },
];

const STEPS = [
  { title: "上传简历", description: "解析项目与技术栈，也支持内置示例简历一键体验" },
  { title: "定向配置", description: "选择岗位方向、目标企业、JD 与全流程或专项形式" },
  { title: "沉浸演练", description: "体验多轮动态追问、语音作答与在线手撕算法" },
  { title: "报告复盘", description: "查看五维评分、逐题参考答案与长期成长曲线" },
];

const AUTOPLAY_MS = 3500;

function HeroCarousel({
  onInspect,
}: {
  onInspect: (item: { title: string; src: string }) => void;
}) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const total = HERO_SLIDES.length;
  const paused = hovered || manualPaused;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const current = HERO_SLIDES[active];

  function prevSlide() {
    setActive((i) => (i - 1 + total) % total);
  }

  function nextSlide() {
    setActive((i) => (i + 1) % total);
  }

  return (
    <div
      className={s.carouselFrame}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-roledescription="carousel"
      aria-label="核心功能自动轮播展示"
    >
      <div className={s.carouselBar}>
        <div className={s.carouselBarLeft}>
          <span className={s.previewMark} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className={s.carouselTag}>{current.tag}</span>
          <span className={s.carouselTitle}>{current.title}</span>
        </div>
        <div className={s.carouselControls}>
          <span className={s.carouselCounter}>
            0{active + 1} / 0{total}
          </span>
          <button
            type="button"
            className={s.carouselNavBtn}
            onClick={() => setManualPaused((v) => !v)}
            aria-label={manualPaused ? "恢复自动轮播" : "暂停自动轮播"}
            title={manualPaused ? "恢复自动轮播" : "暂停自动轮播"}
          >
            {manualPaused ? "▶" : "⏸"}
          </button>
          <button
            type="button"
            className={s.carouselNavBtn}
            onClick={prevSlide}
            aria-label="上一张功能预览"
          >
            ‹
          </button>
          <button
            type="button"
            className={s.carouselNavBtn}
            onClick={nextSlide}
            aria-label="下一张功能预览"
          >
            ›
          </button>
        </div>
      </div>

      <div
        className={s.carouselViewport}
        onClick={() => onInspect({ title: current.title, src: current.src })}
        role="button"
        tabIndex={0}
        aria-label={`放大查看：${current.title}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onInspect({ title: current.title, src: current.src });
          } else if (e.key === "ArrowLeft") {
            prevSlide();
          } else if (e.key === "ArrowRight") {
            nextSlide();
          }
        }}
      >
        <div
          className={s.carouselTrack}
          style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div key={slide.key} className={s.carouselSlide} aria-hidden={idx !== active}>
              <Image
                src={slide.src}
                alt={slide.title}
                width={1440}
                height={900}
                loading="eager"
                fetchPriority={idx === 0 ? "high" : undefined}
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>

      <div className={s.carouselFooter}>
        <div className={s.carouselDescRow}>
          <p className={s.carouselDesc}>{current.desc}</p>
          <button
            type="button"
            className={s.carouselZoomHint}
            onClick={() => onInspect({ title: current.title, src: current.src })}
          >
            放大查看
          </button>
        </div>

        <div className={s.carouselTabs} role="tablist" aria-label="切换核心功能截图">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={slide.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(idx)}
                className={`${s.carouselTab} ${isActive ? s.carouselTabActive : ""}`}
              >
                {slide.shortLabel}
                {isActive ? (
                  <span
                    key={`${slide.key}-${active}`}
                    className={`${s.carouselTabBar} ${paused ? s.carouselTabBarPaused : ""}`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ProductPreview({
  caption,
  sub,
  src,
  onInspect,
}: {
  caption: string;
  sub: string;
  src: string;
  onInspect: (item: { title: string; src: string }) => void;
}) {
  return (
    <figure className={s.preview}>
      <figcaption>
        <div className={s.previewCaptionLeft}>
          <span className={s.previewMark} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>{caption}</span>
        </div>
        <span className={s.previewCaptionSub}>{sub}</span>
      </figcaption>
      <button
        type="button"
        className={s.previewImgBtn}
        onClick={() => onInspect({ title: caption, src })}
        aria-label={`放大查看：${caption}`}
      >
        <Image src={src} alt={caption} width={1440} height={900} loading="eager" unoptimized />
      </button>
    </figure>
  );
}

export default function Home() {
  const router = useRouter();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [loggedIn, setLoggedIn] = useState(false);
  const [feishuOn, setFeishuOn] = useState(false);
  const [feishuBound, setFeishuBound] = useState(false);
  const [feishuName, setFeishuName] = useState("");
  const [feishuBusy, setFeishuBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState("");
  const [lightbox, setLightbox] = useState<{ title: string; src: string } | null>(null);
  const pendingFeishuBind = useRef(false);

  function loadFeishuProfile() {
    if (!getToken()) {
      setFeishuBound(false);
      setFeishuName("");
      return;
    }
    api<{ feishu_bound?: boolean; feishu_name?: string }>("/api/auth/me")
      .then((row) => {
        setFeishuBound(Boolean(row.feishu_bound));
        setFeishuName((row.feishu_name || "").trim());
      })
      .catch(() => {});
  }

  useEffect(() => {
    setLoggedIn(!!getToken());
    api<{ enabled: boolean }>("/api/auth/feishu/config")
      .then((d) => setFeishuOn(Boolean(d.enabled)))
      .catch(() => setFeishuOn(false));
    loadFeishuProfile();
    const q = new URLSearchParams(window.location.search);
    if (q.get("feishu") === "1") {
      setNotice("绑定成功");
      loadFeishuProfile();
    }
    const err = (q.get("feishu_error") || "").trim();
    if (err) setNoticeError(err);
    if (q.get("feishu") === "1" || err) {
      window.history.replaceState({}, "", "/");
    }
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightbox(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  function openAuth(mode: "login" | "register") {
    if (mode === "login" && getToken()) {
      router.push("/dashboard");
      return;
    }
    setAuthMode(mode);
    setAuthOpen(true);
  }

  function onAuthClose() {
    setAuthOpen(false);
    setLoggedIn(!!getToken());
    loadFeishuProfile();
  }

  async function bindFeishu() {
    setNotice("");
    setNoticeError("");
    setFeishuBusy(true);
    try {
      const res = await api<{ authorize_url: string }>("/api/auth/feishu/start?mode=bind");
      window.location.href = res.authorize_url;
    } catch (e) {
      setNoticeError(e instanceof Error ? e.message : "无法开始飞书绑定");
      setFeishuBusy(false);
    }
  }

  function onFeishuClick() {
    if (!loggedIn) {
      pendingFeishuBind.current = true;
      openAuth("login");
      return;
    }
    if (feishuBound) {
      setNotice(feishuName ? `已绑定飞书（${feishuName}）` : "已绑定飞书");
      return;
    }
    void bindFeishu();
  }

  function startPractice() {
    if (DEMO_MODE || loggedIn) router.push("/interview/new");
    else openAuth("register");
  }

  const feishuLabel = feishuBusy
    ? "跳转中…"
    : feishuBound
      ? "飞书已绑定"
      : loggedIn
        ? "绑定飞书"
        : "绑定飞书面试";

  return (
    <div id="top" className={s.site}>
      <header className={s.header}>
        <div className={`${s.container} ${s.headerInner}`}>
          <a href="#top" className={s.homeLink}>
            <Logo />
          </a>
          <nav aria-label="官网导航" className={s.navigation}>
            {NAV_LINKS.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className={s.headerActions}>
            {loggedIn ? (
              <>
                {feishuOn && (
                  <button type="button" className={s.headerFeishu} onClick={onFeishuClick}>
                    {feishuLabel}
                  </button>
                )}
                <button
                  type="button"
                  className={s.headerButton}
                  onClick={() => router.push("/dashboard")}
                >
                  进入工作台
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => openAuth("login")}>
                  登录
                </button>
                <button type="button" className={s.headerButton} onClick={() => openAuth("register")}>
                  免费开始使用
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        {(notice || noticeError) && (
          <div className={`${s.container} ${s.notices}`}>
            {notice && <p role="status">{notice}</p>}
            {noticeError && <p role="alert">{noticeError}</p>}
          </div>
        )}

        {/* HERO · 左侧卖点与转化 + 右侧核心功能自动滚动轮播 */}
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={`${s.container} ${s.heroGrid}`}>
            <div className={s.heroCopy}>
              <p className={s.eyebrow}>
                <span aria-hidden="true" />
                Multi-Agent + GraphRAG · AI 技术面试教练
              </p>
              <h1 id="hero-title">
                下一场技术面，
                <br />
                <span>用简历先练一遍。</span>
              </h1>
              <p className={s.lead}>
                围绕你简历里的真实项目与目标岗位 JD，完成从项目深挖追问、在线手撕算法到真实面试录音复盘的完整闭环，每次练习都知道下一步该怎么提分。
              </p>
              <div className={s.heroActions}>
                <button type="button" className={s.primary} onClick={startPractice}>
                  开始免费模拟面试 <IconArrowRight />
                </button>
                {loggedIn ? (
                  <button
                    type="button"
                    className={s.secondary}
                    onClick={() => router.push("/dashboard")}
                  >
                    进入工作台
                  </button>
                ) : (
                  <a href="#product" className={s.secondary}>
                    浏览全部界面
                  </a>
                )}
                {DEMO_MODE ? (
                  <a
                    href={withBase("/guide/")}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-fuchsia-300/70 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-5 text-[14.5px] font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <span aria-hidden="true" className="text-amber-200">★</span>
                    <span>如何写到简历</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
              {feishuOn && (
                <button type="button" className={s.feishuLink} onClick={onFeishuClick}>
                  {feishuLabel}
                </button>
              )}

              <div className={s.heroStats}>
                {HERO_STATS.map((item) => (
                  <div key={item.value} className={s.heroStatItem}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <HeroCarousel onInspect={setLightbox} />
          </div>
        </section>

        {/* CORE CAPABILITIES · 6 大核心能力矩阵 */}
        <section id="highlights" className={s.highlights} aria-labelledby="highlights-title">
          <div className={s.container}>
            <div className={s.sectionHead}>
              <span className={s.sectionEyebrow}>Core Capabilities</span>
              <h2 id="highlights-title" className={s.sectionTitle}>
                不止模拟问答，覆盖面试全链路能力
              </h2>
              <p className={s.sectionSub}>
                由多智能体引擎与三层知识图谱驱动，把大厂真实面试官的考察逻辑还原到每一次练习中。
              </p>
            </div>

            <div className={s.featureGrid}>
              {FEATURES.map(({ icon: Icon, tag, highlight, title, description }) => (
                <article key={title} className={s.featureCard}>
                  <div className={s.featureTop}>
                    <div className={s.featureIcon}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`${s.featureTag} ${highlight ? s.featureTagNew : ""}`}>
                      {tag}
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT GALLERY · 最新全站界面 2x2 高清预览 */}
        <section id="product" className={`${s.container} ${s.product}`} aria-labelledby="product-title">
          <div className={s.sectionHead}>
            <span className={s.sectionEyebrow}>Product Showcase</span>
            <h2 id="product-title" className={s.sectionTitle}>
              从定制开练到实战复盘，一站式备考工作台
            </h2>
            <p className={s.sectionSub}>
              点击任意界面即可放大查看细节：涵盖工作台每日一题、定制开练、录音闪记复盘与五维能力报告。
            </p>
          </div>
          <div className={s.demoGrid}>
            {GALLERY_ITEMS.map((item) => (
              <ProductPreview
                key={item.src}
                caption={item.caption}
                sub={item.sub}
                src={item.src}
                onInspect={setLightbox}
              />
            ))}
          </div>
        </section>

        {/* STEPS + CLOSING CTA */}
        <section id="steps" className={`${s.container} ${s.steps}`} aria-labelledby="steps-title">
          <div className={s.sectionHead}>
            <span className={s.sectionEyebrow}>How It Works</span>
            <h2 id="steps-title" className={s.sectionTitle}>
              四步走完一场高仿真模拟面试
            </h2>
            <p className={s.sectionSub}>
              新用户无需复杂配置，支持内置示例简历一键开练，也支持配置个人模型 Key 无限畅练。
            </p>
          </div>

          <ol>
            {STEPS.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>

          <div className={s.ctaBanner}>
            <div>
              <h3>准备好拿下下一场技术面了吗？</h3>
              <p>
                现在就上传简历或启用内置示例简历，体验一次真正围绕你项目深挖的 AI 技术面试。
              </p>
            </div>
            <div className={s.ctaBannerActions}>
              <button type="button" className={s.ctaWhiteBtn} onClick={startPractice}>
                立即免费开练 <IconArrowRight />
              </button>
              <a
                href="https://github.com/nickhuuu/OfferBuddy"
                target="_blank"
                rel="noreferrer"
                className={s.ctaGhostBtn}
              >
                查看 GitHub 仓库
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.container}>
          <a href="#top" className={s.homeLink}>
            <Logo size="sm" />
          </a>
          <div className={s.footerLinks}>
            <a href="#highlights">核心能力</a>
            <a href="#product">产品全景</a>
            <a href="https://github.com/nickhuuu/OfferBuddy" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </footer>

      {lightbox ? (
        <div
          className={s.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div className={s.lightboxCard} onClick={(e) => e.stopPropagation()}>
            <div className={s.lightboxHead}>
              <span className={s.lightboxTitle}>{lightbox.title}</span>
              <button
                type="button"
                className={s.lightboxClose}
                onClick={() => setLightbox(null)}
              >
                关闭（Esc）
              </button>
            </div>
            <Image
              src={lightbox.src}
              alt={lightbox.title}
              width={1440}
              height={900}
              unoptimized
            />
          </div>
        </div>
      ) : null}

      <AuthModal
        open={authOpen}
        mode={authMode}
        onClose={onAuthClose}
        onModeChange={setAuthMode}
        onLoggedIn={() => {
          setLoggedIn(true);
          loadFeishuProfile();
          if (pendingFeishuBind.current) {
            pendingFeishuBind.current = false;
            void bindFeishu();
          }
        }}
      />
    </div>
  );
}
