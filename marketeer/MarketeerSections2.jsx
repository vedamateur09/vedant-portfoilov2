// Marketeer Mode v2 — Metrics, Pitch, Campaigns, Stack, Side Projects, Footer
const { useState, useEffect, useRef } = React;

/* ---------- useReveal ---------- */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ---------- useCountUp ---------- */
function useCountUp(target, ref, suffix = '', prefix = '') {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const num = parseFloat(target);
      const start = performance.now();
      const dur = 1500;
      const step = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        const val = Math.floor(num * ease);
        el.textContent = prefix + val + suffix;
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = prefix + num + suffix;
      };
      requestAnimationFrame(step);
    }, { threshold: 0.9 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
}

function Metric({ num, label, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const parsed = parseFloat(num.toString().replace(/[^0-9.]/g, ''));
  useCountUp(parsed, ref, suffix, prefix);
  return (
    <div>
      <span className="mk-metric-num" ref={ref}>{prefix}{num}{suffix}</span>
      <span className="mk-metric-label">{label}</span>
    </div>
  );
}

/* ---------- Metrics section ---------- */
function MetricsSection() {
  const metrics = [
    { num:'50',  suffix:'%',   prefix:'',  label:'faster hot-lead delivery via CRM redesign' },
    { num:'5',   suffix:'',    prefix:'',  label:'end-to-end SFMC implementations delivered' },
    { num:'180', suffix:'K',   prefix:'$', label:'annual infrastructure cost savings' },
    { num:'4',   suffix:'',    prefix:'',  label:'personalization use cases deployed' },
    { num:'40',  suffix:'K+',  prefix:'',  label:'HCPs across email ops & A/B testing programs' },
    { num:'2',   suffix:'',    prefix:'',  label:'CDP platforms delivered (Salesforce + Adobe)' },
  ];
  return (
    <section className="mk-metrics reveal" id="metrics">
      <span className="mk-section-eyebrow">The Numbers</span>
      <div className="mk-metrics-grid">
        {metrics.map((m,i) => <Metric key={i} {...m} />)}
      </div>
    </section>
  );
}

/* ---------- Pitch section ---------- */
function StatCountUp({ target, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  useCountUp(parseFloat(target), ref, suffix, prefix);
  return <span className="mk-stat-num" ref={ref}>{prefix}{target}{suffix}</span>;
}

function PitchSection() {
  return (
    <section className="mk-pitch reveal" id="about">
      <span className="mk-section-eyebrow">The Human</span>
      <div className="mk-pitch-grid">
        <div>
          <div className="mk-portrait-wrap">
            <span className="mk-portrait-tag tl">// the human</span>
            <img className="mk-portrait" src="vedant-portrait.png" alt="Vedant Wankhede" />
            <span className="mk-portrait-tag br">◍ Mumbai, India</span>
          </div>
        </div>
        <div className="mk-pitch-text">
          <h2>I'm <strong>Vedant Wankhede</strong>, a Business Technology Solutions Consultant at ZS Associates.</h2>
          <p>I design the data architecture that makes campaign systems work — CDPs, identity graphs, consent frameworks — then translate that architecture into business outcomes that leadership acts on.</p>
          <p>4+ years across pharma, life sciences, B2B, and travel verticals. I've delivered end-to-end implementations on both Salesforce and Adobe marketing stacks, led cross-functional teams across 3 commercial drug launches, and operated as delivery lead and solutions architect on multi-workstream client engagements.</p>
          <p>I write about MarTech strategy on Substack and LinkedIn — including a two-part series on landing pages that convert, covering conversion architecture, UX psychology, and the gap between traffic acquisition and actual conversion.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Campaign cards ---------- */
const CAMPAIGNS = [
  {
    num:'01',
    title:'AI Agent Architecture & Credit Optimization',
    client:'Global Pharma · Oncology + Immunology + Ophthalmology',
    challenge:'Client needed an AI-powered intelligence layer across brand, campaign, and audience analytics — but had no standardized business terminology across 350M+ records. Out-of-box Agentforce couldn\'t interpret domain-specific HCP engagement language.',
    result:'900 → 80 Flex Credits per command',
    resultColor:'#FFE500', resultBg:'rgba(255,229,0,.12)',
    secondary:'Designed single-agent multi-topic framework (AudienceIQ, CampaignIQ, BrandIQ). Delivered phased AI roadmap from MVP insight agents to activation agents.',
    accent:'#FFE500',
    tags:['Agentforce','NLP-to-SQL','Apex','Data Cloud','Flex Credits'],
  },
  {
    num:'02',
    title:'End-to-End CDP Migration & Unified Identity',
    client:'Top-10 Pharma · Ophthalmology (Patient + HCP Programs)',
    challenge:'CRM vendor migration from a legacy CRM + MAP stack to Salesforce Data360 + SFMC under a hard 4-week deadline. Patient data carried HIPAA/PHI compliance requirements. No unified identity existed across systems.',
    result:'$180K/yr cost savings + zero data loss',
    resultColor:'#FF4C39', resultBg:'rgba(255,76,57,.1)',
    secondary:'11-week DTC program delivery. Unified customer identity across 6 systems. Eliminated legacy middleware dependency. Custom PURL architecture built natively on Data360 → SFMC.',
    accent:'#FF4C39',
    tags:['Data360','SFMC','HIPAA','Snowflake','Identity Resolution'],
  },
  {
    num:'03',
    title:'B2B Lead Management & Lifecycle Overhaul',
    client:'Global B2B Pharma · Medical Devices + CRO',
    challenge:'40% of marketing-qualified leads lost between form submission and sales handoff. No scoring model existed. Nurture sequences were batch-and-blast with no persona-level targeting.',
    result:'50% faster hot-lead delivery',
    resultColor:'#1C1CF0', resultBg:'rgba(28,28,240,.08)',
    secondary:'70% reduction in validation effort. 20–25% invalid leads removed. 6-stage lifecycle journey across 3 personas with 8 Day-1 journeys. 20% improvement in lead conversion cycle.',
    accent:'#1C1CF0',
    tags:['SFMC','Einstein Lead Scoring','Pardot','CRM','Lifecycle Design'],
  },
  {
    num:'04',
    title:'LLM-Powered SEO & Market Intelligence',
    client:'Top-20 Pharma · Oncology + Immunology · EU5 + Japan',
    challenge:'Flagship immunotherapy brand invisible in AI-powered search results. Market leader owned 90%+ of default LLM responses. No framework existed for measuring brand visibility in generative search.',
    result:'140+ content opportunities across 12 categories',
    resultColor:'#00D4AA', resultBg:'rgba(0,212,170,.1)',
    secondary:'Tracked 70–127% YoY LLM traffic growth (ChatGPT, Perplexity). Multi-method study across 6 markets combining SEMRush, AHRefs, expert interviews, and secondary market research.',
    accent:'#00D4AA',
    tags:['LLM','SEMRush','AHRefs','GA4','NLP','GEO Strategy'],
  },
  {
    num:'05',
    title:'Web Personalization Engine (MCP)',
    client:'Global Pharma · Multi-Brand HCP Website',
    challenge:'HCP website had zero personalization — all visitors saw identical content. No conversion path for unknown users. Website behavioral signals were completely siloed from CRM and email systems.',
    result:'4 use cases live in 10 weeks',
    resultColor:'#F97316', resultBg:'rgba(249,115,22,.1)',
    secondary:'Exit-intent capture for unknown HCPs. Segment-based homepage personalization by specialty. Behavioral email triggers via SFMC Event API. Web-activity signals feeding field rep CRM suggestions. AI content pipeline (Quill) integrated for scalable variation testing across segments.',
    accent:'#F97316',
    tags:['MCP','C360','SFMC','AEM','GA4','Quill AI','Veeva'],
  },
];

function CampaignsSection() {
  return (
    <section className="mk-campaigns reveal" id="work">
      <span className="mk-section-eyebrow">The Work</span>
      <div className="mk-campaigns-grid">
        {CAMPAIGNS.map(c => (
          <div key={c.num} className="mk-card">
            <div className="mk-card-accent" style={{ background: c.accent }} />
            <div className="mk-card-num">{c.num}</div>
            <div className="mk-card-title">{c.title}</div>
            <div className="mk-card-client">{c.client}</div>
            <div className="mk-card-challenge">{c.challenge}</div>
            <div className="mk-card-result" style={{ color: c.resultColor, background: c.resultBg, borderColor: c.accent }}>
              {c.result}
            </div>
            <div className="mk-card-secondary">{c.secondary}</div>
            <div className="mk-tags">
              {c.tags.map(t => <span key={t} className="mk-tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Stack section ---------- */
const STACK_GROUPS = [
  {
    label:'Data & Identity', color:'#1C1CF0',
    items:[
      {name:'Salesforce Data360 / Data Cloud', prof:'Expert',   desc:'DLO→DMO architecture, identity resolution, zero-copy Snowflake federation, Flex Credit optimization'},
      {name:'Adobe Real-Time CDP (AEP)',        prof:'Advanced', desc:'XDM schema design, deterministic + probabilistic identity graphs, DULE governance'},
      {name:'Snowflake',                        prof:'Advanced', desc:'Zero-copy federation, credit consumption analysis, data lineage traceability'},
    ],
  },
  {
    label:'Activation & Orchestration', color:'#FF4C39',
    items:[
      {name:'Salesforce Marketing Cloud', prof:'Expert',    desc:'5 end-to-end implementations: Journey Builder, Automation Studio, AMPscript, consent centers'},
      {name:'Salesforce Agentforce',      prof:'Advanced',  desc:'Multi-topic NLP-to-SQL framework, Apex classes, Flows, Query Services API'},
      {name:'Adobe Journey Optimizer',    prof:'Advanced',  desc:'Evaluated for B2B loyalty — trigger logic, multi-source integration, AJO vs. Campaign Classic'},
      {name:'Marketing Cloud Personalization (MCP)', prof:'Advanced', desc:'4 use cases on live HCP website: exit-intent, segment personalization, behavioral triggers, rep suggestion feed. 10-week end-to-end delivery.'},
    ],
  },
  {
    label:'Measurement & Analytics', color:'#00D4AA',
    items:[
      {name:'Google Analytics 4',  prof:'Advanced', desc:'Event-based analytics, BigQuery export, clickstream integration into Data Cloud'},
      {name:'Google Tag Manager',  prof:'Advanced', desc:'Standardized tag orchestration across 12 medical and commercial websites'},
      {name:'SEMRush / AHRefs',    prof:'Advanced', desc:'Programmatic keyword analysis, LLM referral traffic tracking across EU5 + Japan'},
      {name:'Optimizely',          prof:'Working',  desc:'A/B and multivariate testing across 5 portfolios, 40,000+ HCPs'},
    ],
  },
  {
    label:'CRM & Scoring', color:'#888888',
    items:[
      {name:'Salesforce CRM',              prof:'Advanced', desc:'Multi-BU lead sharing, automated routing, cross-BU visibility model'},
      {name:'Einstein Lead Scoring',       prof:'Advanced', desc:'Negative scoring implementation, third-party data enrichment via Enterprise Data Hub'},
      {name:'Veeva CRM',                   prof:'Working',  desc:'Rep intelligence pipeline: HCP behavioral signals pushed as field rep suggestions'},
    ],
  },
  {
    label:'Content', color:'#555555',
    items:[
      {name:'Adobe Experience Manager', prof:'Working', desc:'Modular content delivery model reducing development time by 20%'},
    ],
  },
  {
    label:'AI & Content Generation', color:'#F97316',
    items:[
      {name:'Quill (AI Content Generator)', prof:'Working', desc:'Integrated with MCP for scalable content variation testing. Brand manager uploads reference → Quill generates variations → MLR approves → MCP activates.'},
    ],
  },
];

const PROF_COLORS = { Expert:'#00D4AA', Advanced:'#FFE500', Working:'#FF4C39', Evaluated:'#888888' };

function StackSection() {
  return (
    <section className="mk-stack reveal" id="stack">
      <span className="mk-section-eyebrow">The Stack</span>
      <div className="mk-stack-groups">
        {STACK_GROUPS.map(g => (
          <div key={g.label}>
            <div className="mk-stack-group-label" style={{ color: g.color }}>{g.label}</div>
            <div className="mk-stack-pills">
              {g.items.map(item => (
                <div key={item.name} className="mk-stack-pill" title={item.desc}>
                  <span className="mk-stack-dot" style={{ background: g.color }} />
                  <span>{item.name}</span>
                  <span className="mk-stack-prof" style={{ background: g.color + '22', color: g.color }}>
                    {item.prof}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Side projects ---------- */
const SIDE_CARDS = [
  {
    title:'Landing Pages That Convert — Part 1',
    body:'The fundamentals of conversion-driven landing page design. Covers information hierarchy, persuasion architecture, and the structural decisions that separate pages that convert from pages that just look good.',
    link:'https://vedantwankhede.substack.com/p/landing-pages-that-convert-part-1',
    linkLabel:'Read on Substack →',
  },
  {
    title:'Landing Pages That Convert — Part 2',
    body:'The advanced playbook. UX psychology, form optimization, trust signals, and the gap between traffic acquisition and actual conversion. Frameworks for diagnosing why pages underperform.',
    link:'https://open.substack.com/pub/vedantwankhede/p/landing-pages-that-convert-part-2',
    linkLabel:'Read on Substack →',
  },
  {
    title:'This Portfolio',
    body:'Two modes. Developer shows how I build. Marketeer shows what I achieve. The toggle is the thesis. One person, two languages.',
    link:null,
  },
];

function SideProjects() {
  const doubled = [...SIDE_CARDS, ...SIDE_CARDS];
  return (
    <section className="mk-side" id="projects">
      <div className="mk-side-head">
        <span className="mk-section-eyebrow">The Side Projects</span>
        <h2>Beyond the day job.</h2>
      </div>
      <div className="mk-filmstrip">
        <div className="mk-strip-track">
          {doubled.map((c,i) => (
            <div key={i} className="mk-side-card">
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              {c.link && <a href={c.link} target="_blank" rel="noopener noreferrer">{c.linkLabel}</a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer2() {
  return (
    <footer className="mk-footer reveal" id="contact">
      <h2>Let's make something worth measuring.</h2>
      <div className="mk-footer-btns">
        <a className="mk-footer-btn"
          href="mailto:vedkw2000@gmail.com?subject=Re%3A%20Developer%20Marketer%20%E2%80%94%20Vedant%20Wankhede">
          ✉ vedkw2000@gmail.com
        </a>
        <a className="mk-footer-btn"
          href="https://www.linkedin.com/in/vedant-wankhede-47b43a323"
          target="_blank" rel="noopener noreferrer">
          ↗ LinkedIn
        </a>
        <a className="mk-footer-btn"
          href="https://vedantwankhede.substack.com"
          target="_blank" rel="noopener noreferrer">
          ✍ Substack
        </a>
      </div>
      <p className="mk-footer-meta">// also available in developer flavour ↑</p>
    </footer>
  );
}

/* ---------- App sections wrapper ---------- */
function MarketeerSections2() {
  useReveal();
  return (
    <>
      <MetricsSection />
      <PitchSection />
      <CampaignsSection />
      <StackSection />
      <SideProjects />
      <Footer2 />
    </>
  );
}

Object.assign(window, { MarketeerSections2 });
