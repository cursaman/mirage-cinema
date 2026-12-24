import type { Title } from './catalog';

// Editorial order: immersion, world-building, visual craft, and emotional impact.
// Source links identify the film; no audience or box-office metrics are inferred.
export const movies: Title[] = [
  {
    "id": "dune2",
    "title": "듄: 파트 2",
    "original": "DUNE: PART TWO",
    "year": 2024,
    "kind": "영화",
    "rank": 1,
    "genres": [
      "SF",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 46분",
    "director": "드니 빌뇌브",
    "cast": "티모시 샬라메 · 젠데이아",
    "synopsis": "프레멘과 함께하게 된 폴이 사랑과 우주의 운명 사이에서 자신의 미래를 바꿀 선택을 마주한다.",
    "reason": "사막 행성의 장대한 풍경과 영웅을 만드는 믿음. 듄의 몰입감을 기준으로 삼는 이번 목록의 첫 작품.",
    "image": "https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Dune%3A_Part_Two"
  },
  {
    "id": "interstellar",
    "title": "인터스텔라",
    "original": "INTERSTELLAR",
    "year": 2014,
    "kind": "영화",
    "rank": 2,
    "genres": [
      "SF",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 49분",
    "director": "크리스토퍼 놀런",
    "cast": "매튜 매커너히 · 앤 해서웨이",
    "synopsis": "인류가 살 수 있는 새로운 터전을 찾아 전직 조종사 쿠퍼가 웜홀 너머로 떠난다.",
    "reason": "우주의 압도적인 크기와 가족을 향한 감정이 하나의 여정으로 만난다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Interstellar_(film)"
  },
  {
    "id": "blade",
    "title": "블레이드 러너 2049",
    "original": "BLADE RUNNER 2049",
    "year": 2017,
    "kind": "영화",
    "rank": 3,
    "genres": [
      "SF",
      "미스터리"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 43분",
    "director": "드니 빌뇌브",
    "cast": "라이언 고슬링 · 해리슨 포드",
    "synopsis": "복제인간을 추적하는 수사관 K가 사회의 질서를 흔들 비밀을 발견한다.",
    "reason": "빛과 건축, 기억과 정체성. 빌뇌브 감독의 다른 세계를 탐험하는 가장 좋은 출발점.",
    "image": "https://upload.wikimedia.org/wikipedia/en/9/9b/Blade_Runner_2049_poster.png",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Blade_Runner_2049"
  },
  {
    "id": "arrival",
    "title": "컨택트",
    "original": "ARRIVAL",
    "year": 2016,
    "kind": "영화",
    "rank": 4,
    "genres": [
      "SF",
      "미스터리"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "1시간 56분",
    "director": "드니 빌뇌브",
    "cast": "에이미 애덤스 · 제러미 레너",
    "synopsis": "언어학자 루이스가 지구에 나타난 외계 방문자들의 언어를 해독하려 한다.",
    "reason": "낯선 존재와 소통하는 과정이 시간과 삶을 바라보는 방식까지 바꾼다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/df/Arrival%2C_Movie_Poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Arrival_(film)"
  },
  {
    "id": "inception",
    "title": "인셉션",
    "original": "INCEPTION",
    "year": 2010,
    "kind": "영화",
    "rank": 5,
    "genres": [
      "SF",
      "스릴러"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 28분",
    "director": "크리스토퍼 놀런",
    "cast": "레오나르도 디카프리오 · 조지프 고든레빗",
    "synopsis": "꿈속에서 정보를 훔치는 전문가가 타인의 무의식에 생각을 심는 임무를 맡는다.",
    "reason": "겹겹이 쌓이는 세계의 규칙과 정교한 액션이 함께 주는 몰입감.",
    "image": "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Inception"
  },
  {
    "id": "matrix",
    "title": "매트릭스",
    "original": "THE MATRIX",
    "year": 1999,
    "kind": "영화",
    "rank": 6,
    "genres": [
      "SF",
      "액션"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 16분",
    "director": "라나 워쇼스키 · 릴리 워쇼스키",
    "cast": "키아누 리브스 · 로런스 피시번",
    "synopsis": "평범한 프로그래머 네오가 자신이 살던 현실의 정체를 알게 된다.",
    "reason": "예언과 선택, 지배와 해방이라는 거대한 질문을 선명한 액션에 담았다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/db/The_Matrix.png",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Matrix"
  },
  {
    "id": "dune",
    "title": "듄",
    "original": "DUNE",
    "year": 2021,
    "kind": "영화",
    "rank": 7,
    "genres": [
      "SF",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 35분",
    "director": "드니 빌뇌브",
    "cast": "티모시 샬라메 · 레베카 퍼거슨",
    "synopsis": "아트레이데스 가문이 사막 행성 아라키스의 통치권을 맡으며 거대한 음모에 휘말린다.",
    "reason": "모래와 향신료, 제국과 가문. 두 번째 이야기에 앞서 다시 발견할 세계의 시작.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Dune_(2021_film)"
  },
  {
    "id": "madmax",
    "title": "매드맥스: 분노의 도로",
    "original": "MAD MAX: FURY ROAD",
    "year": 2015,
    "kind": "영화",
    "rank": 8,
    "genres": [
      "액션",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "2시간",
    "director": "조지 밀러",
    "cast": "톰 하디 · 샤를리즈 테론",
    "synopsis": "사막의 독재자에게 맞서는 퓨리오사와 맥스가 자유를 향해 질주한다.",
    "reason": "자원 독점과 해방의 서사를 쉼 없는 추격전으로 펼치는 사막 액션.",
    "image": "https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Mad_Max%3A_Fury_Road"
  },
  {
    "id": "fellowship",
    "title": "반지의 제왕: 반지 원정대",
    "original": "THE LORD OF THE RINGS: THE FELLOWSHIP OF THE RING",
    "year": 2001,
    "kind": "영화",
    "rank": 9,
    "genres": [
      "판타지",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 58분",
    "director": "피터 잭슨",
    "cast": "일라이저 우드 · 이언 매켈런",
    "synopsis": "호빗 프로도와 동료들이 절대반지를 파괴하기 위해 위험한 여정에 오른다.",
    "reason": "문명과 언어, 역사까지 살아 있는 세계에 오래 머물고 싶은 날을 위한 모험.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings%3A_The_Fellowship_of_the_Ring"
  },
  {
    "id": "oppenheimer",
    "title": "오펜하이머",
    "original": "OPPENHEIMER",
    "year": 2023,
    "kind": "영화",
    "rank": 10,
    "genres": [
      "드라마",
      "역사"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "3시간",
    "director": "크리스토퍼 놀런",
    "cast": "킬리언 머피 · 에밀리 블런트",
    "synopsis": "물리학자 로버트 오펜하이머가 원자폭탄 개발을 이끌고 그 결과와 마주한다.",
    "reason": "개인의 선택이 역사의 방향을 바꿀 때 생기는 무게와 정치적 파장을 따라간다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Oppenheimer_(film)"
  },
  {
    "id": "returnking",
    "title": "반지의 제왕: 왕의 귀환",
    "original": "THE LORD OF THE RINGS: THE RETURN OF THE KING",
    "year": 2003,
    "kind": "영화",
    "rank": 11,
    "genres": [
      "판타지",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "3시간 21분",
    "director": "피터 잭슨",
    "cast": "일라이저 우드 · 비고 모텐슨",
    "synopsis": "중간계의 마지막 전쟁이 시작되고 프로도와 샘은 모르도르 깊숙이 향한다.",
    "reason": "거대한 전투와 작은 용기가 만나는 장편 서사의 결실. 앞선 두 편부터 이어 보기를 추천.",
    "image": "https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings%3A_The_Return_of_the_King"
  },
  {
    "id": "twotowers",
    "title": "반지의 제왕: 두 개의 탑",
    "original": "THE LORD OF THE RINGS: THE TWO TOWERS",
    "year": 2002,
    "kind": "영화",
    "rank": 12,
    "genres": [
      "판타지",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 59분",
    "director": "피터 잭슨",
    "cast": "일라이저 우드 · 비고 모텐슨",
    "synopsis": "갈라진 원정대가 서로 다른 길에서 사루만과 사우론의 위협에 맞선다.",
    "reason": "동맹과 전쟁, 흔들리는 왕국의 운명을 정교하게 확장하는 두 번째 이야기.",
    "image": "https://upload.wikimedia.org/wikipedia/en/a/a1/Lord_Rings_Two_Towers.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings%3A_The_Two_Towers"
  },
  {
    "id": "darkknight",
    "title": "다크 나이트",
    "original": "THE DARK KNIGHT",
    "year": 2008,
    "kind": "영화",
    "rank": 13,
    "genres": [
      "액션",
      "범죄"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 32분",
    "director": "크리스토퍼 놀런",
    "cast": "크리스천 베일 · 히스 레저",
    "synopsis": "배트맨과 고담의 수사팀이 도시의 질서를 시험하는 조커와 대결한다.",
    "reason": "영웅의 대가와 공포의 정치가 강렬한 범죄극 안에서 충돌한다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Dark_Knight"
  },
  {
    "id": "odyssey",
    "title": "2001 스페이스 오디세이",
    "original": "2001: A SPACE ODYSSEY",
    "year": 1968,
    "kind": "영화",
    "rank": 14,
    "genres": [
      "SF",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 29분",
    "director": "스탠리 큐브릭",
    "cast": "키어 둘리아 · 게리 록우드",
    "synopsis": "수수께끼의 물체를 둘러싼 탐사가 인류의 기원에서 우주의 미지로 이어진다.",
    "reason": "대사보다 이미지와 시간을 통해 우주의 경이로움을 느끼고 싶을 때.",
    "image": "https://upload.wikimedia.org/wikipedia/en/1/11/2001_A_Space_Odyssey_%281968%29.png",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/2001%3A_A_Space_Odyssey"
  },
  {
    "id": "alien1979",
    "title": "에이리언",
    "original": "ALIEN",
    "year": 1979,
    "kind": "영화",
    "rank": 15,
    "genres": [
      "SF",
      "공포"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 57분",
    "director": "리들리 스콧",
    "cast": "시고니 위버 · 톰 스커릿",
    "synopsis": "우주 화물선 승무원들이 조난 신호를 조사한 뒤 정체불명의 생명체와 마주한다.",
    "reason": "산업적 우주선과 낯선 생명체가 만들어 내는 밀도 높은 공간 공포.",
    "image": "https://upload.wikimedia.org/wikipedia/en/c/c3/Alien_movie_poster.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Alien_(film)"
  },
  {
    "id": "aliens",
    "title": "에이리언 2",
    "original": "ALIENS",
    "year": 1986,
    "kind": "영화",
    "rank": 16,
    "genres": [
      "SF",
      "액션"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 17분",
    "director": "제임스 카메론",
    "cast": "시고니 위버 · 마이클 빈",
    "synopsis": "리플리가 연락이 끊긴 식민지를 조사하는 해병대와 함께 다시 위험한 행성으로 향한다.",
    "reason": "첫 편의 공포를 집단 생존과 전투로 확장한 박력 있는 속편.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/fb/Aliens_poster.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Aliens_(film)"
  },
  {
    "id": "terminator2",
    "title": "터미네이터 2: 심판의 날",
    "original": "TERMINATOR 2: JUDGMENT DAY",
    "year": 1991,
    "kind": "영화",
    "rank": 17,
    "genres": [
      "SF",
      "액션"
    ],
    "mood": [
      "숨 막히는 긴장",
      "깊은 여운"
    ],
    "duration": "2시간 17분",
    "director": "제임스 카메론",
    "cast": "아널드 슈워제네거 · 린다 해밀턴",
    "synopsis": "미래에서 온 두 기계가 인류의 운명을 쥔 소년 존 코너를 두고 맞선다.",
    "reason": "추격 액션 속에 운명과 자유의지, 인간다움에 대한 감정을 엮었다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/5/5e/Terminator_2-Judgment_Day.png",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Terminator_2%3A_Judgment_Day"
  },
  {
    "id": "childrenmen",
    "title": "칠드런 오브 맨",
    "original": "CHILDREN OF MEN",
    "year": 2006,
    "kind": "영화",
    "rank": 18,
    "genres": [
      "SF",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 49분",
    "director": "알폰소 쿠아론",
    "cast": "클라이브 오언 · 줄리앤 무어",
    "synopsis": "아이를 낳을 수 없게 된 미래에 한 남자가 기적 같은 임신부를 보호하게 된다.",
    "reason": "무너지는 사회의 질감과 희망의 무게를 가까운 거리에서 체험하게 한다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/fc/Children_of_men_ver4.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Children_of_Men"
  },
  {
    "id": "gattaca",
    "title": "가타카",
    "original": "GATTACA",
    "year": 1997,
    "kind": "영화",
    "rank": 19,
    "genres": [
      "SF",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "1시간 46분",
    "director": "앤드루 니콜",
    "cast": "에단 호크 · 우마 서먼 · 주드 로",
    "synopsis": "유전자로 계급이 결정되는 사회에서 한 남자가 우주 비행사의 꿈에 도전한다.",
    "reason": "타고난 운명을 거스르는 개인의 의지를 절제된 미래 세계에 담았다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/de/Gattaca_poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Gattaca"
  },
  {
    "id": "contact",
    "title": "콘택트",
    "original": "CONTACT",
    "year": 1997,
    "kind": "영화",
    "rank": 20,
    "genres": [
      "SF",
      "드라마"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 30분",
    "director": "로버트 저메키스",
    "cast": "조디 포스터 · 매튜 매커너히",
    "synopsis": "외계 문명의 신호를 포착한 과학자가 인류 최초의 접촉을 준비한다.",
    "reason": "과학과 믿음, 외로움과 발견이 만나 만드는 사색적인 우주 모험.",
    "image": "https://upload.wikimedia.org/wikipedia/en/7/75/Contact_ver2.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Contact_(1997_American_film)"
  },
  {
    "id": "exmachina",
    "title": "엑스 마키나",
    "original": "EX MACHINA",
    "year": 2014,
    "kind": "영화",
    "rank": 21,
    "genres": [
      "SF",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 48분",
    "director": "알렉스 가랜드",
    "cast": "도널 글리슨 · 알리시아 비칸데르 · 오스카 아이작",
    "synopsis": "젊은 프로그래머가 외딴 연구소에서 인공지능의 의식을 평가하는 실험에 참여한다.",
    "reason": "작은 공간에서도 세계 전체를 흔드는 질문을 던질 수 있다는 것을 보여 준다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/b/ba/Ex-machina-uk-poster.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Ex_Machina_(film)"
  },
  {
    "id": "annihilation",
    "title": "서던 리치: 소멸의 땅",
    "original": "ANNIHILATION",
    "year": 2018,
    "kind": "영화",
    "rank": 22,
    "genres": [
      "SF",
      "미스터리"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 55분",
    "director": "알렉스 가랜드",
    "cast": "나탈리 포트먼 · 제니퍼 제이슨 리",
    "synopsis": "생물학자 레나가 생태계의 법칙이 뒤틀린 수수께끼의 구역을 탐사한다.",
    "reason": "독특한 생태계와 이해할 수 없는 존재가 주는 경이와 불안을 함께 느끼고 싶다면.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/f6/Annihilation_%28film%29.png",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Annihilation_(film)"
  },
  {
    "id": "moon",
    "title": "더 문",
    "original": "MOON",
    "year": 2009,
    "kind": "영화",
    "rank": 23,
    "genres": [
      "SF",
      "미스터리"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "1시간 37분",
    "director": "던컨 존스",
    "cast": "샘 록웰 · 케빈 스페이시",
    "synopsis": "달 기지에서 홀로 근무하던 직원이 계약 종료를 앞두고 자신의 삶을 의심하기 시작한다.",
    "reason": "광활한 우주보다 한 인간의 정체성과 고독에 집중하는 단단한 SF.",
    "image": "https://upload.wikimedia.org/wikipedia/en/a/af/Moon_%282009_film%29.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Moon_(2009_film)"
  },
  {
    "id": "sunshine",
    "title": "선샤인",
    "original": "SUNSHINE",
    "year": 2007,
    "kind": "영화",
    "rank": 24,
    "genres": [
      "SF",
      "스릴러"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 47분",
    "director": "대니 보일",
    "cast": "킬리언 머피 · 로즈 번 · 크리스 에번스",
    "synopsis": "꺼져 가는 태양을 되살리기 위해 우주선 이카루스 2호가 마지막 임무에 나선다.",
    "reason": "인류의 운명을 짊어진 탐사와 태양의 압도적인 존재감이 만난다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/6/68/Sunshine_poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Sunshine_(2007_film)"
  },
  {
    "id": "gravity",
    "title": "그래비티",
    "original": "GRAVITY",
    "year": 2013,
    "kind": "영화",
    "rank": 25,
    "genres": [
      "SF",
      "스릴러"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 31분",
    "director": "알폰소 쿠아론",
    "cast": "산드라 블록 · 조지 클루니",
    "synopsis": "우주 임무 중 사고로 고립된 우주비행사가 지구로 돌아갈 방법을 찾는다.",
    "reason": "우주의 아름다움과 위험을 몸으로 느끼게 하는 짧고 강렬한 생존극.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/f6/Gravity_Poster.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Gravity_(2013_film)"
  },
  {
    "id": "martian",
    "title": "마션",
    "original": "THE MARTIAN",
    "year": 2015,
    "kind": "영화",
    "rank": 26,
    "genres": [
      "SF",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 24분",
    "director": "리들리 스콧",
    "cast": "맷 데이먼 · 제시카 차스테인",
    "synopsis": "화성에 홀로 남겨진 우주비행사가 과학과 유머로 구조를 기다린다.",
    "reason": "혹독한 행성에서 살아남는 과정이 뜻밖에 유쾌하고 따뜻하게 다가온다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/c/cd/The_Martian_film_poster.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Martian_(film)"
  },
  {
    "id": "edge",
    "title": "엣지 오브 투모로우",
    "original": "EDGE OF TOMORROW",
    "year": 2014,
    "kind": "영화",
    "rank": 27,
    "genres": [
      "SF",
      "액션"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 53분",
    "director": "더그 라이먼",
    "cast": "톰 크루즈 · 에밀리 블런트",
    "synopsis": "외계 침공 전투에 투입된 군인이 죽을 때마다 같은 날을 반복하게 된다.",
    "reason": "시간의 규칙을 배우는 재미와 전투의 속도감이 빈틈없이 맞물린다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/f9/Edge_of_Tomorrow_Poster.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Edge_of_Tomorrow"
  },
  {
    "id": "district9",
    "title": "디스트릭트 9",
    "original": "DISTRICT 9",
    "year": 2009,
    "kind": "영화",
    "rank": 28,
    "genres": [
      "SF",
      "액션"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 52분",
    "director": "닐 블롬캠프",
    "cast": "샬토 코플리 · 제이슨 코프",
    "synopsis": "외계 난민 구역의 강제 이주를 맡은 직원에게 예기치 못한 변화가 찾아온다.",
    "reason": "외계 문명이라는 설정을 차별과 권력의 문제로 날카롭게 연결한다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/d7/District_nine_ver2.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/District_9"
  },
  {
    "id": "minority",
    "title": "마이너리티 리포트",
    "original": "MINORITY REPORT",
    "year": 2002,
    "kind": "영화",
    "rank": 29,
    "genres": [
      "SF",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 25분",
    "director": "스티븐 스필버그",
    "cast": "톰 크루즈 · 콜린 패럴",
    "synopsis": "범죄를 예측해 막는 조직의 수사관이 미래의 살인자로 지목되며 도망친다.",
    "reason": "예언을 믿는 사회에서 선택은 가능한가. 듄의 운명이라는 주제를 다른 방식으로 만난다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/4/44/Minority_Report_Poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Minority_Report"
  },
  {
    "id": "ai",
    "title": "에이 아이",
    "original": "A.I. ARTIFICIAL INTELLIGENCE",
    "year": 2001,
    "kind": "영화",
    "rank": 30,
    "genres": [
      "SF",
      "드라마"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 26분",
    "director": "스티븐 스필버그",
    "cast": "헤일리 조엘 오스먼트 · 주드 로",
    "synopsis": "사랑하도록 만들어진 로봇 소년이 자신을 받아 줄 곳을 찾아 여정을 시작한다.",
    "reason": "미래의 문명을 통해 사랑과 인간의 욕망을 오래 생각하게 하는 이야기.",
    "image": "https://upload.wikimedia.org/wikipedia/en/e/e6/AI_Poster.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/A.I._Artificial_Intelligence"
  },
  {
    "id": "eternal",
    "title": "이터널 선샤인",
    "original": "ETERNAL SUNSHINE OF THE SPOTLESS MIND",
    "year": 2004,
    "kind": "영화",
    "rank": 31,
    "genres": [
      "로맨스",
      "SF"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "1시간 48분",
    "director": "미셸 공드리",
    "cast": "짐 캐리 · 케이트 윈슬렛",
    "synopsis": "헤어진 연인을 잊기 위해 기억을 지우던 남자가 사라지는 추억 속에서 마음을 바꾼다.",
    "reason": "기억이라는 세계를 탐험하며 사랑의 불완전함을 받아들이는 로맨스.",
    "image": "https://upload.wikimedia.org/wikipedia/en/a/a4/Eternal_Sunshine_of_the_Spotless_Mind.png",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Eternal_Sunshine_of_the_Spotless_Mind"
  },
  {
    "id": "her",
    "title": "그녀",
    "original": "HER",
    "year": 2013,
    "kind": "영화",
    "rank": 32,
    "genres": [
      "로맨스",
      "SF"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 6분",
    "director": "스파이크 존즈",
    "cast": "호아킨 피닉스 · 스칼릿 조핸슨",
    "synopsis": "외로운 편지 대필 작가가 스스로 학습하는 운영체제와 특별한 관계를 맺는다.",
    "reason": "부드러운 미래의 풍경 안에서 연결과 외로움의 의미를 묻는다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/4/44/Her2013Poster.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Her_(film)"
  },
  {
    "id": "everything",
    "title": "에브리씽 에브리웨어 올 앳 원스",
    "original": "EVERYTHING EVERYWHERE ALL AT ONCE",
    "year": 2022,
    "kind": "영화",
    "rank": 33,
    "genres": [
      "SF",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 19분",
    "director": "대니얼 콴 · 대니얼 샤이너트",
    "cast": "양자경 · 키 호이 콴 · 스테파니 수",
    "synopsis": "세탁소를 운영하는 여성이 여러 우주의 자신과 연결되며 가족과 세계의 위기에 맞선다.",
    "reason": "무한한 가능성 끝에 가장 가까운 사람을 다시 바라보게 하는 독특한 모험.",
    "image": "https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Everything_Everywhere_All_at_Once"
  },
  {
    "id": "prestige",
    "title": "프레스티지",
    "original": "THE PRESTIGE",
    "year": 2006,
    "kind": "영화",
    "rank": 34,
    "genres": [
      "미스터리",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 10분",
    "director": "크리스토퍼 놀런",
    "cast": "크리스천 베일 · 휴 잭맨",
    "synopsis": "두 마술사가 최고의 무대를 만들기 위한 경쟁 속에서 서로의 삶까지 뒤흔든다.",
    "reason": "관객의 시선을 설계하는 이야기와 집착의 대가가 끝까지 맞물린다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/d2/Prestige_poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Prestige"
  },
  {
    "id": "memento",
    "title": "메멘토",
    "original": "MEMENTO",
    "year": 2000,
    "kind": "영화",
    "rank": 35,
    "genres": [
      "미스터리",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 53분",
    "director": "크리스토퍼 놀런",
    "cast": "가이 피어스 · 캐리앤 모스",
    "synopsis": "새로운 기억을 오래 간직하지 못하는 남자가 기록과 사진으로 아내의 사건을 추적한다.",
    "reason": "이야기의 순서를 따라가며 기억과 진실을 직접 의심하게 만드는 퍼즐.",
    "image": "https://upload.wikimedia.org/wikipedia/en/c/c7/Memento_poster.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Memento_(film)"
  },
  {
    "id": "shutter",
    "title": "셔터 아일랜드",
    "original": "SHUTTER ISLAND",
    "year": 2010,
    "kind": "영화",
    "rank": 36,
    "genres": [
      "미스터리",
      "스릴러"
    ],
    "mood": [
      "숨 막히는 긴장",
      "깊은 여운"
    ],
    "duration": "2시간 18분",
    "director": "마틴 스코세이지",
    "cast": "레오나르도 디카프리오 · 마크 러펄로",
    "synopsis": "외딴 섬의 정신병원에 도착한 연방보안관이 실종 사건의 단서를 조사한다.",
    "reason": "고립된 공간과 불안한 시선이 만들어 내는 짙은 심리 미스터리.",
    "image": "https://upload.wikimedia.org/wikipedia/en/7/76/Shutterislandposter.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Shutter_Island_(film)"
  },
  {
    "id": "gonegirl",
    "title": "나를 찾아줘",
    "original": "GONE GIRL",
    "year": 2014,
    "kind": "영화",
    "rank": 37,
    "genres": [
      "스릴러",
      "미스터리"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 29분",
    "director": "데이비드 핀처",
    "cast": "벤 애플렉 · 로저먼드 파이크",
    "synopsis": "결혼기념일에 아내가 사라지고 남편은 수사와 대중의 의심을 받는다.",
    "reason": "관계와 이미지, 미디어가 만드는 진실을 차갑고 정교하게 뒤집는다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/0/05/Gone_Girl_Poster.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Gone_Girl_(film)"
  },
  {
    "id": "prisoners",
    "title": "프리즈너스",
    "original": "PRISONERS",
    "year": 2013,
    "kind": "영화",
    "rank": 38,
    "genres": [
      "스릴러",
      "범죄"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 33분",
    "director": "드니 빌뇌브",
    "cast": "휴 잭맨 · 제이크 질런홀",
    "synopsis": "아이들이 실종되자 한 아버지와 담당 형사가 서로 다른 방식으로 진실을 좇는다.",
    "reason": "빌뇌브의 긴장 조율과 선택의 무게를 가장 어두운 현실에서 만나는 작품.",
    "image": "https://upload.wikimedia.org/wikipedia/en/6/63/Prisoners2013Poster.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Prisoners_(2013_film)"
  },
  {
    "id": "sicario",
    "title": "시카리오: 암살자의 도시",
    "original": "SICARIO",
    "year": 2015,
    "kind": "영화",
    "rank": 39,
    "genres": [
      "스릴러",
      "범죄"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 1분",
    "director": "드니 빌뇌브",
    "cast": "에밀리 블런트 · 베니시오 델 토로 · 조시 브롤린",
    "synopsis": "FBI 요원이 국경 지역의 마약 조직을 추적하는 특수 작전에 합류한다.",
    "reason": "풍경과 침묵만으로도 긴장을 만드는 연출, 불투명한 권력의 구조가 인상적이다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/4/4b/Sicario_poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Sicario_(2015_film)"
  },
  {
    "id": "nocountry",
    "title": "노인을 위한 나라는 없다",
    "original": "NO COUNTRY FOR OLD MEN",
    "year": 2007,
    "kind": "영화",
    "rank": 40,
    "genres": [
      "범죄",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 2분",
    "director": "조엘 코엔 · 에단 코엔",
    "cast": "토미 리 존스 · 하비에르 바르뎀",
    "synopsis": "사막에서 돈가방을 발견한 남자를 집요한 추격자와 늙은 보안관이 뒤쫓는다.",
    "reason": "황량한 풍경과 피할 수 없는 운명의 감각이 오래 남는 범죄극.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/8b/No_Country_for_Old_Men_poster.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/No_Country_for_Old_Men"
  },
  {
    "id": "shawshank",
    "title": "쇼생크 탈출",
    "original": "THE SHAWSHANK REDEMPTION",
    "year": 1994,
    "kind": "영화",
    "rank": 41,
    "genres": [
      "드라마",
      "범죄"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 22분",
    "director": "프랭크 다라본트",
    "cast": "팀 로빈스 · 모건 프리먼",
    "synopsis": "수감된 은행원 앤디가 교도소에서 우정을 쌓으며 희망을 지켜 나간다.",
    "reason": "시간을 견디는 인물과 차곡차곡 쌓이는 감정이 만드는 깊은 여운.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Shawshank_Redemption"
  },
  {
    "id": "godfather",
    "title": "대부",
    "original": "THE GODFATHER",
    "year": 1972,
    "kind": "영화",
    "rank": 42,
    "genres": [
      "범죄",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 55분",
    "director": "프랜시스 포드 코폴라",
    "cast": "말런 브랜도 · 알 파치노",
    "synopsis": "범죄 가문의 막내 마이클이 가족의 위기 속에서 권력의 중심으로 들어선다.",
    "reason": "가문과 승계, 보호라는 이름의 폭력. 듄의 권력 서사를 현실의 가족으로 옮겨 본다면.",
    "image": "https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Godfather"
  },
  {
    "id": "godfather2",
    "title": "대부 2",
    "original": "THE GODFATHER PART II",
    "year": 1974,
    "kind": "영화",
    "rank": 43,
    "genres": [
      "범죄",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "3시간 22분",
    "director": "프랜시스 포드 코폴라",
    "cast": "알 파치노 · 로버트 드니로",
    "synopsis": "비토의 젊은 시절과 마이클의 권력 확장이 교차하며 가문의 역사가 펼쳐진다.",
    "reason": "제국이 커질수록 개인이 잃는 것들을 두 세대의 시간으로 비춘다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/0/03/Godfather_part_ii.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Godfather_Part_II"
  },
  {
    "id": "fightclub",
    "title": "파이트 클럽",
    "original": "FIGHT CLUB",
    "year": 1999,
    "kind": "영화",
    "rank": 44,
    "genres": [
      "드라마",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 19분",
    "director": "데이비드 핀처",
    "cast": "에드워드 노턴 · 브래드 피트",
    "synopsis": "불면에 시달리는 회사원이 낯선 남자를 만나 비밀스러운 격투 모임을 만든다.",
    "reason": "소비와 정체성, 집단의 믿음이 어떻게 폭주하는지 거칠게 밀어붙인다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Fight_Club"
  },
  {
    "id": "seven",
    "title": "세븐",
    "original": "SEVEN",
    "year": 1995,
    "kind": "영화",
    "rank": 45,
    "genres": [
      "범죄",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 7분",
    "director": "데이비드 핀처",
    "cast": "모건 프리먼 · 브래드 피트",
    "synopsis": "은퇴를 앞둔 형사와 신참 형사가 일곱 가지 죄악을 따라 벌어지는 사건을 수사한다.",
    "reason": "도시의 어둠과 추적의 긴장이 마지막까지 이어지는 묵직한 범죄 스릴러.",
    "image": "https://upload.wikimedia.org/wikipedia/en/6/68/Seven_%28movie%29_poster.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Seven_(1995_film)"
  },
  {
    "id": "silence",
    "title": "양들의 침묵",
    "original": "THE SILENCE OF THE LAMBS",
    "year": 1991,
    "kind": "영화",
    "rank": 46,
    "genres": [
      "범죄",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 58분",
    "director": "조너선 드미",
    "cast": "조디 포스터 · 앤서니 홉킨스",
    "synopsis": "FBI 수습 요원이 연쇄 사건을 해결하기 위해 수감된 정신과 의사에게 도움을 구한다.",
    "reason": "대화와 눈빛만으로도 압도적인 긴장을 만드는 인물 중심의 수사극.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Silence_of_the_Lambs_(film)"
  },
  {
    "id": "whiplash",
    "title": "위플래쉬",
    "original": "WHIPLASH",
    "year": 2014,
    "kind": "영화",
    "rank": 47,
    "genres": [
      "드라마",
      "음악"
    ],
    "mood": [
      "숨 막히는 긴장",
      "깊은 여운"
    ],
    "duration": "1시간 46분",
    "director": "데이미언 셔젤",
    "cast": "마일스 텔러 · J. K. 시먼스",
    "synopsis": "최고의 드러머를 꿈꾸는 학생이 가혹한 지도 방식의 지휘자를 만난다.",
    "reason": "예술적 성취와 집착의 경계가 공연의 리듬처럼 팽팽하게 쌓인다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/0/01/Whiplash_poster.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Whiplash_(2014_film)"
  },
  {
    "id": "social",
    "title": "소셜 네트워크",
    "original": "THE SOCIAL NETWORK",
    "year": 2010,
    "kind": "영화",
    "rank": 48,
    "genres": [
      "드라마",
      "전기"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간",
    "director": "데이비드 핀처",
    "cast": "제시 아이젠버그 · 앤드루 가필드",
    "synopsis": "하버드 학생이 만든 소셜 서비스가 성장하면서 우정과 소유권을 둘러싼 갈등이 커진다.",
    "reason": "새로운 제국이 태어나는 순간을 날카로운 대사와 관계의 균열로 그린다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/8c/The_Social_Network_film_poster.png",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Social_Network"
  },
  {
    "id": "truman",
    "title": "트루먼 쇼",
    "original": "THE TRUMAN SHOW",
    "year": 1998,
    "kind": "영화",
    "rank": 49,
    "genres": [
      "드라마",
      "SF"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "1시간 43분",
    "director": "피터 위어",
    "cast": "짐 캐리 · 로라 리니",
    "synopsis": "평온한 도시에서 살아온 트루먼이 자신의 일상에 숨겨진 이상한 규칙을 발견한다.",
    "reason": "주어진 세계를 의심하고 경계 밖을 선택하는 용기가 따뜻하게 남는다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/c/cd/Trumanshow.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Truman_Show"
  },
  {
    "id": "budapest",
    "title": "그랜드 부다페스트 호텔",
    "original": "THE GRAND BUDAPEST HOTEL",
    "year": 2014,
    "kind": "영화",
    "rank": 50,
    "genres": [
      "코미디",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "1시간 39분",
    "director": "웨스 앤더슨",
    "cast": "레이프 파인스 · 토니 레볼로리",
    "synopsis": "전설적인 호텔 지배인과 로비 보이가 유산을 둘러싼 사건에 휘말린다.",
    "reason": "정교한 색감과 공간, 사라지는 시대에 대한 애정으로 완성한 작은 세계.",
    "image": "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Grand_Budapest_Hotel.png",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Grand_Budapest_Hotel"
  },
  {
    "id": "parasite",
    "title": "기생충",
    "original": "PARASITE",
    "year": 2019,
    "kind": "영화",
    "rank": 51,
    "genres": [
      "스릴러",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 12분",
    "director": "봉준호",
    "cast": "송강호 · 이선균 · 조여정",
    "synopsis": "형편이 어려운 가족이 부유한 집에 차례로 취업하면서 예상치 못한 일이 벌어진다.",
    "reason": "계단과 집의 구조가 곧 계급의 지도가 되는 촘촘한 이야기.",
    "image": "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png",
    "color": "#b18c58",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Parasite_(2019_film)"
  },
  {
    "id": "memories",
    "title": "살인의 추억",
    "original": "MEMORIES OF MURDER",
    "year": 2003,
    "kind": "영화",
    "rank": 52,
    "genres": [
      "범죄",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 12분",
    "director": "봉준호",
    "cast": "송강호 · 김상경",
    "synopsis": "시골 마을에서 이어지는 사건을 해결하기 위해 서로 다른 방식의 형사들이 힘을 모은다.",
    "reason": "사건의 미궁과 시대의 풍경, 인물의 무력감이 함께 남는 수사극.",
    "image": "https://upload.wikimedia.org/wikipedia/en/0/01/Salinui-chueok-south-korean-movie-poster-md.jpg",
    "color": "#6f8990",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Memories_of_Murder"
  },
  {
    "id": "oldboy",
    "title": "올드보이",
    "original": "OLDBOY",
    "year": 2003,
    "kind": "영화",
    "rank": 53,
    "genres": [
      "스릴러",
      "미스터리"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간",
    "director": "박찬욱",
    "cast": "최민식 · 유지태 · 강혜정",
    "synopsis": "이유도 모른 채 오랫동안 감금됐던 남자가 풀려난 뒤 자신을 가둔 사람을 찾는다.",
    "reason": "강렬한 화면과 정교하게 얽힌 복수의 구조. 잔혹한 분위기의 스릴러를 찾을 때.",
    "image": "https://upload.wikimedia.org/wikipedia/en/6/67/Oldboykoreanposter.jpg",
    "color": "#7d8561",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Oldboy_(2003_film)"
  },
  {
    "id": "handmaiden",
    "title": "아가씨",
    "original": "THE HANDMAIDEN",
    "year": 2016,
    "kind": "영화",
    "rank": 54,
    "genres": [
      "로맨스",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 25분",
    "director": "박찬욱",
    "cast": "김민희 · 김태리 · 하정우",
    "synopsis": "일제강점기 저택에 들어간 하녀가 상속녀를 둘러싼 사기 계획에 가담한다.",
    "reason": "서로 다른 시점과 욕망이 이야기를 새롭게 바꾸는 섬세한 성인 드라마.",
    "image": "https://upload.wikimedia.org/wikipedia/en/a/a2/The_Handmaiden_film.png",
    "color": "#8c727c",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/The_Handmaiden"
  },
  {
    "id": "decision",
    "title": "헤어질 결심",
    "original": "DECISION TO LEAVE",
    "year": 2022,
    "kind": "영화",
    "rank": 55,
    "genres": [
      "로맨스",
      "미스터리"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 18분",
    "director": "박찬욱",
    "cast": "박해일 · 탕웨이",
    "synopsis": "추락 사건을 조사하던 형사가 사망자의 아내에게 의심과 관심을 동시에 품는다.",
    "reason": "증거와 감정이 서로를 가리는 순간을 따라가는 절제된 미스터리 멜로.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/82/Decision_to_Leave_film_poster.jpg",
    "color": "#597b75",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Decision_to_Leave"
  },
  {
    "id": "burning",
    "title": "버닝",
    "original": "BURNING",
    "year": 2018,
    "kind": "영화",
    "rank": 56,
    "genres": [
      "미스터리",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 28분",
    "director": "이창동",
    "cast": "유아인 · 스티븐 연 · 전종서",
    "synopsis": "오랜만에 만난 친구와 그녀의 새로운 지인이 청년 종수의 일상에 들어온다.",
    "reason": "모호한 단서와 계급의 거리감이 서서히 불안을 키우는 느린 미스터리.",
    "image": "https://upload.wikimedia.org/wikipedia/en/4/45/Burning.png",
    "color": "#b18c58",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Burning_(2018_film)"
  },
  {
    "id": "mother",
    "title": "마더",
    "original": "MOTHER",
    "year": 2009,
    "kind": "영화",
    "rank": 57,
    "genres": [
      "미스터리",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 9분",
    "director": "봉준호",
    "cast": "김혜자 · 원빈",
    "synopsis": "아들이 범인으로 몰리자 한 어머니가 직접 진실을 찾아 나선다.",
    "reason": "보호와 집착이 겹치는 감정을 집요하게 따라가는 인물 중심의 이야기.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/80/Mother_film_poster.jpg",
    "color": "#6f8990",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Mother_(2009_film)"
  },
  {
    "id": "chaser",
    "title": "추격자",
    "original": "THE CHASER",
    "year": 2008,
    "kind": "영화",
    "rank": 58,
    "genres": [
      "범죄",
      "스릴러"
    ],
    "mood": [
      "숨 막히는 긴장"
    ],
    "duration": "2시간 3분",
    "director": "나홍진",
    "cast": "김윤석 · 하정우",
    "synopsis": "사라진 여성들을 찾던 전직 형사가 수상한 남자를 뒤쫓는다.",
    "reason": "한순간도 안심하기 어려운 추적과 시간의 압박이 강렬한 스릴러.",
    "image": "https://image.tmdb.org/t/p/w500/574WioDX9AC6VwbmhPGpwsH8waN.jpg",
    "color": "#7d8561",
    "region": "국내",
    "source": "https://www.themoviedb.org/movie/13855"
  },
  {
    "id": "manfrom",
    "title": "아저씨",
    "original": "THE MAN FROM NOWHERE",
    "year": 2010,
    "kind": "영화",
    "rank": 59,
    "genres": [
      "액션",
      "범죄"
    ],
    "mood": [
      "숨 막히는 긴장",
      "깊은 여운"
    ],
    "duration": "1시간 59분",
    "director": "이정범",
    "cast": "원빈 · 김새론",
    "synopsis": "홀로 살아가던 남자가 이웃 소녀를 구하기 위해 감춰 둔 과거와 마주한다.",
    "reason": "절제된 인물의 감정이 단단한 액션으로 터져 나오는 구출극.",
    "image": "https://image.tmdb.org/t/p/w500/14QbjXp8m3LN9l1U4SoBWy441kr.jpg",
    "color": "#8c727c",
    "region": "국내",
    "source": "https://www.themoviedb.org/movie/51608"
  },
  {
    "id": "busan",
    "title": "부산행",
    "original": "TRAIN TO BUSAN",
    "year": 2016,
    "kind": "영화",
    "rank": 60,
    "genres": [
      "액션",
      "스릴러"
    ],
    "mood": [
      "숨 막히는 긴장",
      "깊은 여운"
    ],
    "duration": "1시간 58분",
    "director": "연상호",
    "cast": "공유 · 정유미 · 마동석",
    "synopsis": "감염이 퍼지는 가운데 부산으로 향하는 열차 안에서 승객들이 살아남으려 한다.",
    "reason": "닫힌 공간의 속도감과 위기 속 인간의 선택이 선명한 생존극.",
    "image": "https://upload.wikimedia.org/wikipedia/en/9/95/Train_to_Busan.jpg",
    "color": "#597b75",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Train_to_Busan"
  },
  {
    "id": "newworld",
    "title": "신세계",
    "original": "NEW WORLD",
    "year": 2013,
    "kind": "영화",
    "rank": 61,
    "genres": [
      "범죄",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 14분",
    "director": "박훈정",
    "cast": "이정재 · 최민식 · 황정민",
    "synopsis": "범죄 조직에 잠입한 형사가 후계자 경쟁 속에서 충성과 정체성 사이에 놓인다.",
    "reason": "가문 대신 조직, 왕위 대신 회장직. 권력 승계와 이중 정체성의 긴장을 즐긴다면.",
    "image": "https://upload.wikimedia.org/wikipedia/en/3/3f/New_World2013-poster.jpg",
    "color": "#b18c58",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/New_World_(2013_film)"
  },
  {
    "id": "assassination",
    "title": "암살",
    "original": "ASSASSINATION",
    "year": 2015,
    "kind": "영화",
    "rank": 62,
    "genres": [
      "액션",
      "역사"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 20분",
    "director": "최동훈",
    "cast": "전지현 · 이정재 · 하정우",
    "synopsis": "일제강점기 독립군 암살단이 경성에서 중요한 작전을 준비한다.",
    "reason": "서로 다른 목적을 가진 인물들이 만나는 대규모 시대 액션.",
    "image": "https://upload.wikimedia.org/wikipedia/en/5/57/Assassination_%28poster%29.jpg",
    "color": "#6f8990",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Assassination_(2015_film)"
  },
  {
    "id": "shadows",
    "title": "밀정",
    "original": "THE AGE OF SHADOWS",
    "year": 2016,
    "kind": "영화",
    "rank": 63,
    "genres": [
      "스릴러",
      "역사"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 20분",
    "director": "김지운",
    "cast": "송강호 · 공유 · 한지민",
    "synopsis": "일제강점기 경찰과 의열단원이 서로의 의도를 숨긴 채 위험한 거래를 이어 간다.",
    "reason": "의심과 신뢰가 뒤집히는 첩보전, 공간을 활용한 긴장감이 돋보인다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/e/ea/The_Age_of_Shadows_%28film%29.jpg",
    "color": "#7d8561",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/The_Age_of_Shadows"
  },
  {
    "id": "taxi",
    "title": "택시운전사",
    "original": "A TAXI DRIVER",
    "year": 2017,
    "kind": "영화",
    "rank": 64,
    "genres": [
      "드라마",
      "역사"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 17분",
    "director": "장훈",
    "cast": "송강호 · 토마스 크레치만 · 유해진",
    "synopsis": "서울의 택시기사가 독일 기자를 태우고 광주로 향한다.",
    "reason": "거대한 역사 속에 들어선 평범한 사람의 시선과 변화를 따라간다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/2/23/A_Taxi_Driver.jpg",
    "color": "#8c727c",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/A_Taxi_Driver"
  },
  {
    "id": "nineteen87",
    "title": "1987",
    "original": "1987: WHEN THE DAY COMES",
    "year": 2017,
    "kind": "영화",
    "rank": 65,
    "genres": [
      "드라마",
      "역사"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 9분",
    "director": "장준환",
    "cast": "김윤석 · 하정우 · 유해진",
    "synopsis": "한 대학생의 죽음을 숨기려는 권력에 맞서 여러 사람들이 진실을 이어 나른다.",
    "reason": "한 명의 영웅보다 서로 연결된 선택들이 시대를 바꾸는 과정을 보여 준다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/87/1987_When_the_Day_Comes.jpg",
    "color": "#597b75",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/1987%3A_When_the_Day_Comes"
  },
  {
    "id": "seoul",
    "title": "서울의 봄",
    "original": "12.12: THE DAY",
    "year": 2023,
    "kind": "영화",
    "rank": 66,
    "genres": [
      "드라마",
      "역사"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 21분",
    "director": "김성수",
    "cast": "황정민 · 정우성 · 이성민",
    "synopsis": "1979년 서울, 군사 반란을 일으킨 세력과 이를 저지하려는 이들의 긴 밤이 시작된다.",
    "reason": "권력의 향방이 바뀌는 시간을 밀도 높은 대치와 선택으로 압축한다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/fc/12.12-_The_Day.jpg",
    "color": "#b18c58",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/12.12%3A_The_Day"
  },
  {
    "id": "exhuma",
    "title": "파묘",
    "original": "EXHUMA",
    "year": 2024,
    "kind": "영화",
    "rank": 67,
    "genres": [
      "미스터리",
      "공포"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 14분",
    "director": "장재현",
    "cast": "최민식 · 김고은 · 유해진 · 이도현",
    "synopsis": "거액의 의뢰를 받은 풍수사와 무속인들이 오래된 묘를 옮기다 숨겨진 비밀을 깨운다.",
    "reason": "의식과 땅에 새겨진 역사를 독특한 규칙의 오컬트 세계로 엮었다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/1/13/Exhuma_film_poster.jpg",
    "color": "#6f8990",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Exhuma"
  },
  {
    "id": "concrete",
    "title": "콘크리트 유토피아",
    "original": "CONCRETE UTOPIA",
    "year": 2023,
    "kind": "영화",
    "rank": 68,
    "genres": [
      "드라마",
      "스릴러"
    ],
    "mood": [
      "묵직한 서사",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 10분",
    "director": "엄태화",
    "cast": "이병헌 · 박서준 · 박보영",
    "synopsis": "대지진 이후 유일하게 남은 아파트에서 주민들이 생존을 위한 규칙을 정한다.",
    "reason": "닫힌 공동체에서 탄생하는 지도자와 믿음, 자원 배분의 정치가 흥미롭다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/a/ac/Concrete_Utopia.jpeg",
    "color": "#7d8561",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Concrete_Utopia"
  },
  {
    "id": "littleforest",
    "title": "리틀 포레스트",
    "original": "LITTLE FOREST",
    "year": 2018,
    "kind": "영화",
    "rank": 69,
    "genres": [
      "드라마"
    ],
    "mood": [
      "깊은 여운"
    ],
    "duration": "1시간 43분",
    "director": "임순례",
    "cast": "김태리 · 류준열 · 진기주",
    "synopsis": "도시 생활을 멈추고 고향으로 돌아온 혜원이 사계절의 음식과 친구들 속에서 자신을 돌아본다.",
    "reason": "거대한 세계를 여행한 뒤 잠시 숨을 고르고 싶은 날의 조용한 선택.",
    "image": "https://image.tmdb.org/t/p/w500/adoiOpcuBUKeEqfzLqY47VBZN86.jpg",
    "color": "#8c727c",
    "region": "국내",
    "source": "https://www.themoviedb.org/movie/448491"
  },
  {
    "id": "exit",
    "title": "엑시트",
    "original": "EXIT",
    "year": 2019,
    "kind": "영화",
    "rank": 70,
    "genres": [
      "액션",
      "코미디"
    ],
    "mood": [
      "숨 막히는 긴장",
      "깊은 여운"
    ],
    "duration": "1시간 43분",
    "director": "이상근",
    "cast": "조정석 · 임윤아",
    "synopsis": "도심에 유독 가스가 퍼지자 두 사람이 건물 위를 오르며 탈출을 시도한다.",
    "reason": "명확한 목표와 공간 활용, 생활감 있는 인물이 만드는 경쾌한 생존 액션.",
    "image": "https://upload.wikimedia.org/wikipedia/en/b/b4/Exit_%282019_film%29.jpg",
    "color": "#597b75",
    "region": "국내",
    "source": "https://en.wikipedia.org/wiki/Exit_(2019_film)"
  },
  {
    "id": "lalaland",
    "title": "라라랜드",
    "original": "LA LA LAND",
    "year": 2016,
    "kind": "영화",
    "rank": 71,
    "genres": [
      "로맨스",
      "음악"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 8분",
    "director": "데이미언 셔젤",
    "cast": "라이언 고슬링 · 에마 스톤",
    "synopsis": "로스앤젤레스에서 꿈을 좇는 배우 지망생과 재즈 피아니스트가 사랑에 빠진다.",
    "reason": "화려한 색채와 꿈, 서로 다른 미래에 대한 감정이 오래 남는 로맨스.",
    "image": "https://upload.wikimedia.org/wikipedia/en/a/ab/La_La_Land_%28film%29.png",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/La_La_Land"
  },
  {
    "id": "beforesunrise",
    "title": "비포 선라이즈",
    "original": "BEFORE SUNRISE",
    "year": 1995,
    "kind": "영화",
    "rank": 72,
    "genres": [
      "로맨스",
      "드라마"
    ],
    "mood": [
      "깊은 여운"
    ],
    "duration": "1시간 41분",
    "director": "리처드 링클레이터",
    "cast": "에단 호크 · 줄리 델피",
    "synopsis": "기차에서 만난 두 여행자가 빈의 거리를 걸으며 하룻밤 동안 대화를 나눈다.",
    "reason": "거창한 사건 없이도 두 인물의 대화가 하나의 세계가 되는 영화.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/da/Before_Sunrise_poster.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Before_Sunrise"
  },
  {
    "id": "beforesunset",
    "title": "비포 선셋",
    "original": "BEFORE SUNSET",
    "year": 2004,
    "kind": "영화",
    "rank": 73,
    "genres": [
      "로맨스",
      "드라마"
    ],
    "mood": [
      "깊은 여운"
    ],
    "duration": "1시간 20분",
    "director": "리처드 링클레이터",
    "cast": "에단 호크 · 줄리 델피",
    "synopsis": "오래전 빈에서 만났던 두 사람이 파리에서 다시 만나 짧은 시간을 함께 걷는다.",
    "reason": "흘러간 시간이 사랑과 선택을 어떻게 바꾸는지 섬세하게 듣게 한다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/d1/Before_Sunset_poster.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Before_Sunset"
  },
  {
    "id": "abouttime",
    "title": "어바웃 타임",
    "original": "ABOUT TIME",
    "year": 2013,
    "kind": "영화",
    "rank": 74,
    "genres": [
      "로맨스",
      "판타지"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 3분",
    "director": "리처드 커티스",
    "cast": "도널 글리슨 · 레이철 맥아담스",
    "synopsis": "시간을 되돌리는 능력을 알게 된 청년이 사랑과 일상 속에서 그 의미를 배운다.",
    "reason": "특별한 능력보다 평범한 하루의 가치를 발견하는 따뜻한 이야기.",
    "image": "https://upload.wikimedia.org/wikipedia/en/7/7c/About_Time_%282013_film%29_Poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/About_Time_(2013_film)"
  },
  {
    "id": "notebook",
    "title": "노트북",
    "original": "THE NOTEBOOK",
    "year": 2004,
    "kind": "영화",
    "rank": 75,
    "genres": [
      "로맨스",
      "드라마"
    ],
    "mood": [
      "깊은 여운"
    ],
    "duration": "2시간 3분",
    "director": "닉 카사베티스",
    "cast": "라이언 고슬링 · 레이철 맥아담스",
    "synopsis": "서로 다른 환경에서 자란 두 사람이 사랑과 이별을 거쳐 오랜 시간을 이어 간다.",
    "reason": "한 관계의 시간을 끝까지 따라가고 싶은 날에 어울리는 정통 멜로.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/86/Posternotebook.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Notebook"
  },
  {
    "id": "pastlives",
    "title": "패스트 라이브즈",
    "original": "PAST LIVES",
    "year": 2023,
    "kind": "영화",
    "rank": 76,
    "genres": [
      "로맨스",
      "드라마"
    ],
    "mood": [
      "깊은 여운"
    ],
    "duration": "1시간 46분",
    "director": "셀린 송",
    "cast": "그레타 리 · 유태오 · 존 마가로",
    "synopsis": "어린 시절 헤어진 두 친구가 여러 해 뒤 뉴욕에서 다시 만난다.",
    "reason": "다른 삶의 가능성과 지금의 선택 사이에 남는 감정을 담담하게 비춘다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/da/Past_Lives_film_poster.png",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Past_Lives_(film)"
  },
  {
    "id": "portrait",
    "title": "타오르는 여인의 초상",
    "original": "PORTRAIT OF A LADY ON FIRE",
    "year": 2019,
    "kind": "영화",
    "rank": 77,
    "genres": [
      "로맨스",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 2분",
    "director": "셀린 시아마",
    "cast": "노에미 메를랑 · 아델 에넬",
    "synopsis": "초상화를 의뢰받은 화가가 모델과 함께 지내며 서로를 새롭게 바라보게 된다.",
    "reason": "시선과 침묵, 기억의 이미지가 만드는 섬세하고 절제된 사랑 이야기.",
    "image": "https://upload.wikimedia.org/wikipedia/en/c/cb/Portrait_of_a_Lady_on_Fire.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Portrait_of_a_Lady_on_Fire"
  },
  {
    "id": "inthemood",
    "title": "화양연화",
    "original": "IN THE MOOD FOR LOVE",
    "year": 2000,
    "kind": "영화",
    "rank": 78,
    "genres": [
      "로맨스",
      "드라마"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "1시간 38분",
    "director": "왕가위",
    "cast": "양조위 · 장만옥",
    "synopsis": "같은 날 이사 온 두 이웃이 배우자들의 비밀을 알게 되며 가까워진다.",
    "reason": "공간과 색, 말하지 못한 감정으로 완성하는 짙은 여운의 멜로.",
    "image": "https://upload.wikimedia.org/wikipedia/en/4/45/In_the_Mood_for_Love_movie.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/In_the_Mood_for_Love"
  },
  {
    "id": "amelie",
    "title": "아멜리에",
    "original": "AMÉLIE",
    "year": 2001,
    "kind": "영화",
    "rank": 79,
    "genres": [
      "로맨스",
      "코미디"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 2분",
    "director": "장피에르 주네",
    "cast": "오드레 토투 · 마티외 카소비츠",
    "synopsis": "파리의 카페에서 일하는 아멜리가 주변 사람들의 삶을 조금씩 바꾸기 시작한다.",
    "reason": "세상을 바라보는 작은 습관이 색채 가득한 상상의 공간으로 펼쳐진다.",
    "image": "https://image.tmdb.org/t/p/w500/EkQ9Lu1NFnxfPSGizktuLJuxdv.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://www.themoviedb.org/movie/194"
  },
  {
    "id": "littlewomen",
    "title": "작은 아씨들",
    "original": "LITTLE WOMEN",
    "year": 2019,
    "kind": "영화",
    "rank": 80,
    "genres": [
      "드라마",
      "로맨스"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "2시간 15분",
    "director": "그레타 거윅",
    "cast": "시얼샤 로넌 · 플로렌스 퓨 · 에마 왓슨",
    "synopsis": "네 자매가 서로 다른 꿈과 사랑을 선택하며 자신만의 삶을 만들어 간다.",
    "reason": "익숙한 고전을 시간의 교차와 각자의 목소리로 새롭게 발견하는 영화.",
    "image": "https://upload.wikimedia.org/wikipedia/en/9/9d/Little_Women_%282019_film%29.jpeg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Little_Women_(2019_film)"
  },
  {
    "id": "spirited",
    "title": "센과 치히로의 행방불명",
    "original": "SPIRITED AWAY",
    "year": 2001,
    "kind": "영화",
    "rank": 81,
    "genres": [
      "애니메이션",
      "판타지"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 5분",
    "director": "미야자키 하야오",
    "cast": "히이라기 루미 · 이리노 미유",
    "synopsis": "낯선 신들의 세계에 들어선 소녀 치히로가 부모를 구하고 자신의 이름을 지키려 한다.",
    "reason": "독창적인 생물과 규칙이 살아 있는 세계에 자연스럽게 빠져드는 모험.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Spirited_Away"
  },
  {
    "id": "mononoke",
    "title": "모노노케 히메",
    "original": "PRINCESS MONONOKE",
    "year": 1997,
    "kind": "영화",
    "rank": 82,
    "genres": [
      "애니메이션",
      "판타지"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 13분",
    "director": "미야자키 하야오",
    "cast": "마쓰다 요지 · 이시다 유리코",
    "synopsis": "저주를 풀기 위해 여행하던 아시타카가 숲의 신들과 인간의 갈등에 들어선다.",
    "reason": "자원과 생태, 문명의 충돌을 한쪽의 선악으로 단정하지 않는 장대한 이야기.",
    "image": "https://upload.wikimedia.org/wikipedia/en/8/8c/Princess_Mononoke_Japanese_poster.png",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Princess_Mononoke"
  },
  {
    "id": "howl",
    "title": "하울의 움직이는 성",
    "original": "HOWL'S MOVING CASTLE",
    "year": 2004,
    "kind": "영화",
    "rank": 83,
    "genres": [
      "애니메이션",
      "판타지"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "1시간 59분",
    "director": "미야자키 하야오",
    "cast": "바이쇼 지에코 · 기무라 다쿠야",
    "synopsis": "저주로 노인이 된 소피가 마법사 하울의 움직이는 성에 들어가 함께 생활한다.",
    "reason": "살아 움직이는 공간과 전쟁의 그림자, 다정한 인물이 만나는 판타지.",
    "image": "https://upload.wikimedia.org/wikipedia/en/a/a0/Howls-moving-castleposter.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Howl's_Moving_Castle_(film)"
  },
  {
    "id": "yourname",
    "title": "너의 이름은.",
    "original": "YOUR NAME",
    "year": 2016,
    "kind": "영화",
    "rank": 84,
    "genres": [
      "애니메이션",
      "로맨스"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "1시간 46분",
    "director": "신카이 마코토",
    "cast": "가미키 류노스케 · 가미시라이시 모네",
    "synopsis": "멀리 떨어진 소년과 소녀의 몸이 뒤바뀌면서 시간과 공간을 넘는 연결이 생겨난다.",
    "reason": "빛과 풍경, 만남을 향한 감정이 하나로 커지는 판타지 로맨스.",
    "image": "https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Your_Name"
  },
  {
    "id": "suzume",
    "title": "스즈메의 문단속",
    "original": "SUZUME",
    "year": 2022,
    "kind": "영화",
    "rank": 85,
    "genres": [
      "애니메이션",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 2분",
    "director": "신카이 마코토",
    "cast": "하라 나노카 · 마쓰무라 호쿠토",
    "synopsis": "소녀 스즈메가 재난을 부르는 문을 닫기 위해 일본 곳곳을 여행한다.",
    "reason": "일상의 공간에 겹쳐진 다른 세계와 상실을 마주하는 여정.",
    "image": "https://image.tmdb.org/t/p/w500/95cnAy1nqjoEev1YkaXrSf0NDa1.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://www.themoviedb.org/movie/916224"
  },
  {
    "id": "akira",
    "title": "아키라",
    "original": "AKIRA",
    "year": 1988,
    "kind": "영화",
    "rank": 86,
    "genres": [
      "애니메이션",
      "SF"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 4분",
    "director": "오토모 가쓰히로",
    "cast": "이와타 미쓰오 · 사사키 노조무",
    "synopsis": "네오도쿄의 소년 데쓰오가 거대한 힘을 얻으면서 도시 전체가 격변에 휘말린다.",
    "reason": "압도적인 도시의 밀도와 권력, 통제할 수 없는 힘이 충돌하는 사이버펑크.",
    "image": "https://image.tmdb.org/t/p/w500/o5x9TTsTagSVsVe2lzcIDLRrmjm.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://www.themoviedb.org/movie/149"
  },
  {
    "id": "ghostshell",
    "title": "공각기동대",
    "original": "GHOST IN THE SHELL",
    "year": 1995,
    "kind": "영화",
    "rank": 87,
    "genres": [
      "애니메이션",
      "SF"
    ],
    "mood": [
      "묵직한 서사",
      "깊은 여운"
    ],
    "duration": "1시간 23분",
    "director": "오시이 마모루",
    "cast": "다나카 아쓰코 · 오쓰카 아키오",
    "synopsis": "전뇌화된 미래 도시에서 특수부대 요원이 정체불명의 해커를 추적한다.",
    "reason": "인간과 기계의 경계, 자아와 기억을 묻는 사색적인 미래 풍경.",
    "image": "https://image.tmdb.org/t/p/w500/piOTBFKd67p3ASodBjq5eOT8c4I.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://www.themoviedb.org/movie/9323"
  },
  {
    "id": "walle",
    "title": "월-E",
    "original": "WALL-E",
    "year": 2008,
    "kind": "영화",
    "rank": 88,
    "genres": [
      "애니메이션",
      "SF"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "1시간 38분",
    "director": "앤드루 스탠턴",
    "cast": "벤 버트 · 엘리사 나이트",
    "synopsis": "버려진 지구에서 쓰레기를 정리하던 로봇이 탐사 로봇 이브를 따라 우주로 향한다.",
    "reason": "작은 로봇의 몸짓으로 문명의 미래와 연결의 기쁨을 이야기한다.",
    "image": "https://image.tmdb.org/t/p/w500/skTzymk67FfQSfGvwp4JSAqje4Z.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/WALL-E"
  },
  {
    "id": "coco",
    "title": "코코",
    "original": "COCO",
    "year": 2017,
    "kind": "영화",
    "rank": 89,
    "genres": [
      "애니메이션",
      "판타지"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "1시간 45분",
    "director": "리 언크리치",
    "cast": "앤서니 곤살레스 · 가엘 가르시아 베르날",
    "synopsis": "음악가를 꿈꾸는 소년 미겔이 죽은 자들의 세계에서 가족의 비밀을 찾아간다.",
    "reason": "낯선 세계를 발견하는 즐거움과 기억되는 것의 의미가 따뜻하게 만난다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Coco_(2017_film)"
  },
  {
    "id": "spiderverse",
    "title": "스파이더맨: 뉴 유니버스",
    "original": "SPIDER-MAN: INTO THE SPIDER-VERSE",
    "year": 2018,
    "kind": "영화",
    "rank": 90,
    "genres": [
      "애니메이션",
      "액션"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "1시간 57분",
    "director": "밥 퍼시케티 · 피터 램지 · 로드니 로스먼",
    "cast": "셔메이크 무어 · 헤일리 스타인펠드",
    "synopsis": "새로운 능력을 얻은 마일스가 다른 차원의 스파이더맨들과 함께 도시를 지키려 한다.",
    "reason": "만화의 시각 언어를 움직이는 화면으로 확장하며 새로운 영웅의 시작을 그린다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Spider-Man:_Into_the_Spider-Verse"
  },
  {
    "id": "spideracross",
    "title": "스파이더맨: 어크로스 더 유니버스",
    "original": "SPIDER-MAN: ACROSS THE SPIDER-VERSE",
    "year": 2023,
    "kind": "영화",
    "rank": 91,
    "genres": [
      "애니메이션",
      "액션"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 20분",
    "director": "조아킹 두스 산투스 · 켐프 파워스 · 저스틴 K. 톰프슨",
    "cast": "셔메이크 무어 · 헤일리 스타인펠드",
    "synopsis": "마일스가 여러 차원의 스파이더 사회를 만나 정해진 운명과 자신의 선택 사이에 선다.",
    "reason": "각기 다른 그림체의 세계가 영웅의 운명을 둘러싼 갈등으로 연결된다. 후속 이야기로 이어지는 구성.",
    "image": "https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Spider-Man:_Across_the_Spider-Verse"
  },
  {
    "id": "intowild",
    "title": "인투 더 와일드",
    "original": "INTO THE WILD",
    "year": 2007,
    "kind": "영화",
    "rank": 92,
    "genres": [
      "드라마",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 28분",
    "director": "숀 펜",
    "cast": "에밀 허시 · 마샤 게이 하든",
    "synopsis": "대학을 졸업한 청년이 익숙한 삶을 떠나 알래스카를 향한 여행을 시작한다.",
    "reason": "끝없는 자연과 자유에 대한 갈망, 홀로 살아간다는 질문을 따라간다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/d/dc/Into_the_Wild_%282007_film_poster%29.png",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Into_the_Wild_(film)"
  },
  {
    "id": "lifeofpi",
    "title": "라이프 오브 파이",
    "original": "LIFE OF PI",
    "year": 2012,
    "kind": "영화",
    "rank": 93,
    "genres": [
      "모험",
      "드라마"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 7분",
    "director": "이안",
    "cast": "수라즈 샤르마 · 이르판 칸",
    "synopsis": "난파선에서 살아남은 소년이 벵골호랑이와 함께 작은 구명보트에 남겨진다.",
    "reason": "바다의 경이로운 이미지와 이야기, 믿음에 대한 질문이 겹친다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/5/57/Life_of_Pi_2012_Poster.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Life_of_Pi_(film)"
  },
  {
    "id": "revenant",
    "title": "레버넌트: 죽음에서 돌아온 자",
    "original": "THE REVENANT",
    "year": 2015,
    "kind": "영화",
    "rank": 94,
    "genres": [
      "모험",
      "드라마"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 36분",
    "director": "알레한드로 곤살레스 이냐리투",
    "cast": "레오나르도 디카프리오 · 톰 하디",
    "synopsis": "북미의 혹독한 자연에서 버려진 사냥꾼이 살아 돌아가기 위한 여정을 시작한다.",
    "reason": "거대한 자연 앞에 놓인 인간의 집념을 차가운 풍경 속에서 체험한다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/b/b6/The_Revenant_2015_film_poster.jpg",
    "color": "#8c727c",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Revenant_(2015_film)"
  },
  {
    "id": "war1917",
    "title": "1917",
    "original": "1917",
    "year": 2019,
    "kind": "영화",
    "rank": 95,
    "genres": [
      "전쟁",
      "드라마"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 59분",
    "director": "샘 멘데스",
    "cast": "조지 매카이 · 딘찰스 채프먼",
    "synopsis": "제1차 세계대전 중 두 병사가 공격을 중단시키는 명령을 전달하기 위해 전선을 가로지른다.",
    "reason": "인물과 함께 이동하는 화면이 임무의 시간과 위험을 직접 느끼게 한다.",
    "image": "https://upload.wikimedia.org/wikipedia/en/f/fe/1917_%282019%29_Film_Poster.jpeg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/1917_(2019_film)"
  },
  {
    "id": "creator",
    "title": "크리에이터",
    "original": "THE CREATOR",
    "year": 2023,
    "kind": "영화",
    "rank": 96,
    "genres": [
      "SF",
      "액션"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 13분",
    "director": "가렛 에드워즈",
    "cast": "존 데이비드 워싱턴 · 매들린 유나 보일스",
    "synopsis": "인간과 AI의 전쟁 속에서 전직 특수부대 요원이 예상하지 못한 존재를 보호하게 된다.",
    "reason": "자연과 거대한 기계 문명이 섞인 풍경을 탐험하고 싶을 때.",
    "image": "https://upload.wikimedia.org/wikipedia/en/9/94/The_Creator_2023_poster.jpg",
    "color": "#b18c58",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/The_Creator_(2023_film)"
  },
  {
    "id": "mickey",
    "title": "미키 17",
    "original": "MICKEY 17",
    "year": 2025,
    "kind": "영화",
    "rank": 97,
    "genres": [
      "SF",
      "블랙코미디"
    ],
    "mood": [
      "경이로운 세계",
      "묵직한 서사"
    ],
    "duration": "2시간 17분",
    "director": "봉준호",
    "cast": "로버트 패틴슨 · 나오미 애키",
    "synopsis": "죽을 때마다 새 몸으로 출력되는 직원 미키의 다음 복제체가 먼저 깨어나며 문제가 생긴다.",
    "reason": "행성 개척과 계급, 노동의 문제를 독특한 복제인간 설정으로 비튼다.",
    "image": "https://image.tmdb.org/t/p/w500/mH7QnJDxQibVZw0M66IBZbsw2O6.jpg",
    "color": "#6f8990",
    "region": "해외",
    "source": "https://www.themoviedb.org/movie/696506"
  },
  {
    "id": "alien",
    "title": "에이리언: 로물루스",
    "original": "ALIEN: ROMULUS",
    "year": 2024,
    "kind": "영화",
    "rank": 98,
    "genres": [
      "SF",
      "공포"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "1시간 59분",
    "director": "페데 알바레스",
    "cast": "케일리 스페이니 · 데이비드 존슨",
    "synopsis": "버려진 우주 정거장에 들어간 젊은 개척자들이 위험한 생명체와 마주한다.",
    "reason": "우주 공간의 물성과 폐쇄된 통로가 만들어 내는 밀도 높은 생존 공포.",
    "image": "https://upload.wikimedia.org/wikipedia/en/c/cb/Alien_Romulus_2024_%28poster%29.jpg",
    "color": "#7d8561",
    "region": "해외",
    "source": "https://en.wikipedia.org/wiki/Alien%3A_Romulus"
  },
  {
    "id": "space",
    "title": "승리호",
    "original": "SPACE SWEEPERS",
    "year": 2021,
    "kind": "영화",
    "rank": 99,
    "genres": [
      "SF",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "깊은 여운"
    ],
    "duration": "2시간 16분",
    "director": "조성희",
    "cast": "송중기 · 김태리 · 진선규 · 유해진",
    "synopsis": "우주 쓰레기를 수거하는 선원들이 수상한 아이를 발견하고 거대한 사건에 휘말린다.",
    "reason": "개성 있는 팀과 생활감 있는 우주를 만나는 한국형 우주 모험.",
    "image": "https://image.tmdb.org/t/p/w500/vOefWMYqC1S3aiCTD5MD8HeXl0Y.jpg",
    "color": "#8c727c",
    "region": "국내",
    "source": "https://www.themoviedb.org/movie/581389"
  },
  {
    "id": "furiosa",
    "title": "퓨리오사: 매드맥스 사가",
    "original": "FURIOSA: A MAD MAX SAGA",
    "year": 2024,
    "kind": "영화",
    "rank": 100,
    "genres": [
      "액션",
      "모험"
    ],
    "mood": [
      "경이로운 세계",
      "숨 막히는 긴장"
    ],
    "duration": "2시간 28분",
    "director": "조지 밀러",
    "cast": "안야 테일러조이 · 크리스 헴스워스",
    "synopsis": "고향에서 납치된 퓨리오사가 황무지의 권력 다툼 속에서 살아남으며 돌아갈 길을 찾는다.",
    "reason": "사막의 자원과 거점, 지배자들의 전쟁을 더 긴 시간의 서사로 확장한다.",
    "image": "https://image.tmdb.org/t/p/w500/zaUFDdJidS4Nyyd6jb2Ok3Kq4Vo.jpg",
    "color": "#597b75",
    "region": "해외",
    "source": "https://www.themoviedb.org/movie/786892"
  }
];

