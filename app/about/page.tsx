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
      <h2>기록하는 이유</h2>
      <p>
        브라우저에 주소를 입력하면 내 컴퓨터 안에서 무슨 일이 일어날까요? 직접
        만든 서비스를 돌리다 보면 수업에서 배운 개념이 다시 질문으로 돌아옵니다.
        그 질문을 따라가며 배운 것들을 이곳에 기록합니다.
      </p>
      <p>‘예시’ 표시는 블로그 기능을 보여 주기 위해 작성한 샘플입니다.</p>
      <a href="/projects/">프로젝트 보기 →</a>
    </article>
  );
}
