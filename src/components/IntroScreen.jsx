import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { config } from '../config'

// Letter-by-letter stagger for the title. Spaces preserved.
function SplitTitle({ text }) {
  const letters = Array.from(text)
  return (
    <h1
      className="font-display text-[clamp(2.6rem,8vw,7.5rem)] font-light leading-[0.95] tracking-tight text-balance"
      aria-label={text}
    >
      {letters.map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            delay: 0.4 + i * 0.04,
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block text-shimmer"
          style={{ whiteSpace: ch === ' ' ? 'pre' : 'normal' }}
        >
          {ch}
        </motion.span>
      ))}
    </h1>
  )
}

export default function IntroScreen({ onEnter }) {
  const headline = `Happy 18th, ${config.name}`

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center px-6 text-center">
      {/* Soft halo behind text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(244,114,182,0.22), rgba(168,85,247,0.18) 40%, transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.1 }}
        className="relative z-10 mb-8 flex items-center gap-3 font-display text-[11px] uppercase tracking-extreme text-argent-400"
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-argent-400/50" />
        an evening, for you
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-argent-400/50" />
      </motion.div>

      <div className="relative z-10 max-w-5xl">
        <SplitTitle text={headline} />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 1.2 }}
        className="relative z-10 mt-10 max-w-xl px-4 font-display text-lg italic text-argent-300 sm:text-xl text-balance"
      >
        {config.subtitle}
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4, duration: 1.0 }}
        onClick={onEnter}
        className="group relative z-10 mt-14 flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-8 py-3.5 font-display text-sm uppercase tracking-widest text-argent-200 backdrop-blur-xl transition hover:border-blush-300/40 hover:text-argent-100"
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full opacity-0 transition group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at center, rgba(244,114,182,0.18), transparent 70%)',
          }}
        />
        Enter
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="opacity-70"
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.button>

      {/* tiny easter-egg whisper */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 4, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-display text-[10px] tracking-extreme text-argent-500/60"
        title="press any key, just to see"
      >
        ✦
      </motion.div>
    </section>
  )
}
