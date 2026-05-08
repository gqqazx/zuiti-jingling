"use client";

import { FLOW_STEPS } from "./constants";

function DashedArrow({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={48}
      height={24}
      viewBox="0 0 48 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M2 12h36"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <path
        d="M38 8l8 4-8 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

export function StepsFlow() {
  return (
    <div className="mx-auto max-w-[1100px] px-[var(--space-4)] lg:px-[var(--space-8)]">
      <h2 className="mb-[var(--space-10)] text-center text-[22px] font-bold text-[color:var(--color-text-primary)]">
        三步出气流程
      </h2>
      <div className="flex flex-col gap-[var(--space-6)] lg:flex-row lg:items-start lg:justify-between lg:gap-[var(--space-2)]">
        {FLOW_STEPS.map((step, index) => (
          <div key={step.step} className="contents lg:contents">
            <article className="relative flex flex-1 flex-col px-[var(--space-2)] py-[var(--space-2)] lg:px-[var(--space-4)]">
              <span
                className="pointer-events-none absolute inset-0 flex items-start justify-start pl-1 select-none font-bold leading-none text-[clamp(4.25rem,12vw,6.5rem)] text-[color:var(--color-primary)] opacity-[0.08]"
                aria-hidden
              >
                {String(step.step).padStart(2, "0")}
              </span>
              <div className="relative z-[1] pt-[var(--space-8)]">
                <h3 className="text-[18px] font-bold text-[color:var(--color-text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-[var(--space-3)] text-[14px] leading-relaxed text-[color:var(--color-text-secondary)]">
                  {step.body}
                </p>
              </div>
            </article>
            {index < FLOW_STEPS.length - 1 ? (
              <>
                <div className="flex justify-center py-[var(--space-2)] text-[color:var(--color-text-muted)] lg:hidden">
                  <DashedArrow className="rotate-90 text-[color:var(--color-primary)] opacity-60" />
                </div>
                <div className="hidden shrink-0 self-center px-[var(--space-2)] text-[color:var(--color-primary)] opacity-55 lg:flex">
                  <DashedArrow />
                </div>
              </>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
