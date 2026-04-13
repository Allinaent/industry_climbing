import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "高空先锋 - 专业工业攀爬服务",
  description: "专业工业攀爬服务团队，提供高空窗户清洁、建筑维护、外墙修缮等安全高效的攀爬服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
