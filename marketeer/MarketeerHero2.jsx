// Marketeer Mode v2 — Hero, TopBar, ScrollProgress
const { useState, useEffect, useRef } = React;

/* ---------- Scroll progress ---------- */
function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setPct((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 || 0);
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return <div className="mk-progress" style={{ width: pct + '%' }} />;
}

/* ---------- Word swap ---------- */
const WORDS = ['Developers','Engineers','Brand Teams','CTOs','PostHog'];
const DELAYS = [2200, 2200, 2200, 2200, 3200];

function WordSwap() {
  const [idx, setIdx] = useState(0);
  const [anim, setAnim] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setAnim(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % WORDS.length);
        setAnim(true);
      }, 80);
    }, DELAYS[idx]);
    return () => clearTimeout(t);
  }, [idx]);

  const isPostHog = WORDS[idx] === 'PostHog';
  return (
    <div className="mk-swap">
      <span key={idx} style={{
        color: isPostHog ? '#FF4C39' : '#FFE500',
        transform: anim ? 'translateY(0)' : 'translateY(110%)',
        opacity: anim ? 1 : 0,
        transition: 'transform .5s cubic-bezier(.76,0,.24,1), opacity .5s',
      }}>
        {WORDS[idx]}
      </span>
    </div>
  );
}

/* ---------- Toggle hint (plays once) ---------- */
function ToggleHint() {
  const [phase, setPhase] = useState('visible'); // visible | fading | gone

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('fading'), 4000);
    const t2 = setTimeout(() => setPhase('gone'), 4600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div className={'mk-toggle-hint' + (phase === 'fading' ? ' fade-out' : '')} aria-hidden="true">
      <span className="mk-hint-label">try it!</span>
      <svg className="mk-hint-arrow" viewBox="0 0 52 20" fill="none">
        <path className="mk-hint-path"
          d="M4 16 C16 16, 36 8, 46 4"
          stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path className="mk-hint-head"
          d="M42 8 L46 4 L42 1"
          stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </div>
  );
}

/* ---------- Top bar ---------- */
function TopBar2() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div className={'mk-topbar' + (scrolled ? ' mk-topbar--scrolled' : '')}>
      <span className="mk-logo">Vedant Wankhede</span>
      <div className="mk-topbar-right">
        {!scrolled && <ToggleHint />}
        <a className="mk-toggle" href="../developer/" aria-label="Switch to Developer mode">
          <span className="mk-toggle-lab">&lt;/&gt; Dev Mode</span>
          <span className="mk-toggle-track"><span className="mk-toggle-knob" /></span>
        </a>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero2() {
  return (
    <section className="mk-hero" id="hero">
      <div className="mk-hero-inner">
        <div className="mk-display">I Make</div>
        <WordSwap />
        <div className="mk-display">Care About Marketing.</div>
        <p className="mk-lead">
          Business Technology Solutions Consultant at ZS Associates. I architect the MarTech systems that power campaigns — CDPs, journey engines, AI agents — then translate that architecture into outcomes leadership actually reads.
        </p>
        <div className="mk-hero-btns">
          <a className="mk-btn-primary" href="#metrics">See the results ↓</a>
          <a className="mk-btn-outline" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Blobs ---------- */
function Blobs() {
  return (
    <div className="mk-blobs" aria-hidden="true">
      <div className="mk-blob" style={{
        width:240, height:240, background:'#FFE500', opacity:.35,
        top:'8%', left:'5%', '--dur':'18s', '--tx':'22px', '--ty':'-18px'
      }} />
      <div className="mk-blob" style={{
        width:200, height:200, background:'#FF4C39', opacity:.3,
        top:'30%', right:'8%', '--dur':'22s', '--tx':'-18px', '--ty':'24px'
      }} />
      <div className="mk-blob" style={{
        width:260, height:260, background:'#1C1CF0', opacity:.25,
        bottom:'15%', left:'12%', '--dur':'20s', '--tx':'16px', '--ty':'-22px'
      }} />
    </div>
  );
}

Object.assign(window, { ScrollProgress, TopBar2, Hero2, Blobs });
