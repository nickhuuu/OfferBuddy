"use client";

import Link from "next/link";
import { useState } from "react";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { useToast } from "@/components/Toast";
import { ButtonLink, Card, btnCls } from "@/components/ui";
import { useReviewBook } from "@/components/useReviewBook";
import { sampleReport } from "@/lib/demo-report";
import { DEMO_MODE } from "@/lib/demo";
import { schedule, type Rating, type ReviewCard } from "@/lib/spaced-review";

const ratings: { value: Rating; label: string }[] = [
  { value: "forgot", label: (DEMO_MODE ? "Forgot" : "忘了") },
  { value: "uncertain", label: (DEMO_MODE ? "Unsure" : "模糊") },
  { value: "mastered", label: (DEMO_MODE ? "Mastered" : "掌握") },
];

function QuestionCard({ card, today, change }: {
  card: ReviewCard;
  today: string;
  change: ReturnType<typeof useReviewBook>["change"];
}) {
  const [revealed, setRevealed] = useState(false);
  const toast = useToast();
  const due = card.due <= today;
  const todayLabel = DEMO_MODE ? "Due today" : "今日待复习";
  const overdueLabel = DEMO_MODE ? "Overdue" : "已逾期";
  const nextReview = DEMO_MODE ? `Next review: ${card.due}` : `下次复习 ${card.due}`;
  // Earlier previews stored Chinese text. Resolve sample cards by their original position.
  const sample = DEMO_MODE && card.sessionId === String(sampleReport.session_id)
    ? sampleReport.report.per_question[Number(card.id.split(":")[1])]
    : undefined;
  const question = sample ?? card;

  function rate(value: Rating) {
    const next = schedule(card, value, new Date());
    if (change(next, "review")) {
      setRevealed(false);
      toast.ok(DEMO_MODE ? `Next review: ${next.due}` : `已记录，下次复习 ${next.due}`);
    }
  }

  return (
    <Card className="min-w-0 space-y-4 p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--offer-muted)]">
        <h2 className="w-full break-words font-semibold text-[var(--offer-text)] sm:min-w-0 sm:flex-1">{question.topic || (DEMO_MODE ? "Interview question" : "面试题")}</h2>
        <span className={due ? "font-medium text-[var(--offer-accent)]" : ""}>
          {due ? (card.due === today ? todayLabel : overdueLabel) : nextReview}
        </span>
        <Link href={`/report/${card.sessionId}`} className="ml-auto hover:underline sm:ml-0">{DEMO_MODE ? "Report" : "原报告"}</Link>
        <button
          type="button"
          className="cursor-pointer hover:text-red-600"
          onClick={() => {
            if (window.confirm((DEMO_MODE ? "Remove this question and its review history?" : "移出错题本并清除这道题的复习进度？"))) change(card, "remove");
          }}
        >
          {DEMO_MODE ? "Remove" : "移除"}
        </button>
      </div>
      <MarkdownRenderer content={question.question} className="wrap-anywhere text-[var(--offer-text)]" />
      {!revealed ? (
        <button type="button" className={btnCls("secondary")} onClick={() => setRevealed(true)}>
          {DEMO_MODE ? "Show answer and feedback" : "查看答案与点评"}
        </button>
      ) : (
        <div className="space-y-4 border-t border-[var(--offer-line)] pt-4">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold">{DEMO_MODE ? "Reference answer" : "参考答案"}</h3>
            <MarkdownRenderer content={question.reference_answer || (DEMO_MODE ? "No reference answer was provided." : "原报告未提供参考答案。")} className="wrap-anywhere" />
          </div>
          {question.feedback && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold">{DEMO_MODE ? "Feedback" : "面试点评"}</h3>
              <MarkdownRenderer content={question.feedback} className="wrap-anywhere" />
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2">
            {due && ratings.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                className={btnCls(value === "mastered" ? "primary" : "secondary", "md", "scroll-mb-24")}
                onClick={() => rate(value)}
              >
                {label}
              </button>
            ))}
            <button type="button" className="cursor-pointer px-2 text-sm text-[var(--offer-muted)]" onClick={() => setRevealed(false)}>
              {DEMO_MODE ? "Hide answer" : "收起"}
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}

export default function ReviewBookPage() {
  const { cards, error, today, change } = useReviewBook();
  const [showAll, setShowAll] = useState(false);
  const due = cards?.filter(card => card.due <= today) ?? [];
  const visible = showAll && cards ? cards : due;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-6 pb-24 sm:px-6 md:py-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--offer-text)]">{DEMO_MODE ? "Review List" : "错题本"}</h1>
        <p className="mt-2 text-sm text-[var(--offer-muted)]">{DEMO_MODE ? "Try to recall the answer before revealing it. Your progress is saved in this browser." : "先回忆答案，再对照点评评估掌握程度。复习进度保存在当前浏览器。"}</p>
      </header>
      {error ? (
        <p role="alert" className="text-sm text-red-600">{error}</p>
      ) : !cards ? (
        <p role="status">{DEMO_MODE ? "Loading questions…" : "正在读取错题本…"}</p>
      ) : cards.length === 0 ? (
        <Card className="space-y-4 p-8 text-center">
          <p>{DEMO_MODE ? "Save a question from the interview report to start reviewing." : "在面试报告的逐题作答详情中收藏题目，加入今日复习。"}</p>
          <ButtonLink href={DEMO_MODE ? "/report/2" : "/history"}>
            {DEMO_MODE ? "View sample report" : "查看面试记录"}
          </ButtonLink>
        </Card>
      ) : (
        <>
          <div className="flex gap-5 border-b border-[var(--offer-line)]">
            {(DEMO_MODE ? ["Due today", "All questions"] : ["今日待复习", "全部错题"]).map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={showAll === Boolean(index)}
                className="cursor-pointer border-b-2 border-transparent px-1 pb-3 text-sm font-medium text-[var(--offer-muted)] aria-pressed:border-blue-600 aria-pressed:text-blue-700"
                onClick={() => setShowAll(Boolean(index))}
              >
                {label} {index ? cards.length : due.length}
              </button>
            ))}
          </div>
          {visible.length === 0 && (
            <Card className="p-8 text-center">
              <p role="status">{DEMO_MODE ? "All caught up. Next review: " : "今日复习已完成，下次复习 "}{cards[0].due}</p>
            </Card>
          )}
          {visible.map(card => (
            <QuestionCard key={card.id} card={card} today={today} change={change} />
          ))}
        </>
      )}
    </div>
  );
}
