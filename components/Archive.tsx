"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Search, ArrowUpRight, ArrowRight } from "lucide-react";
import {
  categories,
  searchPosts,
  type Category,
  type PostSummary,
} from "@/lib/search";
export function Header() {
  const path = usePathname();
  return (
    <header className="flex items-center justify-between">
      <a href="/" className="brand flex items-center">
        <i aria-hidden="true" />
        YONGJIN CHOI<span>.</span>
      </a>
      <nav className="flex items-center">
        {["Posts", "Projects", "About", "Search"].map((n) => {
          const href = "/" + n.toLowerCase() + "/";
          return (
            <a
              key={n}
              href={href}
              aria-label={n}
              aria-current={
                path.startsWith(href) || (path === "/" && n === "Posts")
                  ? "page"
                  : undefined
              }
            >
              {n === "Search" ? <Search size={20} /> : n}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
export function Meta({ p }: { p: PostSummary }) {
  return (
    <div className="meta flex items-center gap-3">
      <strong>{p.category}</strong>
      <time>{p.date.replaceAll("-", ".")}</time>
      {p.sample && <small>예시 글</small>}
    </div>
  );
}
export function Row({ p }: { p: PostSummary }) {
  return (
    <a className="entry flex items-center" href={"/posts/" + p.slug + "/"}>
      <img loading="lazy" src={"/" + p.category + ".webp"} alt="" />
      <div>
        <Meta p={p} />
        <h3>{p.title}</h3>
        <p>{p.description}</p>
      </div>
      <ArrowUpRight className="ml-auto shrink-0" strokeWidth={1.4} />
    </a>
  );
}
export function Archive({
  posts,
  mode,
}: {
  posts: PostSummary[];
  mode: "home" | "posts" | "search";
}) {
  const [q, query] = useState(""),
    [cat, filter] = useState<Category>();
  useEffect(() => {
    if (mode === "search")
      query(new URLSearchParams(location.search).get("q") ?? "");
  }, [mode]);
  const found = searchPosts(posts, q, cat),
    home = mode === "home";
  return (
    <section>
      {mode === "search" && (
        <input
          type="search"
          aria-label="글 검색"
          autoFocus
          placeholder="제목, 요약, 태그 검색"
          value={q}
          onChange={(e) => query(e.target.value)}
        />
      )}
      <div className="bar flex items-center justify-between flex-wrap gap-4">
        <h2 aria-live="polite">
          {home ? "Latest Posts" : found.length + "개의 글"}
        </h2>
        <div className="tabs flex flex-wrap">
          {[undefined, ...categories].map((c) => (
            <button
              key={c || "all"}
              aria-pressed={c === cat}
              onClick={() => filter(c)}
            >
              {c || "All"}
            </button>
          ))}
        </div>
      </div>
      {found.slice(0, home ? 4 : undefined).map((p) => (
        <Row key={p.slug} p={p} />
      ))}
      {!found.length && (
        <div className="py-12">
          검색 결과가 없습니다.{" "}
          <button
            onClick={() => {
              query("");
              filter(undefined);
            }}
          >
            전체 글 보기
          </button>
        </div>
      )}
      {home && (
        <a className="more" href="/posts/">
          전체 글 보기 <ArrowRight size={16} />
        </a>
      )}
    </section>
  );
}
