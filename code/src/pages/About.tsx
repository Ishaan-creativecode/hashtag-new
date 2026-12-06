import { useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FlipCard from '../components/ui/FlipCard'
import { MILESTONES, ABOUT_CONTENT, JIMS_RELATION } from '../constants/data'

gsap.registerPlugin(ScrollTrigger)

const PRESET_OFFSETS = ['-30px', '35px', '-25px', '40px', '-35px']

const VALUES = [
  {
    icon: '⚡',
    file: 'Learn Together',
    title: 'Learn Together',
    desc: 'Workshops, seminars, and peer learning. Knowledge grows when shared — we believe in collaborative growth.',
    accent: '#e5ff00',
    stat: '20+ workshops hosted',
    quote: 'Knowledge shared is knowledge multiplied.',
  },
  {
    icon: '◎',
    file: 'Lead with Purpose',
    title: 'Lead with Purpose',
    desc: "We don't just participate — we organize, lead, and inspire. Every member is a potential leader.",
    accent: '#c084fc',
    stat: '20+ members leading',
    quote: 'Every builder started as a beginner.',
  },
]

const SPONSORS = [
  { name: "Microsoft Azure", image: "/images/Sponsors/Microsoft Azure.png" },
  { name: "AZD", image: "/images/Sponsors/AZD.png" },
  { name: "Reskilll", image: "/images/Sponsors/Reskill.png" },
  { name: "Softmart", image: "/images/Sponsors/Softmart solutions_title sponser 1.png" },
  { name: "Physics Wallah", image: "/images/Sponsors/Physics wallah.png" },
  { name: "Finlatics", image: "/images/Sponsors/Finlatics.png" },
  { name: "Click a Diet", image: "/images/Sponsors/clickadiet.png" },
  { name: "Genesis", image: "/images/Sponsors/genesis.png" },
  { name: "Interview Buddy", image: "/images/Sponsors/interview buddy.png" },
  { name: "LinkedOut", image: "/images/Sponsors/LinkedOut_Bg_removed.png" },
  { name: "Julep AI", image: "/images/Sponsors/julep.png" },
  { name: "Events Info", image: "/images/Sponsors/Events Info.png" },
  { name: "Give My Certificates", image: "/images/Sponsors/Givemycert.png" },
  { name: "Advertising Point Line", image: "/images/Sponsors/adv point line.png" },
  { name: "Meraj's Creatives", image: "/images/Sponsors/meraj's creatives.png" },
  { name: "Navras Jemtec", image: "/images/Sponsors/NAVRAS LOGO (Original).png" },
  { name: ".xyz Domain Registry", image: "/images/Sponsors/xyz-logo-color.png" },
]

function AboutValuesSection() {
  return (
    <section className="section px-6 relative overflow-hidden bg-[#211145]/25 border-y-4 border-[#111111]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <span className="pill pill-green mb-4 inline-flex">Our Core Values</span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white drop-shadow-[4px_4px_0_#111]"
          >
            Our <span className="text-[#e5ff00]">Values</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-text-muted mt-4 max-w-2xl mx-auto font-body text-base leading-relaxed"
          >
            The core principles that drive our technical ambition and community culture.
            Hover or tap each card to inspect its impact!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {VALUES.map((v, idx) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <FlipCard
                className="h-[290px] sm:h-[270px]"
                front={
                  <div className="xp-window w-full h-full flex flex-col">
                    <div
                      className="px-3 py-1.5 border-b-2 border-[#111111] flex items-center justify-between font-retro text-[10px] font-bold text-[#111111]"
                      style={{ background: v.accent }}
                    >
                      <span>{v.file}</span>
                      <div className="flex gap-1">
                        <span className="xp-win-ctrl w-3.5 h-3.5 text-[8px]">_</span>
                        <span className="xp-win-ctrl xp-win-ctrl-close w-3.5 h-3.5 text-[8px]">×</span>
                      </div>
                    </div>
                    <div className="p-6 sm:p-7 bg-[#faf7ee] text-[#111111] halftone-dots-dark flex-1 flex flex-col justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 flex items-center justify-center text-2xl border-2 border-[#111111] shadow-[2px_2px_0_#111]"
                          style={{ background: v.accent }}
                        >
                          {v.icon}
                        </div>
                        <h3 className="text-2xl font-display font-bold text-[#111111]">{v.title}</h3>
                      </div>
                      <p className="text-[#333333] text-sm font-body leading-relaxed">{v.desc}</p>
                      <span className="font-retro text-[10px] text-[#6d28d9] font-bold uppercase">
                        [ Hover / Tap for Impact ▸ ]
                      </span>
                    </div>
                  </div>
                }
                back={
                  <div className="xp-window w-full h-full flex flex-col">
                    <div className="xp-titlebar">
                      <span className="font-display text-xs font-bold">Impact Report</span>
                      <span className="xp-win-ctrl xp-win-ctrl-close w-3.5 h-3.5 text-[8px]">×</span>
                    </div>
                    <div className="flex-1 bg-[#4c1d95] halftone-dots text-white flex flex-col items-center justify-center p-6 text-center gap-4">
                      <span className="px-3 py-1 bg-[#e5ff00] text-[#111111] border-2 border-[#111111] font-retro text-[10px] font-bold uppercase">
                        Impact Verified
                      </span>
                      <span className="text-3xl sm:text-4xl font-display font-bold text-[#e5ff00] drop-shadow-[3px_3px_0_#111]">
                        {v.stat}
                      </span>
                      <p className="text-white/90 text-sm font-body italic max-w-xs">"{v.quote}"</p>
                    </div>
                  </div>
                }
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About(): JSX.Element {
  const timelineWrap = useRef<HTMLDivElement>(null)
  const progressLine = useRef<SVGPathElement>(null)
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([])
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const updateTimeline = useCallback(() => {
    const wrap = timelineWrap.current
    const line = progressLine.current as SVGPathElement | null
    if (!wrap || !line) return

    const wrapRect = wrap.getBoundingClientRect()
    const winH = window.innerHeight

    const firstDot = nodeRefs.current[0]
    const lastDot = nodeRefs.current[nodeRefs.current.length - 1]
    if (!firstDot || !lastDot) return

    const firstRect = firstDot.getBoundingClientRect()
    const lastRect = lastDot.getBoundingClientRect()

    const topOffset = firstRect.top + firstRect.height / 2 - wrapRect.top
    const bottomOffset = wrapRect.bottom - (lastRect.top + lastRect.height / 2)
    const totalHeight = wrapRect.height - topOffset - bottomOffset

    const currentScroll = window.scrollY
    const firstDotDocTop = currentScroll + firstRect.top
    const lastDotDocTop = currentScroll + lastRect.top

    const startScroll = firstDotDocTop - winH * 0.8
    const endScroll = lastDotDocTop - winH * 0.55

    let progress = 0
    if (endScroll > startScroll) {
      progress = (currentScroll - startScroll) / (endScroll - startScroll)
    }

    const maxScroll = document.documentElement.scrollHeight - winH
    if (currentScroll >= maxScroll - 15) {
      progress = 1
    } else {
      progress = Math.min(1, Math.max(0, progress))
    }

    const lengthStr = wrap.getAttribute('data-path-length')
    if (lengthStr) {
      const length = parseFloat(lengthStr)
      line.style.strokeDashoffset = `${length * (1 - progress)}`
    }

    nodeRefs.current.forEach((node, i) => {
      if (!node) return
      const nodeRect = node.getBoundingClientRect()
      const dotCenterOffset = nodeRect.top + nodeRect.height / 2 - wrapRect.top
      const dotRelativePosition = totalHeight > 0 ? (dotCenterOffset - topOffset) / totalHeight : 0
      const active = progress >= dotRelativePosition

      if (active) {
        node.style.background = '#e5ff00'
        node.style.boxShadow = '0 0 0 4px rgba(229,255,0,0.35)'
        node.style.transform = 'scale(1.2)'
        const card = cardRefs.current[i]
        if (card && card.style.opacity === '0') {
          card.style.transition =
            'opacity 0.4s cubic-bezier(0.16,1,0.3,1), transform 0.4s cubic-bezier(0.16,1,0.3,1)'
          card.style.opacity = '1'
          card.style.transform = 'none'
          void card.offsetHeight
        }
      } else {
        node.style.background = '#6d28d9'
        node.style.boxShadow = 'none'
        node.style.transform = 'scale(1)'
      }
    })
  }, [])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const updateLinePosition = () => {
      const wrap = timelineWrap.current
      const line = progressLine.current as SVGPathElement | null
      const track = document.getElementById('timeline-track-path') as SVGPathElement | null
      const dots = nodeRefs.current.filter((dot): dot is HTMLDivElement => dot !== null)

      if (!wrap || !line || !track || dots.length < 2) return

      const wrapRect = wrap.getBoundingClientRect()

      const points = dots.map((dot) => {
        const rect = dot.getBoundingClientRect()
        return {
          x: rect.left + rect.width / 2 - wrapRect.left,
          y: rect.top + rect.height / 2 - wrapRect.top,
        }
      })

      let d = `M ${points[0].x} ${points[0].y}`
      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1]
        const p1 = points[i]
        const cpY1 = p0.y + (p1.y - p0.y) / 2
        const cpY2 = p0.y + (p1.y - p0.y) / 2
        d += ` C ${p0.x} ${cpY1}, ${p1.x} ${cpY2}, ${p1.x} ${p1.y}`
      }

      track.setAttribute('d', d)
      line.setAttribute('d', d)

      const length = line.getTotalLength()
      line.style.strokeDasharray = `${length}`
      wrap.setAttribute('data-path-length', `${length}`)
      updateTimeline()
    }

    const timer = setTimeout(updateLinePosition, 100)
    window.addEventListener('resize', updateLinePosition)

    if (prefersReduced) {
      nodeRefs.current.forEach((n) => {
        if (!n) return
        n.style.background = '#e5ff00'
        n.style.transform = 'scale(1)'
      })
      cardRefs.current.forEach((c) => {
        if (!c) return
        c.style.opacity = '1'
        c.style.transform = 'none'
      })
      return () => {
        clearTimeout(timer)
        window.removeEventListener('resize', updateLinePosition)
      }
    }

    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateTimeline()
          ticking = false
        })
        ticking = true
      }
    }

    updateTimeline()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateLinePosition)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [updateTimeline])

  return (
    <div className="relative z-10 pt-24">
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="section-sm px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center flex flex-col items-center mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-white drop-shadow-[4px_4px_0_#111]">
              More Than a<br />
              <span className="text-[#e5ff00]">Hashtag</span>
            </h1>
            <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-2xl font-body mx-auto">
              Founded in 2019 at JIMS Greater Noida, Hashtag Official is where technical ambition
              meets creative culture. We are a community of builders, designers, and dreamers
              committed to making real impact through technology.
            </p>
          </motion.div>

          <div className="h-1 w-full mt-12 bg-[#111111] border border-[#e5ff00]/40" />
        </div>
      </section>

      {/* ── ABOUT HASHTAG & RELATION WITH JIMS (XP Window Panels) ── */}
      <section className="section-sm px-6">
        <div className="max-w-6xl mx-auto space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="xp-window"
          >
            <div className="xp-titlebar">
              <span className="font-display text-xs font-bold">The Hashtag Society</span>
              <div className="flex gap-1">
                <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
                <span className="xp-win-ctrl w-4 h-4 text-[9px]">□</span>
                <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
              </div>
            </div>
            <div className="p-6 sm:p-10 bg-[#faf7ee] text-[#111111] halftone-dots-dark">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-[#111111]">
                The <span className="bg-[#e5ff00] px-2 border-2 border-[#111111]">HASHTAG</span> Society
              </h2>
              <p className="text-[#222222] leading-relaxed text-base md:text-lg font-body whitespace-pre-line">
                {ABOUT_CONTENT}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="xp-window"
          >
            <div className="xp-titlebar-yellow">
              <span className="font-display text-xs font-bold">Hashtag & JIMS Greater Noida</span>
              <div className="flex gap-1">
                <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
                <span className="xp-win-ctrl w-4 h-4 text-[9px]">□</span>
                <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
              </div>
            </div>
            <div className="p-6 sm:p-10 bg-[#faf7ee] text-[#111111] halftone-dots-dark">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-[#111111]">
                Our Relation with <span className="bg-[#6d28d9] text-[#e5ff00] px-2 border-2 border-[#111111]">JIMS</span>
              </h2>
              <p className="text-[#222222] leading-relaxed text-base md:text-lg font-body whitespace-pre-line">
                {JIMS_RELATION}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SPONSORS ─────────────────────────────────────── */}
      <section className="section px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center">
            <span className="pill pill-violet mb-4 inline-flex">Partners</span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-white drop-shadow-[4px_4px_0_#111]"
            >
              Our <span className="text-[#e5ff00]">Sponsors</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {SPONSORS.map((sponsor, idx) => (
              <motion.div
                key={sponsor.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                whileHover={{ y: -5 }}
                className="group xp-window flex flex-col cursor-pointer"
              >
                <div className="bg-[#6d28d9] group-hover:bg-[#e5ff00] transition-colors border-b-2 border-[#111111] px-2.5 py-1 flex items-center justify-between">
                  <span className="font-retro text-[8px] font-bold text-white group-hover:text-[#111111] truncate uppercase">
                    {sponsor.name}
                  </span>
                  <span className="w-2 h-2 bg-white border border-[#111111] flex-shrink-0" />
                </div>
                <div className="h-28 md:h-32 p-4 bg-white flex items-center justify-center">
                  <img
                    src={sponsor.image}
                    alt={sponsor.name}
                    className="max-h-16 md:max-h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES — FLIP CARDS ──────────────────────────────── */}
      <AboutValuesSection />

      {/* ── TIMELINE ─────────────────────────────────────────── */}
      <section className="section px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <span className="pill pill-green mb-4 inline-flex">Milestones</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white drop-shadow-[4px_4px_0_#111]">
              Our <span className="text-[#e5ff00]">Journey</span>
            </h2>
          </div>

          <div className="relative" ref={timelineWrap}>
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              <defs>
                <linearGradient id="timeline-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#e5ff00" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <path id="timeline-track-path" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
              <path
                id="timeline-progress-path"
                ref={progressLine}
                fill="none"
                stroke="url(#timeline-gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                style={{
                  willChange: 'stroke-dashoffset',
                  transition: 'stroke-dashoffset 0.05s linear',
                }}
              />
            </svg>

            <div className="flex flex-col gap-0">
              {MILESTONES.map((m, idx) => {
                const isLeft = idx % 2 === 0
                return (
                  <div
                    key={`${m.year}-${m.title}`}
                    className={`flex items-start sm:items-center gap-4 sm:gap-8 py-6 sm:py-10 flex-row ${
                      isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                    }`}
                  >
                    <div
                      ref={(el) => {
                        cardRefs.current[idx] = el
                      }}
                      className={`flex-1 ${
                        isLeft ? 'sm:text-right sm:pr-8' : 'sm:text-left sm:pl-8'
                      } text-left px-2 order-2 sm:order-none ${
                        isLeft
                          ? '[--initial-transform:translateY(20px)] sm:[--initial-transform:translateX(-20px)]'
                          : '[--initial-transform:translateY(20px)] sm:[--initial-transform:translateX(20px)]'
                      }`}
                      style={{
                        opacity: 0,
                        transform: 'var(--initial-transform)',
                        willChange: 'opacity, transform',
                      }}
                    >
                      <div className="inline-block xp-window p-5 text-left max-w-md w-full bg-[#faf7ee]">
                        <span className="inline-block px-2.5 py-0.5 bg-[#e5ff00] border border-[#111111] font-pixel text-[10px] text-[#111111] mb-2">
                          {m.year}
                        </span>
                        <h3 className="text-xl font-display font-bold mb-1.5 text-[#111111]">
                          {m.title}
                        </h3>
                        <p className="text-[#333333] text-sm font-body leading-relaxed">
                          {m.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex-shrink-0 w-9 relative z-10 flex items-center justify-center pt-1 sm:pt-0 order-1 sm:order-none [--dot-offset-val:0px] sm:[--dot-offset-val:var(--dot-offset)]"
                      style={
                        {
                          '--dot-offset': PRESET_OFFSETS[idx],
                          transform: 'translateX(var(--dot-offset-val, 0px))',
                        } as React.CSSProperties
                      }
                    >
                      <div
                        ref={(el) => {
                          nodeRefs.current[idx] = el
                        }}
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '2px',
                          background: '#6d28d9',
                          border: '3px solid #111111',
                          transition: 'all 0.35s ease',
                        }}
                      />
                    </div>

                    <div className="hidden sm:flex flex-1 sm:order-none" />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
