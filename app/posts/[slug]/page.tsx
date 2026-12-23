import { toString } from "mdast-util-to-string";
import type { Root } from "mdast";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { notFound } from "next/navigation";
import { getPost, summaries, site } from "@/lib/posts";
import { Meta, Row } from "@/components/Archive";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  summaries().map(({ slug }) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const p = getPost((await params).slug) ?? notFound();
  const title = (p.sample ? "[예시] " : "") + p.title,
    url = site + "/posts/" + p.slug + "/";
  return {
    title,
    description: p.description,
    robots: { index: !p.sample, follow: true },
    alternates: { canonical: url },
    openGraph: {
      title,
      url,
      type: "article",
      images: ["/" + p.category + ".webp"],
    },
  };
}
export default async function Page({ params }: Props) {
  const p = getPost((await params).slug) ?? notFound();
  const toc: { text: string; id: string }[] = [];
  const headings = () => (tree: Root) => {
    for (const node of tree.children)
      if (node.type === "heading" && node.depth === 2) {
        const id = "section-" + (toc.length + 1);
        toc.push({ text: toString(node), id });
        node.data = { ...node.data, hProperties: { id } };
      }
  };
  const { default: Content } = await evaluate(p.body, {
    ...runtime,
    remarkPlugins: [headings],
  });
  const group = summaries().filter((x) => x.sample === p.sample);
  const idx = group.findIndex((x) => x.slug === p.slug);
  const prev = group[idx + 1],
    next = group[idx - 1];
  const related = group
    .filter((x) => x.slug !== p.slug)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    );
  return (
    <article>
      <a href="/posts/">← 전체 글</a>
      <div className="mt-12">
        <Meta p={p} />
      </div>
      <h1>{p.title}</h1>
      <img src={"/" + p.category + ".webp"} alt="" />
      <div className="tags">
        {p.tags.map((t) => (
          <a key={t} href={"/search/?q=" + encodeURIComponent(t)}>
            #{t}
          </a>
        ))}
      </div>
      {toc.length > 1 && (
        <aside>
          <b>목차</b>
          {toc.map((t) => (
            <a key={t.id} href={"#" + t.id}>
              {t.text}
            </a>
          ))}
        </aside>
      )}
      <Content />
      <div className="pager">
        {prev && (
          <a href={"/posts/" + prev.slug + "/"}>
            ← 이전 글<br />
            {prev.title}
          </a>
        )}
        {next && (
          <a className="ml-auto text-right" href={"/posts/" + next.slug + "/"}>
            다음 글 →<br />
            {next.title}
          </a>
        )}
      </div>
      {related.length > 0 && <h2>함께 읽기</h2>}
      {related.slice(0, 2).map((x) => (
        <Row p={x} key={x.slug} />
      ))}
    </article>
  );
}
