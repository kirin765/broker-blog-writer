import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "매물글 — 중개사 네이버 블로그 글, 3분이면 나옵니다",
  description:
    "단지·지역 정보와 매물 정보를 넣으면 네이버 블로그에 바로 붙여넣을 수 있는 글이 나옵니다. 표시·광고 명시사항 자동 포함. 월 39,000원, 글 수 제한 없음.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
