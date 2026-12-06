import { useRef, useEffect } from 'react'
import { useCountdown } from '../../hooks/useCountdown'

interface CountdownTimerProps {
  targetDate: Date | string
  label?: string
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export default function CountdownTimer({ targetDate, label }: CountdownTimerProps): JSX.Element {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate)
  const secRef = useRef<HTMLSpanElement>(null)
  const prevSec = useRef<number>(-1)

  useEffect(() => {
    const el = secRef.current
    if (!el || seconds === prevSec.current) return
    prevSec.current = seconds

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    el.classList.remove('countdown-pulse')
    void el.offsetWidth
    el.classList.add('countdown-pulse')
  }, [seconds])

  if (isExpired) {
    return (
      <div className="font-retro text-[#e5ff00] text-sm tracking-widest">
        EVENT STARTED
      </div>
    )
  }

  const segments = [
    { value: pad(days),    unit: 'DD' },
    { value: pad(hours),   unit: 'HH' },
    { value: pad(minutes), unit: 'MM' },
    { value: pad(seconds), unit: 'SS', ref: secRef },
  ]

  return (
    <div>
      {label && (
        <p className="text-xs font-retro tracking-[0.2em] text-[#e5ff00] uppercase mb-3">
          {label}
        </p>
      )}
      <div className="flex items-center gap-1.5">
        {segments.map(({ value, unit, ref }, i) => (
          <div key={unit} className="flex items-center gap-1.5">
            <div className="flex flex-col items-center bg-[#160a2e] border-2 border-[#111111] shadow-[2px_2px_0_#111] px-2.5 py-1.5">
              <span
                ref={ref}
                className="font-pixel text-lg md:text-xl text-[#e5ff00] tabular-nums countdown-digit"
              >
                {value}
              </span>
              <span className="text-[9px] font-retro text-white/80 mt-1">
                {unit}
              </span>
            </div>
            {i < segments.length - 1 && (
              <span className="font-pixel text-base text-[#e5ff00] mb-3">:</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
