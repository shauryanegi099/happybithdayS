import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { X, Play } from 'lucide-react'
import { gallery } from '../data/gallery'
import SectionReveal from './SectionReveal'

function Polaroid({ item, index, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={() => onClick(index)}
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: item.rotate }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 1.1,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
      className="group relative block cursor-pointer rounded-sm bg-argent-100/95 p-3 pb-12 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7),0_0_40px_-10px_rgba(244,114,182,0.15)] transition-shadow hover:shadow-[0_25px_80px_-15px_rgba(0,0,0,0.9),0_0_60px_-10px_rgba(244,114,182,0.35)]"
      style={{ transformOrigin: 'center' }}
    >
      <div className="relative aspect-[4/5] w-[14rem] overflow-hidden bg-noir-800 sm:w-[16rem]">
        {item.type === 'video' ? (
          <>
            <video
              src={item.src}
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-noir-950/30 backdrop-blur-[1px] transition group-hover:bg-noir-950/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-noir-900 shadow-lg">
                <Play size={18} fill="currentColor" />
              </div>
            </div>
          </>
        ) : (
          <img
            src={item.src}
            alt={item.caption}
            loading="lazy"
            className="h-full w-full object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.06]"
          />
        )}
      </div>
      <div className="absolute bottom-3 left-0 right-0 text-center font-script text-xl text-noir-900/80">
        {item.caption}
      </div>
    </motion.button>
  )
}

function Lightbox({ item, onClose }) {
  // Close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-noir-950/85 p-6 backdrop-blur-xl"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="glass fixed right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full text-argent-200 transition hover:text-blush-200"
      >
        <X size={18} />
      </button>
      <motion.div
        initial={{ scale: 0.92, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] max-w-[88vw] overflow-hidden rounded-lg bg-argent-100/95 p-3 pb-10 shadow-2xl"
      >
        {item.type === 'video' ? (
          <video
            src={item.src}
            controls
            autoPlay
            className="max-h-[78vh] max-w-[80vw]"
          />
        ) : (
          <img
            src={item.src}
            alt={item.caption}
            className="max-h-[78vh] max-w-[80vw] object-contain"
          />
        )}
        <div className="absolute bottom-2 left-0 right-0 text-center font-script text-2xl text-noir-900/80">
          {item.caption}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null)
  const open = openIndex !== null
  const item = open ? gallery[openIndex] : null

  return (
    <section id="gallery" className="relative px-6 py-32">
      <SectionReveal className="mx-auto mb-20 max-w-3xl text-center">
        <div className="mb-4 font-display text-[11px] uppercase tracking-extreme text-argent-400">
          a small museum
        </div>
        <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light italic leading-tight text-gradient">
          you, in frames
        </h2>
      </SectionReveal>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-12 sm:gap-14">
        {gallery.map((item, i) => (
          <Polaroid key={i} item={item} index={i} onClick={setOpenIndex} />
        ))}
      </div>

      <AnimatePresence>
        {open && <Lightbox item={item} onClose={() => setOpenIndex(null)} />}
      </AnimatePresence>
    </section>
  )
}
