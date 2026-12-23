# YONGJIN CHOI. — Field Notes

최용진의 기술 블로그. Next.js 정적 내보내기와 Tailwind CSS를 사용한다. 프로젝트 소개는 실제 프로젝트를 바탕으로 작성했고, 초기 글 6개는 모두 예시다.

## 실행

Node.js 24에서 검증했다.

```sh
npm ci
npm run dev
```

http://localhost:3000 에서 확인한다.

## 새 글

content/posts 안에 영문 소문자, 숫자, 하이픈으로 파일명을 정한다. 예를 들어 first-post.mdx 파일은 /posts/first-post/ 에서 열린다. 직접 검토한 MDX만 추가한다. 빌드 중 코드가 실행될 수 있다.

```mdx
---
title: 첫 기록
description: 첫 번째 글을 소개하는 한 문장
category: Notes
date: "2026-12-23"
tags: [기록, 개발]
sample: false
status: published
---

## 첫 소제목

여기부터 본문이다.
```

AI, Security, Engineering, Experiments, Essays, Notes 중 한 가지를 선택한다. sample 값이 true면 예시 표시가 붙고 피드와 사이트맵에서 제외된다. status가 published인 글만 노출한다. draft는 빌드에서 제외된다. GitHub 소스가 공개될 수 있으므로 비공개 원고는 Git에서 제외되는 content/drafts/에 보관한다. 검색은 제목, 요약, 태그, 분류를 대상으로 한다. 홈 추천 글은 app/page.tsx에서 지정한다.

## 검증과 배포

```sh
npm test
npm run build
npm run verify
python3 -m http.server 3000 --directory out
```

도메인 루트에 정적 사이트를 제공하는 호스트에서 npm run build를 실행하고 out 폴더를 배포한다. 빌드 전에 SITE_URL 환경 변수에 실제 주소를 지정한다. 예를 들어 https://blog.example.com 처럼 경로 없이 입력한다. 생략하면 https://yongjin-choi.vercel.app 주소로 canonical과 RSS, 사이트맵이 생성된다. 없는 URL은 404.html로 처리하도록 설정한다. 서버와 DB는 필요 없다.

기본 그림은 node scripts/art.mjs 로 재생성한다. 다른 프로젝트 저장소와 연결되지 않는다.
