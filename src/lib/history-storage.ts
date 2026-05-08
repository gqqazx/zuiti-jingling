import type { ReplyStyleId } from "@/types/style";
import { STORAGE_GENERATE_HISTORY } from "@/lib/storage-keys";

export type HistoryEntry = {
  id: string;
  input: string;
  reply: string;
  style: ReplyStyleId;
  /** ISO 8601 */
  date: string;
};

const MAX_ITEMS = 30;
const TTL_MS = 7 * 24 * 60 * 60 * 1000;

function safeParse(raw: string | null): HistoryEntry[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw) as unknown;
    if (!Array.isArray(data)) return [];
    return data.filter(
      (x): x is HistoryEntry =>
        typeof x === "object" &&
        x !== null &&
        typeof (x as HistoryEntry).id === "string" &&
        typeof (x as HistoryEntry).input === "string" &&
        typeof (x as HistoryEntry).reply === "string" &&
        typeof (x as HistoryEntry).style === "string" &&
        typeof (x as HistoryEntry).date === "string",
    );
  } catch {
    return [];
  }
}

function prune(entries: HistoryEntry[]): HistoryEntry[] {
  const now = Date.now();
  const fresh = entries.filter((e) => {
    const t = new Date(e.date).getTime();
    return !Number.isNaN(t) && now - t <= TTL_MS;
  });
  return fresh.slice(0, MAX_ITEMS);
}

function persist(entries: HistoryEntry[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_GENERATE_HISTORY, JSON.stringify(entries));
  } catch {
    /* ignore quota */
  }
}

/** 读取并做一次 TTL + 条数整理，若有变动则写回 */
export function loadHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  const parsed = safeParse(localStorage.getItem(STORAGE_GENERATE_HISTORY));
  const normalized = prune(parsed);
  if (normalized.length !== parsed.length) {
    persist(normalized);
  }
  return normalized;
}

export function appendHistory(entry: {
  input: string;
  reply: string;
  style: ReplyStyleId;
}): HistoryEntry {
  const list = loadHistory();
  const item: HistoryEntry = {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    date: new Date().toISOString(),
    ...entry,
  };
  persist([item, ...list].slice(0, MAX_ITEMS));
  return item;
}

export function deleteHistoryEntry(id: string): void {
  const next = loadHistory().filter((e) => e.id !== id);
  persist(next);
}

export function clearAllHistory(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_GENERATE_HISTORY);
  } catch {
    /* ignore */
  }
}

export function summarizeInput(text: string, maxLen = 52): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= maxLen) return t;
  return `${t.slice(0, maxLen)}…`;
}
