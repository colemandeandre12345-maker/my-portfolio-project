import { useEffect, useState } from 'react'
import { certifications, experience, heroStats, marquee, principles, profile, projects, roles, stack, type Category } from './data'
import { Icon } from './Icon'
import { HeroCard } from './HeroCard'
import { ProjectVisual } from './ProjectVisual'
import { Sparkles } from './Sparkles'

const navLinks = [
  ['experience', 'Experience'],
  ['roles', 'Roles'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    const observe = () => document.querySelectorAll('.reveal:not(.visible)').forEach((el) => io.observe(el))
    observe()
    // Pick up cards added later (e.g. after changing the project filter).
    const mo = new MutationObserver(observe)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="blob b4" />
      <div className="dots" />
      <span className="shape sh-ring" />
      <span className="shape sh-plus">+</span>
      <span className="shape sh-tri" />
      <span className="shape sh-squiggle">〰</span>
      <span className="shape sh-dot" />
    </div>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="logo">
          <span className="logo-mark">{profile.initials}</span>
          <span>{profile.name}</span>
        </a>
        <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href={profile.resume} className="btn btn-small btn-ghost-small" target="_blank" rel="noreferrer">
            <Icon name="download" /> Resume
          </a>
          <a href={profile.phoneHref} className="btn btn-small">
            <Icon name="phone" /> Call me
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">
            <span className="dot" /> Open to new projects · {profile.location}
          </p>
          <h1>
            Hi, I’m {profile.name.split(' ')[0]} <span className="wave">👋</span>
            <span className="h1-sub">
              <span className="gradient-text">{profile.title}</span>
            </span>
          </h1>
          <p className="lead">{profile.headline}</p>
          <p className="muted">{profile.summary}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn">
              See my projects <Icon name="arrow" />
            </a>
            <a href={profile.resume} className="btn btn-ghost" download>
              <Icon name="download" /> Download resume
            </a>
          </div>
          <div className="socials">
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" />
            </a>
            <a href={profile.phoneHref} aria-label="Phone">
              <Icon name="phone" />
            </a>
            <a href={profile.resume} aria-label="Resume (PDF)" target="_blank" rel="noreferrer">
              <Icon name="download" />
            </a>
          </div>
        </div>
        <HeroCard />
      </div>
      <div className="container stats">
        {heroStats.map((s, i) => (
          <div key={s.label} className={`stat stat-${i}`}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((m, i) => (
          <span key={i}>
            {m} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

function SectionHead({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="section-head reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {text && <p className="muted">{text}</p>}
    </div>
  )
}

const fmtMonth = (ym: string) =>
  new Date(`${ym}-01T00:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

function duration(start: string, end: string | null) {
  const [sy, sm] = start.split('-').map(Number)
  const now = new Date()
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  const months = (ey - sy) * 12 + (em - sm) + 1
  const y = Math.floor(months / 12)
  const m = months % 12
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ')
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead
          kicker="Career"
          title="Where I’ve built things"
          text="From agency websites to AI platforms: seven years of shipping software that real teams use every day."
        />
        <div className="timeline">
          {experience.map((e, i) => (
            <article key={e.company + e.start} className={`card job job-${i} reveal`}>
              <span className="job-node" />
              <div className="job-when">
                <strong>
                  {fmtMonth(e.start)} – {e.end ? fmtMonth(e.end) : 'Present'}
                </strong>
                <span>{duration(e.start, e.end)}</span>
                {!e.end && <span className="now-badge">Current</span>}
              </div>
              <div>
                <h3>{e.role}</h3>
                <p className="job-company">
                  {e.company}
                  {e.location && <span> · {e.location}</span>}
                </p>
                <p className="job-summary">{e.summary}</p>
                <ul className="checks">
                  {e.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="tags">
                  {e.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="certs reveal">
          <h3>🏅 Certifications</h3>
          <div className="cert-grid">
            {certifications.map((c) => (
              <div key={c} className="cert">
                <span className="cert-badge">Edchart</span>
                <p>{c.replace(/^Edchart /, '')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Roles() {
  return (
    <section id="roles" className="section section-alt">
      <div className="container">
        <SectionHead
          kicker="Where I fit"
          title="Roles I’m built for"
          text="Each role below is backed by platforms in my portfolio, so you can see the work behind it."
        />
        <div className="grid grid-3">
          {roles.map((r, i) => (
            <article key={r.title} className={`card role role-${i} reveal`} style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <span className="role-emoji">{r.emoji}</span>
              <h3>{r.title}</h3>
              <p>{r.fit}</p>
              <div className="tags">
                {r.projects.map((p) => (
                  <span key={p} className="tag tag-soft">
                    {p}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const filters: ('All' | Category)[] = ['All', 'AI', 'Business', 'Data']
const filterLabels: Record<string, string> = { All: 'All projects', AI: '✨ AI-powered', Business: '📋 Business systems', Data: '📊 Data & dashboards' }

function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const shown = projects.filter((p) => filter === 'All' || p.categories.includes(filter))
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          kicker="Selected work"
          title="Platforms I’ve designed and built"
          text="Ten business platforms covering monitoring, documents, finance, code search, maps, workflows, inventory, CRM, hiring and field service."
        />
        <div className="filters reveal" role="tablist">
          {filters.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} className={`chip ${filter === f ? 'chip-on' : ''}`} onClick={() => setFilter(f)}>
              {filterLabels[f]}
              <span>{f === 'All' ? projects.length : projects.filter((p) => p.categories.includes(f)).length}</span>
            </button>
          ))}
        </div>
        <div className="projects">
          {shown.map((p) => (
            <article key={p.name} className="card project reveal" style={{ ['--c' as string]: p.color }}>
              <div className="project-visual">
                <ProjectVisual visual={p.visual} color={p.color} title={p.name} />
              </div>
              <div className="project-body">
                <p className="project-tagline">{p.tagline}</p>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <details>
                  <summary>
                    How it works <Icon name="arrow" />
                  </summary>
                  <div className="ps">
                    <div>
                      <span className="ps-tag ps-problem">Problem</span>
                      <p>{p.challenge}</p>
                    </div>
                    <div>
                      <span className="ps-tag ps-solution">Solution</span>
                      <p>{p.approach}</p>
                    </div>
                  </div>
                  <ul className="checks">
                    {p.highlights.map((h) => (
                      <li key={h}>
                        <Icon name="check" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </details>
                <div className="tags">
                  {p.stack.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionHead kicker="How I work" title="A few things I always do" />
        <div className="grid grid-4">
          {principles.map((p, i) => (
            <div key={p.title} className={`principle pr-${i} reveal`} style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="role-emoji">{p.emoji}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead kicker="Toolbox" title="Skills & technologies" />
        <div className="stack reveal">
          {Object.entries(stack).map(([group, items], i) => (
            <div key={group} className={`stack-row sr-${i % 6}`}>
              <h4>{group}</h4>
              <div className="tags">
                {items.map((t) => (
                  <span key={t} className="tag tag-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact reveal">
          <p className="kicker">Let’s build something</p>
          <h2>Got a process that’s stuck in spreadsheets and email?</h2>
          <p>
            I build the platform that replaces it: workflows, dashboards, integrations and AI features your team will
            actually use. Call or email me and tell me about your project.
          </p>
          <div className="hero-actions center">
            <a href={`mailto:${profile.email}`} className="btn btn-light">
              <Icon name="mail" /> {profile.email}
            </a>
            <a href={profile.phoneHref} className="btn btn-outline-light">
              <Icon name="phone" /> {profile.phone}
            </a>
            <a href={profile.resume} className="btn btn-outline-light" download>
              <Icon name="download" /> Resume (PDF)
            </a>
          </div>
          <p className="contact-loc">📍 {profile.location}</p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Background />
      <Sparkles />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Roles />
        <Projects />
        <Principles />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profile.name} · {profile.title}
        </div>
      </footer>
    </>
  )
}
