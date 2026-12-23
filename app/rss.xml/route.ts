import { site, summaries } from "@/lib/posts";
export const dynamic = "force-static";
const esc = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export function GET() {
  const items = summaries()
    .filter((p) => !p.sample)
    .map((p) => {
      const url = site + "/posts/" + p.slug + "/";
      return (
        "<item><title>" +
        (p.sample ? "[예시] " : "") +
        esc(p.title) +
        "</title><link>" +
        url +
        "</link><guid>" +
        url +
        "</guid><pubDate>" +
        new Date(p.date).toUTCString() +
        "</pubDate><description>" +
        esc(p.description) +
        "</description></item>"
      );
    });
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>YONGJIN CHOI.</title><link>' +
      site +
      "/</link><description>최용진의 기술 기록</description>" +
      items.join("") +
      "</channel></rss>",
    { headers: { "Content-Type": "application/rss+xml" } },
  );
}
