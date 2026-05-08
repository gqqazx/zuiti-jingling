export type ReplyStyleId =
  | "aggressive"
  | "sarcastic"
  | "emotional"
  | "tactful"
  | "direct";

export interface ReplyStyleOption {
  id: ReplyStyleId;
  label: string;
  emoji: string;
  /** Tailwind theme color key suffix e.g. aggressive → text-aggressive */
  colorToken: ReplyStyleId;
}
