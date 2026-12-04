"use client";

import { useEffect } from "react";

import { IconSliders } from "@/components/ui";

export type DedupScope = "none" | "last5" | "last10" | "all";

export type CustomSettings = {
  adaptive: boolean;
  count: number;
  practiceFocus: string;
  skipCoding: boolean;
  dedupScope: DedupScope;
  reviewMode: boolean;
};

const DEDUP_OPTIONS: { value: DedupScope; label: string; desc: string }[] = [
  { value: "all", label: "永久去重（全部历史）", desc: "默认：避开全部历史场次已问过的问法" },
  { value: "last10", label: "近 10 场不重复问法", desc: "同知识点可再考，避开近 10 场问法" },
  { value: "last5", label: "近 5 场不重复问法", desc: "同知识点可再考，避开近 5 场问法" },
  { value: "none", label: "允许重复", desc: "不限制与历史问法撞车" },
];

/** 统计「进阶设置」弹窗中偏离默认值的项目数量（题量自适应已在主页面内联控制） */
export function countActiveCustom(s: CustomSettings, mode: "full" | "specialized" | null): number {
  let n = 0;
  if (s.practiceFocus.trim()) n += 1;
  if (s.skipCoding && mode === "full") n += 1;
  if (s.dedupScope !== "all") n += 1;
  if (s.reviewMode) n += 1;
  return n;
}

export default function CustomSettingsModal({
  open,
  value,
  mode,
  onChange,
  onClose,
}: {
  open: boolean;
  value: CustomSettings;
  mode: "full" | "specialized" | null;
  onChange: (next: CustomSettings) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isFullMode = mode === "full";

  function patch(partial: Partial<CustomSettings>) {
    onChange({ ...value, ...partial });
  }

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-settings-title"
        className="animate-fade-up relative flex max-h-[min(86vh,680px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-6 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-blue-600">
              <IconSliders className="h-4 w-4 shrink-0" />
              <h2 id="custom-settings-title" className="text-base font-bold tracking-tight text-slate-900">
                进阶设置
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              配置本场练习焦点、环节开关与历史去重策略，修改即时生效。
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭进阶设置"
            className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            关闭
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <section>
            <label htmlFor="practice-focus-input" className="mb-1.5 block text-sm font-semibold text-slate-800">
              本场练习焦点 <span className="font-normal text-slate-400">（选填，仅本场生效）</span>
            </label>
            <textarea
              id="practice-focus-input"
              value={value.practiceFocus}
              onChange={(e) => patch({ practiceFocus: e.target.value.slice(0, 500) })}
              rows={3}
              placeholder="例如：缓存一致性、高并发读链路、MySQL 事务隔离；用于对题库召回加权"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
            />
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
              <span>如已粘贴岗位 JD，将与 JD 关键词合并加权。</span>
              <span className="tabular-nums">{value.practiceFocus.length} / 500</span>
            </div>
          </section>

          <section>
            <div className="mb-2 text-sm font-semibold text-slate-800">环节与复盘</div>
            <div className="space-y-2.5">
              <label
                className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 transition ${
                  !isFullMode
                    ? "cursor-not-allowed border-slate-100 bg-slate-50 opacity-55"
                    : value.skipCoding
                      ? "cursor-pointer border-blue-500 bg-blue-50/55"
                      : "cursor-pointer border-slate-200 hover:border-blue-300"
                }`}
              >
                <input
                  type="checkbox"
                  className="mt-0.5 accent-blue-600"
                  checked={isFullMode && value.skipCoding}
                  disabled={!isFullMode}
                  onChange={(e) => patch({ skipCoding: e.target.checked })}
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-slate-900">去掉手撕算法环节</span>
                  <span className="mt-0.5 block text-xs leading-5 text-slate-500">
                    {isFullMode
                      ? "全流程中不插入编码题，只保留项目、八股与 HR"
                      : mode === "specialized"
                        ? "专项专场不含算法题，此项仅全流程混合面可用"
                        : "请先选择「全流程混合面」后可开启"}
                  </span>
                </span>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 transition ${
                  value.reviewMode
                    ? "border-blue-500 bg-blue-50/55"
                    : "border-slate-200 hover:border-blue-300"
                }`}
              >
                <input
                  type="checkbox"
                  className="mt-0.5 accent-blue-600"
                  checked={value.reviewMode}
                  onChange={(e) => patch({ reviewMode: e.target.checked })}
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-slate-900">错题复习模式</span>
                  <span className="mt-0.5 block text-xs leading-5 text-slate-500">
                    根据成长档案短板优先复盘薄弱主题（需有历史评估报告）
                  </span>
                </span>
              </label>
            </div>
          </section>

          <section>
            <div className="mb-2 text-sm font-semibold text-slate-800">历史题目去重</div>
            <div className="grid gap-2">
              {DEDUP_OPTIONS.map((opt) => {
                const selected = value.dedupScope === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => patch({ dedupScope: opt.value })}
                    className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left transition ${
                      selected
                        ? "border-blue-500 bg-blue-50/60 ring-1 ring-blue-500/20"
                        : "border-slate-200 bg-white hover:border-blue-300"
                    }`}
                  >
                    <div className="text-sm font-medium text-slate-900">{opt.label}</div>
                    <div className="mt-0.5 text-xs text-slate-500">{opt.desc}</div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-6 py-3.5">
          <button
            type="button"
            onClick={() =>
              patch({
                practiceFocus: "",
                skipCoding: false,
                dedupScope: "all",
                reviewMode: false,
              })
            }
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
          >
            恢复默认
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
}
