import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

import LoadingScreen from './components/LoadingScreen'
import ParticleField from './components/ParticleField'
import IntroScreen from './components/IntroScreen'
import Countdown from './components/Countdown'
import Timeline from './components/Timeline'
import ThingsIAdore from './components/ThingsIAdore'
import Gallery from './components/Gallery'
import Letter from './components/Letter'
import FinalMoment from './components/FinalMoment'
import MusicToggle from './components/MusicToggle'
import { config } from './config'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [entered, setEntered] = useState(false)
  const mainRef = useRef(null)

  // Easter egg: triple-tap the ✦ in the intro, or press 'h' for a hidden heart.
  const [secret, setSecret] = useState(false)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() === 'h') setSecret((s) => !s)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onEnter = () => {
    setEntered(true)
    // Smooth scroll to the countdown after the intro fades
    setTimeout(() => {
      document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' })
    }, 800)
  }

  return (
    <div className="relative grain vignette">
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Persistent ambient layer */}
      <ParticleField density={1.1} intensity={1} />

      {/* Optional music */}
      <MusicToggle src={config.musicSrc} />

      {/* Quiet signature — almost invisible against the dark. If you noticed this, hi. */}
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-2 left-3 z-[1] select-none font-display text-[8px] uppercase tracking-extreme text-argent-300"
        style={{ opacity: 0.04, mixBlendMode: 'screen' }}
        title="negi"
      >
        — negi
      </div>

      {/* Secret heart on 'h' */}
      <AnimatePresence>
        {secret && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.4, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 1.2 }}
            className="pointer-events-none fixed left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[40vmin] text-blush-400/15"
            aria-hidden
          >
            ♡
          </motion.div>
        )}
      </AnimatePresence>

      <main ref={mainRef} className="relative z-10">
        <AnimatePresence mode="wait">
          {!entered ? (
            <motion.div
              key="intro"
              exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
              transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}
            >
              <IntroScreen onEnter={onEnter} />
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.2 }}
            >
              <Countdown />
              <Timeline />
              <ThingsIAdore />
              <Gallery />
              <Letter />
              <FinalMoment />

              <footer className="relative z-10 px-6 pb-12 pt-8 text-center font-display text-[10px] uppercase tracking-extreme text-argent-500/60">
                made with quiet care · press <span className="text-argent-300">h</span> for a small secret
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
