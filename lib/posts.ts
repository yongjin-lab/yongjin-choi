import fs from "node:fs";
import matter from "gray-matter";
import { categories, type PostSummary } from "./search";
export type Post = PostSummary & {
  body: string;
  status: "published" | "draft";
};
export const site = new URL(
  process.env.SITE_URL || "https://yongjin-choi.vercel.app",
).origin;
export function validate(posts: Post[]) {
  const seen = new Set();
  for (const p of posts) {
    if (
      seen.has(p.slug) ||
      !/[a-z0-9]/.test(p.slug) ||
      !/^[a-z0-9-]+$/.test(p.slug) ||
      !categories.includes(p.category) ||
      !["draft", "published"].includes(p.status) ||
      !p.tags?.length ||
      typeof p.date !== "string" ||
      typeof p.sample !== "boolean" ||
      !Array.isArray(p.tags) ||
      ![p.title, p.description, p.body, ...p.tags].every(
        (s) => typeof s === "string" && s.trim(),
      ) ||
      !/^\d{4}-\d\d-\d\d$/.test(p.date) ||
      new Date(p.date).toISOString().slice(0, 10) !== p.date
    )
      throw Error("Invalid post: " + p.slug);
    seen.add(p.slug);
  }
  return posts
    .filter((p) => p.status === "published")
    .sort((a, b) => b.date.localeCompare(a.date));
}
export function getPosts() {
  return validate(
    fs
      .readdirSync("content/posts")
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => {
        const { data, content } = matter(
          fs.readFileSync("content/posts/" + f, "utf8"),
        );
        return { ...data, slug: f.slice(0, -4), body: content } as Post;
      }),
  );
}
export const summaries = () => getPosts().map(({ body, ...p }) => p);
export const getPost = (slug: string) =>
  getPosts().find((p) => p.slug === slug);
if (!site.startsWith("https://") || new URL(site).hostname === "localhost")
  throw Error("운영 SITE_URL에 HTTPS 도메인을 입력해 주세요");
