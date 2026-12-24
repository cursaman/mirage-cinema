'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Bookmark, Check, ChevronDown, ChevronLeft, ChevronRight, Compass, Film, Globe2, Menu, Plus, Search, SlidersHorizontal, Sparkles, X, Eye, RotateCcw, Trophy, LayoutGrid, ListOrdered, Info } from 'lucide-react';
import { catalog, rankedMovies, moods, type Mood, type Title } from '@/lib/catalog';

type View = '전체' | '영화' | '시리즈' | '내 리스트';
type Preferences = {saved: string[]; seen: string[]};
const storageKey = 'mirage-cinema:v1';
function readPreferences(): Preferences {
  try { const value = JSON.parse(localStorage.getItem(storageKey) || '{}'); const valid = (v: unknown) => Array.isArray(v) ? v.filter((id): id is string => typeof id === 'string' && catalog.some(t => t.id === id)) : []; return {saved: valid(value.saved), seen: valid(value.seen)}; } catch { return {saved: [], seen: []}; }
}

function Artwork({title, eager = false}: {title: Title; eager?: boolean}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {setFailed(false);}, [title.image]);
  return <div className={`artwork ${failed ? 'artwork-fallback' : ''}`} style={{'--art-color': title.color} as React.CSSProperties}>
    {!failed && <img src={title.image} alt={`${title.title} ${title.image.includes('unsplash') ? '분위기 이미지' : '포스터'}`} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />}
    {(title.image.includes('unsplash') || failed) && <div className="editorial-title"><span>MIRAGE COLLECTION</span><strong>{title.original}</strong><i>{title.title}</i></div>}
  </div>;
}

function Shelf({id, eyebrow, heading, description, items, saved, onSelect, onSave, ranked = false, onBrowse}: {
  id: string; eyebrow: string; heading: string; description: string; items: Title[]; saved: string[];
  onSelect: (title: Title) => void; onSave: (id: string) => void; ranked?: boolean; onBrowse?: () => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const updateArrows = () => {const el=track.current;if(el){setAtStart(el.scrollLeft<4);setAtEnd(el.scrollLeft+el.clientWidth>=el.scrollWidth-4);}};
  useEffect(() => {
    updateArrows();
    const observer = new ResizeObserver(updateArrows);
    if(track.current)observer.observe(track.current);
    return () => observer.disconnect();
  }, [items.length]);
  if(!items.length)return null;
  return <section className={`shelf-section ${ranked ? 'top-ten-section' : ''}`} aria-labelledby={`${id}-heading`}>
    <div className="section-heading"><div><p className="eyebrow muted">{eyebrow}</p><h2 id={`${id}-heading`}>{heading}<span className="accent-dot">.</span></h2><p className="section-description">{description}</p></div><div className="rail-controls">{onBrowse && <button className="browse-ranking" onClick={onBrowse}>전체 100위 보기 <ArrowRight size={13}/></button>}<button className="icon-button" disabled={atStart} aria-label={`${heading} 이전`} onClick={() => track.current?.scrollBy({left:-(track.current.clientWidth*.8),behavior:'smooth'})}><ChevronLeft size={20}/></button><button className="icon-button" disabled={atEnd} aria-label={`${heading} 다음`} onClick={() => track.current?.scrollBy({left:track.current.clientWidth*.8,behavior:'smooth'})}><ChevronRight size={20}/></button></div></div>
    <div className={ranked ? 'top-ten-track' : 'poster-rail shelf-track'} ref={track} onScroll={updateArrows}>
      {items.map(t => <article key={t.id} className={`poster-card ${ranked ? 'ranked-card' : ''}`} data-rank={t.rank}>
        {ranked && <span className="giant-rank" aria-hidden="true">{t.rank}</span>}
        <div className="shelf-poster-content"><div className="poster-wrapper"><button className="poster-open" onClick={() => onSelect(t)} aria-label={`${t.rank ? `${t.rank}위 ` : ''}${t.title} 상세 보기`}><Artwork title={t}/><span className="poster-shade"/><span className="poster-detail">작품 살펴보기 <ArrowRight size={17}/></span></button><span className="poster-label">{ranked ? 'MIRAGE TOP 10' : t.rank ? `#${String(t.rank).padStart(2,'0')}` : 'SERIES'}</span><button className={`save-button ${saved.includes(t.id) ? 'saved' : ''}`} onClick={() => onSave(t.id)} aria-label={`${t.title} ${saved.includes(t.id) ? '찜 해제' : '찜하기'}`} aria-pressed={saved.includes(t.id)}>{saved.includes(t.id) ? <Check size={17}/> : <Plus size={17}/>}</button></div><button className="card-title" onClick={() => onSelect(t)}>{ranked && <span className="sr-only">{t.rank}위 </span>}{t.title}</button><p className="card-meta">{t.year} <span>·</span> {t.genres[0]} <span>·</span> {t.kind}</p></div>
      </article>)}
    </div>
  </section>;
}

function Overlay({children, onClose, label, className = ''}: {children: React.ReactNode; onClose: () => void; label: string; className?: string}) {
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    function onKey(e: KeyboardEvent) {
      if(e.key === 'Escape') closeRef.current();
      if(e.key === 'Tab') {
        const items = panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input, select, [tabindex="0"]');
        if(!items?.length) return;
        const first = items[0], last = items[items.length - 1];
        if(e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {e.preventDefault(); last.focus();}
        else if(!e.shiftKey && (document.activeElement === last || document.activeElement === panel.current)) {e.preventDefault(); first.focus();}
      }
    }
    document.addEventListener('keydown', onKey);
    return () => {document.body.style.overflow = oldOverflow; document.removeEventListener('keydown', onKey); previous?.focus();};
  }, []);
  return <div className="overlay" onMouseDown={e => {if(e.target === e.currentTarget) onClose();}}><div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={`dialog ${className}`}><button className="close-button icon-button" onClick={onClose} aria-label="닫기"><X size={22}/></button>{children}</div></div>;
}

export default function Home() {
  const [view, setView] = useState<View>('전체');
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('전체 장르');
  const [mood, setMood] = useState<Mood | ''>('');
  const [region, setRegion] = useState('전체 국가');
  const [recent, setRecent] = useState(false);
  const [hideSeen, setHideSeen] = useState(false);
  const [sort, setSort] = useState('curated');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(24);
  const [rankInfo, setRankInfo] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>({saved: [], seen: []});
  const [loaded, setLoaded] = useState(false);
  const [selected, setSelected] = useState<Title | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [quizMood, setQuizMood] = useState<Mood | ''>('');
  const [quizKind, setQuizKind] = useState<View>('전체');
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState('');
  const results = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {setPreferences(readPreferences()); setLoaded(true);}, []);
  useEffect(() => {if(loaded) {try {localStorage.setItem(storageKey, JSON.stringify(preferences));} catch {/* Storage may be disabled; the current session still works. */}}}, [preferences, loaded]);
  useEffect(() => {if(!notice) return; const timer = setTimeout(() => setNotice(''), 2600); return () => clearTimeout(timer);}, [notice]);
  useEffect(() => {if(selected) document.querySelector('.detail-dialog')?.scrollTo({top:0});}, [selected]);
  const genres = [...new Set(catalog.flatMap(t => t.genres))];
  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    const list = catalog.filter(t => (view === '전체' || (view === '내 리스트' ? preferences.saved.includes(t.id) : t.kind === view)) && (!term || [t.title,t.original,t.director,t.cast,...t.genres].join(' ').toLocaleLowerCase().includes(term)) && (genre === '전체 장르' || t.genres.includes(genre)) && (!mood || t.mood.includes(mood)) && (region === '전체 국가' || t.region === region) && (!recent || t.year >= 2024) && (!hideSeen || !preferences.seen.includes(t.id)));
    return sort === 'newest' ? list.sort((a,b) => b.year - a.year || (a.rank ?? 101)-(b.rank ?? 101)) : sort === 'title' ? list.sort((a,b) => a.title.localeCompare(b.title, 'ko')) : list.sort((a,b) => (a.rank ?? 101)-(b.rank ?? 101));
  }, [view,search,genre,mood,region,recent,hideSeen,sort,preferences]);
  function toggle(id: string, key: 'saved' | 'seen') {
    const has = preferences[key].includes(id);
    setPreferences(p => ({...p,[key]: has ? p[key].filter(x => x !== id) : [...p[key],id]}));
    setNotice(key === 'saved' ? has ? '내 리스트에서 삭제했어요.' : '내 리스트에 담았어요.' : has ? '감상 표시를 해제했어요.' : '감상한 작품으로 표시했어요.');
  }
  function go(view: View) {setView(view); setMobileNav(false); results.current?.scrollIntoView({behavior:'smooth'});}
  function reset() {setSearch('');setGenre('전체 장르');setMood('');setRegion('전체 국가');setRecent(false);setHideSeen(false);setSort('curated');}
  function browseRanking() {reset();setView('영화');setSort('curated');setLayout('list');setVisibleCount(100);setMobileNav(false);results.current?.scrollIntoView({behavior:'smooth'});}
  function applyQuiz() {setMood(quizMood);setView(quizKind);setGenre('전체 장르');setRegion('전체 국가');setRecent(false);setSearch('');setHideSeen(true);setQuiz(false); results.current?.scrollIntoView({behavior:'smooth'});setNotice('선택한 취향에 맞는 작품을 찾았어요.');}
  const isFiltered = !!search || genre !== '전체 장르' || !!mood || region !== '전체 국가' || recent || hideSeen;
  const dune = catalog[0];
  const shelfMovies = rankedMovies.filter(t => !hideSeen || !preferences.seen.includes(t.id));
  const shelfProps = {saved:preferences.saved, onSelect:setSelected, onSave:(id: string) => toggle(id,'saved')};
  const collections = [
    {id:'beyond',eyebrow:'BEYOND THE DUNES',heading:'듄의 여운이 아직 남았다면',description:'낯선 문명과 거대한 운명, SF·판타지로 이어지는 몰입.',items:shelfMovies.filter(t => (t.genres.includes('SF')||t.genres.includes('판타지'))&&t.id!=='dune2').slice(0,12)},
    {id:'korean',eyebrow:'KOREAN CINEMA',heading:'한국 영화, 깊이 빠져들다',description:'기생충부터 파묘까지, 독창적인 시선으로 완성한 이야기.',items:shelfMovies.filter(t => t.region==='국내').slice(0,12)},
    {id:'thriller',eyebrow:'ONE MORE SCENE',heading:'끝까지 긴장을 놓을 수 없는',description:'범죄와 미스터리, 다음 장면을 기다리게 하는 영화.',items:shelfMovies.filter(t => t.genres.includes('스릴러')||t.genres.includes('미스터리')).slice(4,16)},
    {id:'romance',eyebrow:'STAY A LITTLE LONGER',heading:'마음에 오래 머무는 로맨스',description:'사랑, 기억, 그리고 선택하지 않은 삶의 가능성.',items:shelfMovies.filter(t => t.genres.includes('로맨스')).slice(0,12)},
    {id:'animation',eyebrow:'WORLDS WITHOUT LIMITS',heading:'상상력에는 경계가 없으니까',description:'애니메이션으로 발견하는 또 다른 세계.',items:shelfMovies.filter(t => t.genres.includes('애니메이션')).slice(0,12)},
  ];
  return <>
    <header className="header">
      <a className="brand" href="#" aria-label="미라지 시네마 홈" onClick={() => {setView('전체');reset();}}><span className="brand-mark">M<span>·</span></span><span>MIRAGE<span className="brand-sub">CINEMA</span></span></a>
      <nav className={`nav ${mobileNav ? 'open' : ''}`} aria-label="주 메뉴">
        <button className="ranking-nav" onClick={browseRanking}><Trophy size={13}/> TOP 100</button>{(['전체','영화','시리즈','내 리스트'] as View[]).map(v => <button key={v} onClick={() => go(v)} className={view === v ? 'active' : ''}>{v === '전체' ? '발견하기' : v}{v === '내 리스트' && preferences.saved.length > 0 && <span className="nav-count">{preferences.saved.length}</span>}</button>)}
      </nav>
      <div className="header-right"><div className="header-search"><Search size={17}/><input ref={searchRef} aria-label="작품 검색" placeholder="어떤 세계를 찾고 있나요?" value={search} onChange={e => {setSearch(e.target.value); if(e.target.value) results.current?.scrollIntoView({behavior:'smooth'});}}/>{search && <button aria-label="검색 지우기" onClick={() => setSearch('')}><X size={14}/></button>}</div><button className="profile" aria-label="내 리스트 열기" onClick={() => go('내 리스트')}>M</button><button className="mobile-menu icon-button" aria-label="메뉴 열기" aria-expanded={mobileNav} onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X/> : <Menu/>}</button></div>
    </header>

    <main>
      <section className="hero" aria-label="듄 큐레이터 스페셜">
        <div className="hero-landscape"/><div className="hero-grain"/><div className="orbit"/><div className="hero-coordinate">25° 08′ N &nbsp; / &nbsp; 55° 18′ E <span>ARRAKIS, IN OUR IMAGINATION</span></div>
        <div className="hero-copy"><div className="eyebrow"><span className="tiny-star">✳</span> THE MIRAGE SELECTION <span className="edition">VOL. 01</span></div><p className="hero-kicker">끝나지 않은 이야기, 그다음의 세계.</p><h1>사막 너머,<br/>다음 <em>세계</em>로.</h1><p className="hero-description">듄이 남긴 경이로움에서 시작한 100편의 영화.<br/>다음 몰입을 발견하고, 나만의 감상 순서를 만들어 보세요.</p><div className="hero-actions"><button className="button primary" onClick={() => {setQuiz(true);setQuizMood('');}}><Sparkles size={17}/> 내 취향으로 발견하기 <ArrowRight size={18}/></button><button className="button quiet" onClick={() => setSelected(dune)}>듄: 파트 2 살펴보기 <ArrowRight size={16}/></button></div><div className="hero-bottom"><div className="hero-pager"><span>100 FILMS</span><div/><span>ONE ENDLESS DISCOVERY</span></div><button onClick={() => results.current?.scrollIntoView({behavior:'smooth'})} className="scroll-cue">SCROLL TO DISCOVER <ArrowDown size={14}/></button></div></div>
        <div className="hero-side"><span>FEATURED WORLD</span><strong>D U N E</strong><p>PART TWO · 2024</p><div/><span>드니 빌뇌브가 완성한<br/>모래와 운명의 서사</span></div>
        <div className="hero-caption">DESERT STUDY — EDITORIAL ARTWORK</div>
      </section>

      <div className="content-shell">
        <div className="discovery-strip"><span><strong>100</strong>편의 영화 <i>/</i> 7편의 시리즈</span><span>거대한 세계관에서, 오래 남는 한 장면까지.</span><button onClick={() => setRankInfo(true)}><Info size={13}/> 추천 순위 안내</button></div>
        <Shelf id="top-ten" eyebrow="THE MIRAGE TOP 10" heading="지금 발견할 영화 TOP 10" description="세계관과 영상미, 몰입감과 여운을 기준으로 고른 MIRAGE 추천 순위." items={shelfMovies.filter(t => (t.rank ?? 101)<=10)} ranked onBrowse={browseRanking} {...shelfProps}/>
        <div className="ranking-callout"><Trophy size={17}/><p><strong>한 편을 고르기 어려운 밤이라면.</strong> 1위부터 100위까지, 당신만의 감상 목록을 만들어 보세요.</p><button onClick={browseRanking}>TOP 100 순위표 <ArrowRight size={14}/></button></div>
        {collections.slice(0,2).map(collection => <Shelf key={collection.id} {...collection} {...shelfProps}/>)}

        <section className="mood-banner"><div className="mood-orbit"><Globe2 size={52} strokeWidth={0.7}/></div><div><p className="eyebrow">A LITTLE MORE YOU</p><h2>오늘은 어떤 세계에 머물고 싶나요?</h2><p>장르보다 중요한 건, 지금 당신의 무드.</p></div><button className="button outline" onClick={() => {setQuizMood(mood);setQuiz(true);}}>나의 무드 찾기 <ArrowUpIcon/></button></section>

        {collections.slice(2).map(collection => <Shelf key={collection.id} {...collection} {...shelfProps}/>)}

        <section className="explore-section" ref={results} id="explore" aria-labelledby="explore-heading"><div className="section-heading explore-heading"><div><p className="eyebrow muted">YOUR NEXT OBSESSION</p><h2 id="explore-heading">{view === '내 리스트' ? '내가 담아 둔 세계' : mood ? `${mood}에 빠져들 시간` : view === '영화' && layout === 'list' ? 'MIRAGE 영화 추천 TOP 100' : '100편에서 찾는 다음 이야기'}<span className="accent-dot">.</span></h2></div><a className="catalog-note csv-download" href="/mirage-top100.csv" download><ListOrdered size={15}/> 100편 순위표 다운로드 ↗</a></div>
          <div className="filter-bar"><div className="type-tabs" aria-label="작품 종류">{(['전체','영화','시리즈','내 리스트'] as View[]).map(v => <button key={v} className={view === v ? 'selected' : ''} aria-pressed={view === v} onClick={() => setView(v)}>{v === '내 리스트' && <Bookmark size={13}/>} {v}</button>)}</div><div className="filter-selects"><label><span className="sr-only">장르</span><select value={genre} onChange={e => setGenre(e.target.value)}><option>전체 장르</option>{genres.map(g => <option key={g}>{g}</option>)}</select><ChevronDown size={13}/></label><label><span className="sr-only">국가</span><select value={region} onChange={e => setRegion(e.target.value)}><option>전체 국가</option><option>국내</option><option>해외</option></select><ChevronDown size={13}/></label><label><span className="sr-only">정렬</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="curated">추천 순위순</option><option value="newest">최신 연도순</option><option value="title">가나다순</option></select><ChevronDown size={13}/></label></div></div>
          <div className="mood-filters"><span className="filter-icon"><SlidersHorizontal size={14}/><span>무드</span></span>{moods.map(m => <button className={mood === m ? 'active' : ''} aria-pressed={mood === m} onClick={() => setMood(mood === m ? '' : m)} key={m}>{m}</button>)}<span className="filter-separator"/><label className="checkbox-label"><input type="checkbox" checked={recent} onChange={e => setRecent(e.target.checked)}/>2024년 이후</label><label className="checkbox-label"><input type="checkbox" checked={hideSeen} onChange={e => setHideSeen(e.target.checked)}/>본 작품 숨기기</label></div>
          <div className="result-summary"><span>{search ? `“${search}” 검색 결과` : view === '내 리스트' ? '이 브라우저에 저장한 작품' : '취향에 맞게 엄선한 작품'} <b>{filtered.length}편</b></span><div className="result-tools">{isFiltered && <button onClick={reset}><RotateCcw size={12}/> 필터 초기화</button>}<div className="layout-toggle" aria-label="목록 보기 방식"><button className={layout==='grid'?'active':''} aria-label="포스터로 보기" aria-pressed={layout==='grid'} onClick={() => setLayout('grid')}><LayoutGrid size={16}/></button><button className={layout==='list'?'active':''} aria-label="순위표로 보기" aria-pressed={layout==='list'} onClick={() => setLayout('list')}><ListOrdered size={17}/></button></div></div></div>
          {filtered.length ? <>
            {layout==='list' ? <div className="ranking-list" role="list" aria-label="작품 추천 순위표">
              <div className="ranking-list-header" aria-hidden="true"><span>추천 순위</span><span>작품</span><span>이 영화를 고른 이유</span><span>내 리스트</span></div>
              {filtered.slice(0,visibleCount).map(t => <article className="ranking-row" role="listitem" data-rank={t.rank} key={t.id}><div className={`list-rank ${(t.rank ?? 101)<=10?'top-rank':''}`}>{t.rank ? <><span className="sr-only">추천 </span>{String(t.rank).padStart(2,'0')}<span className="sr-only">위</span></> : <Globe2 size={19}/>}</div><button className="ranking-film" aria-label={`${t.title} 상세 보기`} onClick={() => setSelected(t)}><div className="ranking-thumbnail"><Artwork title={t}/></div><div><h3>{t.title}</h3><p className="ranking-original">{t.original}</p><p className="card-meta">{t.year} · {t.genres.join(' · ')} · {t.duration}</p>{preferences.seen.includes(t.id) && <span className="ranking-seen"><Check size={10}/> 감상 완료</span>}</div></button><p className="ranking-reason">{t.reason}</p><button className={`rank-save ${preferences.saved.includes(t.id)?'active':''}`} aria-label={`${t.title} ${preferences.saved.includes(t.id)?'찜 해제':'찜하기'}`} aria-pressed={preferences.saved.includes(t.id)} onClick={() => toggle(t.id,'saved')}>{preferences.saved.includes(t.id)?<Check size={17}/>:<Plus size={17}/>}</button></article>)}
            </div> : <div className="explore-grid">{filtered.slice(0,visibleCount).map(t => <article className="explore-card" data-rank={t.rank} key={t.id}><button className="explore-image" onClick={() => setSelected(t)} aria-label={`${t.title} 상세 보기`}><Artwork title={t}/>{t.rank ? <span className={`movie-rank ${t.rank<=10?'top':''}`}><span className="sr-only">추천 </span>#{String(t.rank).padStart(2,'0')}<span className="sr-only">위</span></span> : <span className="explore-type"><Globe2 size={11}/> 시리즈</span>}{preferences.seen.includes(t.id) && <span className="seen-badge"><Check size={11}/> 감상 완료</span>}<span className="grid-hover-label">작품 살펴보기 <ArrowRight size={16}/></span></button><div className="explore-card-body"><div className="explore-card-top"><button className="card-title" onClick={() => setSelected(t)}>{t.title}</button><button className={`mini-save ${preferences.saved.includes(t.id) ? 'active' : ''}`} aria-label={`${t.title} ${preferences.saved.includes(t.id) ? '찜 해제' : '찜하기'}`} aria-pressed={preferences.saved.includes(t.id)} onClick={() => toggle(t.id,'saved')}><Bookmark size={17} fill={preferences.saved.includes(t.id) ? 'currentColor' : 'none'}/></button></div><p className="card-meta">{t.year} <span>·</span> {t.genres.join(' · ')}</p></div></article>)}</div>}
            {visibleCount<filtered.length && <div className="load-more"><p>{Math.min(visibleCount,filtered.length)} / {filtered.length}편을 발견했어요</p><button className="button outline" onClick={() => setVisibleCount(n=>n+24)}>24편 더 발견하기 <Plus size={15}/></button><button className="show-all" onClick={() => setVisibleCount(filtered.length)}>전체 {filtered.length}편 한눈에 보기 <ArrowRight size={12}/></button></div>}
          </> : <div className="empty-state"><Compass size={36}/><h3>{view === '내 리스트' && !preferences.saved.length ? '아직 담아 둔 세계가 없어요.' : '조건에 맞는 작품이 없어요.'}</h3><p>{view === '내 리스트' && !preferences.saved.length ? '마음에 드는 작품의 + 또는 북마크 버튼을 눌러 보세요.' : '무드나 장르 조건을 바꿔 다른 이야기를 찾아보세요.'}</p><button className="button outline" onClick={() => {reset(); if(view === '내 리스트') setView('전체');}}>전체 작품 둘러보기 <ArrowRight size={15}/></button></div>}

        </section>
        <section className="closing"><span>✳</span><p>좋은 이야기는 끝나도,<br/><strong>발견은 계속되니까.</strong></p><button onClick={() => window.scrollTo({top:0,behavior:'smooth'})} aria-label="맨 위로">BACK TO TOP <ArrowUpIcon/></button></section>
      </div>
    </main>
    <footer><div className="footer-top"><a className="footer-brand" href="#">MIRAGE CINEMA<span>당신의 다음 세계를 발견하다.</span></a><p>영화와 시리즈를 위한 독립 큐레이션 공간.<br/>작품 정보와 추천을 제공하며, 영상 스트리밍은 제공하지 않습니다.</p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} MIRAGE CINEMA</span><span>이미지: Wikipedia · Wikimedia · TMDB · Unsplash / 일부 시리즈 이미지는 분위기 연출용입니다.</span><a href="https://github.com/cursaman/mirage-cinema" target="_blank" rel="noreferrer">BUILT FOR DISCOVERY ↗</a></div></footer>

    {selected && <Overlay onClose={() => setSelected(null)} label={selected.title} className="detail-dialog"><div className="detail-visual"><Artwork title={selected}/><div className="detail-visual-gradient"/><span className="detail-eyebrow">{selected.rank ? `MIRAGE RECOMMENDS · #${String(selected.rank).padStart(2,'0')} / 100` : 'THE MIRAGE SERIES SELECTION'}</span></div><div className="detail-body"><p className="eyebrow muted">{selected.original}</p><h2>{selected.title}</h2><p className="detail-meta">{selected.rank && <><strong className="detail-rank">MIRAGE 추천 {selected.rank}위</strong><span>·</span></>}{selected.year} <span>·</span> {selected.kind} <span>·</span> {selected.duration}</p><div className="detail-genres">{selected.genres.map(g => <span key={g}>{g}</span>)}</div><p className="synopsis">{selected.synopsis}</p><div className="curator-note"><Sparkles size={18}/><div><strong>이 작품을 고른 이유</strong><p>{selected.reason}</p></div></div><dl><div><dt>감독 / 기획</dt><dd>{selected.director}</dd></div><div><dt>주요 출연</dt><dd>{selected.cast}</dd></div></dl><div className="detail-actions"><a className="button primary" href={`https://www.justwatch.com/kr/검색?q=${encodeURIComponent(selected.title)}`} target="_blank" rel="noopener noreferrer">감상처 찾아보기 <ArrowUpIcon/></a><button className="button outline" onClick={() => toggle(selected.id,'saved')} aria-pressed={preferences.saved.includes(selected.id)}>{preferences.saved.includes(selected.id) ? <Check size={17}/> : <Plus size={17}/>} {preferences.saved.includes(selected.id) ? '내 리스트에 저장됨' : '내 리스트에 담기'}</button><button className={`button seen-action ${preferences.seen.includes(selected.id) ? 'active' : ''}`} onClick={() => toggle(selected.id,'seen')} aria-pressed={preferences.seen.includes(selected.id)}><Eye size={16}/>{preferences.seen.includes(selected.id) ? '감상 완료' : '이미 봤어요'}</button></div><p className="availability-note">감상처는 JustWatch에서 확인할 수 있어요. 제공 여부는 지역과 시점에 따라 달라집니다.</p>{selected.source && <a className="source-link" href={selected.source} target="_blank" rel="noopener noreferrer">작품 정보 출처 · {selected.source.includes('themoviedb.org') ? 'TMDB' : 'Wikipedia'} ↗</a>}<div className="similar-section"><p>이런 세계도 좋아할 거예요</p><div>{catalog.filter(t => t.id !== selected.id && t.genres.some(g => selected.genres.includes(g))).slice(0,3).map(t => <button key={t.id} onClick={() => setSelected(t)}>{t.title}<ArrowRight size={13}/></button>)}</div></div></div></Overlay>}

    {rankInfo && <Overlay onClose={() => setRankInfo(false)} label="추천 순위 기준" className="ranking-info-dialog"><Trophy size={30}/><p className="eyebrow muted">ABOUT THE MIRAGE 100</p><h2>다음 영화를 위한<br/>100개의 출발점.</h2><p>듄을 좋아하는 관객을 떠올리며 <strong>세계관과 영상미, 몰입감, 감정의 여운</strong>을 중심으로 편집한 영화 100편의 추천 순서입니다.</p><p>SF·판타지를 앞쪽에 두고 한국 영화, 스릴러, 로맨스와 애니메이션으로 발견의 범위를 넓혔습니다. 같은 시리즈의 영화는 이야기 순서에 맞춰 감상해 주세요.</p><div className="ranking-info-note">MIRAGE의 편집 추천 순위이며 Netflix 공식 순위나 실시간 시청·흥행·평점 순위와는 별개입니다. 순위 번호는 필터를 바꿔도 유지됩니다.</div><button className="button primary" onClick={() => {setRankInfo(false);browseRanking();}}>100편의 순위표 보기 <ArrowRight size={16}/></button></Overlay>}
    {quiz && <Overlay onClose={() => setQuiz(false)} label="나의 무드 찾기" className="quiz-dialog"><div className="quiz-symbol"><Sparkles size={28}/></div><p className="eyebrow muted">FIND YOUR NEXT WORLD</p><h2>지금, 어떤 이야기가<br/>필요한가요?</h2><p className="quiz-description">오늘의 기분을 골라 주세요.<br/>이미 본 작품은 빼고, 새로운 세계를 찾아드릴게요.</p><div className="quiz-moods">{moods.map((m,i) => <button className={quizMood === m ? 'chosen' : ''} onClick={() => setQuizMood(m)} aria-pressed={quizMood === m} key={m}><span>0{i+1}</span><strong>{m}</strong><p>{['낯선 행성과 거대한 문명','권력과 운명, 깊이 있는 이야기','빈틈없이 몰입하는 미스터리','끝나도 오래 남는 감정'][i]}</p>{quizMood === m && <Check size={17}/>}</button>)}</div><div className="quiz-kind"><span>오늘의 감상은</span>{(['전체','영화','시리즈'] as View[]).map(v => <button key={v} className={quizKind === v ? 'active' : ''} onClick={() => setQuizKind(v)} aria-pressed={quizKind === v}>{v === '전체' ? '모두 좋아요' : v}</button>)}</div><button className="button primary quiz-submit" disabled={!quizMood} onClick={applyQuiz}>나를 위한 작품 발견하기 <ArrowRight size={18}/></button><p className="quiz-footnote">큐레이터가 정리한 무드와 장르를 기준으로 추천합니다.</p></Overlay>}
    <div role="status" aria-live="polite" className={`toast ${notice ? 'visible' : ''}`}><Check size={16}/>{notice}</div>
  </>;
}

function ArrowUpIcon(){return <ArrowRight size={17} style={{transform:'rotate(-45deg)'}}/>;}
