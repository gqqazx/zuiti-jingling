"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LIBRARY_CATEGORY_ORDER,
  SCRIPT_LIBRARY_ITEMS,
  type LibraryCategoryId,
} from "@/lib/script-library-data";

export function ScriptLibrary() {
  const [category, setCategory] = useState<LibraryCategoryId>("work");
  const [flashId, setFlashId] = useState<string | null>(null);

  const filtered = useMemo(
    () => SCRIPT_LIBRARY_ITEMS.filter((x) => x.category === category),
    [category],
  );

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setFlashId(id);
      window.setTimeout(() => setFlashId(null), 900);
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(18);
      }
    } catch {
      window.alert("复制失败，请手动复制。");
    }
  };

  return (
    <div className="mx-auto max-w-[720px] px-[var(--space-4)] pb-[var(--space-16)] pt-[var(--space-8)] lg:px-[var(--space-8)]">
      <div className="mb-[var(--space-8)]">
        <h1 className="text-[22px] font-bold text-[color:var(--color-text-primary)]">
          话术库
        </h1>
        <p className="mt-[var(--space-2)] text-[14px] text-[color:var(--color-text-secondary)]">
          数据来自《模板话术库》免费版 20 条；点按卡片复制「直接」风格话术。
        </p>
      </div>

      <div
        className="flex flex-wrap gap-[var(--space-2)] border-b border-[color:var(--color-border)] pb-[var(--space-4)]"
        role="tablist"
        aria-label="场景分类"
      >
        {LIBRARY_CATEGORY_ORDER.map((c) => {
          const active = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(c.id)}
              className={`rounded-full px-[var(--space-4)] py-[var(--space-2)] text-[13px] font-semibold transition-colors ${
                active
                  ? "bg-[color:var(--color-primary)] text-white shadow-[var(--shadow-primary-light)]"
                  : "bg-[color:var(--color-bg-secondary)] text-[color:var(--color-text-secondary)] shadow-[var(--shadow-level-1)] hover:text-[color:var(--color-primary)]"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <ul className="mt-[var(--space-6)] flex flex-col gap-[var(--space-4)]">
        {filtered.map((item) => {
          const flash = flashId === item.id;
          return (
            <li key={item.id}>
              <motion.button
                type="button"
                layout
                onClick={() => handleCopy(item.id, item.copyText)}
                whileTap={{ scale: 0.99 }}
                style={
                  flash
                    ? { borderColor: "var(--palette-emotional)" }
                    : undefined
                }
                className={`w-full rounded-[var(--radius-xl)] border-2 border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] px-[var(--space-5)] py-[var(--space-4)] text-left shadow-[var(--shadow-level-1)] transition-[border-color,box-shadow] hover:border-[color:var(--color-primary)]/55 hover:shadow-[var(--shadow-level-2)]`}
              >
                <div className="flex items-start justify-between gap-[var(--space-3)]">
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-wide text-[color:var(--color-text-muted)]">
                      {item.sceneLabel}
                    </p>
                    <p className="mt-1 text-[16px] font-bold text-[color:var(--color-text-primary)]">
                      {item.subScene}
                    </p>
                    <p className="mt-[var(--space-3)] text-[14px] leading-relaxed text-[color:var(--color-text-secondary)]">
                      {item.copyText}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-[var(--space-3)] py-1 text-[12px] font-semibold ${
                      flash
                        ? "bg-amber-100 text-amber-800"
                        : "bg-[color:var(--color-neutral-100)] text-[color:var(--color-text-muted)]"
                    }`}
                  >
                    {flash ? "已复制" : "复制"}
                  </span>
                </div>
              </motion.button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
