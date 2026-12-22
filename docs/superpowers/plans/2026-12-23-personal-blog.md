# YONGJIN CHOI. Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 독립 기술 매거진과 디지털 서재를 결합한 정적 개인 블로그 MVP.

**Architecture:** 빌드 단계에서 MDX 글의 메타데이터를 검증하고 정적 경로를 생성한다. Next.js의 정적 export와 브라우저 검색을 사용하고 RSS와 sitemap은 빌드 시 생성한다.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, MDX, Node.js.

**Spec:** docs/superpowers/specs/2026-12-23-personal-blog-design.md

## Global Constraints
- 기존 RETRACE, SHARD LAB, COMIT 프로젝트는 수정 금지.
- DB, 회원가입, 유료 API 없는 정적 구조.
- 한국어 중심, 모바일 반응형.
- 예시 글의 명확한 표기.
- SITE_URL 설정으로 운영 주소 변경 가능.

## Review Focus
- 한국어 검색, 공백 및 대소문자 처리.
- 존재하지 않는 글 경로는 404.
- 샘플 표시가 글 목록, 상세, 검색, RSS에서 유지.
- 잘못된 MDX 메타데이터는 빌드 실패.
- 좁은 화면에서 탐색 및 글 읽기 가능.

### Task 1: 프로젝트 및 글 데이터
**Files:** package.json, next.config.ts, tsconfig.json, postcss.config.mjs, lib/posts.ts, content/posts/*.mdx, tests/posts.test.ts
**Interfaces:** getPosts(): Post[], getPost(slug: string): Post | undefined; Post fields: slug, title, description, category, date, tags, sample, body.
- [ ] 테스트: 6개 분류에 글 존재, 중복 slug/유효하지 않은 날짜나 분류 검증, 모든 샘플의 sample=true.
- [ ] 테스트 실행 후 미구현 실패 확인.
- [ ] 프로젝트 설정, MDX 메타데이터 파싱 및 예시 글 작성.
- [ ] 테스트 재실행.
- [ ] 독립 Git 저장소에 변경 기록.

### Task 2: 사이트 UI 및 검색
**Files:** app/layout.tsx, app/page.tsx, app/globals.css, app/posts/page.tsx, app/posts/[slug]/page.tsx, app/projects/page.tsx, app/about/page.tsx, app/search/page.tsx, components/*.tsx, lib/search.ts, tests/search.test.ts
**Interfaces:** searchPosts(posts: PostSummary[], query: string, category?: Category): PostSummary[].
- [ ] 테스트: 빈 검색, 한글, 영문 대소문자, 여분 공백, 분류, 결과 없음.
- [ ] 미구현 실패 확인.
- [ ] UI 구현: 편집형 홈, 글 목록, 카테고리 필터, MDX 상세, 프로젝트, 소개, 검색, 404.
- [ ] 테스트 및 타입 검사.
- [ ] Git 변경 기록.

### Task 3: 배포 산출물 및 검증
**Files:** app/sitemap.ts, app/robots.ts, scripts/generate-rss.mjs 또는 app/rss.xml/route.ts, README.md, tests/verify-export.mjs
**Interfaces:** SITE_URL 환경 변수; out/ 정적 배포 디렉터리.
- [ ] 검사 스크립트: 홈·목록·글·프로젝트·소개·검색·404·RSS·사이트맵·robots 존재, 예시 표시 및 유효한 링크.
- [ ] SEO 메타데이터·RSS·사이트맵·robots 작성.
- [ ] npm run build, npm test, export 검사.
- [ ] 가능한 경우 정적 서버를 실행하고 데스크톱 및 모바일 화면 확인.
- [ ] 실행·콘텐츠 추가·정적 호스팅 배포 안내 작성.
- [ ] Git 변경 기록 및 전체 소스 제공.
