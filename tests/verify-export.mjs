import fs from "node:fs";
import assert from "node:assert/strict";
const read = (p) => fs.readFileSync("out/" + p, "utf8");
for (const path of [
  "",
  "posts/",
  "projects/",
  "about/",
  "search/",
  ...fs
    .readdirSync("content/posts")
    .map((f) => "posts/" + f.slice(0, -4) + "/"),
]) {
  const html = read(path + "index.html");
  for (const [, href] of html.matchAll(/href="(\/[^"]*?)"/g))
    assert(fs.existsSync("out" + href), href);
  if (path.startsWith("posts/") && path.endsWith("agents/"))
    assert(html.includes("[예시]"));
}
for (const f of ["404.html", "robots.txt", "sitemap.xml", "rss.xml"])
  assert(read(f).length);
assert(read("rss.xml").includes("[예시]"));
console.log("export verified");
