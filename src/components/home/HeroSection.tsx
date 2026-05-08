"use client";

import { motion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { Fireflies } from "./Fireflies";
import { REPLY_STYLES, STYLE_HEX } from "./constants";
import type { ReplyStyleId } from "@/types/style";

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.085, delayChildren: 0.06 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.4, 0, 0.2, 1] as const },
  },
};

type Ripple = { id: number; x: number; y: number };

export function HeroSection() {
  const [focus, setFocus] = useState(false);
  const [value, setValue] = useState("");
  const [styleId, setStyleId] = useState<ReplyStyleId>("emotional");
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const btnRef = useRef<HTMLButtonElement>(null);

  const addRipple = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const id = Date.now();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setRipples((prev) => [...prev, { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((p) => p.id !== id));
    }, 540);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // AI 暂未接入：仅占位
  };

  return (
    <section
      className="relative min-h-[calc(100vh-60px)] px-[var(--space-4)] pb-[var(--space-12)] lg:px-[var(--space-8)]"
      style={{
        background: `radial-gradient(ellipse at 50% 40%, rgba(181,131,141,0.08) 0%, transparent 70%), var(--color-bg-primary)`,
      }}
    >
      <motion.div
        className="relative z-[1] mx-auto max-w-[1200px] pb-[var(--space-8)]"
        variants={heroContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col pt-[var(--space-8)] lg:pt-[var(--space-12)]">
          <motion.div variants={heroItem} className="mb-[var(--space-4)]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] px-[var(--space-4)] py-[var(--space-2)] text-[13px] font-medium text-[color:var(--color-text-secondary)] shadow-[var(--shadow-level-1)]">
              ✦ 免费使用·无需注册·打开即用
            </span>
          </motion.div>

          <motion.div variants={heroItem} className="space-y-[var(--space-3)]">
            <h1 className="text-[clamp(1.75rem,4vw,2rem)] font-bold leading-tight text-[color:var(--color-text-primary)]">
              帮你说不出的话
              <br />
              <span className="text-[color:var(--color-primary)]">
                帮你怼不敢怼的人
              </span>
            </h1>
            <p className="max-w-xl text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">
              把让你憋屈的原话贴进来，选好语气，嘴替精灵帮你生成可直接发送的回复——体面回击、温柔拒绝或硬核表态，随你选。
            </p>
          </motion.div>

          <motion.div variants={heroItem} className="mt-8">
            <p className="mb-[var(--space-2)] text-[13px] font-medium text-[color:var(--color-text-muted)]">
              选择出气风格
            </p>
            <div className="flex flex-wrap gap-[var(--space-2)]">
              {REPLY_STYLES.map((s) => {
                const selected = styleId === s.id;
                const hex = STYLE_HEX[s.id];
                return (
                  <motion.button
                    key={s.id}
                    type="button"
                    aria-pressed={selected}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 22,
                    }}
                    onClick={() => setStyleId(s.id)}
                    title={s.label}
                    className={`rounded-full border-2 px-[var(--space-4)] py-[var(--space-2)] text-[14px] font-semibold transition-[border-color,background-color,color]`}
                    style={
                      selected
                        ? {
                            borderColor: hex,
                            backgroundColor: `color-mix(in srgb, ${hex} 8%, white)`,
                            color: hex,
                          }
                        : {
                            borderColor: "var(--color-border)",
                            backgroundColor: "#ffffff",
                            color: "var(--color-text-secondary)",
                          }
                    }
                  >
                    {s.label}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            variants={heroItem}
            className="mt-6 flex flex-col"
            onSubmit={handleSubmit}
          >
            <div className="relative rounded-[16px]">
              <Fireflies active={focus} />
              <textarea
                value={value}
                onChange={(e) => setValue(e.target.value.slice(0, 500))}
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(false)}
                placeholder="粘贴对方说的话..."
                rows={5}
                className="relative z-[1] min-h-[120px] w-full resize-none rounded-[16px] border-2 border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] p-[var(--space-4)] pb-9 text-[16px] leading-relaxed text-[color:var(--color-text-primary)] shadow-[0_2px_8px_rgba(0,0,0,0.05)] outline-none transition-[border-color,box-shadow] placeholder:text-[color:var(--color-text-placeholder)] focus:border-[color:var(--color-primary)] focus:shadow-[var(--shadow-level-2)]"
              />
              <span
                className="pointer-events-none absolute right-[var(--space-4)] bottom-3 z-[2] text-[12px] text-[color:var(--color-text-muted)]"
                aria-live="polite"
              >
                {value.length}/500
              </span>
            </div>

            <div className="mt-4 flex justify-center">
              <div
                className="flex h-[100px] w-[100px] flex-col items-center justify-center rounded-[var(--radius-md)] border-2 border-dashed border-[color:var(--color-border)] bg-white text-center shadow-[var(--shadow-level-1)]"
                aria-label="嘟嘟角色占位"
              >
                <span className="text-[11px] font-medium leading-tight text-[color:var(--color-text-muted)]">
                  嘟嘟的家
                </span>
                <span className="mt-0.5 px-1.5 text-[9px] leading-snug text-[color:var(--color-text-placeholder)]">
                  动画占位
                </span>
              </div>
            </div>

            <div className="relative mt-4">
              <button
                ref={btnRef}
                type="submit"
                onClick={addRipple}
                className="relative h-12 w-full overflow-hidden rounded-[12px] bg-[color:var(--color-primary)] text-[16px] font-semibold text-white shadow-[var(--shadow-primary-medium)] transition-[background-color,transform,box-shadow] hover:bg-[color:var(--color-primary-light)] hover:shadow-[var(--shadow-primary-heavy)] hover:-translate-y-px active:scale-[0.98] active:bg-[color:var(--color-primary-dark)]"
              >
                {ripples.map((rp) => (
                  <span
                    key={rp.id}
                    className="pointer-events-none absolute h-4 w-4 rounded-full bg-[radial-gradient(circle,rgba(255,245,240,0.95)_0%,rgba(181,131,141,0.45)_38%,transparent_72%)] animate-[magic-ripple_520ms_ease-out_forwards]"
                    style={{ left: rp.x, top: rp.y }}
                  />
                ))}
                帮我怼
              </button>
            </div>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}
