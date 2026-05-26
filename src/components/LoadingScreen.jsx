import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

// A quiet, premium boot — single thin line growing, faint label, then fades out.
export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const duration = 1600
    let raf = 0
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      // Ease in-out
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      setProgress(eased)
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 300)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-noir-950"
    >
      <div className="flex w-72 flex-col items-center gap-6 px-6">
        <div className="font-display text-xs uppercase tracking-extreme text-argent-400">
          a letter, opening
        </div>
        <div className="relative h-px w-full overflow-hidden bg-white/[0.06]">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-blush-400/60 via-velvet-300/70 to-argent-200/80"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="font-display text-[10px] tabular-nums tracking-widest text-argent-500">
          {String(Math.round(progress * 100)).padStart(3, '0')}
        </div>
      </div>
    </motion.div>
  )
}
