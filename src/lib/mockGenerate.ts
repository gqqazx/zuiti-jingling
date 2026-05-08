import type { ReplyStyleId } from "@/types/style";

/** Mock：占位代替真实 AI，随机延迟模拟请求 */
export function mockGenerateReply(
  styleId: ReplyStyleId,
  userInput: string,
): Promise<string> {
  const trimmed = userInput.trim();
  const delayMs = 850 + Math.floor(Math.random() * 550);

  const bodies: Record<ReplyStyleId, string> = {
    aggressive: "这件事我不会再让步，请你适可而止。",
    sarcastic: "哇，您这话说得太漂亮了，我都舍不得打断～",
    emotional:
      "我明白你想表达的意思，不过用这种语气我会比较难接住，我们换个说法好吗？",
    tactful: "我可能想得比较多，但还是想把界限说清楚，这样对彼此都轻松些～",
    direct: "不行。我就这样定了。",
  };

  const preview =
    trimmed.length > 0
      ? `「${trimmed.slice(0, 56)}${trimmed.length > 56 ? "…" : ""}」`
      : "（空输入占位）";

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(
        `${bodies[styleId]}\n\n—— Mock 生成 · 未接 AI · 原文摘录 ${preview}`,
      );
    }, delayMs);
  });
}
