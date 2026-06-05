// Developer Mode v2 — Architecture diagram with staggered entrance animations
const { useState, useEffect } = React;

function ArchDiagram2({ file }) {
  const [visibleNodes, setVisibleNodes] = useState(new Set());
  const [edgesVisible, setEdgesVisible] = useState(false);
  const [sel, setSel] = useState(null);

  const { canvasW, canvasH, nodeW, nodeH, nodes, edges, groups, groupStyles, tooltips } = file;

  useEffect(() => {
    // Stagger node entrance at 80ms each
    const timers = nodes.map((node, i) =>
      setTimeout(() => setVisibleNodes(prev => new Set([...prev, node.id])), 80 * i)
    );
    // After all nodes, fade in edges
    const edgeTimer = setTimeout(() => setEdgesVisible(true), 80 * nodes.length + 150);
    return () => { timers.forEach(clearTimeout); clearTimeout(edgeTimer); };
  }, []);

  const byId = (id) => nodes.find(n => n.id === id);
  const center = (n) => ({ x: n.x + nodeW / 2, y: n.y + nodeH / 2 });

  const trim = (a, b0) => {
    const dx = b0.x - a.x, dy = b0.y - a.y, len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const tx = Math.abs(ux) > 1e-3 ? (nodeW / 2 + 6) / Math.abs(ux) : Infinity;
    const ty = Math.abs(uy) > 1e-3 ? (nodeH / 2 + 6) / Math.abs(uy) : Infinity;
    const d = Math.min(tx, ty);
    return { x: b0.x - ux * d, y: b0.y - uy * d };
  };

  const info = sel ? tooltips[sel] : null;

  return (
    <div className="ide-diagram" onClick={() => setSel(null)} style={{ position: 'relative' }}>
      <div className="ide-glow" />
      {/* Header */}
      <div className="arch-head">
        <div>
          <div className="arch-eyebrow">// the architecture</div>
          <div className="arch-title">MarTech Stack</div>
          <div className="arch-sub">ZS Associates engagements — click any node for detail</div>
        </div>
        <div className="arch-legend">
          {groups.map(g => (
            <span key={g.key} className="arch-leg">
              <span className="sw" style={{ background: g.color }} />{g.label}
            </span>
          ))}
        </div>
      </div>

      {/* Canvas */}
      <div className="arch-scroll">
        <div className="arch-canvas" style={{ width: canvasW, height: canvasH }}>
          {/* SVG edges */}
          <svg width={canvasW} height={canvasH} className="arch-svg">
            <defs>
              {['#1F6FEB','#F97316','#00D4AA','#8B949E'].map(c => (
                <marker key={c} id={'ah2-' + c.slice(1)} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill={c} />
                </marker>
              ))}
            </defs>
            {edges.map((e, i) => {
              const a = center(byId(e.from));
              const b0 = center(byId(e.to));
              const b = trim(a, b0);
              const dim = sel && sel !== e.from && sel !== e.to;
              return (
                <line key={i}
                  x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  stroke={e.c} strokeWidth="1.5"
                  strokeDasharray="5 5"
                  markerEnd={`url(#ah2-${e.c.slice(1)})`}
                  style={{
                    opacity: edgesVisible ? (dim ? 0.12 : 0.85) : 0,
                    transition: `opacity 0.6s ease ${i * 0.12}s`,
                    animation: edgesVisible ? 'dashflow 1.5s linear infinite' : 'none',
                  }}
                />
              );
            })}
          </svg>

          {/* Nodes */}
          {nodes.map((n, i) => {
            const s = groupStyles[n.group];
            const isActive = sel === n.id;
            const isDim = sel && !isActive;
            const isVisible = visibleNodes.has(n.id);
            return (
              <button key={n.id}
                className={'arch-node' + (isVisible ? ' visible' : '')}
                onClick={ev => { ev.stopPropagation(); setSel(isActive ? null : n.id); }}
                style={{
                  left: n.x, top: n.y, width: nodeW, height: nodeH,
                  background: s.bg, color: s.color, borderColor: s.border,
                  opacity: isVisible ? (isDim ? 0.35 : 1) : 0,
                  boxShadow: isActive ? `0 0 0 2px ${s.border}, 0 8px 24px ${s.border}44` : 'none',
                  animationDelay: `${i * 80}ms`,
                }}>
                {n.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tooltip */}
      {info && (
        <div className="arch-tip" onClick={e => e.stopPropagation()}>
          <div className="arch-tip-name">{info.name}</div>
          <div className="arch-tip-cat">{info.category}</div>
          <div className="arch-tip-use">Used for: {info.use}</div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { ArchDiagram2 });
