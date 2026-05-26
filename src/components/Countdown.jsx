import { AnimatePresence, motion } from 'framer-motion'
import { useCountdown } from '../hooks/useCountdown'
import { config } from '../config'
import SectionReveal from './SectionReveal'

function Unit({ label, value }) {
  const display = String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-[1.1em] overflow-hidden font-display text-[clamp(3rem,8vw,6.5rem)] font-light leading-none tabular-nums text-argent-100">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            initial={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="block text-shimmer"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="font-display text-[10px] uppercase tracking-extreme text-argent-400">
        {label}
      </div>
    </div>
  )
}

export default function Countdown() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(config.birthday)

  return (
    <section
      id="countdown"
      className="relative flex min-h-svh flex-col items-center justify-center px-6 py-32"
    >
      <SectionReveal className="text-center">
        <div className="mb-10 flex items-center justify-center gap-3 font-display text-[11px] uppercase tracking-extreme text-argent-400">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-argent-400/40" />
          {isPast ? 'today' : 'until you'}
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-argent-400/40" />
        </div>
      </SectionReveal>

      <SectionReveal delay={0.15}>
        <div className="glass relative mx-auto rounded-3xl px-8 py-12 shadow-glow-purple sm:px-16 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-3xl shadow-inset-glow"
          />
          {isPast ? (
            <div className="text-center">
              <div className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-light italic leading-tight text-gradient">
                it’s today.
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-6 sm:gap-12">
              <Unit label="days" value={days} />
              <div className="font-display text-[clamp(3rem,8vw,6.5rem)] font-light leading-none text-argent-400/40">
                :
              </div>
              <Unit label="hours" value={hours} />
              <div className="font-display text-[clamp(3rem,8vw,6.5rem)] font-light leading-none text-argent-400/40">
                :
              </div>
              <Unit label="minutes" value={minutes} />
              <div className="hidden font-display text-[clamp(3rem,8vw,6.5rem)] font-light leading-none text-argent-400/40 sm:block">
                :
              </div>
              <div className="hidden sm:block">
                <Unit label="seconds" value={seconds} />
              </div>
            </div>
          )}
        </div>
      </SectionReveal>

      <SectionReveal delay={0.3}>
        <p className="mt-14 max-w-xl text-center font-display text-lg italic text-argent-300 sm:text-xl">
          {config.countdownLine}
        </p>
      </SectionReveal>
    </section>
  )
}
