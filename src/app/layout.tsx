import type { Metadata } from "next";
import Script from "next/script";
import { Providers } from "@/app/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "嘴替精灵 — 帮你说不出的话",
  description:
    "免费使用、无需注册：粘贴对方的话，选择语气，生成可直接发送的得体回复。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <Script id="zuiti-ui-theme-init" strategy="beforeInteractive">
          {`(function(){try{var k='zuiti_theme_preference';var p='zuiti_user_plan';var t=localStorage.getItem(k)||'chat';var pro=localStorage.getItem(p)==='pro';if(!pro&&(t==='sticky'||t==='mail'))t='chat';if(t!=='chat'&&t!=='sticky'&&t!=='mail')t='chat';document.documentElement.setAttribute('data-ui-theme',t);}catch(e){document.documentElement.setAttribute('data-ui-theme','chat');}})();`}
        </Script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
