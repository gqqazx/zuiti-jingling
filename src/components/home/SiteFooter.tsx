import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      className="mt-[var(--space-16)] py-[var(--space-10)] text-[color:var(--color-bg-secondary)]"
      style={{ backgroundColor: "#3D3544" }}
    >
      <div className="mx-auto flex max-w-[1100px] flex-col gap-[var(--space-6)] px-[var(--space-4)] lg:flex-row lg:items-center lg:justify-between lg:px-[var(--space-8)]">
        <div>
          <p className="text-[18px] font-bold text-[color:var(--color-primary-light)]">
            嘴替精灵
          </p>
          <p className="mt-[var(--space-2)] text-[13px] text-white/70">
            帮你说不出的话，帮你怼不敢怼的人。
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-[var(--space-6)] gap-y-[var(--space-3)] text-[13px] text-white/75">
          <Link href="/" className="transition-colors hover:text-white">
            首页
          </Link>
          <Link href="/settings" className="transition-colors hover:text-white">
            设置
          </Link>
        </nav>
      </div>
      <nav
        className="mx-auto mt-[var(--space-8)] flex max-w-[1100px] flex-wrap items-center justify-center gap-x-[var(--space-3)] gap-y-1 px-[var(--space-4)] text-[13px] text-white/60 lg:px-[var(--space-8)]"
        aria-label="法律与信息"
      >
        <Link href="#" className="transition-colors hover:text-white">
          关于
        </Link>
        <span aria-hidden className="text-white/35">
          ·
        </span>
        <Link href="#" className="transition-colors hover:text-white">
          条款
        </Link>
        <span aria-hidden className="text-white/35">
          ·
        </span>
        <Link href="#" className="transition-colors hover:text-white">
          隐私
        </Link>
      </nav>
      <p className="mx-auto mt-[var(--space-4)] max-w-[1100px] px-[var(--space-4)] text-center text-[12px] text-white/45 lg:px-[var(--space-8)]">
        © {new Date().getFullYear()} 嘴替精灵 · 占位页脚文案
      </p>
    </footer>
  );
}
