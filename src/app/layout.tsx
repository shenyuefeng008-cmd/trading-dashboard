import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A股情绪交易驾驶舱",
  description: "Real-time A-share sentiment trading dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="font-mono antialiased">{children}</body>
    </html>
  );
}
