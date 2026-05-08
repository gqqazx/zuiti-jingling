"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { useUiTheme } from "@/components/theme/UiThemeProvider";

function IconBolt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={16}
      height={16}
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M13 2L4 14h7l-2 10 10-12h-7l1-10z" fill="currentColor" />
    </svg>
  );
}

function IconBook({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M4 19.5A2.5 2.5 0 016.5 17H20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 6v10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HomeNavbar() {
  const pathname = usePathname();
  const { proHint } = useUiTheme();
  const generateActive = pathname === "/generate";
  const libraryActive = pathname === "/library";
  const historyActive = pathname === "/history";

  const pillBase =
    "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-[14px] font-medium leading-none transition-colors duration-200 border-[1.5px]";

  const pillInactive = `${pillBase} border-[#B5838D] bg-transparent text-[#B5838D] hover:border-[color:var(--color-primary)] hover:bg-[color:var(--color-primary)] hover:text-white`;

  const pillActive = `${pillBase} border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white hover:bg-[color:var(--color-primary-light)] hover:border-[color:var(--color-primary-light)]`;

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 right-0 left-0 z-[300] border-b border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)]/95 backdrop-blur-[8px]"
      style={{ boxShadow: "var(--shadow-level-1)" }}
    >
      <div className="mx-auto flex min-h-[60px] max-w-[1200px] items-center justify-between px-[var(--space-4)] py-[var(--space-2)] lg:px-[var(--space-8)]">
        <Link
          href="/"
          className="shrink-0 text-[18px] font-bold tracking-tight text-[color:var(--color-primary)] transition-transform hover:scale-[1.02] sm:text-[22px]"
          style={{ fontWeight: 700 }}
        >
          嘴替精灵
        </Link>

        <div className="flex shrink-0 items-center gap-8">
          <div className="flex items-center gap-2">
            <nav className="flex flex-wrap items-center justify-end gap-2" aria-label="主导航">
              <Link
                href="/generate"
                aria-current={generateActive ? "page" : undefined}
                className={generateActive ? pillActive : pillInactive}
              >
                <IconBolt />
                生成
              </Link>
              <Link
                href="/library"
                aria-current={libraryActive ? "page" : undefined}
                className={libraryActive ? pillActive : pillInactive}
              >
                <IconBook />
                话术库
              </Link>
              <Link
                href="/history"
                aria-current={historyActive ? "page" : undefined}
                className={historyActive ? pillActive : pillInactive}
              >
                <svg
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M12 8v4l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                历史
              </Link>
            </nav>

            <div
              className="h-5 w-px shrink-0 bg-[color:var(--color-border)]"
              aria-hidden
            />
          </div>

          <div className="flex items-start gap-[var(--space-2)]">
            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-[var(--space-2)]">
                <ThemeSwitcher variant="navbar" />
                <Link
                  href="/settings"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] text-[color:var(--color-text-secondary)] transition-colors hover:bg-[color:var(--color-border-light)] hover:text-[color:var(--color-primary)]"
                  aria-label="设置"
                >
                  <svg
                    width={22}
                    height={22}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <title>设置</title>
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                </Link>
              </div>
              {proHint ? (
                <p
                  role="status"
                  className="max-w-[min(240px,calc(100vw-120px))] rounded-[10px] border border-amber-100 bg-amber-50/95 px-[var(--space-3)] py-2 text-right text-[11px] leading-snug text-amber-950 shadow-[var(--shadow-level-1)]"
                >
                  {proHint}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
