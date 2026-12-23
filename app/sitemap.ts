import { site, summaries } from "@/lib/posts";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "",
    "posts/",
    "projects/",
    "about/",
    ...summaries()
      .filter((p) => !p.sample)
      .map((p) => "posts/" + p.slug + "/"),
  ].map((path) => ({ url: site + "/" + path }));
}
