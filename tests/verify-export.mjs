import fs from "node:fs";
import assert from "node:assert/strict";
import matter from "gray-matter";
const read = (p) => fs.readFileSync("out/" + p, "utf8");
const site = new URL(process.env.SITE_URL || "https://yongjin-choi.vercel.app")
  .origin;
const rss = read("rss.xml"),
  map = read("sitemap.xml");
assert(read("robots.txt").includes(site + "/sitemap.xml"));
assert(read("404.html").length && fs.existsSync("out/icon.png"));
const paths = ["", "posts/", "projects/", "about/", "search/"];
for (const f of fs
  .readdirSync("content/posts")
  .filter((f) => f.endsWith(".mdx"))) {
  const p = matter(fs.readFileSync("content/posts/" + f, "utf8")).data;
  const path = "posts/" + f.slice(0, -4) + "/";
  const live = p.status === "published";
  assert.equal(fs.existsSync("out/" + path + "index.html"), live, path);
  for (const xml of [map, rss])
    assert.equal(
      xml.includes(site + "/" + path + "<"),
      live && !p.sample,
      path,
    );
  if (!live) continue;
  paths.push(path);
  const html = read(path + "index.html");
  assert.equal(html.includes('content="noindex'), p.sample, path);
  if (p.sample) assert(html.includes("[예시]"));
}
for (const path of paths) {
  const html = read(path + "index.html");
  assert(
    html.includes('rel="canonical" href="' + site + "/" + path + '"'),
    path,
  );
  assert(html.includes("og:image"));
  for (const [, href] of html.matchAll(/href="(\/[^"]*?)"/g))
    assert(fs.existsSync("out" + href.split("?")[0]), href);
  assert(!/https?:\/\/(localhost|127\.0\.0\.1)\b/.test(html + rss + map));
}
console.log(paths.length, "pages verified");
