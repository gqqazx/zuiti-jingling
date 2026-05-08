"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { STYLE_BUBBLE_DEMOS, STYLE_HEX } from "./constants";

const WARM_CHARCOAL = "var(--color-text-primary)";
const RICE_WHITE = "var(--color-bg-primary)";

const AUTO_MS = 4000;
const PAUSE_MS = 8000;

const SLIDE_TRANSITION = { duration: 0.38, ease: [0.4, 0, 0.2, 1] as const };

type SlideDir = 1 | -1;

function StyleSlideContent({
  item,
}: {
  item: (typeof STYLE_BUBBLE_DEMOS)[number];
}) {
  const hex = STYLE_HEX[item.id];

  return (
    <div className="flex flex-col gap-[var(--space-5)] px-[var(--space-1)] pt-[var(--space-2)] pb-[var(--space-4)]">
      <header className="text-center">
        <h3
          className="text-[clamp(1.35rem,3.4vw,1.85rem)] font-bold leading-tight"
          style={{ color: hex }}
        >
          {item.label}
        </h3>
        <p
          className="mx-auto mt-[var(--space-3)] max-w-xl text-[14px] leading-relaxed"
          style={{ color: WARM_CHARCOAL }}
        >
          {item.tagline}
        </p>
      </header>

      <div className="flex flex-col gap-[calc(var(--space-3)/2)]">
        <div className="flex justify-start">
          <div
            className="max-w-[min(100%,24rem)] rounded-[18px] rounded-bl-[6px] px-[var(--space-2)] py-[var(--space-3)] text-[14px] leading-relaxed text-[color:var(--color-text-primary)]"
            style={{ backgroundColor: "var(--color-neutral-100)" }}
          >
            「{item.theirLine}」
          </div>
        </div>
        <div className="flex justify-end">
          <div
            className="max-w-[min(100%,26rem)] rounded-[18px] rounded-br-[6px] px-[var(--space-2)] py-[var(--space-3)] text-[14px] leading-relaxed"
            style={{
              backgroundColor: `color-mix(in srgb, ${hex} 10%, transparent)`,
              color: hex,
            }}
          >
            「{item.elfLine}」
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowIcon({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {dir === "prev" ? (
        <path d="M15 18l-6-6 6-6" />
      ) : (
        <path d="M9 18l6-6-6-6" />
      )}
    </svg>
  );
}

export function StyleMagazine() {
  const pauseUntilRef = useRef(0);
  const hoverIndicatorsRef = useRef(false);
  const activeIndexRef = useRef(2);
  const orderLen = STYLE_BUBBLE_DEMOS.length;

  /** 默认高情商（索引 2） */
  const [activeIndex, setActiveIndex] = useState(2);
  const [direction, setDirection] = useState<SlideDir>(1);

  const bumpPause = useCallback(() => {
    pauseUntilRef.current = Date.now() + PAUSE_MS;
  }, []);

  /** hover 不触发 pause；click 会 pause；离开指示器区域 pause 8s */
  const selectIndex = useCallback(
    (target: number, pauseAfter: boolean) => {
      const prev = activeIndexRef.current;
      if (target === prev) {
        if (pauseAfter) bumpPause();
        return;
      }
      const delta = (target - prev + orderLen) % orderLen;
      const slideForward = delta <= orderLen / 2;
      setDirection(slideForward ? 1 : -1);
      activeIndexRef.current = target;
      setActiveIndex(target);
      if (pauseAfter) bumpPause();
    },
    [orderLen, bumpPause],
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((i) => {
      const next = (i + 1) % orderLen;
      activeIndexRef.current = next;
      return next;
    });
    bumpPause();
  }, [orderLen, bumpPause]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((i) => {
      const next = (i - 1 + orderLen) % orderLen;
      activeIndexRef.current = next;
      return next;
    });
    bumpPause();
  }, [orderLen, bumpPause]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      if (hoverIndicatorsRef.current) return;
      setDirection(1);
      setActiveIndex((i) => {
        const next = (i + 1) % orderLen;
        activeIndexRef.current = next;
        return next;
      });
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [orderLen]);

  const activeItem = STYLE_BUBBLE_DEMOS[activeIndex];

  return (
    <div className="mx-auto max-w-[1180px] px-[var(--space-4)] lg:px-[var(--space-8)]">
      <h2 className="mb-[var(--space-3)] text-center text-[22px] font-bold text-[color:var(--color-text-primary)]">
        五种出气风格
      </h2>
      <p className="mx-auto mb-[var(--space-8)] max-w-xl text-center text-[14px] text-[color:var(--color-text-secondary)]">
        悬停圆点即切换风格，亦可点击；离开指示区后暂停自动轮播 8 秒再恢复；两侧箭头仍可切换。
      </p>

      <div
        className="flex flex-col gap-[var(--space-8)]"
        role="region"
        aria-roledescription="轮播"
        aria-label="五种出气风格示例"
      >
        <div
          className="flex flex-wrap items-center justify-center gap-[var(--space-4)]"
          role="tablist"
          aria-label="选择风格"
          onMouseEnter={() => {
            hoverIndicatorsRef.current = true;
          }}
          onMouseLeave={() => {
            hoverIndicatorsRef.current = false;
            bumpPause();
          }}
        >
          {STYLE_BUBBLE_DEMOS.map((item, i) => {
            const hex = STYLE_HEX[item.id];
            const active = i === activeIndex;
            return (
              <motion.button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${item.label}`}
                title={item.label}
                onMouseEnter={() => selectIndex(i, false)}
                onClick={() => selectIndex(i, true)}
                animate={{
                  width: active ? 48 : 36,
                  height: active ? 48 : 36,
                }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className="flex shrink-0 items-center justify-center rounded-full shadow-[var(--shadow-level-1)] outline-none ring-[color:var(--color-primary)] focus-visible:ring-2"
                style={{
                  backgroundColor: active
                    ? hex
                    : `color-mix(in srgb, ${hex} 20%, transparent)`,
                }}
              >
                <span
                  className="block select-none text-[17px] leading-none"
                  style={{
                    filter: active ? "brightness(0) invert(1)" : undefined,
                  }}
                  aria-hidden
                >
                  {item.emoji}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-stretch gap-[calc(var(--space-3)/2)] md:gap-[calc(var(--space-5)/2)]">
          <button
            type="button"
            aria-label="上一风格"
            onClick={goPrev}
            className="flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full shadow-[var(--shadow-level-1)] transition-colors hover:text-[color:var(--color-primary)] md:h-12 md:w-12"
            style={{
              backgroundColor: RICE_WHITE,
              color: WARM_CHARCOAL,
            }}
          >
            <ArrowIcon dir="prev" />
          </button>

          <div className="relative min-h-[260px] min-w-0 flex-1 overflow-hidden md:min-h-[280px]">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`${activeItem.id}-${activeIndex}`}
                role="tabpanel"
                aria-labelledby={`style-tab-${activeItem.id}`}
                variants={{
                  initial:
                    direction === 1
                      ? { x: "100%", opacity: 0 }
                      : { x: "-100%", opacity: 0 },
                  animate: { x: 0, opacity: 1 },
                  exit:
                    direction === 1
                      ? { x: "-100%", opacity: 0 }
                      : { x: "100%", opacity: 0 },
                }}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={SLIDE_TRANSITION}
                className="absolute inset-x-0 top-0"
              >
                <span id={`style-tab-${activeItem.id}`} className="sr-only">
                  {activeItem.label}
                </span>
                <StyleSlideContent item={activeItem} />
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            aria-label="下一风格"
            onClick={goNext}
            className="flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full shadow-[var(--shadow-level-1)] transition-colors hover:text-[color:var(--color-primary)] md:h-12 md:w-12"
            style={{
              backgroundColor: RICE_WHITE,
              color: WARM_CHARCOAL,
            }}
          >
            <ArrowIcon dir="next" />
          </button>
        </div>
      </div>
    </div>
  );
}
