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
  const { default: Content } = await evaluate(p.body, { ...runtime });
  const related = summaries()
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
      <Content />
      <h2>함께 읽기</h2>
      {related.slice(0, 2).map((x) => (
        <Row p={x} key={x.slug} />
      ))}
    </article>
  );
}
