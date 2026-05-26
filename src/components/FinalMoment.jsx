import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { config } from '../config'

// A long, layered confetti burst — silver, blush, velvet — paced over a few seconds.
function celebrate() {
  const defaults = {
    spread: 80,
    ticks: 280,
    gravity: 0.7,
    decay: 0.94,
    startVelocity: 38,
    scalar: 1.1,
  }
  const colors = ['#f9a8d4', '#c084fc', '#e4e4e7', '#a855f7', '#fbcfe8', '#fafafa']

  const fire = (origin, particleCount, opts) =>
    confetti({ ...defaults, ...opts, particleCount, origin, colors })

  // Two opposing fountains
  fire({ x: 0.15, y: 0.7 }, 60, { angle: 60, spread: 70 })
  fire({ x: 0.85, y: 0.7 }, 60, { angle: 120, spread: 70 })

  // A soft top-down rain after a beat
  setTimeout(() => {
    fire({ x: 0.5, y: 0 }, 40, { angle: 270, spread: 110, startVelocity: 28 })
  }, 400)

  // Two delicate trailing bursts
  setTimeout(() => fire({ x: 0.3, y: 0.4 }, 30, { spread: 360, startVelocity: 18 }), 900)
  setTimeout(() => fire({ x: 0.7, y: 0.4 }, 30, { spread: 360, startVelocity: 18 }), 1400)
}

export default function FinalMoment() {
  const [revealed, setRevealed] = useState(false)
  const buttonRef = useRef(null)

  const onReveal = () => {
    if (revealed) return
    setRevealed(true)
    celebrate()
    // A second wave for atmosphere
    setTimeout(celebrate, 1800)
  }

  return (
    <section
      id="final"
      className="relative flex min-h-svh flex-col items-center justify-center px-6 py-32 text-center"
    >
      {/* Atmospheric glow that intensifies after reveal */}
      <motion.div
        aria-hidden
        animate={{
          opacity: revealed ? 1 : 0.35,
          scale: revealed ? 1.2 : 1,
        }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(244,114,182,0.28), rgba(168,85,247,0.20) 50%, transparent 75%)',
        }}
      />

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="prompt"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <p className="mb-10 font-display text-sm italic text-argent-400">
              before you go —
            </p>
            <motion.button
              ref={buttonRef}
              onClick={onReveal}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-full border border-blush-300/30 px-12 py-5 font-display text-xl uppercase tracking-widest text-argent-100 shadow-glow-purple transition hover:border-blush-300/60"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 opacity-80"
                style={{
                  background:
                    'linear-gradient(110deg, rgba(168,85,247,0.18), rgba(244,114,182,0.22), rgba(168,85,247,0.18))',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 4s linear infinite',
                }}
              />
              <span className="relative">One Last Thing</span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-3xl"
          >
            <div className="mb-6 font-display text-[11px] uppercase tracking-extreme text-blush-200/80">
              ✦ ✦ ✦
            </div>
            <h2 className="font-display text-[clamp(2.4rem,8vw,6rem)] font-light italic leading-[1.05] text-shimmer text-balance">
              Happy 18th.
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 1.6 }}
              className="mx-auto mt-8 max-w-xl font-display text-xl italic text-argent-200 sm:text-2xl text-balance"
            >
              The future is lucky to have you.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 2 }}
              className="mt-16 font-display text-[10px] uppercase tracking-extreme text-argent-500"
            >
              fin.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
