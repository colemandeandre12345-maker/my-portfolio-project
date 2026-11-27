// Small, colourful mock screens for each project card. Each one hints at what the app does.
import type { ReactNode } from 'react'

const W = 360
const H = 200

function Frame({ c, title, children }: { c: string; title: string; children: ReactNode }) {
  return (
    <svg className="pv" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title} preview`} style={{ ['--c' as string]: c }}>
      <rect x="0" y="0" width={W} height={H} rx="16" fill="#fff" />
      <rect x="0" y="0" width={W} height="30" rx="16" fill={c} opacity=".12" />
      <rect x="0" y="16" width={W} height="14" fill={c} opacity=".12" />
      <circle cx="18" cy="15" r="4.5" fill="#ff5f57" />
      <circle cx="32" cy="15" r="4.5" fill="#febc2e" />
      <circle cx="46" cy="15" r="4.5" fill="#28c840" />
      <text x="64" y="19" className="pv-title">{title}</text>
      {children}
    </svg>
  )
}

const bar = (x: number, y: number, w: number, fill: string, o = 1, h = 8) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={o} />
)

const visuals: Record<string, (c: string) => ReactNode> = {
  monitor: (c) => (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(16 ${44 + i * 28})`}>
          <circle cx="6" cy="6" r="6" fill={i === 1 ? c : '#20bf6b'} className={i === 1 ? 'pv-blink' : ''} />
          {bar(20, 2, 70, '#1b1640', 0.18)}
          {bar(96, 2, 28, i === 1 ? c : '#20bf6b', 0.35)}
        </g>
      ))}
      <path d="M150 140 L175 122 L198 132 L222 98 L246 112 L270 70 L294 88 L344 56" fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="pv-draw" pathLength={1} />
      <circle cx="270" cy="70" r="7" fill={c} className="pv-pulse" />
      <rect x="16" y="150" width="328" height="34" rx="10" fill={c} opacity=".1" />
      <text x="28" y="171" className="pv-txt" fill={c}>⚠ Incident #214 · API slow · AI: check DB pool</text>
    </>
  ),
  document: (c) => (
    <>
      <rect x="18" y="42" width="120" height="146" rx="10" fill="#f4f2ff" />
      {[56, 70, 84, 98, 112, 126, 140, 154].map((y, i) => bar(30, y, i % 3 === 2 ? 60 : 96, '#1b1640', 0.15, 6))}
      <rect x="26" y="80" width="104" height="22" rx="6" fill={c} opacity=".18" className="pv-scan" />
      {[
        ['Start date', 'Jan 01'],
        ['Payment', 'Net 30'],
        ['Renewal', '90 days'],
      ].map(([k, v], i) => (
        <g key={k} transform={`translate(152 ${46 + i * 34})`} className="pv-pop" style={{ animationDelay: `${0.3 + i * 0.25}s` }}>
          <rect width="190" height="26" rx="8" fill={c} opacity=".1" />
          <text x="12" y="17" className="pv-txt">{k}</text>
          <text x="178" y="17" className="pv-txt pv-strong" textAnchor="end" fill={c}>{v}</text>
        </g>
      ))}
      <rect x="152" y="152" width="190" height="34" rx="17" fill={c} />
      <text x="247" y="173" className="pv-txt pv-white" textAnchor="middle">Ask: “When does it renew?”</text>
    </>
  ),
  finance: (c) => (
    <>
      {[60, 92, 74, 120, 100, 136, 112, 150].map((h, i) => (
        <rect key={i} x={22 + i * 26} y={186 - h} width="16" height={h} rx="5" fill={i % 2 ? c : '#ffd23f'} className="pv-grow" style={{ animationDelay: `${i * 0.07}s` }} />
      ))}
      <circle cx="292" cy="96" r="40" fill="none" stroke="#f1eefc" strokeWidth="16" />
      <circle cx="292" cy="96" r="40" fill="none" stroke={c} strokeWidth="16" strokeDasharray="160 252" transform="rotate(-90 292 96)" />
      <circle cx="292" cy="96" r="40" fill="none" stroke="#ff4d8d" strokeWidth="16" strokeDasharray="50 252" strokeDashoffset="-160" transform="rotate(-90 292 96)" />
      <text x="292" y="100" className="pv-txt pv-strong" textAnchor="middle">+12%</text>
      <rect x="236" y="152" width="110" height="34" rx="10" fill="#ff4d8d" opacity=".12" />
      <text x="291" y="173" className="pv-txt" textAnchor="middle" fill="#e8336f">Unusual expense</text>
    </>
  ),
  code: (c) => (
    <>
      <rect x="16" y="42" width="328" height="30" rx="15" fill={c} opacity=".1" />
      <text x="32" y="61" className="pv-txt" fill={c}>🔎 How does user authentication work?</text>
      <rect x="16" y="82" width="200" height="104" rx="10" fill="#1b1640" />
      {[
        [96, '#ff79c6', 40, '#8be9fd', 70],
        [112, '#50fa7b', 60, '#f1fa8c', 50],
        [128, '#bd93f9', 30, '#fff', 90],
        [144, '#8be9fd', 70, '#ffb86c', 40],
        [160, '#ff79c6', 50, '#fff', 60],
      ].map(([y, a, w1, b, w2]) => (
        <g key={y as number}>
          {bar(28, y as number, w1 as number, a as string, 0.9, 6)}
          {bar(34 + (w1 as number), y as number, w2 as number, b as string, 0.6, 6)}
        </g>
      ))}
      <rect x="24" y="122" width="184" height="18" rx="4" fill={c} opacity=".35" className="pv-blink" />
      {['auth/session.py', 'middleware/jwt.py', 'docs/auth.md'].map((f, i) => (
        <g key={f} transform={`translate(226 ${86 + i * 34})`} className="pv-pop" style={{ animationDelay: `${0.3 + i * 0.25}s` }}>
          <rect width="118" height="26" rx="8" fill={c} opacity=".12" />
          <text x="10" y="17" className="pv-txt" fill={c}>{f}</text>
        </g>
      ))}
    </>
  ),
  map: (c) => (
    <>
      <rect x="16" y="40" width="328" height="148" rx="12" fill="#e9f8f1" />
      <path d="M16 140 C80 120 110 160 170 130 S270 90 344 110" fill="none" stroke="#9ad7ff" strokeWidth="14" strokeLinecap="round" />
      <path d="M60 40 L120 188 M220 40 L260 188 M16 82 L344 70" stroke="#fff" strokeWidth="6" />
      {[
        [90, 96, '#20bf6b'],
        [178, 74, c],
        [250, 140, '#ff4d8d'],
        [300, 86, '#20bf6b'],
        [130, 160, c],
      ].map(([x, y, col], i) => (
        <g key={i} transform={`translate(${x} ${y})`} className="pv-bob" style={{ animationDelay: `${i * 0.3}s` }}>
          <path d="M0 0 C-10 -12 -10 -24 0 -26 C10 -24 10 -12 0 0Z" fill={col as string} />
          <circle cy="-17" r="4" fill="#fff" />
        </g>
      ))}
      <rect x="236" y="48" width="100" height="26" rx="8" fill="#fff" />
      <text x="286" y="65" className="pv-txt" textAnchor="middle" fill="#e8336f">Bridge 07 · inspect</text>
    </>
  ),
  workflow: (c) => (
    <>
      {[
        ['Submit', '#ffd23f'],
        ['Manager', c],
        ['Finance', '#3a86ff'],
        ['Approved', '#20bf6b'],
      ].map(([t, col], i) => (
        <g key={t} transform={`translate(${16 + i * 86} 78)`}>
          <rect width="72" height="54" rx="12" fill={col} opacity={i === 3 ? 1 : 0.16} className={i === 3 ? 'pv-pop' : ''} style={{ animationDelay: '1s' }} />
          <text x="36" y="32" className="pv-txt pv-strong" textAnchor="middle" fill={i === 3 ? '#fff' : (col as string)}>{t}</text>
        </g>
      ))}
      {[88, 174, 260].map((x) => (
        <path key={x} d={`M${x} 105 h12`} stroke="#1b1640" strokeOpacity=".3" strokeWidth="2.5" strokeLinecap="round" />
      ))}
      <circle r="6" fill={c} className="pv-travel" />
      <rect x="16" y="150" width="328" height="34" rx="10" fill={c} opacity=".1" />
      <text x="28" y="171" className="pv-txt" fill={c}>✉ Expense #482 sent to Finance for approval</text>
      <text x="16" y="60" className="pv-txt pv-strong">Expense request · $1,240</text>
    </>
  ),
  inventory: (c) => (
    <>
      {[
        ['Steel bolts', 82, '#20bf6b'],
        ['Copper wire', 54, c],
        ['Hinges', 14, '#ff4d8d'],
        ['Brackets', 68, c],
      ].map(([n, v, col], i) => (
        <g key={n as string} transform={`translate(16 ${46 + i * 28})`}>
          <text x="0" y="12" className="pv-txt">{n}</text>
          {bar(96, 4, 200, '#1b1640', 0.08, 10)}
          <rect x="96" y="4" width={(v as number) * 2} height="10" rx="5" fill={col as string} className="pv-grow-x" style={{ animationDelay: `${i * 0.1}s` }} />
          <text x="328" y="13" className="pv-txt pv-strong" textAnchor="end">{v}</text>
        </g>
      ))}
      <rect x="16" y="158" width="160" height="28" rx="8" fill="#ff4d8d" opacity=".12" className="pv-blink" />
      <text x="28" y="176" className="pv-txt" fill="#e8336f">Low stock · Hinges</text>
      <rect x="186" y="158" width="158" height="28" rx="14" fill={c} />
      <text x="265" y="176" className="pv-txt pv-white" textAnchor="middle">Create purchase order</text>
    </>
  ),
  crm: (c) => (
    <>
      {['Lead', 'Contacted', 'Negotiation', 'Won'].map((t, i) => (
        <g key={t} transform={`translate(${16 + i * 84} 42)`}>
          <text x="0" y="12" className="pv-txt pv-strong">{t}</text>
          <rect y="20" width="76" height="126" rx="10" fill={c} opacity=".07" />
        </g>
      ))}
      {[
        [0, 0], [0, 1], [1, 0], [2, 0], [3, 0], [3, 1],
      ].map(([col, row]) => (
        <g key={`${col}${row}`} transform={`translate(${22 + col * 84} ${70 + row * 44})`}>
          <rect width="64" height="36" rx="8" fill="#fff" stroke={col === 3 ? '#20bf6b' : c} strokeOpacity=".5" />
          <circle cx="13" cy="18" r="7" fill={col === 3 ? '#20bf6b' : c} opacity=".6" />
          {bar(25, 12, 32, '#1b1640', 0.2, 5)}
          {bar(25, 21, 22, '#1b1640', 0.12, 5)}
        </g>
      ))}
      <g className="pv-drag">
        <rect width="64" height="36" rx="8" fill="#fff" stroke={c} strokeWidth="2" />
        <circle cx="13" cy="18" r="7" fill={c} />
        {bar(25, 12, 32, '#1b1640', 0.3, 5)}
      </g>
    </>
  ),
  hiring: (c) => (
    <>
      <rect x="16" y="42" width="140" height="144" rx="12" fill={c} opacity=".08" />
      <circle cx="86" cy="80" r="20" fill={c} opacity=".5" />
      {[112, 126, 140].map((y, i) => bar(36, y, 100 - i * 18, '#1b1640', 0.16, 6))}
      <rect x="36" y="156" width="100" height="20" rx="10" fill={c} />
      <text x="86" y="170" className="pv-txt pv-white" textAnchor="middle">92% match</text>
      {['Applied', 'Review', 'Interview', 'Assessment', 'Offer'].map((t, i) => (
        <g key={t} transform={`translate(172 ${46 + i * 28})`}>
          <circle cx="9" cy="9" r="9" fill={i < 3 ? c : '#1b1640'} opacity={i < 3 ? 1 : 0.12} className={i === 2 ? 'pv-pulse' : ''} />
          {i < 3 && <path d="M5 9 l3 3 l5 -6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />}
          <text x="28" y="13" className={`pv-txt ${i === 2 ? 'pv-strong' : ''}`}>{t}</text>
        </g>
      ))}
    </>
  ),
  field: (c) => (
    <>
      <rect x="16" y="40" width="200" height="148" rx="12" fill="#eef9f2" />
      <path d="M30 170 C70 120 120 150 150 100 S190 60 204 56" fill="none" stroke={c} strokeWidth="3" strokeDasharray="6 6" className="pv-dash" />
      <circle cx="204" cy="56" r="8" fill="#ff4d8d" className="pv-pulse" />
      <circle cx="30" cy="170" r="8" fill={c} />
      <rect x="230" y="40" width="114" height="148" rx="18" fill="#1b1640" />
      <rect x="238" y="54" width="98" height="120" rx="10" fill="#fff" />
      <text x="248" y="72" className="pv-txt pv-strong">Job #1093</text>
      <rect x="248" y="80" width="78" height="40" rx="6" fill={c} opacity=".18" />
      <text x="287" y="105" className="pv-txt" textAnchor="middle">📷 2 photos</text>
      {[130, 142].map((y) => bar(248, y, 70, '#1b1640', 0.15, 5))}
      <rect x="248" y="152" width="78" height="16" rx="8" fill={c} className="pv-pop" style={{ animationDelay: '.8s' }} />
      <text x="287" y="164" className="pv-txt pv-white" textAnchor="middle">Completed</text>
    </>
  ),
}

export function ProjectVisual({ visual, color, title }: { visual: string; color: string; title: string }) {
  const draw = visuals[visual]
  if (!draw) return null
  return <Frame c={color} title={title}>{draw(color)}</Frame>
}
