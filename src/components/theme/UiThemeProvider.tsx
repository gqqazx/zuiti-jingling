"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { UiThemeId } from "@/components/home/constants";
import {
  STORAGE_THEME_PREFERENCE,
  STORAGE_USER_PLAN,
} from "@/lib/storage-keys";

type AnimPhase = "idle" | "out" | "in";

function readIsPro(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(STORAGE_USER_PLAN) === "pro";
  } catch {
    return false;
  }
}

function coerceThemeForPlan(theme: UiThemeId, pro: boolean): UiThemeId {
  if (!pro && (theme === "sticky" || theme === "mail")) return "chat";
  return theme;
}

function readStoredTheme(): UiThemeId {
  if (typeof window === "undefined") return "chat";
  try {
    const raw = localStorage.getItem(STORAGE_THEME_PREFERENCE);
    if (raw === "chat" || raw === "sticky" || raw === "mail") return raw;
  } catch {
    /* ignore */
  }
  return "chat";
}

export type UiThemeContextValue = {
  theme: UiThemeId;
  isPro: boolean;
  animPhase: AnimPhase;
  proHint: string | null;
  /** 导航栏等处：处理 Pro 拦截 + 转场 */
  requestTheme: (next: UiThemeId) => void;
  refreshPlan: () => void;
};

const UiThemeContext = createContext<UiThemeContextValue | null>(null);

export function useUiTheme(): UiThemeContextValue {
  const ctx = useContext(UiThemeContext);
  if (!ctx) {
    throw new Error("useUiTheme must be used within UiThemeProvider");
  }
  return ctx;
}

export function UiThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<UiThemeId>("chat");
  const [mounted, setMounted] = useState(false);
  const [animPhase, setAnimPhase] = useState<AnimPhase>("idle");
  const [proHint, setProHint] = useState<string | null>(null);
  const [isPro, setIsPro] = useState(false);
  const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const pro = readIsPro();
    setIsPro(pro);
    const stored = readStoredTheme();
    setTheme(coerceThemeForPlan(stored, pro));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || typeof document === "undefined") return;
    document.documentElement.setAttribute("data-ui-theme", theme);
    try {
      localStorage.setItem(STORAGE_THEME_PREFERENCE, theme);
    } catch {
      /* ignore */
    }
  }, [theme, mounted]);

  useEffect(() => {
    return () => {
      if (hintTimer.current) clearTimeout(hintTimer.current);
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    };
  }, []);

  const showProHint = useCallback((message: string) => {
    if (hintTimer.current) clearTimeout(hintTimer.current);
    setProHint(message);
    hintTimer.current = setTimeout(() => {
      setProHint(null);
      hintTimer.current = null;
    }, 4200);
  }, []);

  const applyTheme = useCallback((next: UiThemeId) => {
    const pro = readIsPro();
    setIsPro(pro);
    setTheme(coerceThemeForPlan(next, pro));
  }, []);

  const requestTheme = useCallback(
    (next: UiThemeId) => {
      const pro = readIsPro();
      setIsPro(pro);
      if ((next === "sticky" || next === "mail") && !pro) {
        showProHint(
          next === "sticky"
            ? "便签云朵主题为 Pro 专享，升级后即可解锁～"
            : "纸飞机信封主题为 Pro 专享，升级后即可解锁～",
        );
        return;
      }

      if (next === theme) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced || typeof window === "undefined") {
        applyTheme(next);
        return;
      }

      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
        transitionTimer.current = null;
      }

      setAnimPhase("out");
      transitionTimer.current = setTimeout(() => {
        applyTheme(next);
        setAnimPhase("in");
        transitionTimer.current = setTimeout(() => {
          setAnimPhase("idle");
          transitionTimer.current = null;
        }, 500);
      }, 500);
    },
    [theme, applyTheme, showProHint],
  );

  const refreshPlan = useCallback(() => {
    const pro = readIsPro();
    setIsPro(pro);
    setTheme((t) => coerceThemeForPlan(t, pro));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isPro,
      animPhase,
      proHint,
      requestTheme,
      refreshPlan,
    }),
    [theme, isPro, animPhase, proHint, requestTheme, refreshPlan],
  );

  const wrapperClass =
    animPhase === "out"
      ? "theme-transition-out"
      : animPhase === "in"
        ? "theme-transition-in"
        : "";

  return (
    <UiThemeContext.Provider value={value}>
      <div className={`flex min-h-full flex-1 flex-col ${wrapperClass}`}>
        {children}
      </div>
    </UiThemeContext.Provider>
  );
}
