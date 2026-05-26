import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { letter } from '../data/letter'
import { config } from '../config'
import SectionReveal from './SectionReveal'

// A subtle, paced typewriter for the opening line only — keeps the rest as
// graceful scroll reveals so the section never feels sluggish.
function Typewriter({ text, onDone, speed = 28 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (i >= text.length) {
      onDone?.()
      return
    }
    const t = setTimeout(() => setI(i + 1), speed)
    return () => clearTimeout(t)
  }, [i, text, speed, onDone])

  return (
    <span>
      {text.slice(0, i)}
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1em] w-[2px] -translate-y-[0.1em] animate-pulse-slow bg-blush-300/70 align-middle"
        style={{ opacity: i >= text.length ? 0 : 1 }}
      />
    </span>
  )
}

export default function Letter() {
  const [openingDone, setOpeningDone] = useState(false)
  const [opening, ...rest] = letter

  return (
    <section id="letter" className="relative px-6 py-32">
      <SectionReveal className="mx-auto mb-16 max-w-3xl text-center">
        <div className="mb-4 font-display text-[11px] uppercase tracking-extreme text-argent-400">
          a letter
        </div>
        <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light italic leading-tight text-gradient">
          for {config.name}, on her eighteenth
        </h2>
      </SectionReveal>

      <div className="relative mx-auto max-w-2xl">
        {/* Soft paper-glow halo */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-12 -inset-y-20 -z-10 rounded-[3rem] opacity-50 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(168,85,247,0.18), transparent 60%)',
          }}
        />

        <div className="glass space-y-7 rounded-3xl px-8 py-12 sm:px-14 sm:py-16">
          {/* Opening — typewriter */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="font-display text-lg leading-relaxed text-argent-100 sm:text-xl pretty"
          >
            <Typewriter text={opening} onDone={() => setOpeningDone(true)} />
          </motion.p>

          {/* Rest — graceful fade-ups */}
          {rest.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 1.2,
                delay: 0.05 * i,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-lg leading-relaxed text-argent-200 sm:text-xl pretty"
              style={{ opacity: openingDone ? undefined : 0 }}
            >
              {p}
            </motion.p>
          ))}

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, delay: 0.5 }}
            className="pt-6"
          >
            <div className="font-display text-sm italic text-argent-400">
              {config.signedBy}
            </div>
            <div className="mt-2 font-script text-3xl text-argent-100">— me</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
