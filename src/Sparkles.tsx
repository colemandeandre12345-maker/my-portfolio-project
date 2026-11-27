import { useEffect, useRef } from 'react'

// Colourful confetti sparkles that burst from the mouse cursor and fall away.

type Spark = { x: number; y: number; vx: number; vy: number; size: number; life: number; max: number; phase: number; sprite: number; spin: number; angle: number }

const MAX_SPARKS = 220
const COLORS = ['255, 77, 141', '108, 76, 255', '0, 184, 148', '255, 159, 28', '58, 134, 255', '255, 210, 63']

// A bright core with a four-point glint, pre-rendered once per colour.
function makeSprite(rgb: string) {
  const s = document.createElement('canvas')
  s.width = s.height = 64
  const g = s.getContext('2d')!
  const glow = g.createRadialGradient(32, 32, 0, 32, 32, 14)
  glow.addColorStop(0, `rgba(${rgb}, 1)`)
  glow.addColorStop(0.45, `rgba(${rgb}, 0.85)`)
  glow.addColorStop(1, `rgba(${rgb}, 0)`)
  g.fillStyle = glow
  g.fillRect(0, 0, 64, 64)
  for (const [w, h] of [[2, 30], [30, 2]]) {
    const ray = g.createRadialGradient(32, 32, 0, 32, 32, 30)
    ray.addColorStop(0, `rgba(${rgb}, 0.95)`)
    ray.addColorStop(0.5, `rgba(${rgb}, 0.4)`)
    ray.addColorStop(1, `rgba(${rgb}, 0)`)
    g.fillStyle = ray
    g.fillRect(32 - w, 32 - h, w * 2, h * 2)
  }
  return s
}

export function Sparkles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const sprites = COLORS.map(makeSprite)
    const sparks: Spark[] = []
    let raf = 0
    let last = { x: 0, y: 0, t: 0 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const tick = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i]
        p.life++
        const t = p.life / p.max
        if (t >= 1) {
          sparks.splice(i, 1)
          continue
        }
        p.vy += 0.045 // light gravity
        p.vx *= 0.975
        p.vy *= 0.975
        p.x += p.vx
        p.y += p.vy
        p.angle += p.spin
        // twinkle: fast flicker that fades out over the spark's life
        const twinkle = 0.55 + 0.45 * Math.sin(p.phase + p.life * 0.45)
        const fade = t < 0.1 ? t / 0.1 : 1 - (t - 0.1) / 0.9
        const s = p.size * (0.6 + 0.4 * twinkle) * (1 - t * 0.4)
        ctx.globalAlpha = Math.max(0, fade * twinkle)
        ctx.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr)
        ctx.rotate(p.angle)
        ctx.drawImage(sprites[p.sprite], -s, -s, s * 2, s * 2)
      }
      ctx.globalAlpha = 1
      raf = sparks.length ? requestAnimationFrame(tick) : 0
    }

    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      const dx = e.clientX - last.x
      const dy = e.clientY - last.y
      const fresh = now - last.t > 100
      last = { x: e.clientX, y: e.clientY, t: now }
      if (fresh) return
      const speed = Math.min(Math.hypot(dx, dy), 60)
      const count = speed < 2 ? (Math.random() < 0.3 ? 1 : 0) : Math.min(1 + Math.floor(speed / 12), 4)
      for (let i = 0; i < count && sparks.length < MAX_SPARKS; i++) {
        const a = Math.random() * Math.PI * 2
        const burst = 0.4 + Math.random() * 1.6
        sparks.push({
          x: e.clientX - dx * (i / Math.max(count, 1)),
          y: e.clientY - dy * (i / Math.max(count, 1)),
          vx: Math.cos(a) * burst + dx * 0.02,
          vy: Math.sin(a) * burst - 0.6,
          size: 6 + Math.random() * 9,
          life: 0,
          max: 40 + Math.random() * 45,
          phase: Math.random() * Math.PI * 2,
          sprite: Math.floor(Math.random() * sprites.length),
          spin: (Math.random() - 0.5) * 0.08,
          angle: Math.random() * Math.PI,
        })
      }
      if (!raf && sparks.length) raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="sparkles" aria-hidden="true" />
}
