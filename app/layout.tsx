import "@fontsource-variable/noto-sans-kr";
import "./globals.css";
import { Rss } from "lucide-react";
import { site } from "@/lib/posts";
import { Header } from "@/components/Archive";
export const metadata = {
  metadataBase: new URL(site),
  openGraph: {
    siteName: "YONGJIN CHOI.",
    locale: "ko_KR",
    type: "website",
    images: ["/sky.webp"],
  },
  title: {
    default: "YONGJIN CHOI. — 최용진의 기술 블로그",
    template: "%s | YONGJIN CHOI.",
  },
  description: "최용진의 AI, 정보보안, 엔지니어링 탐구와 프로젝트 기록",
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
          <span>© 2026 YONGJIN CHOI.</span>
          <a className="flex items-center gap-2" href="/rss.xml">
            <Rss size={15} /> RSS
          </a>
        </footer>
      </body>
    </html>
  );
}
