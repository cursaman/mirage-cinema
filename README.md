# MIRAGE CINEMA

듄의 사막과 거대한 세계관에서 영감을 받은 한국어 영화·시리즈 추천 사이트입니다. Next.js App Router, React, TypeScript, CSS, Lucide 아이콘으로 구현했습니다.

## 시작하기

Node.js 24 LTS와 npm을 사용합니다.

```bash
npm ci
npm run dev
```

개발 주소: http://localhost:3000

```bash
npm run typecheck
npm run build
npm start
```

## 기능

- 사막 배경의 시네마틱 메인 배너와 가로 스크롤 큐레이션
- 제목·영문 제목·감독·출연진·장르 검색
- 영화/시리즈, 장르, 국내/해외, 2024년 이후 작품 필터
- 무드 선택에 따른 추천과 최신 연도/가나다 정렬
- 상세 소개, 추천 이유, 유사 작품, JustWatch 감상처 검색 링크
- 찜·감상 완료 상태를 브라우저 localStorage에 저장
- 감상 완료한 작품 제외, 빈 결과 안내, 모바일 반응형 레이아웃
- 키보드 접근 가능한 상세/취향 대화상자, Escape 닫기, 포커스 복원

## 데이터 및 이미지

작품 데이터는 `lib/catalog.ts`에서 관리하는 16편의 정적 큐레이션입니다. 실시간 인기 순위·평점·OTT 제공 여부를 표시하지 않습니다. 무드와 장르를 비교하는 로컬 추천이며 외부 AI API를 호출하지 않습니다.

영화 포스터는 TMDB, 분위기 연출 이미지는 Unsplash의 공개 이미지 URL을 사용합니다. 일부 작품 카드는 공식 스틸 대신 분위기 이미지를 사용하며 사이트 하단과 대체 텍스트에 구분합니다. 외부 이미지나 폰트 서비스가 제한되는 환경에서는 기본 그래픽과 시스템 글꼴을 사용합니다. 영상이나 음악은 내장하지 않습니다. 본 서비스는 Netflix, Warner Bros., TMDB와 제휴하지 않은 독립 추천 사이트입니다.

저장 목록은 현재 기기·브라우저에 한정됩니다. 계정 동기화, 콘텐츠 재생, 자동 데이터 갱신은 포함하지 않습니다. 감상처 링크는 JustWatch의 국내 검색 페이지로 연결됩니다.

## Vercel 배포

GitHub 저장소: https://github.com/cursaman/mirage-cinema

Vercel에서 저장소를 가져와 Framework Preset을 **Next.js**로 설정합니다. 별도 API 키나 환경변수는 필요 없습니다. 배포 연결 후 `main` 푸시는 자동 배포로 이어집니다.

## 프로젝트 구조

```text
app/page.tsx       페이지, 검색·필터·저장 상태 및 대화상자
app/globals.css    시네마틱 디자인과 반응형 스타일
app/layout.tsx     한국어 루트 레이아웃 및 메타데이터
app/icon.svg       브랜드 파비콘
lib/catalog.ts    작품 데이터, 무드, 타입
```
