import { Archive } from "@/components/Archive";
import { summaries } from "@/lib/posts";
import Projects from "@/components/Projects";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  const posts = summaries();
  const feature = posts.find((p) => !p.sample);
  return (
    <>
      <div className="hero">
        <div>
          <h1>
            최용진의 기술 노트<span>.</span>
          </h1>
          <p>
            정보보호를 공부하고 웹 서비스를 만듭니다. 직접 실험하고 만들면서
            배운 것을 기록합니다.
          </p>
          {feature && (
            <a className="featured" href={"/posts/" + feature.slug + "/"}>
              최근 발행 · {feature.title} ↗
            </a>
          )}
        </div>
      </div>
      <Archive posts={posts} mode="home" />
      <Projects />
    </>
  );
}
