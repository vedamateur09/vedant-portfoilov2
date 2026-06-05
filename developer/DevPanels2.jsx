// Developer Mode v2 — IDE chrome + panels
const { useState, useEffect, useRef, useCallback } = React;
const icon = (n, p={}) => <i data-lucide={n} {...p}></i>;

const LANG_COLOR = {
  python:'#3FB6F2', sql:'#F29111', yaml:'#CB171E', shell:'#3FB950',
  http:'#A371F7', text:'#8B949E', markdown:'#E6EDF3', diagram:'#00D4AA', typescript:'#3178C6',
};

function FileGlyph({ lang, size=13 }) {
  return (
    <svg className="ide-fileicon" viewBox="0 0 13 15" fill="none" style={{width:size,height:size+2}}>
      <path d="M1 1h7l4 4v9H1V1z" stroke={LANG_COLOR[lang]||'#8B949E'} strokeWidth="1" fill="none"/>
      <path d="M8 1v4h4" stroke={LANG_COLOR[lang]||'#8B949E'} strokeWidth="1" fill="none"/>
    </svg>
  );
}

/* ---------- Title bar ---------- */
function TitleBar2() {
  return (
    <div className="ide-titlebar">
      <div className="ide-lights">
        <span className="ide-light" style={{background:'#FF5F57'}} />
        <span className="ide-light" style={{background:'#FFBD2E'}} />
        <span className="ide-light" style={{background:'#28C840'}} />
      </div>
      <div className="ide-appicon">DM</div>
      <div className="ide-tabs">
        <div className="ide-wtab active">
          {icon('file-code',{width:13,height:13})}<span>portfolio</span>
        </div>
      </div>
      <div className="ide-actions">
        <a className="dev-toggle" href="../marketeer/" aria-label="Switch to Marketeer mode">
          <span className="dev-toggle-lab">&lt;/&gt; Dev Mode</span>
          <span className="dev-toggle-track"><span className="dev-toggle-knob" /></span>
        </a>
        <a className="ide-cta" href="mailto:vedkw2000@gmail.com?subject=Re%3A%20Developer%20Marketer%20Application%20%E2%80%94%20Vedant%20Wankhede">
          {icon('download',{width:13,height:13})} Hire me
        </a>
      </div>
    </div>
  );
}

function MenuBar2() {
  return (
    <div className="ide-menubar">
      {['File','Edit','View','Run','Window','Help'].map(m=>(
        <span key={m} className="ide-menu">{m}</span>
      ))}
      <span className="ide-breadcrumb">portfolio / developer-marketer</span>
    </div>
  );
}

/* ---------- Explorer ---------- */
function Explorer2({ files, active, onOpen }) {
  const [open, setOpen] = useState({src:true,use_cases:true});
  const root = files.filter(f=>f.folder==='');
  const src = files.filter(f=>f.folder==='src');
  const uc  = files.filter(f=>f.folder==='use_cases');
  const Row = ({f}) => (
    <div className={'ide-row'+(f.name===active?' active':'')}
      style={{paddingLeft:40}} onClick={()=>onOpen(f.name)}>
      <FileGlyph lang={f.lang}/>
      <span>{f.name}</span>
      {f.stat&&f.stat.add>0&&<span className="badge add">+{f.stat.add}</span>}
    </div>
  );
  const Folder = ({name,children,depth=22}) => (
    <>
      <div className="ide-row folder" style={{paddingLeft:depth}}
        onClick={()=>setOpen(o=>({...o,[name]:!o[name]}))}>
        {icon(open[name]?'chevron-down':'chevron-right',{width:12,height:12})}
        {icon('folder',{width:13,height:13})}
        <span>{name}</span>
      </div>
      {open[name] && children}
    </>
  );
  return (
    <div className="ide-explorer">
      <div className="ide-panel-head"><span>Explorer</span>{icon('list',{width:13,height:13})}</div>
      <div className="ide-tree">
        <div className="ide-row folder">{icon('chevron-down',{width:12,height:12})}{icon('folder',{width:13,height:13})}<span>portfolio</span></div>
        {root.map(f=><Row key={f.name} f={f}/>)}
        <Folder name="src">{src.map(f=><Row key={f.name} f={f}/>)}</Folder>
        <Folder name="use_cases">{uc.map(f=><Row key={f.name} f={f}/>)}</Folder>
      </div>
    </div>
  );
}

/* ---------- Editor tabs ---------- */
function EditorTabs2({ open, active, onSelect, onClose }) {
  return (
    <div className="ide-etabs">
      {open.map(f=>(
        <div key={f.name} className={'ide-etab'+(f.name===active?' active':'')}
          onClick={()=>onSelect(f.name)}>
          <FileGlyph lang={f.lang}/>
          <span>{f.name}</span>
          <span className="xt" onClick={e=>{e.stopPropagation();onClose(f.name);}}>
            {icon('x',{width:11,height:11})}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Code view with staggered line entrance ---------- */
function CodeView2({ file, switchKey }) {
  if (!file) return (
    <div className="ide-editor">
      <div className="ide-code" style={{color:'#484F58',padding:40}}>// open a file from the explorer</div>
    </div>
  );
  if (file.kind==='diagram') return <ArchDiagram2 file={file}/>;
  return (
    <div className="ide-editor">
      <div className="ide-glow"/>
      <div className="ide-gutter">
        {file.lines.map((_,i)=><div key={i}>{i+1}</div>)}
      </div>
      <div className="ide-code">
        {file.lines.map((line,i)=>{
          const isAdd = line.length===3&&line[2]===true;
          return (
            <div key={`${switchKey}-${i}`}
              className={'cl'+(isAdd?' add':'')+' entering'}
              style={{animationDelay:`${i*15}ms`}}>
              {line.length===0?'\u200b':
                line.filter(Array.isArray).map((seg,j)=>(
                  <span key={j} className={seg[0]}>{seg[1]}</span>
                ))
              }
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Stat Toast ---------- */
function StatToast2() {
  const TOASTS = window.DEV_STAT_TOASTS;
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState('hidden'); // hidden | show | hide
  const timerRef = useRef(null);

  const cycle = useCallback((currentIdx) => {
    timerRef.current = setTimeout(() => {
      setPhase('show');
      timerRef.current = setTimeout(() => {
        setPhase('hide');
        timerRef.current = setTimeout(() => {
          const next = (currentIdx + 1) % TOASTS.length;
          setIdx(next);
          setPhase('hidden');
          cycle(next);
        }, 300);
      }, 4000);
    }, phase === 'hidden' && currentIdx === 0 ? 4000 : 4000);
  }, []);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setPhase('show');
      timerRef.current = setTimeout(() => {
        setPhase('hide');
        timerRef.current = setTimeout(() => {
          setIdx(1); setPhase('hidden');
          cycle(1);
        }, 300);
      }, 4000);
    }, 4000);
    return () => clearTimeout(timerRef.current);
  }, []);

  if (phase === 'hidden') return null;
  return (
    <div className={`stat-toast ${phase}`}>{TOASTS[idx]}</div>
  );
}

/* ---------- Terminal with 3 looping sequences ---------- */
function Terminal2() {
  const SEQS = window.DEV_TERM_SEQS;
  const [seqIdx, setSeqIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [lines, setLines] = useState([]);
  const bodyRef = useRef(null);

  useEffect(() => {
    let t;
    const seq = SEQS[seqIdx];

    if (lineIdx >= seq.length) {
      // Sequence done — pause 3s then start next
      t = setTimeout(() => {
        setLines([]);
        setLineIdx(0);
        setCharIdx(0);
        setSeqIdx(s => (s + 1) % SEQS.length);
      }, 3000);
      return () => clearTimeout(t);
    }

    const curLine = seq[lineIdx];
    const full = curLine.x;

    if (charIdx < full.length) {
      t = setTimeout(() => {
        setLines(prev => {
          const next = [...prev];
          if (!next[lineIdx]) next[lineIdx] = { t: curLine.t, text: '' };
          next[lineIdx] = { t: curLine.t, text: full.slice(0, charIdx + 1) };
          return next;
        });
        setCharIdx(c => c + 1);
      }, 28);
    } else {
      // Line complete — pause based on type then advance
      const pause = curLine.t === 'out' ? 420 : 260;
      t = setTimeout(() => { setLineIdx(l => l + 1); setCharIdx(0); }, pause);
    }

    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    return () => clearTimeout(t);
  }, [seqIdx, lineIdx, charIdx]);

  return (
    <div className="ide-terminal">
      <div className="ide-term-head">
        <span className="ide-term-tab active">TERMINAL</span>
        <span className="ide-term-tab">PROBLEMS</span>
        <span className="ide-term-tab">OUTPUT</span>
        <span className="ide-term-run">{icon('play',{width:11,height:11})} zsh</span>
      </div>
      <div className="ide-term-body" ref={bodyRef}>
        {SEQS[seqIdx].map((l,i) => lines[i]!==undefined && (
          <div key={`${seqIdx}-${i}`} className={l.t}>
            {lines[i]?.text}
            {i===lineIdx&&<span className="blink">█</span>}
          </div>
        ))}
        {lineIdx >= SEQS[seqIdx].length && <span className="blink">█</span>}
      </div>
    </div>
  );
}

/* ---------- Review Rail with interactive Merge ---------- */
function ReviewRail2({ changes, active, onOpen }) {
  const [mergeState, setMergeState] = useState('idle'); // idle | merging | merged
  const totalAdd = changes.reduce((s,c)=>s+c.add,0);
  const totalDel = changes.reduce((s,c)=>s+c.del,0);

  const handleMerge = () => {
    if (mergeState !== 'idle') return;
    setMergeState('merging');
    setTimeout(() => setMergeState('merged'), 1000);
    setTimeout(() => setMergeState('idle'), 3000);
  };

  return (
    <div className="ide-review">
      <div className="ide-pr">
        <div className="ide-pr-head">
          <span className="ide-pr-num">PR #2026 {icon('arrow-up-right',{width:11,height:11})}</span>
          <span className="ide-pr-status">{icon('check-circle',{width:11,height:11})} Ready to merge</span>
          <button className={`ide-merge ${mergeState}`} onClick={handleMerge}>
            {mergeState==='merging'
              ? <><span className="spinner"></span> Merging...</>
              : mergeState==='merged'
              ? <>{icon('check',{width:12,height:12})} Merged!</>
              : <>{icon('git-merge',{width:12,height:12})} Merge</>
            }
          </button>
        </div>
      </div>
      <div className="ide-review-sub">
        <span className="rsact">Changes {changes.length}</span>
        <span style={{marginLeft:'auto',color:'#3FB950'}}>+{totalAdd}</span>
        <span style={{color:'#F85149'}}>-{totalDel}</span>
      </div>
      <div className="ide-changes">
        {changes.map(c => {
          const fname = c.path.split('/').pop();
          const isActive = fname===active;
          return (
            <div key={c.path} className={'ide-change'+(isActive?' active':'')}
              onClick={()=>onOpen(fname)}>
              <svg width="11" height="13" viewBox="0 0 13 15" fill="none" style={{flexShrink:0}}>
                <path d="M1 1h7l4 4v9H1V1z" stroke="#6E7681" strokeWidth="1"/>
                <path d="M8 1v4h4" stroke="#6E7681" strokeWidth="1"/>
              </svg>
              <span className="fpath">{c.path}</span>
              <span className="fstat">
                <span className="plus">+{c.add}</span>
                <span className="minus">-{c.del}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Status Bar ---------- */
function StatusBar2({ file }) {
  return (
    <div className="ide-status">
      <span className="seg branch">{icon('git-branch',{width:11,height:11})} apply/developer-marketer-2026</span>
      <span className="seg ok">{icon('check',{width:11,height:11})} 0 problems</span>
      <span className="seg">{icon('zap',{width:11,height:11})} posthog.capture()</span>
      <span className="right">
        <span className="seg">{file ? file.lang : 'plain'}</span>
        <span className="seg">UTF-8</span>
        <span className="seg">Ln {file&&file.lines?file.lines.length:1}, Col 1</span>
        <span className="seg ok">● open to work</span>
      </span>
    </div>
  );
}

Object.assign(window, { TitleBar2, MenuBar2, Explorer2, EditorTabs2, CodeView2, StatToast2, Terminal2, ReviewRail2, StatusBar2 });
