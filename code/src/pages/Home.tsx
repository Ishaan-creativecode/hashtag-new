import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from '../components/ui/MagneticButton'
import RetroXPHero from '../components/visuals/RetroXPHero'
import InteractiveCard3D from '../components/ui/InteractiveCard3D'
import { STATS, MARQUEE_EVENTS } from '../constants/data'
import HorizontalGallery from '../components/ui/HorizontalGallery'
import FaqSection from '../components/ui/FaqSection'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    icon: '</>',
    title: 'Core Development',
    windowTitle: 'Core Development',
    desc: 'Nurturing technical skills through hands-on workshops, algorithmic challenges, and live coding sessions focused on industry standards.',
    accent: '#e5ff00',
    tag: 'TECHNICAL',
  },
  {
    icon: '◈',
    title: 'Creative Design',
    windowTitle: 'Creative Design',
    desc: 'Enriching student culture with bold visual storytelling, UI/UX mastery, and creative brand challenges that push design limits.',
    accent: '#c084fc',
    tag: 'CREATIVE',
  },
  {
    icon: '⚡',
    title: 'Innovation & Impact',
    windowTitle: 'Innovation & Impact',
    desc: 'Solving real-world problems and bridging students with industry through hackathons, mentor sessions, and professional networking.',
    accent: '#38bdf8',
    tag: 'IMPACT',
  },
]

function StatCounter({ stat }: { stat: typeof STATS[0] }) {
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        if (triggered.current) return
        triggered.current = true
        const dur = 1600
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - t0) / dur, 1)
          const e = 1 - Math.pow(1 - p, 3)
          el.textContent = Math.round(stat.value * e).toString()
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
    })
    return () => trigger.kill()
  }, [stat.value])

  return (
    <motion.div
      className="text-center cursor-pointer group py-4"
      whileHover={{ scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="stat-number text-[#e5ff00] drop-shadow-[4px_4px_0_#111111] transition-transform duration-300">
        <span ref={ref}>0</span>
        <span className="text-white">{stat.suffix}</span>
      </div>
      <p className="text-white mt-3 text-xs font-display font-bold tracking-wider uppercase bg-[#160a2e] inline-block px-3.5 py-1.5 rounded-md border-2 border-[#111111] shadow-[2px_2px_0_#111]">
        {stat.label}
      </p>
    </motion.div>
  )
}

function RevealSection({
  children,
  className = '',
  delay = 0,
  revealed = false,
  style,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  revealed?: boolean
  style?: React.CSSProperties
}) {
  const variants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

function EventsTickerBanner({ revealed }: { revealed: boolean }) {
  const tickerItems = MARQUEE_EVENTS.flatMap((event) => [
    { text: event, highlight: true },
    { text: '✦', highlight: false },
  ])
  const marqueeItems = [...tickerItems, ...tickerItems]

  return (
    <RevealSection revealed={revealed} delay={0.15}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes marqueeScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `,
        }}
      />

      <div className="py-3 relative overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="border-[3px] border-[#111111] rounded-lg shadow-pixel bg-[#211145] overflow-hidden">
            <div className="h-[52px] flex items-center justify-between relative overflow-hidden select-none">
              <div className="flex items-center justify-center px-4 h-full shrink-0 font-display font-bold text-xs tracking-wider bg-[#e5ff00] text-[#111111] border-r-[3px] border-[#111111] uppercase z-[11]">
                Events
              </div>

              <div className="relative flex-1 overflow-hidden h-full flex items-center bg-[#160a2e]">
                <div
                  className="flex whitespace-nowrap items-center gap-6"
                  style={{
                    width: 'max-content',
                    animation: 'marqueeScroll 24s linear infinite',
                  }}
                >
                  {marqueeItems.map((item, idx) => (
                    <span
                      key={idx}
                      className={`text-xs md:text-sm font-display uppercase flex items-center gap-4 ${
                        item.highlight ? 'text-[#e5ff00] font-bold' : 'text-[#ff2e93]'
                      }`}
                    >
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/events"
                className="flex items-center gap-2 px-3 sm:px-4 h-full shrink-0 bg-[#6d28d9] hover:bg-[#e5ff00] text-white hover:text-[#111111] transition-colors border-l-[3px] border-[#111111] z-[11] font-display text-xs font-bold uppercase"
              >
                <span className="w-2 h-2 rounded-full bg-[#a3e635] border border-[#111111] animate-pulse" />
                <span className="hidden sm:inline">View Events</span>
                <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}

export default function Home(): JSX.Element {
  const [revealed, setRevealed] = useState(() =>
    Boolean(typeof window !== 'undefined' && (window as any).siteRevealedOnce)
  )

  useEffect(() => {
    if ((window as any).siteRevealedOnce) {
      setRevealed(true)
      return
    }

    const onReveal = () => {
      setTimeout(() => setRevealed(true), 150)
    }
    window.addEventListener('site-revealed', onReveal)
    return () => window.removeEventListener('site-revealed', onReveal)
  }, [])

  useEffect(() => {
    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <div className={`relative w-full ${revealed ? 'reveal-visible' : 'reveal-hidden'}`}>
      {/* ════════════════════════════════════════════════════════
          HERO SECTION — Full-Screen Front Page Window
          ════════════════════════════════════════════════════ */}
      <section className="hero-section relative w-full min-h-screen flex flex-col pt-[58px] sm:pt-[64px] pb-4 overflow-hidden">
        <RetroXPHero revealed={revealed} />
      </section>

      {/* ════════════════════════════════════════════════════════
          EVENTS TICKER BANNER
          ════════════════════════════════════════════════════ */}
      <EventsTickerBanner revealed={revealed} />

      {/* ════════════════════════════════════════════════════════
          WHAT WE BUILD
          ════════════════════════════════════════════════════ */}
      <section className="features-section section px-6 relative">
        <div className="max-w-7xl mx-auto">
          <RevealSection
            revealed={revealed}
            className="mb-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-4"
            delay={0.15}
          >
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight text-white drop-shadow-[4px_4px_0_#111]">
                What We <span className="text-[#e5ff00]">Build</span>
              </h2>
              <p className="text-text-muted mt-4 font-body text-base md:text-lg">
                Hashtag pulses with ideas, energy, and moments that unite learners.
                We don't just learn tech—we build it.
              </p>
            </div>
            <Link
              to="/about"
              className="btn-primary text-xs px-5 py-3 inline-flex items-center gap-2"
            >
              <span>Learn More</span>
              <ArrowRight size={15} />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {FEATURES.map((f, idx) => (
              <RevealSection
                revealed={revealed}
                key={f.title}
                delay={0.22 + idx * 0.1}
                className="feature-card-wrapper h-full"
              >
                <InteractiveCard3D accentColor={f.accent} title={f.windowTitle} className="h-full">
                  <div className="p-7 sm:p-8 flex flex-col gap-5 h-full">
                    <div className="flex items-center justify-between">
                      <span
                        className="px-3 py-1 rounded-md border-2 border-[#111111] shadow-[2px_2px_0_#111] font-display text-[11px] font-bold text-[#111111]"
                        style={{ background: f.accent }}
                      >
                        {f.tag}
                      </span>
                      <span
                        className="w-11 h-11 rounded-md flex items-center justify-center border-2 border-[#111111] shadow-[2px_2px_0_#111] font-display font-bold text-lg text-[#111111]"
                        style={{ background: f.accent }}
                      >
                        {f.icon}
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 mt-1">
                      <h3 className="text-2xl font-display font-bold m-0 leading-tight text-[#111111]">
                        {f.title}
                      </h3>
                      <p className="text-[#333333] leading-relaxed text-sm sm:text-base font-body">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </InteractiveCard3D>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          BY THE NUMBERS
          ════════════════════════════════════════════════════ */}
      <section className="stats-section section px-6">
        <div className="max-w-7xl mx-auto">
          <RevealSection revealed={revealed} className="mb-7 text-center" delay={0.15}>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white drop-shadow-[4px_4px_0_#111]">
              By the <span className="text-[#e5ff00]">Numbers</span>
            </h2>
            <p className="text-text-muted mt-4 max-w-lg mx-auto font-body text-base">
              A community that grows, builds, and makes things happen every semester.
            </p>
          </RevealSection>

          <div className="xp-window">
            <div className="xp-titlebar">
              <span className="font-display text-xs font-bold">Community Stats</span>
              <div className="flex items-center gap-1">
                <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
                <span className="xp-win-ctrl w-4 h-4 text-[9px]">□</span>
                <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 bg-[#4c1d95] halftone-dots divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#111111]">
              {STATS.map((stat, idx) => (
                <RevealSection
                  revealed={revealed}
                  key={stat.label}
                  delay={0.2 + idx * 0.1}
                  className="p-8 sm:p-10 hover:bg-[#6d28d9]/60 transition-colors duration-300"
                >
                  <StatCounter stat={stat} />
                </RevealSection>
              ))}
            </div>
          </div>

          <RevealSection
            revealed={revealed}
            className="mt-8 flex flex-col md:flex-row items-center gap-5 justify-center"
            delay={0.35}
          >
            <p className="text-white text-base sm:text-lg font-body max-w-md text-center md:text-left">
              Whether you code, design, or just love being around people who build —
              there's a place for you.
            </p>
            <MagneticButton>
              <Link to="/about" className="btn-primary flex-shrink-0 flex items-center gap-2 justify-center">
                <span>Our Story</span>
                <ArrowRight size={15} />
              </Link>
            </MagneticButton>
          </RevealSection>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          EVENT MOMENTS GALLERY VIEWER
          ════════════════════════════════════════════════════ */}
      <RevealSection revealed={revealed} delay={0.15}>
        <HorizontalGallery
          label="Event Moments"
          images={[
            { src: '/images/Events/photos/img1.png', alt: 'Event Moment 1' },
            { src: '/images/Events/photos/img2.png', alt: 'Event Moment 2' },
            { src: '/images/Events/photos/img3.png', alt: 'Event Moment 3' },
            { src: '/images/Events/photos/img4.png', alt: 'Event Moment 4' },
            { src: '/images/Events/photos/img5.png', alt: 'Event Moment 5' },
            { src: '/images/Events/photos/img6.png', alt: 'Event Moment 6' },
            { src: '/images/Events/photos/img7.png', alt: 'Event Moment 7' },
          ]}
        />
      </RevealSection>

      {/* ════════════════════════════════════════════════════════
          QUICK INTEL & FAQs
          ════════════════════════════════════════════════════ */}
      <RevealSection revealed={revealed} delay={0.15}>
        <FaqSection />
      </RevealSection>
    </div>
  )
}
