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
npm test
npm run build
npm start
```

## 기능

- 사막 배경의 시네마틱 메인 배너와 가로 스크롤 큐레이션
- 영화 100편의 고정 추천 순위, 큰 순위 숫자가 붙은 TOP 10
- SF·판타지, 한국 영화, 스릴러, 로맨스, 애니메이션별 가로 추천 목록
- 포스터/순위표 전환, 24편씩 더 보기, 전체 목록 보기, CSV 순위표 다운로드
- 제목·영문 제목·감독·출연진·장르 검색
- 영화/시리즈, 장르, 국내/해외, 2024년 이후 작품 필터
- 무드 선택에 따른 추천과 최신 연도/가나다 정렬
- 상세 소개, 추천 이유, 유사 작품, JustWatch 감상처 검색 링크
- 찜·감상 완료 상태를 브라우저 localStorage에 저장
- 감상 완료한 작품 제외, 빈 결과 안내, 모바일 반응형 레이아웃
- 키보드 접근 가능한 상세/취향 대화상자, Escape 닫기, 포커스 복원

## 데이터 및 이미지

영화 100편은 `lib/movies.ts`, 시리즈 7편은 `lib/catalog.ts`에서 관리합니다. 순위는 듄을 좋아하는 관객을 기준으로 세계관·영상미·몰입감·여운을 고려한 **MIRAGE 편집 추천 순서**입니다. Netflix 공식 순위나 실시간 인기·흥행·평점 집계가 아닙니다. 순위 번호는 검색·필터·정렬을 바꿔도 유지됩니다. 동반 작품이나 속편은 감상 순서에 맞춰 보기를 권합니다.

영화 기본 정보와 포스터는 작품별 Wikipedia 및 TMDB 페이지를 확인했고, 상세 창에서 원문 정보 출처로 이동할 수 있습니다. 일부 제목·이미지 확인에는 [wikipedia-movie-data](https://github.com/servant-42/wikipedia-movie-data)의 공개 메타데이터를 참고했습니다. 한국어 줄거리와 추천 이유는 이 사이트를 위해 작성했습니다. 클라이언트에서 외부 메타데이터 API를 요청하지 않으므로 별도 API 키는 필요 없습니다.

영화 포스터는 Wikimedia 및 TMDB, 사막 배너와 일부 시리즈의 분위기 연출 이미지는 Unsplash의 공개 이미지 URL을 사용합니다. 외부 이미지 서비스가 응답하지 않으면 제목이 있는 기본 그래픽을 표시합니다. 폰트 서비스가 제한되는 환경에서는 시스템 글꼴을 사용합니다. 영상이나 음악은 내장하지 않습니다. 본 서비스는 Netflix, Warner Bros., TMDB와 제휴하지 않은 독립 추천 사이트입니다.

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
lib/movies.ts     영화 100편의 고정 추천 순위 및 출처
public/mirage-top100.csv   다운로드 가능한 100편 순위표
tests/catalog.test.cjs    수량·중복·순위 연속성·메타데이터·CSV 무결성 검증
```
