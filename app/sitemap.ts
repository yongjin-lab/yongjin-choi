import { site, summaries } from "@/lib/posts";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "",
    "posts/",
    "projects/",
    "about/",
    ...summaries().map((p) => "posts/" + p.slug + "/"),
  ].map((path) => ({ url: site + "/" + path }));
}
