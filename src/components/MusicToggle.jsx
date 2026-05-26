import { useEffect, useRef, useState } from 'react'
import { Music, MicOff } from 'lucide-react'
import { motion } from 'framer-motion'

// Floating music toggle. Provide `src` in config.js to enable.
export default function MusicToggle({ src }) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!src) return
    const a = new Audio(src)
    a.loop = true
    a.volume = 0.35
    audioRef.current = a
    return () => {
      a.pause()
      audioRef.current = null
    }
  }, [src])

  const toggle = async () => {
    const a = audioRef.current
    if (!a) return
    if (playing) {
      a.pause()
      setPlaying(false)
    } else {
      try {
        await a.play()
        setPlaying(true)
      } catch {
        // browser blocked autoplay; ignore quietly
      }
    }
  }

  if (!src) return null

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      onClick={toggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      className="glass fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full text-argent-200 transition hover:bg-white/[0.06] hover:text-blush-200"
    >
      {playing ? <Music size={16} /> : <MicOff size={16} />}
    </motion.button>
  )
}
