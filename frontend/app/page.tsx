"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import AuthModal from "@/components/AuthModal";
import { IconArrowRight, IconCode, IconMic, IconReport, Logo } from "@/components/ui";
import { api, getToken } from "@/lib/api";
import s from "./home.module.css";

const NAV_LINKS = [
  { id: "product", label: "产品预览" },
  { id: "highlights", label: "训练能力" },
  { id: "steps", label: "使用流程" },
];

const FEATURES = [
  {
    icon: IconMic,
    title: "按简历深挖项目",
    description: "围绕简历里的项目和技术栈出题，根据你的回答追问取舍、边界和故障处理。",
  },
  {
    icon: IconCode,
    title: "在面试里写代码",
    description: "在线编辑器支持函数与手撕模式，还能运行示例和对拍，及时核对结果。",
  },
  {
    icon: IconReport,
    title: "逐题复盘表现",
    description: "在报告里查看维度评分、逐题点评和参考答案，也可以导出 Word 或 PDF。",
  },
];

const STEPS = [
  { title: "上传简历", description: "解析你的项目和技术栈" },
  { title: "选择练习", description: "设置目标岗位与面试环节" },
  { title: "模拟面试", description: "回答问题，体验动态追问" },
  { title: "查看报告", description: "复盘作答，找到下一次练习重点" },
];

function ProductPreview({
  caption,
  src,
  width,
  height,
  priority = false,
}: {
  caption: string;
  src: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <figure className={s.preview}>
      <figcaption>
        <span className={s.previewMark} aria-hidden="true"><span /><span /><span /></span>
        {caption}
      </figcaption>
      <Image
        src={src}
        alt={caption}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        unoptimized
      />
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
      setNotice(
        feishuName ? `已绑定飞书（${feishuName}）` : "已绑定飞书",
      );
      return;
    }
    void bindFeishu();
  }

  function startPractice() {
    if (loggedIn) router.push("/interview/new");
    else openAuth("register");
  }

  const feishuLabel = feishuBusy
    ? "跳转中…"
    : feishuBound
      ? "飞书已绑定"
      : loggedIn ? "绑定飞书" : "绑定飞书面试";

  return (
    <div id="top" className={s.site}>
      <header className={s.header}>
        <div className={`${s.container} ${s.headerInner}`}>
          <a href="#top" className={s.homeLink}><Logo /></a>
          <nav aria-label="官网导航" className={s.navigation}>
            {NAV_LINKS.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className={s.headerActions}>
            {loggedIn ? (
              <>
                {feishuOn && (
                  <button type="button" className={s.headerFeishu} onClick={onFeishuClick}>{feishuLabel}</button>
                )}
                <button type="button" className={s.headerButton} onClick={() => router.push("/dashboard")}>
                  进入工作台
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => openAuth("login")}>登录</button>
                <button type="button" className={s.headerButton} onClick={() => openAuth("register")}>
                  开始使用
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

        <section className={s.hero} aria-labelledby="hero-title">
          <div className={`${s.container} ${s.heroGrid}`}>
            <div className={s.heroCopy}>
              <p className={s.eyebrow}><span aria-hidden="true" />AI 技术面训练</p>
              <h1 id="hero-title">下一场技术面，<br /><span>先练一遍。</span></h1>
              <p className={s.lead}>用自己的简历模拟真实技术面。从项目追问、在线编程到逐题复盘，每次练习都知道下一步该怎么准备。</p>
              <div className={s.heroActions}>
                <button type="button" className={s.primary} onClick={startPractice}>
                  开始面试训练 <IconArrowRight />
                </button>
                {loggedIn ? (
                  <button type="button" className={s.secondary} onClick={() => router.push("/dashboard")}>进入工作台</button>
                ) : (
                  <a href="#product" className={s.secondary}>查看产品预览</a>
                )}
              </div>
              {feishuOn && (
                <button type="button" className={s.feishuLink} onClick={onFeishuClick}>{feishuLabel}</button>
              )}
            </div>
            <ProductPreview
              caption="模拟面试 · 项目追问"
              src="/promo/interview.webp"
              width={1440}
              height={900}
              priority
            />
          </div>
        </section>

        <section id="highlights" className={s.highlights} aria-label="训练能力">
          <div className={`${s.container} ${s.featureGrid}`}>
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <article key={title}>
                <div className={s.featureIcon}><Icon className="h-5 w-5" /></div>
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="product" className={`${s.container} ${s.product}`} aria-labelledby="product-title">
          <h2 id="product-title">从开练到复盘，<br className="sm:hidden" />都在一个工作台。</h2>
          <p>集中管理简历和练习记录，面试结束后回看每一道题的反馈。</p>
          <div className={s.demoGrid}>
            <ProductPreview caption="工作台 · 练习概览" src="/promo/dashboard.webp" width={1440} height={900} />
            <ProductPreview caption="面试报告 · 能力分析" src="/promo/report.webp" width={1440} height={900} />
          </div>
        </section>

        <section id="steps" className={`${s.container} ${s.steps}`} aria-labelledby="steps-title">
          <h2 id="steps-title">四步走完一场练习</h2>
          <ol>
            {STEPS.map(({ title, description }) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
          <button type="button" className={s.primary} onClick={startPractice}>
            开始面试训练 <IconArrowRight />
          </button>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.container}>
          <a href="#top" className={s.homeLink}><Logo size="sm" /></a>
          <a href="https://github.com/nickhuuu/OfferBuddy">GitHub</a>
        </div>
      </footer>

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
