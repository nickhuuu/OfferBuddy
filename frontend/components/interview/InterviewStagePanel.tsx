"use client";

import MarkdownRenderer from "@/components/MarkdownRenderer";

import type { ChatMsg } from "./MessageTimeline";
import s from "./InterviewWorkspace.module.css";

const STAGE_LABEL: Record<string, string> = {
  INTRO: "自我介绍",
  ASKING: "项目与技术问答",
  SUMMARIZING: "总结与报告",
  FINISHED: "已结束",
};

type Props = {
  messages: ChatMsg[];
  stage: string;
  roundsUsed: number;
  totalRounds: number;
  currentQuestionIndex?: number;
  totalQuestions?: number;
  currentStageLabel?: string;
  currentStageIndex?: number;
  currentStageTotal?: number;
  currentFollowupRound?: number;
  abandoned?: boolean;
  finalizing?: boolean;
};

export default function InterviewStagePanel({
  messages,
  stage,
  roundsUsed,
  totalRounds,
  currentQuestionIndex = 0,
  totalQuestions = 0,
  currentStageLabel = "",
  currentStageIndex = 0,
  currentStageTotal = 0,
  currentFollowupRound = 0,
  abandoned = false,
  finalizing = false,
}: Props) {
  let last: ChatMsg | null = null;
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i].role === "interviewer") {
      last = messages[i];
      break;
    }
  }

  const streaming = Boolean(last?.streaming);
  const finished = stage === "FINISHED" || abandoned;
  const summarizing = finalizing || stage === "SUMMARIZING";

  let badgeText = "—";
  if (stage === "INTRO") {
    badgeText = "开场";
  } else if (summarizing || finished) {
    badgeText = "终评";
  } else if (currentQuestionIndex > 0) {
    badgeText = String(currentQuestionIndex).padStart(2, "0");
  } else if (totalRounds) {
    badgeText = String(Math.min(roundsUsed + 1, totalRounds)).padStart(2, "0");
  }

  let subtitle = STAGE_LABEL[stage] ?? "正在加载题目";
  if (summarizing) {
    subtitle = "总结与报告";
  } else if (stage === "INTRO") {
    subtitle = "开场环节 · 自我介绍";
  } else if (stage === "ASKING") {
    const stageName = currentStageLabel || STAGE_LABEL[stage];
    const inStage = currentStageTotal > 0 && currentStageIndex > 0 ? ` · 本阶段第 ${currentStageIndex}/${currentStageTotal} 题` : "";
    const inTotal = totalQuestions > 0 && currentQuestionIndex > 0 ? `（主问 ${currentQuestionIndex}/${totalQuestions}）` : "";
    subtitle = `${stageName}${inStage}${inTotal}`;
  }

  return (
    <section className={s.questionSheet} aria-label="当前面试题目">
      <div className={s.questionMeta}>
        <span className={s.questionNumber} data-compact={stage === "INTRO" || summarizing || finished ? "1" : undefined}>
          {badgeText}
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={s.questionKicker}>
              {summarizing
                ? "INTERVIEW STATUS"
                : stage === "INTRO"
                  ? "OPENING STAGE"
                  : currentFollowupRound > 0
                    ? `FOLLOW-UP #${currentFollowupRound}`
                    : "CURRENT QUESTION"}
            </span>
            {stage === "ASKING" && currentFollowupRound > 0 ? (
              <span className={s.followupPill}>第 {currentFollowupRound} 次追问</span>
            ) : null}
          </div>
          <p>{subtitle}</p>
        </div>
        <span className={s.interviewerState}>
          <i />
          {abandoned
            ? "已退出"
            : finished
              ? "已完成"
              : summarizing
                ? "正在整理报告"
                : streaming
                  ? "面试官正在提问"
                  : "AI 面试官"}
        </span>
      </div>

      <div className={s.questionText} role="region" aria-label="题目正文" tabIndex={0} aria-live={streaming ? "off" : "polite"}>
        {finished ? (
          <p className="text-[16px] leading-relaxed text-slate-500">
            {abandoned ? "本场已中途退出，没有生成完整报告。" : "本场面试已结束，报告已生成。"}
          </p>
        ) : summarizing ? (
          <p className="text-[16px] leading-relaxed text-slate-500">
            最后一题已完成，正在汇总你的表现并生成报告，请稍候…
          </p>
        ) : last ? (
          streaming ? (
            <div className="whitespace-pre-wrap font-brand">
              {last.text}
              <span className="streaming-typing" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </div>
          ) : (
            <div className="font-brand">
              <MarkdownRenderer content={last.text || "…"} size="inherit" />
            </div>
          )
        ) : (
          <p className="text-sm text-slate-400">等待面试官开场…</p>
        )}
      </div>
    </section>
  );
}
