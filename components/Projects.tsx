const projects = [
  [
    "SHARD LAB",
    "https://shard-lab.vercel.app",
    "네트워크의 동작 원리를 직접 실험하는 한국어 학습 공간.",
    "TCP 연결의 세 단계를 관찰하고 패킷이 유실될 때의 변화를 살펴본다.",
    "입문자가 순서도만으로 이해하기 어려운 통신 과정을 화면에서 따라갈 수 있게 만들었다.",
    "Next.js · React · TypeScript",
  ],
  [
    "RETRACE",
    "https://retrace-chi-seven.vercel.app",
    "실제 사이버 보안 사건의 경위와 대응을 기록하는 아카이브.",
    "사건 목록과 편집 원칙을 공개하고, 원고 검토 화면에서는 본문 인용과 출처를 연결한다.",
    "사건 이후의 결론과 당시 확인할 수 있었던 정보를 구분해 읽도록 구성했다.",
    "Next.js · React · TypeScript · Zod",
  ],
  [
    "COMIT",
    "https://comit-psi.vercel.app",
    "코딩 입문자가 브라우저에서 함께 코드를 수정하는 협업 실습 서비스.",
    "초대 링크로 참여해 코드를 편집하고 가상 커밋으로 변경점을 공유한다. AI 설명을 참고해 병합을 검토할 수 있다.",
    "Git 설치와 터미널 설정에 앞서 팀 단위의 코드 변경과 병합을 경험하도록 설계했다.",
    "Next.js · Monaco Editor · MongoDB · Google Gen AI",
  ],
];
export default function Projects({ full = false }: { full?: boolean }) {
  return (
    <section className="projects">
      {full ? (
        <h1>
          Projects<span>.</span>
        </h1>
      ) : (
        <h2>
          <a href="/projects/">Projects →</a>
        </h2>
      )}
      {projects.map(([name, url, purpose, feature, context, stack]) => (
        <div key={name}>
          <b>
            <a href={url}>{name} ↗</a>
          </b>
          <div>
            <p>{purpose}</p>
            {full && (
              <dl>
                {[
                  ["주요 기능", feature],
                  ["개발 배경", context],
                  ["기술 스택", stack],
                ].map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      ))}
      <a className="more" href="https://github.com/yongjin-lab">
        GitHub · yongjin-lab ↗
      </a>
    </section>
  );
}
