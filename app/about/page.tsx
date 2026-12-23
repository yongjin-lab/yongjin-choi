export const metadata = {
  title: "About",
  alternates: { canonical: "/about/" },
};
export default function About() {
  return (
    <article>
      <h1>
        최용진<span>.</span>
      </h1>
      <p>
        정보보호를 공부하며 웹 서비스를 만들고 있습니다. 관심 분야는 네트워크와
        클라우드 인프라, 그리고 개발 과정에서 AI를 활용하는 방법입니다.
      </p>
      <p>‘예시’ 표시는 블로그 기능을 보여 주기 위해 작성한 샘플입니다.</p>
      <a href="https://github.com/yongjin-lab">GitHub ↗</a> ·{" "}
      <a href="/projects/">프로젝트 보기 →</a>
    </article>
  );
}
