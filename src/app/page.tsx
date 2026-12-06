'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, BookOpen, Check, Compass, ExternalLink, RotateCcw, Search, Share2, Sparkles, Ticket, X } from 'lucide-react';
import { GROUPS, GROUP_IDS, MAJORS, ADMISSIONS_URL, PROGRAMS_URL, type GroupId } from '@/data/majors';
import { UNKNOWN } from '@/data/questions';
import { leadingGroup, questionsFor, scoreQuiz, sharedResult, type Answers, type QuizResult } from '@/lib/quiz';

type Screen = 'home'|'quiz'|'result'|'explore';
const digits = (n:number)=>String(n).padStart(2,'0');
function Logo() {
  return <Image className="logo-image" src="/tvht-logo-strip.png" width={2600} height={700}
    alt="Logo Đại học Công nghệ, Đoàn Thanh niên, Hội Sinh viên Việt Nam và TVHT" priority />;
}
function Mark({children}:{children:React.ReactNode}) { return <span className="mark">{children}</span>; }

export default function Home() {
  const [screen,setScreen]=useState<Screen>('home');
  const [answers,setAnswers]=useState<Answers>({});
  const [step,setStep]=useState(0);
  const [result,setResult]=useState<QuizResult|null>(null);
  const [notice,setNotice]=useState('');
  const [search,setSearch]=useState('');
  const [filter,setFilter]=useState<GroupId|'all'>('all');
  const heading=useRef<HTMLHeadingElement>(null);
  const questions=useMemo(()=>questionsFor(answers),[answers]);
  const question=questions[step];
  const filtered=MAJORS.filter(m=>(filter==='all'||m.group===filter) &&
    `${m.code} ${m.name}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .includes(search.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()));

  useEffect(()=>{
    const params=new URLSearchParams(window.location.search);
    const codes=params.get('result')?.split(',') ?? [];
    const restored=sharedResult(codes,params.get('stamp'));
    if(restored){setResult(restored);setScreen('result');}
  },[]);
  useEffect(()=>{ if(screen!=='home') { window.scrollTo({top:0,behavior:'smooth'}); heading.current?.focus(); } },[screen,step]);
  function start() {setAnswers({});setStep(0);setResult(null);setNotice('');setScreen('quiz');history.replaceState(null,'',location.pathname);}
  function choose(id:string) {
    const next={...answers,[question.id]:id};
    if(step<8 && leadingGroup(next)!==leadingGroup(answers)) {
      for(const key of Object.keys(next)) if(key.startsWith('branch-')) delete next[key];
    }
    setAnswers(next);
  }
  function advance() {
    if(!answers[question.id]) return;
    if(step<questions.length-1){setStep(step+1);return;}
    const finished=scoreQuiz(answers);setResult(finished);setScreen('result');
  }
  async function share() {
    if(!result) return;
    const url=new URL(location.pathname,location.origin);
    url.searchParams.set('result',result.recommendations.map(r=>r.major.code).join(','));
    if(result.stamp) url.searchParams.set('stamp',result.stamp);
    const data={title:'UET Passport — Kết quả khám phá',text:'Khám phá các ngành học UET cùng mình!',url:url.toString()};
    history.replaceState(null,'',url);
    try {
      if(navigator.share){await navigator.share(data);return;}
      await navigator.clipboard.writeText(data.url);setNotice('Đã sao chép liên kết kết quả.');
    } catch(e) {
      if((e as Error).name!=='AbortError') setNotice('Không thể chia sẻ tự động. Hãy sao chép URL trên thanh địa chỉ.');
    }
  }
  const go=(next:Screen)=>{setScreen(next);setNotice('');history.replaceState(null,'',location.pathname);};
  return <div className="site-shell">
    <header className="site-header">
      <div className="header-inner">
        <button className="brand" onClick={()=>go('home')} aria-label="Về trang đầu UET Passport">
          <span className="brand-seal"><Compass size={21} strokeWidth={1.8}/></span>
          <span><strong>UET PASSPORT</strong><small>KHÁM PHÁ NGÀNH HỌC</small></span>
        </button>
        <nav aria-label="Điều hướng chính">
          <button className={screen==='home'?'nav-active':''} onClick={()=>go('home')}>Trang đầu</button>
          <button className={screen==='explore'?'nav-active':''} onClick={()=>go('explore')}>20 ngành học</button>
        </nav>
        <span className="header-tag">TEAMWORK SGUET S15 · DEMO</span>
      </div>
      <div className="logo-band"><span className="logo-caption">ĐỒNG HÀNH CÙNG HÀNH TRÌNH KHÁM PHÁ</span><Logo/></div>
    </header>

    {screen==='home' && <main>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow"><span className="eyebrow-dot"/> TRẠM 01 <span className="eyebrow-divider">/</span> UET PLAY</p>
          <h1>BẠN SẼ <span>MỞ KHÓA</span><br/>NGÀNH HỌC NÀO?</h1>
          <p className="hero-lede">Một tấm hộ chiếu nhỏ cho hành trình lớn. Chọn điều khiến bạn tò mò, rồi cùng khám phá những ngành học công nghệ tại UET.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={start}>Bắt đầu hành trình <ArrowRight size={19}/></button>
            <button className="text-btn" onClick={()=>go('explore')}>Xem 20 ngành học <ArrowRight size={17}/></button>
          </div>
          <div className="hero-stats"><span><strong>10</strong> câu hỏi</span><i/><span><strong>~4</strong> phút khám phá</span><i/><span>Không cần kiến thức chuyên sâu</span></div>
        </div>
        <div className="hero-art" aria-label="Minh họa hộ chiếu công nghệ">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="art-coordinate">21°02′ N<br/>105°47′ E</div>
          <div className="passport">
            <div className="passport-top"><span>UET <b>✳</b> PASSPORT</span><span>№ 001 / 020</span></div>
            <div className="passport-emblem"><Compass size={77} strokeWidth={.9}/><span>UET</span></div>
            <div className="passport-name">HỘ CHIẾU<br/>CÔNG NGHỆ</div>
            <div className="passport-bottom"><span>DISCOVER YOUR DIRECTION</span><span>✦ ✦ ✦</span></div>
          </div>
          <div className="art-stamp">TRẠM 01<br/><strong>ĐÃ SẴN SÀNG</strong><span>UET PLAY · 2026</span></div>
          <div className="art-caption">MỖI LỰA CHỌN · MỘT DẤU MỘC</div>
        </div>
      </section>
      <section className="intro-section">
        <div className="section-label">BẢN ĐỒ HÀNH TRÌNH <span>01 — 03</span></div>
        <div className="journey-grid">
          <article><Mark>01</Mark><h2>Chọn điều bạn thích</h2><p>Không có đáp án đúng. Cứ chọn điều khiến bạn muốn bắt tay vào làm.</p></article>
          <article><Mark>02</Mark><h2>Nhận dấu mộc sở thích</h2><p>Những lựa chọn của bạn tạo nên một hướng khám phá ban đầu.</p></article>
          <article><Mark>03</Mark><h2>Mở trang ngành học</h2><p>Xem ba gợi ý và tiếp tục tìm hiểu cả 20 ngành từ nguồn UET.</p></article>
        </div>
      </section>
    </main>}

    {screen==='quiz' && question && <main className="quiz-page">
      <div className="quiz-top"><button className="back-link" onClick={()=>step?setStep(step-1):go('home')}><ArrowLeft size={17}/> {step?'Câu trước':'Trang đầu'}</button><span>UET PASSPORT / TRẠM 01</span></div>
      <div className="quiz-layout">
        <aside className="quiz-rail"><div className="rail-circle"><Ticket size={32}/></div><span>HÀNH TRÌNH CỦA BẠN</span><strong>{digits(step+1)} <small>/ {digits(questions.length)}</small></strong><p>Mỗi dấu mộc là một điều bạn muốn khám phá thêm.</p><div className="rail-line"/><div className="rail-foot">KHÔNG CÓ ĐÚNG HAY SAI ✦</div></aside>
        <section className="quiz-panel" key={question.id}>
          <div className="progress-head"><span>CÂU {digits(step+1)} / {digits(questions.length)}</span><span>{Math.round(step/questions.length*100)}% HÀNH TRÌNH</span></div>
          <div className="progress-track" role="progressbar" aria-valuenow={step} aria-valuemin={0} aria-valuemax={questions.length} aria-label="Tiến độ quiz"><div style={{width:`${step/questions.length*100}%`}}/></div>
          <p className="eyebrow question-eyebrow"><span className="eyebrow-dot"/> {question.eyebrow}</p>
          <h1 ref={heading} tabIndex={-1}>{question.title}</h1><p className="question-hint">Chọn một phương án gần với bạn nhất.</p>
          <div className="option-grid" role="group" aria-label={question.title}>
            {question.options.map((option,i)=><button key={option.id} className={`option-card ${answers[question.id]===option.id?'selected':''}`} aria-pressed={answers[question.id]===option.id} onClick={()=>choose(option.id)}>
              <span className="option-letter">{String.fromCharCode(65+i)}</span><span>{option.text}</span><span className="option-indicator">{answers[question.id]===option.id?<Check size={15}/>:<ArrowRight size={15}/>}</span>
            </button>)}
            <button className={`option-card unknown ${answers[question.id]===UNKNOWN?'selected':''}`} aria-pressed={answers[question.id]===UNKNOWN} onClick={()=>choose(UNKNOWN)}>
              <span className="option-letter">?</span><span>Mình chưa xác định / chưa thấy phù hợp</span><span className="option-indicator">{answers[question.id]===UNKNOWN?<Check size={15}/>:<ArrowRight size={15}/>}</span>
            </button>
          </div>
          <div className="quiz-actions"><span>Có thể quay lại và đổi lựa chọn bất cứ lúc nào.</span><button className="primary-btn" disabled={!answers[question.id]} onClick={advance}>{step===questions.length-1?'Xem hộ chiếu':'Tiếp tục'} <ArrowRight size={18}/></button></div>
        </section>
      </div>
    </main>}

    {screen==='result' && result && <main className="result-page">
      <div className="result-hero"><div><p className="eyebrow light">HỘ CHIẾU ĐÃ MỞ · TRẠM 01</p><h1 ref={heading} tabIndex={-1}>Một hướng đi bắt đầu<br/>từ <em>sự tò mò.</em></h1><p>{result.uncertain?'Sở thích của bạn còn khá rộng. Hãy xem các ngành dưới đây như điểm khởi đầu và tiếp tục khám phá.':'Dựa trên những điều bạn đã chọn, đây là ba ngành đáng để bạn tìm hiểu trước.'}</p></div><div className="result-stamp"><span>UET PASSPORT</span><strong>{result.stamp?GROUPS[result.stamp].motif:'✦'}</strong><b>{result.stamp?GROUPS[result.stamp].short:'KHÁM PHÁ'}</b><span>TRẠM 01 · 2026</span></div></div>
      <div className="result-content"><div className="result-heading"><div><p className="section-kicker">BA TRANG ĐẦU TIÊN</p><h2>Ngành học đáng khám phá</h2></div><span>Gợi ý khám phá · không phải xếp hạng năng lực</span></div>
        <div className="recommendations">{result.recommendations.map((r,i)=><article className="major-result" key={r.major.code}>
          <div className="major-result-top"><span className="result-index">{digits(i+1)}</span><span className="major-code">{r.major.code}</span></div>
          <h3>{r.major.name}</h3><p className="major-intro">{r.major.intro}</p>
          <div className="reason"><Sparkles size={18}/><p><strong>Vì sao có gợi ý này?</strong><br/>{r.reason}</p></div>
          <div className="major-focus"><span>HƯỚNG TÌM HIỂU</span><strong>{r.major.focus}</strong></div>
          <a href={PROGRAMS_URL} target="_blank" rel="noopener noreferrer">Xem chương trình đào tạo tại UET <ExternalLink size={16}/></a>
        </article>)}</div>
        <div className="result-actions"><button className="primary-btn" onClick={share}><Share2 size={18}/> Chia sẻ hộ chiếu</button><button className="outline-btn" onClick={start}><RotateCcw size={17}/> Làm lại quiz</button><button className="text-btn" onClick={()=>go('explore')}>Khám phá đủ 20 ngành <ArrowRight size={17}/></button></div>
        {notice && <p className="status-message" role="status">{notice}</p>}
        <div className="disclaimer"><BookOpen size={21}/><p><strong>Một tấm bản đồ, không phải câu trả lời cuối.</strong> Kết quả chỉ là gợi ý dựa trên sở thích bạn chọn, không xác định chính xác ngành phù hợp và không thay thế tư vấn hướng nghiệp. Tên/mã ngành đối chiếu với <a href={ADMISSIONS_URL} target="_blank" rel="noopener noreferrer">thông tin tuyển sinh UET 2026</a>; hãy kiểm tra chương trình và thông báo chính thức trước khi quyết định.</p></div>
      </div>
    </main>}

    {screen==='explore' && <main className="explore-page">
      <div className="explore-hero"><div><p className="eyebrow light">SỔ TAY UET PASSPORT</p><h1 ref={heading} tabIndex={-1}>20 NGÀNH HỌC.<br/><em>VÔ VÀN HƯỚNG ĐI.</em></h1><p>Tìm một ngành theo mã, tên hoặc khám phá theo nhóm sở thích. Mỗi trang chỉ là lời mời tìm hiểu thêm.</p></div><div className="explore-count">20<span>NGÀNH TUYỂN SINH 2026</span></div></div>
      <div className="explore-content"><div className="filters"><label className="search-box"><Search size={19}/><span className="sr-only">Tìm ngành học</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm tên hoặc mã ngành, ví dụ CN17..." />{search&&<button aria-label="Xóa tìm kiếm" onClick={()=>setSearch('')}><X size={17}/></button>}</label>
        <div className="filter-row" role="group" aria-label="Lọc theo nhóm sở thích"><button className={filter==='all'?'active':''} onClick={()=>setFilter('all')}>Tất cả <span>20</span></button>{GROUP_IDS.map(id=><button key={id} className={filter===id?'active':''} onClick={()=>setFilter(id)}>{GROUPS[id].short}</button>)}</div>
      </div><p className="result-count">{filtered.length} ngành học được tìm thấy</p>
      <div className="explore-grid">{filtered.map(m=><article className="explore-card" key={m.code}><div className="explore-card-top"><span>{m.code}</span><span>{GROUPS[m.group].motif}</span></div><div><small>{GROUPS[m.group].label}</small><h2>{m.name}</h2><p>{m.intro}</p></div><div className="explore-card-bottom"><span>{m.focus}</span><a href={ADMISSIONS_URL} target="_blank" rel="noopener noreferrer" aria-label={`Thông tin chính thức ${m.code} tại UET`}>Nguồn UET <ExternalLink size={15}/></a></div></article>)}</div>
      {!filtered.length&&<div className="empty-state">Chưa thấy ngành phù hợp với từ khóa. Thử tên khác hoặc chọn “Tất cả”.</div>}
      <div className="explore-bottom"><p>Muốn có một điểm bắt đầu gần với sở thích của bạn?</p><button className="primary-btn" onClick={start}>Làm quiz khám phá <ArrowRight size={18}/></button></div></div>
    </main>}
    <footer><div><strong>UET PASSPORT <span>✳</span></strong><p>Sản phẩm demo của nhóm Teamwork SGUET S15 thuộc chuyên mục UET Play. Không phải công cụ tư vấn tuyển sinh chính thức.</p></div><a href={ADMISSIONS_URL} target="_blank" rel="noopener noreferrer">Thông tin tuyển sinh UET 2026 <ExternalLink size={15}/></a><span>© 2026 UET PASSPORT</span></footer>
  </div>;
}
