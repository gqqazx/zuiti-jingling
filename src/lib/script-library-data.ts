/**
 * 免费版模板话术 — 文案摘自 docs/模板话术库.md（第二节基础模板库）。
 * 点击卡片一键复制 `copyText`（对应各模板 JSON 中的「direct」风格话术）。
 */

export type LibraryCategoryId =
  | "work"
  | "love"
  | "family"
  | "social"
  | "rights";

export interface ScriptLibraryItem {
  id: string;
  category: LibraryCategoryId;
  /** 与文档一致的中文场景名 */
  sceneLabel: string;
  subScene: string;
  copyText: string;
}

export const LIBRARY_CATEGORY_ORDER: {
  id: LibraryCategoryId;
  label: string;
}[] = [
  { id: "work", label: "职场场景" },
  { id: "love", label: "恋爱场景" },
  { id: "family", label: "家庭场景" },
  { id: "social", label: "社交场景" },
  { id: "rights", label: "维权场景" },
];

export const SCRIPT_LIBRARY_ITEMS: ScriptLibraryItem[] = [
  {
    id: "WORK_001",
    category: "work",
    sceneLabel: "职场场景",
    subScene: "领导画饼",
    copyText: "所以具体什么时候兑现？给个时间表呗。",
  },
  {
    id: "WORK_002",
    category: "work",
    sceneLabel: "职场场景",
    subScene: "同事甩锅",
    copyText: "聊天记录要不要调出来对一下？",
  },
  {
    id: "WORK_003",
    category: "work",
    sceneLabel: "职场场景",
    subScene: "甲方无理要求",
    copyText: "这个需求需要额外费用和时间，合同外的要求另算。",
  },
  {
    id: "WORK_004",
    category: "work",
    sceneLabel: "职场场景",
    subScene: "被要求加班",
    copyText: "可以，请问加班费怎么算？调休也行。",
  },
  {
    id: "LOVE_001",
    category: "love",
    sceneLabel: "恋爱场景",
    subScene: "伴侣冷暴力",
    copyText: "有话直说，这样冷着我很难受。",
  },
  {
    id: "LOVE_002",
    category: "love",
    sceneLabel: "恋爱场景",
    subScene: "前任纠缠",
    copyText: "我不想和你联系了，请不要再来打扰我。",
  },
  {
    id: "LOVE_003",
    category: "love",
    sceneLabel: "恋爱场景",
    subScene: "对方不回消息",
    copyText:
      "你这样不回我感觉很不好受，下次能不能说一声在忙？",
  },
  {
    id: "LOVE_004",
    category: "love",
    sceneLabel: "恋爱场景",
    subScene: "被PUA",
    copyText: "别拿我和别人比，你可以选择别人。",
  },
  {
    id: "FAMILY_001",
    category: "family",
    sceneLabel: "家庭场景",
    subScene: "婆媳矛盾",
    copyText: "妈，这个决定我和老公自己做，您不用管。",
  },
  {
    id: "FAMILY_002",
    category: "family",
    sceneLabel: "家庭场景",
    subScene: "父母催婚",
    copyText: "再催我就不回家过年了。",
  },
  {
    id: "FAMILY_003",
    category: "family",
    sceneLabel: "家庭场景",
    subScene: "亲戚指手画脚",
    copyText: "这是我的事，您就别操心了。",
  },
  {
    id: "FAMILY_004",
    category: "family",
    sceneLabel: "家庭场景",
    subScene: "被逼相亲",
    copyText:
      "我不想相亲，如果你们非要逼我，我去了也是浪费时间。",
  },
  {
    id: "SOCIAL_001",
    category: "social",
    sceneLabel: "社交场景",
    subScene: "被阴阳",
    copyText: "有话直说，别拐弯抹角的。",
  },
  {
    id: "SOCIAL_002",
    category: "social",
    sceneLabel: "社交场景",
    subScene: "被借钱",
    copyText: "不好意思，我不借。",
  },
  {
    id: "SOCIAL_003",
    category: "social",
    sceneLabel: "社交场景",
    subScene: "被当众嘲讽",
    copyText: "你这样说别人礼貌吗？",
  },
  {
    id: "SOCIAL_004",
    category: "social",
    sceneLabel: "社交场景",
    subScene: "朋友圈被杠",
    copyText: "你可以不理解，但请尊重。",
  },
  {
    id: "RIGHTS_001",
    category: "rights",
    sceneLabel: "维权场景",
    subScene: "商家不退款",
    copyText: "7天无理由退货是法定权益，请尽快处理退款。",
  },
  {
    id: "RIGHTS_002",
    category: "rights",
    sceneLabel: "维权场景",
    subScene: "快递丢件",
    copyText:
      "按邮政法规定，未保价快件按运费的3-5倍赔偿，请处理。",
  },
  {
    id: "RIGHTS_003",
    category: "rights",
    sceneLabel: "维权场景",
    subScene: "二手交易被骗",
    copyText: "申请客服介入，保留证据，等处理结果。",
  },
  {
    id: "RIGHTS_004",
    category: "rights",
    sceneLabel: "维权场景",
    subScene: "租房押金不退",
    copyText: "不退押金我就打12345投诉，再见直接起诉。",
  },
];
