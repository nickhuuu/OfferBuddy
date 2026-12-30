import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import { DEMO_MODE, withBase } from "@/lib/demo";
import "./globals.css";

export const metadata: Metadata = {
  title: DEMO_MODE ? "OfferBuddy · Interview Practice" : "OfferBuddy · AI 技术面训练",
  description: DEMO_MODE ? "Review interview feedback and practice saved questions." : "用自己的简历练技术面。OfferBuddy 提供项目追问、在线编程判题和逐题复盘。",
  icons: { icon: { url: withBase("/offerbuddy.svg"), type: "image/svg+xml" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="zh-CN"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
