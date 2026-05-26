import { useEffect, useState } from 'react'

// Returns { days, hours, minutes, seconds, isPast, total } updated every second.
export function useCountdown(targetIso) {
  const target = new Date(targetIso).getTime()

  const compute = () => {
    const now = Date.now()
    const total = target - now
    if (total <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, total: 0 }
    }
    const days = Math.floor(total / (1000 * 60 * 60 * 24))
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((total / (1000 * 60)) % 60)
    const seconds = Math.floor((total / 1000) % 60)
    return { days, hours, minutes, seconds, isPast: false, total }
  }

  const [state, setState] = useState(compute)

  useEffect(() => {
    const id = setInterval(() => setState(compute()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])

  return state
}
