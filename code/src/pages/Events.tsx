import React, { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ExternalLink, Clock, Trophy } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { EVENTS, type Event } from '../constants/data'
import { useCountdown } from '../hooks/useCountdown'
import { DirectionAwareHover } from '../components/ui/direction-aware-hover'

const STATUS = ['All', 'upcoming', 'past'] as const
type StatusFilter = typeof STATUS[number]

function MagneticRegisterBtn({
  href,
  children,
  isLarge,
}: {
  href: string
  children: React.ReactNode
  isLarge?: boolean
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLSpanElement>(null)
  const isTouchDevice = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

  const resetBtn = useCallback(() => {
    const el = wrapRef.current
    const inner = innerRef.current
    if (!el || !inner) return
    el.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
    el.style.transform = 'translate(0px, 0px)'
    inner.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
    inner.style.transform = 'translate(0px, 0px)'
  }, [])

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isTouchDevice) return
      const el = wrapRef.current
      const inner = innerRef.current
      if (!el || !inner) return
      const rect = el.getBoundingClientRect()
      const dx = e.clientX - (rect.left + rect.width / 2)
      const dy = e.clientY - (rect.top + rect.height / 2)
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist > 80) {
        resetBtn()
        return
      }
      el.style.transition = 'transform 0.15s ease-out'
      el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`
      inner.style.transition = 'transform 0.15s ease-out'
      inner.style.transform = `translate(${dx * 0.1}px, ${dy * 0.1}px)`
    },
    [isTouchDevice, resetBtn]
  )

  return (
    <div ref={wrapRef} style={{ display: 'inline-block' }} onMouseMove={onMove} onMouseLeave={resetBtn}>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="btn-primary"
        style={{
          padding: isLarge ? '12px 26px' : '8px 16px',
          fontSize: isLarge ? '0.8rem' : '0.7rem',
          minHeight: isLarge ? '44px' : '36px',
        }}
      >
        <span ref={innerRef} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', pointerEvents: 'none' }}>
          {children}
        </span>
      </a>
    </div>
  )
}

function EventCard({ event }: { event: Event; idx: number }): JSX.Element {
  const navigate = useNavigate()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="h-[400px] sm:h-[450px] xp-window flex flex-col"
    >
      {/* XP Window Bar */}
      <div className="xp-titlebar py-1.5 px-3 flex-shrink-0">
        <span className="font-display text-[11px] font-bold truncate">
          {event.title}
        </span>
        <div className="flex items-center gap-1 flex-shrink-0">
          <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
          <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <DirectionAwareHover
          imageUrl={event.poster || ''}
          className="w-full h-full cursor-pointer"
          imageClassName="w-full h-full object-cover"
          childrenClassName="w-full h-full"
        >
          <div
            className="relative h-full w-full flex flex-col justify-end overflow-hidden"
            onClick={() => navigate(`/events/${event.id}`)}
          >
            {/* Purple-Dark Overlay for crisp readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#160a2e] via-[#160a2e]/85 to-[#211145]/35 transition-colors duration-300 pointer-events-none" />

            {/* Left accent bar */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1.5 z-10"
              style={{ background: '#e5ff00' }}
            />

            <div className="relative z-20 p-5 sm:p-6 flex flex-col gap-3 w-full">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-retro font-bold uppercase px-2.5 py-0.5 bg-[#e5ff00] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0_#111]">
                  {event.tag}
                </span>
                <div className="shrink-0">
                  {event.status === 'upcoming' ? (
                    <span className="inline-flex items-center gap-1.5 bg-[#a3e635] text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 text-[9px] font-retro font-bold uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-ping" />
                      LIVE
                    </span>
                  ) : (
                    <span className="inline-flex items-center bg-[#faf7ee] text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 text-[9px] font-retro font-bold uppercase">
                      Completed
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-tight break-words drop-shadow-[2px_2px_0_#111]">
                {event.title}
              </h3>

              <p className="text-xs text-text-muted leading-relaxed line-clamp-2 break-words font-body">
                {event.description}
              </p>

              {(event.duration || event.prizePool) && (
                <div className="flex flex-wrap items-center gap-2">
                  {event.duration && (
                    <div className="flex items-center gap-1.5 bg-[#2d175e] border border-[#111111] px-2 py-0.5 text-[10px] font-mono text-white">
                      <Clock size={11} className="text-[#e5ff00]" />
                      <span>{event.duration}</span>
                    </div>
                  )}
                  {event.prizePool && (
                    <div className="flex items-center gap-1.5 bg-[#2d175e] border border-[#111111] px-2 py-0.5 text-[10px] font-mono text-white">
                      <Trophy size={11} className="text-[#e5ff00]" />
                      <span>{event.prizePool}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-3 border-t-2 border-white/15 flex items-center justify-between mt-1">
                {event.status === 'upcoming' && event.registerUrl ? (
                  <MagneticRegisterBtn href={event.registerUrl}>
                    <span>Register Now</span>
                    <ExternalLink size={11} />
                  </MagneticRegisterBtn>
                ) : (
                  <span className="text-[10px] font-retro uppercase text-[#e5ff00]">
                    // ARCHIVED
                  </span>
                )}

                <span className="text-[10px] font-retro text-white group-hover:text-[#e5ff00] transition-colors">
                  Details →
                </span>
              </div>
            </div>
          </div>
        </DirectionAwareHover>
      </div>
    </motion.div>
  )
}

function FeaturedEventCard({ event }: { event: Event }): JSX.Element {
  const navigate = useNavigate()
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 768)
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024)
    }
    checkSize()
    window.addEventListener('resize', checkSize)
    return () => window.removeEventListener('resize', checkSize)
  }, [])

  const countdown = useCountdown(new Date('2026-09-11T09:00:00'))

  const segments = [event.duration, event.venue, event.eligibility?.split('.')[0]].filter(Boolean)
  const subtitleText = segments.join(' · ')

  const timeUnits = [
    { label: 'Days', value: countdown.days },
    { label: 'Hrs', value: countdown.hours },
    { label: 'Min', value: countdown.minutes },
    { label: 'Sec', value: countdown.seconds },
  ]

  const stats = [
    { key: 'prizePool', label: 'Prize Pool', value: event.prizePool, color: '#e5ff00', width: '85%' },
    { key: 'duration', label: 'Duration', value: event.duration, color: '#06b6d4', width: '65%' },
    {
      key: 'teamSize',
      label: 'Team Size',
      value: event.teamSize ? event.teamSize.replace(/\s*[Rr]equired/, '') : undefined,
      color: '#a855f7',
      width: '50%',
    },
    {
      key: 'tracks',
      label: 'Tracks',
      value: event.tracks ? `${event.tracks.length} Tracks` : null,
      color: '#ff2e93',
      width: '75%',
    },
  ].filter((s): s is typeof s & { value: string } => Boolean(s.value))

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => navigate(`/events/${event.id}`)}
      className="cursor-pointer w-full select-none xp-window"
    >
      {/* XP Featured Titlebar */}
      <div className="xp-titlebar-yellow px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-[#111111] animate-pulse" />
          <span className="font-display text-xs font-bold uppercase">
            Featured Event — {event.title}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
          <span className="xp-win-ctrl w-4 h-4 text-[9px]">□</span>
          <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
        </div>
      </div>

      <div
        className="bg-[#3b1f7a] halftone-dots text-white"
        style={{
          display: 'flex',
          flexDirection: isMobile || isTablet ? 'column' : 'row',
        }}
      >
        {event.poster && (
          <div className="p-5 sm:p-6 flex-shrink-0 flex items-center justify-center">
            <div
              className="border-[3px] border-[#111111] shadow-pixel overflow-hidden bg-white"
              style={{
                width: isMobile || isTablet ? '100%' : '250px',
                height: isMobile || isTablet ? (isMobile ? '240px' : '300px') : '340px',
              }}
            >
              <img
                src={event.poster}
                alt={event.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        )}

        <div className="flex-1 min-w-0 p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#e5ff00] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0_#111] font-retro text-[10px] font-bold uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-[#111111] animate-pulse" />
                {countdown.isExpired ? 'Live' : 'Registrations Live'}
              </div>

              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white leading-tight drop-shadow-[3px_3px_0_#111] mb-2">
                {event.title}
              </h2>

              {subtitleText && (
                <p className="text-xs font-mono text-white/85 mb-4">{subtitleText}</p>
              )}

              <div className="flex flex-wrap gap-2 mb-5">
                {event.prizePool && (
                  <span className="px-2.5 py-1 bg-[#faf7ee] text-[#111111] border-2 border-[#111111] font-retro text-[10px] font-bold">
                    {event.prizePool}
                  </span>
                )}
                {event.duration && (
                  <span className="px-2.5 py-1 bg-[#06b6d4] text-[#111111] border-2 border-[#111111] font-retro text-[10px] font-bold">
                    {event.duration}
                  </span>
                )}
                {event.teamSize && (
                  <span className="px-2.5 py-1 bg-[#ff2e93] text-white border-2 border-[#111111] font-retro text-[10px] font-bold">
                    {event.teamSize}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {event.registerUrl && (
                  <a
                    href={event.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="btn-primary text-xs py-2.5 px-5"
                  >
                    <span>{countdown.isExpired ? 'Hackathon is Live' : 'Register Now'}</span>
                    <ExternalLink size={13} />
                  </a>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate(`/events/${event.id}`)
                  }}
                  className="xp-bevel-btn text-xs py-2.5 px-5 inline-flex items-center gap-2 font-bold"
                >
                  <span>View Details</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>

            {event.status === 'upcoming' && (
              <div className="flex-shrink-0">
                {countdown.isExpired ? (
                  <div className="px-4 py-3 bg-[#e5ff00] text-[#111111] border-2 border-[#111111] shadow-pixel">
                    <p className="font-pixel text-[10px] uppercase">Hackathon is Live</p>
                    <p className="font-mono text-[10px] font-bold mt-1">36 Hours in Progress</p>
                  </div>
                ) : (
                  <div>
                    <p className="font-retro text-[10px] text-[#e5ff00] uppercase mb-2">
                      Event starts in
                    </p>
                    <div className="flex items-center gap-1.5">
                      {timeUnits.map((unit, index) => (
                        <React.Fragment key={unit.label}>
                          {index > 0 && <span className="font-pixel text-sm text-[#e5ff00]">:</span>}
                          <div className="bg-[#160a2e] border-2 border-[#111111] px-2.5 py-2 min-w-[48px] text-center shadow-[2px_2px_0_#111]">
                            <span className="font-pixel text-base text-[#e5ff00] block">
                              {String(unit.value).padStart(2, '0')}
                            </span>
                            <span className="font-retro text-[8px] text-white/80 uppercase">
                              {unit.label}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Stats */}
          <div className="pt-4 border-t-2 border-white/20 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.key} className="flex flex-col gap-1">
                <span className="font-display font-bold text-lg" style={{ color: stat.color }}>
                  {stat.value}
                </span>
                <span className="font-retro text-[9px] text-white/80 uppercase">{stat.label}</span>
                <div className="h-2 bg-[#160a2e] border border-[#111111] overflow-hidden mt-1">
                  <div
                    className="h-full"
                    style={{ width: stat.width, background: stat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Events(): JSX.Element {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All')

  const filtered = EVENTS.filter((e) => statusFilter === 'All' || e.status === statusFilter)
  const upcoming = EVENTS.filter((e) => e.status === 'upcoming') || []

  return (
    <div className="relative z-10 pt-24">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="section-sm px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.2, 0, 0, 1] }}
            className="text-center flex flex-col items-center mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-white drop-shadow-[4px_4px_0_#111]">
              We Build,<br />
              <span className="text-[#e5ff00]">We Compete</span>
            </h1>
            <p className="text-text-muted text-base md:text-lg max-w-xl font-body leading-relaxed mx-auto">
              From hackathons with Microsoft to cryptic hunts — every Hashtag event is an experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── UPCOMING HIGHLIGHT ────────────────────────────────── */}
      {upcoming.length > 0 && (
        <section className="section-sm px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-5">
              <span className="pill pill-violet">COMING NEXT</span>
            </div>
            <div className="max-w-5xl mx-auto">
              {upcoming.map((event) => (
                <FeaturedEventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ALL EVENTS ────────────────────────────────────────── */}
      <section className="section px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white drop-shadow-[3px_3px_0_#111]">
              All <span className="text-[#e5ff00]">Events</span>
            </h2>

            <div className="flex flex-wrap gap-3 mb-4">
              {STATUS.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-4 py-2 text-xs font-retro font-bold tracking-wider uppercase border-2 border-[#111111] transition-all cursor-pointer ${
                    statusFilter === s
                      ? 'bg-[#e5ff00] text-[#111111] shadow-[3px_3px_0_#111]'
                      : 'bg-[#2d175e] text-white hover:bg-[#6d28d9]'
                  }`}
                >
                  {s === 'All' ? 'All Status' : s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            className="events-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((event, idx) => (
                <EventCard key={event.id} event={event} idx={idx} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-white font-retro tracking-widest">
              NO EVENTS MATCHING FILTERS
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
