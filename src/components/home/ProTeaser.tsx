"use client";

import Link from "next/link";

export function ProTeaser() {
  return (
    <div
      className="w-full py-[60px] px-6"
      style={{
        background:
          "linear-gradient(90deg, rgba(212, 168, 176, 0.1) 0%, rgba(181, 131, 141, 0.08) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1100px] flex-col gap-[var(--space-5)] md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[color:var(--color-text-muted)]">
            Pro · 即将上线
          </p>
          <p className="mt-[var(--space-2)] text-[20px] font-bold text-[color:var(--color-text-primary)]">
            每天免费 3 次，够用就好
          </p>
          <p className="mt-[var(--space-2)] max-w-lg text-[14px] leading-relaxed text-[color:var(--color-text-secondary)]">
            解锁更高配额、风格微调与历史会话等功能——先做免费体验，觉得顺手再升级。
          </p>
        </div>
        <Link
          href="/settings"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[color:var(--color-text-primary)] px-[var(--space-6)] text-[14px] font-semibold text-[color:var(--color-bg-secondary)] shadow-[var(--shadow-level-2)] transition-[transform,opacity] hover:-translate-y-0.5 hover:opacity-95 active:scale-[0.98]"
        >
          了解 Pro
        </Link>
      </div>
    </div>
  );
}
