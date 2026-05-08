"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { useUiTheme } from "@/components/theme/UiThemeProvider";
import { clearAllHistory } from "@/lib/history-storage";

export function SettingsPageClient() {
  const { refreshPlan } = useUiTheme();
  const [historyMsg, setHistoryMsg] = useState<string | null>(null);
  const [redeemMsg, setRedeemMsg] = useState<string | null>(null);

  const handleClearHistory = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      !window.confirm("确定清空本地全部生成历史？此操作不可恢复。")
    ) {
      return;
    }
    clearAllHistory();
    setHistoryMsg("已清空本地历史记录。");
    window.setTimeout(() => setHistoryMsg(null), 3200);
  }, []);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-60px)] max-w-lg flex-col gap-[var(--space-8)] px-[var(--space-4)] pb-[var(--space-16)] pt-[var(--space-8)]">
      <Link
        href="/"
        className="text-[14px] font-medium text-[color:var(--color-primary)] hover:underline"
      >
        ← 返回首页
      </Link>

      <header>
        <h1 className="text-[22px] font-bold text-[color:var(--color-text-primary)]">
          设置
        </h1>
        <p className="mt-[var(--space-2)] text-[14px] leading-relaxed text-[color:var(--color-text-secondary)]">
          管理界面主题、本地历史与后续 Pro 权益入口。
        </p>
      </header>

      <section className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] p-[var(--space-6)] shadow-[var(--shadow-level-1)]">
        <ThemeSwitcher variant="settings" />
        <div className="mt-[var(--space-5)] flex justify-end">
          <button
            type="button"
            onClick={() => refreshPlan()}
            className="text-[12px] font-medium text-[color:var(--color-text-muted)] underline-offset-2 hover:text-[color:var(--color-primary)] hover:underline"
          >
            刷新会员状态（本地）
          </button>
        </div>
      </section>

      <section className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] p-[var(--space-6)] shadow-[var(--shadow-level-1)]">
        <h2 className="text-[15px] font-bold text-[color:var(--color-text-primary)]">
          历史记录
        </h2>
        <p className="mt-[var(--space-2)] text-[13px] leading-relaxed text-[color:var(--color-text-secondary)]">
          历史仅保存在本机浏览器中，清除站点数据后会一并丢失。
        </p>
        <div className="mt-[var(--space-4)] flex flex-wrap gap-[var(--space-3)]">
          <Link
            href="/history"
            className="inline-flex items-center justify-center rounded-[var(--radius-lg)] border-2 border-[color:var(--color-primary)] px-[var(--space-5)] py-[var(--space-3)] text-[14px] font-semibold text-[color:var(--color-primary)] transition-colors hover:bg-[color:var(--color-primary)] hover:text-white"
          >
            查看历史列表
          </Link>
          <button
            type="button"
            onClick={handleClearHistory}
            className="inline-flex items-center justify-center rounded-[var(--radius-lg)] border-2 border-[color:var(--color-border)] px-[var(--space-5)] py-[var(--space-3)] text-[14px] font-semibold text-[color:var(--color-error)] transition-colors hover:bg-red-50"
          >
            清空历史记录
          </button>
        </div>
        {historyMsg ? (
          <p
            role="status"
            className="mt-[var(--space-4)] rounded-[var(--radius-lg)] bg-emerald-50 px-[var(--space-4)] py-[var(--space-3)] text-[13px] text-emerald-900"
          >
            {historyMsg}
          </p>
        ) : null}
      </section>

      <section className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] p-[var(--space-6)] shadow-[var(--shadow-level-1)]">
        <h2 className="text-[15px] font-bold text-[color:var(--color-text-primary)]">
          Pro 兑换码
        </h2>
        <p className="mt-[var(--space-2)] text-[13px] text-[color:var(--color-text-secondary)]">
          兑换入口即将开放，暂不校验服务器。
        </p>
        <div className="mt-[var(--space-4)] flex flex-col gap-[var(--space-3)] sm:flex-row">
          <input
            type="text"
            readOnly
            placeholder="兑换码（占位）"
            aria-label="Pro 兑换码（占位）"
            className="min-h-11 flex-1 rounded-[var(--radius-lg)] border-2 border-[color:var(--color-border)] bg-[color:var(--color-bg-primary)] px-[var(--space-4)] text-[14px] text-[color:var(--color-text-muted)] outline-none"
          />
          <button
            type="button"
            onClick={() => {
              setRedeemMsg("兑换功能尚未接入，敬请期待。");
              window.setTimeout(() => setRedeemMsg(null), 4200);
            }}
            className="rounded-[var(--radius-lg)] bg-[color:var(--color-primary)] px-[var(--space-6)] py-[var(--space-3)] text-[14px] font-semibold text-white shadow-[var(--shadow-primary-light)] transition-colors hover:bg-[color:var(--color-primary-light)]"
          >
            兑换
          </button>
        </div>
        {redeemMsg ? (
          <p className="mt-[var(--space-3)] text-[13px] text-[color:var(--color-text-muted)]">
            {redeemMsg}
          </p>
        ) : null}
      </section>

      <section className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] p-[var(--space-6)] shadow-[var(--shadow-level-1)]">
        <h2 className="text-[15px] font-bold text-[color:var(--color-text-primary)]">
          关于嘴替精灵
        </h2>
        <p className="mt-[var(--space-3)] text-[14px] leading-relaxed text-[color:var(--color-text-secondary)]">
          嘴替精灵帮你把「说不出口的话」变成可直接发送的得体回复：选好语气、粘贴对方原话，
          一键生成文案；话术库提供场景模板随取随用。当前生成结果为演示 Mock，AI
          能力与会员权益将陆续接入。
        </p>
      </section>
    </div>
  );
}
