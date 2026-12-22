export const metadata = {
  title: "Projects",
  alternates: { canonical: "/projects/" },
};
export default function Projects() {
  return (
    <section className="projects">
      <h2>Projects</h2>
      {[
        [
          "RETRACE",
          "실제 사이버 보안 사건을 따라가며 당시의 판단과 그 여파를 살펴보는 디지털 아카이브.",
        ],
        [
          "SHARD LAB",
          "입문자가 네트워크와 보안 개념을 화면에서 직접 조작하며 익히는 한국어 학습 프로젝트.",
        ],
        [
          "COMIT",
          "가상 커밋으로 변경 사항을 공유하고 AI로 병합을 돕는 팀 협업 서비스.",
        ],
      ].map(([name, desc]) => (
        <div key={name}>
          <b>{name}</b>
          <p>{desc}</p>
        </div>
      ))}
    </section>
  );
}
