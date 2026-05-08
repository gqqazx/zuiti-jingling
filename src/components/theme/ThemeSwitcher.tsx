"use client";

import type { UiThemeId } from "@/components/home/constants";
import { useUiTheme } from "@/components/theme/UiThemeProvider";

const THEMES: {
  id: UiThemeId;
  icon: string;
  title: string;
  proOnly?: boolean;
}[] = [
  { id: "chat", icon: "💬", title: "对话气泡" },
  { id: "sticky", icon: "📝", title: "便签云朵", proOnly: true },
  { id: "mail", icon: "✉️", title: "纸飞机信封", proOnly: true },
];

export function ThemeSwitcher({
  variant,
}: {
  variant: "navbar" | "settings";
}) {
  const { theme, requestTheme } = useUiTheme();

  if (variant === "navbar") {
    return (
      <div className="flex gap-[var(--space-2)]">
        {THEMES.map((t) => {
          const selected = theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              title={t.title}
              aria-pressed={selected}
              aria-label={t.title}
              onClick={() => requestTheme(t.id)}
              className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] text-lg transition-all duration-200 ${
                selected
                  ? "bg-gradient-to-br from-[color:var(--color-primary)] to-[color:var(--color-primary-light)] text-white shadow-[var(--shadow-primary-light)]"
                  : "bg-[color:var(--color-bg-secondary)] text-[color:var(--color-text-secondary)] shadow-[var(--shadow-level-1)] hover:scale-105 hover:bg-[color:var(--color-bg-primary)]"
              }`}
            >
              <span aria-hidden>{t.icon}</span>
              {t.proOnly ? (
                <span className="pointer-events-none absolute -top-1 -right-1 rounded px-[3px] py-px text-[8px] font-bold leading-none tracking-wide text-white shadow-sm bg-[linear-gradient(135deg,#f59e0b,#ea580c)]">
                  Pro
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[var(--space-3)]">
      <p className="text-[13px] font-medium text-[color:var(--color-text-muted)]">
        界面主题
      </p>
      <div className="grid gap-[var(--space-3)] sm:grid-cols-3">
        {THEMES.map((t) => {
          const selected = theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => requestTheme(t.id)}
              className={`relative flex flex-col items-center gap-2 rounded-[var(--radius-xl)] border-2 px-[var(--space-4)] py-[var(--space-4)] text-center transition-colors ${
                selected
                  ? "border-[color:var(--color-primary)] bg-[color:var(--color-bg-secondary)] shadow-[var(--shadow-primary-light)]"
                  : "border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] hover:border-[color:var(--color-primary)]/40"
              }`}
            >
              {t.proOnly ? (
                <span className="absolute top-2 right-2 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white">
                  Pro
                </span>
              ) : null}
              <span className="text-2xl" aria-hidden>
                {t.icon}
              </span>
              <span className="text-[13px] font-semibold text-[color:var(--color-text-primary)]">
                {t.title}
              </span>
              {selected ? (
                <span className="text-[11px] font-medium text-[color:var(--color-primary)]">
                  使用中
                </span>
              ) : (
                <span className="text-[11px] text-[color:var(--color-text-muted)]">
                  点击切换
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
