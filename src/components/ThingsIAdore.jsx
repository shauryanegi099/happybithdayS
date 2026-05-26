import { motion } from 'framer-motion'
import { things } from '../data/things'
import SectionReveal from './SectionReveal'

function ThingCard({ index, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.9,
        delay: (index % 6) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className="group glass relative flex h-full min-h-[160px] flex-col justify-between rounded-2xl p-6 transition duration-500 hover:bg-white/[0.06] hover:shadow-glow-pink sm:p-7"
    >
      {/* Number */}
      <div className="flex items-start justify-between">
        <span className="font-display text-[10px] uppercase tracking-extreme text-argent-400">
          no. {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-display text-xs text-argent-500/50 transition group-hover:text-blush-300/70">
          ✦
        </span>
      </div>

      {/* Quote */}
      <p className="mt-6 font-display text-xl italic leading-snug text-argent-100 pretty sm:text-[1.4rem]">
        “{text}”
      </p>

      {/* Hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-2xl opacity-0 blur-xl transition duration-700 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle at 30% 0%, rgba(244,114,182,0.18), transparent 60%)',
        }}
      />
    </motion.div>
  )
}

export default function ThingsIAdore() {
  return (
    <section id="adore" className="relative px-6 py-32">
      <SectionReveal className="mx-auto mb-16 max-w-3xl text-center">
        <div className="mb-4 font-display text-[11px] uppercase tracking-extreme text-argent-400">
          eighteen, counting
        </div>
        <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light italic leading-tight text-gradient">
          things I adore about you
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-argent-300 pretty">
          One for every year you have been you. None of these are guesses.
        </p>
      </SectionReveal>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {things.map((t, i) => (
          <ThingCard key={i} index={i} text={t} />
        ))}
      </div>
    </section>
  )
}
