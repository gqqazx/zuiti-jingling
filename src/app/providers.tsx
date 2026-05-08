"use client";

import { UiThemeProvider } from "@/components/theme/UiThemeProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <UiThemeProvider>{children}</UiThemeProvider>;
}
