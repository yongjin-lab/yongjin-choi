"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Search, ArrowUpRight, ArrowRight } from "lucide-react";
import {
  categories,
  categoryLabels,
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
        최용진<span>.</span>
      </a>
      <nav className="flex items-center">
        {[
          ["/posts/", "글"],
          ["/projects/", "프로젝트"],
          ["/about/", "소개"],
          ["/search/", "검색"],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            aria-label={label}
            aria-current={path.startsWith(href) ? "page" : undefined}
          >
            {href === "/search/" ? <Search size={20} /> : label}
          </a>
        ))}
      </nav>
    </header>
  );
}
export function Meta({ p }: { p: PostSummary }) {
  return (
    <div className="meta flex items-center gap-3">
      <strong>{categoryLabels[p.category]}</strong>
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
          {home ? "최근 글" : found.length + "개의 글"}
        </h2>
        <div className="tabs flex flex-wrap">
          {[undefined, ...categories].map((c) => (
            <button
              key={c || "all"}
              aria-pressed={c === cat}
              onClick={() => filter(c)}
            >
              {c ? categoryLabels[c] : "전체"}
            </button>
          ))}
        </div>
      </div>
      {found.slice(0, home ? 4 : undefined).map((p) => (
        <Row key={p.slug} p={p} />
      ))}
      {!found.length && (
        <div className="py-12">
          {mode === "search"
            ? "검색 결과가 없습니다."
            : "이 분류에 글이 없습니다."}{" "}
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
