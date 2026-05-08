"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const TW_MS = 50;

type Props = {
  text: string;
  styleHex: string;
};

/** 魔法书：横向裁剪展开；边框跟随风格色；正文逐字出现（50ms/字） */
export function MagicBookReply({ text, styleHex }: Props) {
  const openLatch = useRef(false);
  const [openDone, setOpenDone] = useState(false);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    openLatch.current = false;
    setOpenDone(false);
    setShown(0);
  }, [text]);

  useEffect(() => {
    if (!openDone || !text) return;
    setShown(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(Math.min(i, text.length));
      if (i >= text.length) window.clearInterval(id);
    }, TW_MS);
    return () => window.clearInterval(id);
  }, [openDone, text]);

  const handleOpenDone = useCallback(() => {
    if (openLatch.current) return;
    openLatch.current = true;
    setOpenDone(true);
  }, []);

  const slice = text.slice(0, shown);

  return (
    <motion.article
      layout
      initial={{ clipPath: "inset(0 50% 0 50%)", opacity: 0.85 }}
      animate={{ clipPath: "inset(0 0% 0 0%)", opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
      onAnimationComplete={handleOpenDone}
      className="max-h-[min(340px,50vh)] overflow-y-auto rounded-[var(--radius-xl)] bg-[color:var(--color-bg-secondary)] p-[var(--space-6)] shadow-[var(--shadow-level-2)]"
      style={{
        borderWidth: 2,
        borderStyle: "solid",
        borderColor: styleHex,
        scrollbarWidth: "thin",
      }}
    >
      <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-[color:var(--color-text-primary)]">
        {slice}
        {openDone && shown < text.length ? (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.48 }}
            className="inline-block h-[1em] w-px bg-[color:var(--color-text-primary)] align-middle"
            aria-hidden
          />
        ) : null}
      </p>
    </motion.article>
  );
}
