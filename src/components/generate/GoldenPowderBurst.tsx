"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type Props = {
  /** 每次复制成功 +1，用于重新触发粒子 */
  trigger: number;
};

/** 金色粉末扩散（按钮附近短时粒子动画） */
export function GoldenPowderBurst({ trigger }: Props) {
  const particles = useMemo(() => {
    if (trigger === 0) return [];
    return Array.from({ length: 42 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.35;
      const dist = 36 + Math.random() * 72;
      return {
        id: `${trigger}-${i}`,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist * -1.1 + Math.random() * 12,
        size: 2 + Math.floor(Math.random() * 3),
        delay: Math.random() * 0.06,
      };
    });
  }, [trigger]);

  if (trigger === 0) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
      aria-hidden
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#fbbf24] shadow-[0_0_6px_rgba(251,191,36,0.85)]"
          style={{ width: p.size, height: p.size }}
          initial={{ opacity: 0.95, scale: 1, x: 0, y: 0 }}
          animate={{
            opacity: 0,
            scale: 0.15,
            x: p.x,
            y: p.y,
          }}
          transition={{
            duration: 1.05,
            delay: p.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </div>
  );
}
