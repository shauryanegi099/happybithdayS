import { motion } from 'framer-motion'
import { memories } from '../data/memories'
import SectionReveal from './SectionReveal'

function PlaceholderArt({ index }) {
  // A poetic, generative placeholder for memories without a photo.
  const gradients = [
    'from-blush-400/30 via-velvet-500/20 to-noir-800',
    'from-velvet-400/30 via-blush-400/15 to-noir-900',
    'from-argent-300/20 via-velvet-500/25 to-noir-800',
    'from-blush-300/25 via-velvet-700/30 to-noir-900',
  ]
  const g = gradients[index % gradients.length]
  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${g} border border-white/[0.06]`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60 mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.18), transparent 40%), radial-gradient(circle at 80% 80%, rgba(244,114,182,0.18), transparent 40%)',
        }}
      />
      <div className="absolute bottom-3 right-4 font-script text-2xl text-argent-200/40">
        {String(index + 1).padStart(2, '0')}
      </div>
    </div>
  )
}

function MemoryCard({ memory, index, side }) {
  const isLeft = side === 'left'
  return (
    <SectionReveal
      delay={0.05 * index}
      className={`relative w-full md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'}`}
    >
      <div className="glass relative rounded-2xl p-6 sm:p-8 transition hover:bg-white/[0.05]">
        {memory.video ? (
          <div className="mb-5 overflow-hidden rounded-xl ring-1 ring-white/[0.08]">
            <video
              src={memory.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        ) : memory.image ? (
          <div className="mb-5 overflow-hidden rounded-xl ring-1 ring-white/[0.08]">
            <img
              src={memory.image}
              alt={memory.title}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition duration-[1.4s] ease-out hover:scale-[1.04]"
            />
          </div>
        ) : (
          <div className="mb-5">
            <PlaceholderArt index={index} />
          </div>
        )}
        <div className="font-display text-[10px] uppercase tracking-extreme text-argent-400">
          {memory.date}
        </div>
        <h3 className="mt-2 font-display text-2xl italic text-argent-100 sm:text-3xl">
          {memory.title}
        </h3>
        <p className="mt-4 leading-relaxed text-argent-300 pretty">{memory.body}</p>
      </div>

      {/* Node on the spine — desktop only */}
      <div
        className={`pointer-events-none absolute top-10 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-gradient-to-br from-blush-300 to-velvet-400 shadow-glow-pink md:block ${
          isLeft ? '-right-[7px]' : '-left-[7px]'
        }`}
      />
    </SectionReveal>
  )
}

export default function Timeline() {
  return (
    <section id="timeline" className="relative px-6 py-32">
      <SectionReveal className="mx-auto mb-20 max-w-3xl text-center">
        <div className="mb-4 font-display text-[11px] uppercase tracking-extreme text-argent-400">
          a small history of you
        </div>
        <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light italic leading-tight text-gradient">
          memories, in no particular order
        </h2>
      </SectionReveal>

      <div className="relative mx-auto max-w-5xl">
        {/* Spine */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px origin-top -translate-x-1/2 bg-gradient-to-b from-transparent via-velvet-400/30 to-transparent md:block"
        />

        <div className="flex flex-col gap-16 md:gap-24">
          {memories.map((m, i) => (
            <MemoryCard
              key={i}
              memory={m}
              index={i}
              side={i % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
