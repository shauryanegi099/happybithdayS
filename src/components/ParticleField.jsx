import { useEffect, useRef } from 'react'

// Canvas-based ambient particle field. Soft pink/purple/silver dust drifting upward.
// Density adapts to viewport size. Respects prefers-reduced-motion.
export default function ParticleField({ density = 1, intensity = 1 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let particles = []
    let raf = 0
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const palette = [
      'rgba(244, 114, 182, ALPHA)', // blush
      'rgba(192, 132, 252, ALPHA)', // velvet light
      'rgba(168, 85, 247, ALPHA)', // velvet
      'rgba(228, 228, 235, ALPHA)', // silver
    ]

    function resize() {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    function seed() {
      const base = Math.round((w * h) / 16000) // density baseline
      const n = Math.max(30, Math.round(base * density))
      particles = new Array(n).fill(0).map(() => spawn(true))
    }

    function spawn(initial = false) {
      const r = Math.random() * 1.6 + 0.3
      const color = palette[Math.floor(Math.random() * palette.length)]
      const baseAlpha = (Math.random() * 0.5 + 0.15) * intensity
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 10,
        r,
        vy: -(Math.random() * 0.25 + 0.06),
        vx: (Math.random() - 0.5) * 0.12,
        a: baseAlpha,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        color,
      }
    }

    function step() {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.twinkle += p.twinkleSpeed
        const flicker = (Math.sin(p.twinkle) + 1) / 2 // 0..1
        const alpha = p.a * (0.55 + 0.45 * flicker)

        // Soft glow with two passes
        ctx.beginPath()
        ctx.fillStyle = p.color.replace('ALPHA', String(alpha * 0.35))
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.fillStyle = p.color.replace('ALPHA', String(alpha))
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()

        if (p.y < -20 || p.x < -20 || p.x > w + 20) {
          Object.assign(p, spawn(false))
        }
      }
      raf = requestAnimationFrame(step)
    }

    resize()
    if (!reduced) step()
    else {
      // Render once for visual presence, but no animation
      ctx.clearRect(0, 0, w, h)
      particles.forEach((p) => {
        ctx.beginPath()
        ctx.fillStyle = p.color.replace('ALPHA', String(p.a))
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [density, intensity])

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 h-full w-full"
      style={{ zIndex: 0 }}
      aria-hidden
    />
  )
}
