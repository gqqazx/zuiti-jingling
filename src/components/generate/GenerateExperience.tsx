"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fireflies } from "@/components/home/Fireflies";
import { REPLY_STYLES, STYLE_HEX } from "@/components/home/constants";
import { GoldenPowderBurst } from "@/components/generate/GoldenPowderBurst";
import { MagicBookReply } from "@/components/generate/MagicBookReply";
import { appendHistory } from "@/lib/history-storage";
import { mockGenerateReply } from "@/lib/mockGenerate";
import type { ReplyStyleId } from "@/types/style";

const STYLE_PARAM_IDS = new Set(REPLY_STYLES.map((s) => s.id));

type Ripple = { id: number; x: number; y: number };

export function GenerateExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [focus, setFocus] = useState(false);
  const [input, setInput] = useState("");
  const [styleId, setStyleId] = useState<ReplyStyleId>("emotional");
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [copiedLabel, setCopiedLabel] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);

  const btnRef = useRef<HTMLButtonElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const qi = searchParams.get("input");
    const qs = searchParams.get("style");
    if (qi === null && qs === null) return;
    if (qi !== null && qi !== "") setInput(qi);
    if (qs && STYLE_PARAM_IDS.has(qs as ReplyStyleId)) {
      setStyleId(qs as ReplyStyleId);
    }
    router.replace("/generate", { scroll: false });
  }, [searchParams, router]);

  const bumpRipple = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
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

  const syncHeight = () => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 120), 320)}px`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const t = input.trim();
    if (!t || loading) return;
    setLoading(true);
    setReply(null);
    setCopiedLabel(false);
    try {
      const text = await mockGenerateReply(styleId, t);
      setReply(text);
      appendHistory({ input: t, reply: text, style: styleId });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!reply) return;
    try {
      await navigator.clipboard.writeText(reply);
      setCopiedLabel(true);
      setBurstTrigger((n) => n + 1);
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(26);
      }
      window.setTimeout(() => setCopiedLabel(false), 2200);
    } catch {
      window.alert("复制失败，请手动长按选择文本复制。");
    }
  };

  const changeStyleRetry = () => {
    if (!input.trim() || loading) return;
    void (async () => {
      setLoading(true);
      setReply(null);
      setCopiedLabel(false);
      try {
        const text = await mockGenerateReply(styleId, input);
        setReply(text);
        appendHistory({ input: input.trim(), reply: text, style: styleId });
      } finally {
        setLoading(false);
      }
    })();
  };

  const tryAnother = () => {
    setReply(null);
    setInput("");
    setCopiedLabel(false);
    window.requestAnimationFrame(syncHeight);
  };

  const hex = STYLE_HEX[styleId];

  return (
    <div className="mx-auto max-w-[640px] px-[var(--space-4)] pb-[var(--space-16)] pt-[var(--space-8)] lg:px-[var(--space-8)]">
      <div className="mb-[var(--space-8)]">
        <h1 className="text-[22px] font-bold text-[color:var(--color-text-primary)]">
          对话生成
        </h1>
        <p className="mt-[var(--space-2)] text-[14px] text-[color:var(--color-text-secondary)]">
          粘贴对方的话，选好语气后生成回复（当前为 Mock，未接 AI）。
        </p>
      </div>

      <form className="flex flex-col gap-[var(--space-5)]" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="gen-input"
            className="mb-[var(--space-2)] block text-[13px] font-medium text-[color:var(--color-text-muted)]"
          >
            对方说的话
          </label>
          <div className="relative rounded-[16px]">
            <Fireflies active={focus} />
            <textarea
              ref={taRef}
              id="gen-input"
              value={input}
              maxLength={500}
              rows={4}
              onChange={(e) => {
                setInput(e.target.value);
                window.requestAnimationFrame(syncHeight);
              }}
              onFocus={() => setFocus(true)}
              onBlur={() => setFocus(false)}
              placeholder="粘贴对方说的话..."
              className="relative z-[1] min-h-[120px] w-full resize-none rounded-[16px] border-2 border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] p-[var(--space-4)] pb-9 text-[15px] leading-relaxed text-[color:var(--color-text-primary)] shadow-[0_2px_8px_rgba(0,0,0,0.05)] outline-none transition-[border-color,box-shadow] placeholder:text-[color:var(--color-text-placeholder)] focus:border-[color:var(--color-primary)] focus:shadow-[var(--shadow-level-2)]"
            />
            <span className="pointer-events-none absolute right-[var(--space-4)] bottom-3 z-[2] text-[12px] text-[color:var(--color-text-muted)]">
              {input.length}/500
            </span>
          </div>
        </div>

        <div>
          <p className="mb-[var(--space-2)] text-[13px] font-medium text-[color:var(--color-text-muted)]">
            出气风格
          </p>
          <div className="flex flex-wrap gap-[var(--space-2)]">
            {REPLY_STYLES.map((s) => {
              const selected = styleId === s.id;
              const h = STYLE_HEX[s.id];
              return (
                <motion.button
                  key={s.id}
                  type="button"
                  aria-pressed={selected}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  onClick={() => setStyleId(s.id)}
                  className="rounded-full border-2 px-[var(--space-4)] py-[var(--space-2)] text-[14px] font-semibold transition-[border-color,background-color,color]"
                  style={
                    selected
                      ? {
                          borderColor: h,
                          backgroundColor: `color-mix(in srgb, ${h} 8%, white)`,
                          color: h,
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
        </div>

        <div className="relative">
          <button
            ref={btnRef}
            type="submit"
            disabled={loading || !input.trim()}
            onClick={bumpRipple}
            className="relative h-12 w-full overflow-hidden rounded-[12px] bg-[color:var(--color-primary)] text-[16px] font-semibold text-white shadow-[var(--shadow-primary-medium)] transition-[background-color,transform,opacity] hover:bg-[color:var(--color-primary-light)] hover:shadow-[var(--shadow-primary-heavy)] hover:-translate-y-px disabled:cursor-not-allowed disabled:bg-[color:var(--color-text-muted)] disabled:shadow-none disabled:hover:translate-y-0 active:scale-[0.98]"
          >
            {ripples.map((rp) => (
              <span
                key={rp.id}
                className="pointer-events-none absolute h-4 w-4 rounded-full bg-[radial-gradient(circle,rgba(255,245,240,0.95)_0%,rgba(181,131,141,0.45)_38%,transparent_72%)] animate-[magic-ripple_520ms_ease-out_forwards]"
                style={{ left: rp.x, top: rp.y }}
              />
            ))}
            {loading ? "生成中…" : "帮我怼"}
          </button>
        </div>
      </form>

      {reply ? (
        <section className="mt-[var(--space-10)] space-y-[var(--space-5)]">
          <h2 className="text-[15px] font-bold text-[color:var(--color-text-primary)]">
            生成结果
          </h2>
          <MagicBookReply text={reply} styleHex={hex} />

          <div className="relative">
            <GoldenPowderBurst trigger={burstTrigger} />
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleCopy}
              className="relative z-[1] flex h-14 w-full items-center justify-center rounded-[12px] bg-[color:var(--color-primary)] text-[17px] font-semibold text-white shadow-[var(--shadow-primary-heavy)] transition-colors hover:bg-[color:var(--color-primary-light)]"
            >
              {copiedLabel ? "已复制✓" : "复制回复"}
            </motion.button>
          </div>

          <div className="flex flex-wrap gap-[var(--space-3)]">
            <button
              type="button"
              onClick={changeStyleRetry}
              disabled={loading || !input.trim()}
              className="flex-1 rounded-[var(--radius-lg)] border-2 border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] py-[var(--space-3)] text-[14px] font-semibold text-[color:var(--color-text-primary)] transition-colors hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50 min-[420px]:flex-none min-[420px]:px-8"
            >
              换个风格
            </button>
            <button
              type="button"
              onClick={tryAnother}
              className="flex-1 rounded-[var(--radius-lg)] border-2 border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] py-[var(--space-3)] text-[14px] font-semibold text-[color:var(--color-text-primary)] transition-colors hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)] min-[420px]:flex-none min-[420px]:px-8"
            >
              再来一句
            </button>
          </div>
        </section>
      ) : null}

      <section className="mt-[var(--space-12)] rounded-[var(--radius-xl)] border border-dashed border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)]/70 p-[var(--space-5)] text-[13px] leading-relaxed text-[color:var(--color-text-secondary)]">
        <p className="font-semibold text-[color:var(--color-text-primary)]">
          占位 · 后续接入
        </p>
        <ul className="mt-[var(--space-3)] list-inside list-disc space-y-1">
          <li>AI 接口（通义等）与三层模板架构</li>
          <li>嘟嘟角色动画（Lottie）</li>
          <li>Pro 兑换码与额度（服务端校验）</li>
          <li>历史云端同步与多端登录</li>
        </ul>
        <p className="mt-[var(--space-4)]">
          生成记录已写入本地，可到{" "}
          <Link
            href="/history"
            className="font-medium text-[color:var(--color-primary)] underline-offset-2 hover:underline"
          >
            历史记录
          </Link>
          复盘；也可逛逛{" "}
          <Link
            href="/library"
            className="font-medium text-[color:var(--color-primary)] underline-offset-2 hover:underline"
          >
            话术库
          </Link>
          一键复制现成金句。
        </p>
      </section>

      <div className="mx-auto mt-[var(--space-10)] flex h-[100px] w-[100px] flex-col items-center justify-center rounded-[var(--radius-md)] border-2 border-dashed border-[color:var(--color-border)] bg-white/90 text-center text-[11px] text-[color:var(--color-text-muted)] shadow-[var(--shadow-level-1)]">
        <span>嘟嘟占位</span>
      </div>
    </div>
  );
}
