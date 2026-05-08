import type { ReplyStyleId, ReplyStyleOption } from "@/types/style";

export const REPLY_STYLES: ReplyStyleOption[] = [
  { id: "aggressive", label: "硬刚", emoji: "😤", colorToken: "aggressive" },
  { id: "sarcastic", label: "阴阳", emoji: "😏", colorToken: "sarcastic" },
  { id: "emotional", label: "高情商", emoji: "🧠", colorToken: "emotional" },
  { id: "tactful", label: "委婉", emoji: "🌸", colorToken: "tactful" },
  { id: "direct", label: "直接", emoji: "👆", colorToken: "direct" },
];

export type UiThemeId = "chat" | "sticky" | "mail";

/** 英雄区 / 展示区共用的风格十六进制色值 */
export const STYLE_HEX: Record<ReplyStyleId, string> = {
  aggressive: "#EF4444",
  sarcastic: "#8B5CF6",
  emotional: "#F59E0B",
  tactful: "#EC4899",
  direct: "#3B82F6",
};

/** 首页五种风格：标题条文案 + 对话气泡示例 */
export const STYLE_BUBBLE_DEMOS: Array<
  ReplyStyleOption & {
    tagline: string;
    theirLine: string;
    elfLine: string;
  }
> = [
  {
    ...REPLY_STYLES[0],
    tagline: "不回避冲突，立场鲜明",
    theirLine: "你能不能加个班？",
    elfLine: "不能。下班时间是底线，不是可以商量的选项。",
  },
  {
    ...REPLY_STYLES[1],
    tagline: "讽刺得体面，让对方听懂又撕不破脸",
    theirLine: "你这水平也能进来？",
    elfLine: "谢谢夸奖，毕竟咱们公司门槛确实不低～",
  },
  {
    ...REPLY_STYLES[2],
    tagline: "兼顾关系与边界，意思清楚但语气柔和",
    theirLine: "这个项目你周末跟进一下",
    elfLine:
      "我理解项目紧急，不过周末已有安排，周一早上第一时间处理可以吗？",
  },
  {
    ...REPLY_STYLES[3],
    tagline: "给对方台阶，减少对抗感",
    theirLine: "你工资多少啊？",
    elfLine: "刚好够花啦，谢谢关心～",
  },
  {
    ...REPLY_STYLES[4],
    tagline: "短句直给，不再拉扯",
    theirLine: "你就不能改一下吗？",
    elfLine: "不改。这个方案我确认过了。",
  },
];

export type FlowStep = {
  step: number;
  title: string;
  body: string;
};

/** 三步出气流程（文案可依 PRD 微调） */
export const FLOW_STEPS: FlowStep[] = [
  {
    step: 1,
    title: "贴原文",
    body: "把让你憋屈的那句话粘进来，支持截图里的文字或对话摘录。",
  },
  {
    step: 2,
    title: "选语气",
    body: "五种风格一键切换，默认高情商；选对场合比措辞更重要。",
  },
  {
    step: 3,
    title: "复制怼回去",
    body: "生成可直接发送的回复，体面回击也能一步到位（占位：接口后续接入）。",
  },
];
