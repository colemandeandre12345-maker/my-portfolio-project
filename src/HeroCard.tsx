// Playful "live dashboard" card for the hero: a moving chart, status rows and floating stickers.

const services = [
  { name: 'api / contracts', status: 'Healthy', ms: '84 ms', tone: 'ok' },
  { name: 'workflow / approvals', status: 'Healthy', ms: '61 ms', tone: 'ok' },
  { name: 'ai / summaries', status: 'Running', ms: '1.2 s', tone: 'run' },
]

export function HeroCard() {
  return (
    <div className="hero-art" aria-hidden="true">
      <span className="sticker s1">Python</span>
      <span className="sticker s2">PHP</span>
      <span className="sticker s3">MySQL</span>
      <span className="sticker s4">✨ AI</span>

      <div className="dash">
        <div className="dash-bar">
          <span /> <span /> <span />
          <em>kevin.dev / dashboard</em>
        </div>
        <div className="dash-body">
          <div className="dash-kpis">
            <div className="kpi k-pink">
              <small>Uptime</small>
              <strong>99.9%</strong>
            </div>
            <div className="kpi k-violet">
              <small>Requests</small>
              <strong>12.4k</strong>
            </div>
            <div className="kpi k-teal">
              <small>Approvals</small>
              <strong>+38</strong>
            </div>
          </div>

          <svg className="dash-chart" viewBox="0 0 320 110">
            <defs>
              <linearGradient id="hc-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#6c4cff" stopOpacity=".35" />
                <stop offset="1" stopColor="#6c4cff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hc-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#ff4d8d" />
                <stop offset=".5" stopColor="#6c4cff" />
                <stop offset="1" stopColor="#00b894" />
              </linearGradient>
            </defs>
            <g className="chart-scroll">
              {[0, 320].map((x) => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <path d="M0 78 C30 60 50 86 80 64 S130 30 160 48 S210 82 240 52 S290 22 320 78 V110 H0Z" fill="url(#hc-fill)" />
                  <path d="M0 78 C30 60 50 86 80 64 S130 30 160 48 S210 82 240 52 S290 22 320 78" fill="none" stroke="url(#hc-line)" strokeWidth="3.5" strokeLinecap="round" />
                </g>
              ))}
            </g>
            <circle className="chart-dot" cx="240" cy="52" r="6" />
          </svg>

          <ul className="dash-list">
            {services.map((s) => (
              <li key={s.name}>
                <span className={`pill pill-${s.tone}`}>{s.status}</span>
                <code>{s.name}</code>
                <b>{s.ms}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="toast">
        <span className="toast-icon">✓</span>
        <div>
          <strong>Contract summarized</strong>
          <small>3 deadlines found · 2 payment terms</small>
        </div>
      </div>
    </div>
  )
}
