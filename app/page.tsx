import { Archive } from "@/components/Archive";
import { summaries } from "@/lib/posts";
import Projects from "@/components/Projects";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  const posts = summaries();
  const feature = posts.find((p) => p.slug === "tempo") ?? posts[0];
  return (
    <>
      <div className="hero">
        <div>
          <div className="kicker">PERSONAL TECH JOURNAL</div>
          <h1>
            Field Notes<span>.</span>
          </h1>
          <p>AI와 보안, 개발을 탐구하는 최용진의 기록입니다.</p>
          {feature && (
            <a className="featured" href={"/posts/" + feature.slug + "/"}>
              추천 글 · {feature.title} {feature.sample ? "(예시)" : ""} ↗
            </a>
          )}
        </div>
      </div>
      <Archive posts={posts} mode="home" />
      <Projects />
    </>
  );
}
