"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { HomeNavbar } from "@/components/home/HomeNavbar";
import { REPLY_STYLES } from "@/components/home/constants";
import {
  deleteHistoryEntry,
  loadHistory,
  summarizeInput,
  type HistoryEntry,
} from "@/lib/history-storage";
import type { ReplyStyleId } from "@/types/style";

function styleLabel(id: ReplyStyleId): string {
  return REPLY_STYLES.find((s) => s.id === id)?.label ?? id;
}

export default function HistoryPage() {
  const [items, setItems] = useState<HistoryEntry[]>([]);

  const refresh = useCallback(() => {
    setItems(loadHistory());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const empty = useMemo(() => items.length === 0, [items.length]);

  const handleCopy = async (reply: string) => {
    try {
      await navigator.clipboard.writeText(reply);
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(18);
      }
    } catch {
      window.alert("复制失败，请手动复制。");
    }
  };

  const handleDelete = (id: string) => {
    deleteHistoryEntry(id);
    refresh();
  };

  return (
    <>
      <HomeNavbar />
      <main className="min-h-[calc(100vh-60px)] pt-[60px]">
        <div className="mx-auto max-w-[720px] px-[var(--space-4)] pb-[var(--space-16)] pt-[var(--space-8)] lg:px-[var(--space-8)]">
          <div className="mb-[var(--space-8)] flex flex-wrap items-end justify-between gap-[var(--space-4)]">
            <div>
              <h1 className="text-[22px] font-bold text-[color:var(--color-text-primary)]">
                历史记录
              </h1>
              <p className="mt-[var(--space-2)] text-[14px] text-[color:var(--color-text-secondary)]">
                免费版保留最近 30 条，超过 7 天的记录会自动清理。
              </p>
            </div>
            <Link
              href="/generate"
              className="text-[14px] font-medium text-[color:var(--color-primary)] underline-offset-2 hover:underline"
            >
              去生成 →
            </Link>
          </div>

          {empty ? (
            <div className="rounded-[var(--radius-xl)] border border-dashed border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)]/80 px-[var(--space-6)] py-[var(--space-10)] text-center text-[14px] text-[color:var(--color-text-secondary)]">
              暂无记录。在生成页怼一句后会自动出现在这里。
            </div>
          ) : (
            <ul className="flex flex-col gap-[var(--space-4)]">
              {items.map((e) => {
                const href = `/generate?${new URLSearchParams({
                  input: e.input,
                  style: e.style,
                }).toString()}`;
                const timeLabel = new Date(e.date).toLocaleString("zh-CN", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                });
                return (
                  <li
                    key={e.id}
                    className="rounded-[var(--radius-xl)] border-2 border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] p-[var(--space-5)] shadow-[var(--shadow-level-1)]"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[color:var(--color-chip-bg)] px-[var(--space-3)] py-1 text-[12px] font-semibold text-[color:var(--color-text-secondary)]">
                        {styleLabel(e.style)}
                      </span>
                      <span className="text-[12px] text-[color:var(--color-text-muted)]">
                        {timeLabel}
                      </span>
                    </div>
                    <p className="mt-[var(--space-3)] text-[13px] font-medium text-[color:var(--color-text-muted)]">
                      对方原话摘要
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[color:var(--color-text-primary)]">
                      {summarizeInput(e.input, 120)}
                    </p>
                    <p className="mt-[var(--space-4)] text-[13px] font-medium text-[color:var(--color-text-muted)]">
                      嘟嘟回复
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">
                      {e.reply}
                    </p>
                    <div className="mt-[var(--space-5)] flex flex-wrap gap-[var(--space-2)]">
                      <Link
                        href={href}
                        className="inline-flex flex-1 items-center justify-center rounded-[var(--radius-lg)] bg-[color:var(--color-primary)] px-[var(--space-4)] py-[var(--space-3)] text-[13px] font-semibold text-white shadow-[var(--shadow-primary-light)] transition-colors hover:bg-[color:var(--color-primary-light)] min-[400px]:flex-none"
                      >
                        再来一次
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleCopy(e.reply)}
                        className="inline-flex flex-1 items-center justify-center rounded-[var(--radius-lg)] border-2 border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] px-[var(--space-4)] py-[var(--space-3)] text-[13px] font-semibold text-[color:var(--color-text-primary)] transition-colors hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)] min-[400px]:flex-none"
                      >
                        复制
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(e.id)}
                        className="inline-flex flex-1 items-center justify-center rounded-[var(--radius-lg)] border-2 border-[color:var(--color-border)] px-[var(--space-4)] py-[var(--space-3)] text-[13px] font-semibold text-[color:var(--color-error)] transition-colors hover:bg-red-50 min-[400px]:flex-none"
                      >
                        删除
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>
    </>
  );
}
