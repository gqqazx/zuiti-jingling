"use client";

import { motion } from "framer-motion";

type Props = {
  active: boolean;
};

/** 聚焦输入框时显示萤火虫光点（文档：浅色半透明、轻柔漂浮） */
export function Fireflies({ active }: Props) {
  if (!active) return null;

  const dots = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    left: `${8 + (i % 5) * 18}%`,
    top: `${12 + (i % 3) * 22}%`,
    delay: i * 0.35,
  }));

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      aria-hidden
    >
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="absolute h-1 w-1 rounded-full bg-[rgba(255,230,180,0.85)] shadow-[0_0_6px_2px_rgba(255,200,100,0.45)]"
          style={{ left: d.left, top: d.top }}
          initial={{ opacity: 0.35 }}
          animate={{
            opacity: [0.35, 0.85, 0.45, 0.75, 0.35],
            x: [0, 10, -6, 14, 0],
            y: [0, -14, -22, -10, 0],
            scale: [1, 1.15, 0.9, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: d.delay,
          }}
        />
      ))}
    </div>
  );
}
