import "@fontsource-variable/noto-sans-kr";
import "./globals.css";
import { Rss } from "lucide-react";
import { site } from "@/lib/posts";
import { Header } from "@/components/Archive";
export const metadata = {
  metadataBase: new URL(site),
  openGraph: {
    siteName: "최용진의 기술 노트",
    locale: "ko_KR",
    type: "website",
    images: ["/sky.webp"],
  },
  title: {
    default: "최용진의 기술 노트",
    template: "%s | 최용진의 기술 노트",
  },
  description:
    "인공지능, 정보보호, 웹 개발을 공부하고 서비스를 만들며 배운 것을 기록합니다.",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="alternate" type="application/rss+xml" href="/rss.xml" />
      </head>
      <body>
        <a className="skip" href="#main">
          본문 바로가기
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="flex justify-between">
          <span>© 2026 최용진의 기술 노트</span>
          <a className="flex items-center gap-2" href="/rss.xml">
            <Rss size={15} /> RSS
          </a>
        </footer>
      </body>
    </html>
  );
}
