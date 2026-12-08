import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import FlipCard from '../components/ui/FlipCard'
import { MILESTONES, ABOUT_CONTENT, JIMS_RELATION } from '../constants/data'

const CHAPTER_ACCENTS = ['#e5ff00', '#ff2e93', '#06b6d4', '#c084fc', '#a3e635', '#38bdf8']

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

interface Sponsor {
  name: string
  image: string
  darkBg?: boolean
  bgClass?: string
  imgClassName?: string
}

const SPONSORS: Sponsor[] = [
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
  { name: "MLH", image: "/images/Sponsors/mlh-logo-color.png" },
  { name: "Nerds Room", image: "/images/Sponsors/Nerds_Room_logo.jpeg" },
  { name: "HackCulture", image: "/images/Sponsors/HackCulture.png", darkBg: true },
  { name: "Logitech", image: "/images/Sponsors/Logitech_print_white_L.png", darkBg: true },
  { name: "Builder Base", image: "/images/Sponsors/Builder_Base.png" },
  { name: "Influx Studio", image: "/images/Sponsors/Influx_Studio.png", imgClassName: "scale-[1.45]" },
  { name: "SheKunj Edu", image: "/images/Sponsors/shekunj-edu.png", darkBg: true, imgClassName: "scale-[1.35]" },
  { name: "Jumbl", image: "/images/Sponsors/Jumbl_logo.jpeg", darkBg: true, bgClass: "bg-[#141414]" },
  { name: "n8n", image: "/images/Sponsors/n8n_pink+white_logo.png", darkBg: true },
  { name: "ASI:one", image: "/images/Sponsors/ASI_ONE.jpg" },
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
  const [activeStep, setActiveStep] = useState(0)
  const activeMilestone = MILESTONES[activeStep] || MILESTONES[0]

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
                <div
                  className={`h-28 md:h-32 p-4 flex items-center justify-center overflow-hidden ${
                    sponsor.bgClass ?? (sponsor.darkBg ? 'bg-[#120826]' : 'bg-white')
                  }`}
                >
                  <img
                    src={sponsor.image}
                    alt={sponsor.name}
                    className={`max-h-16 md:max-h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                      sponsor.imgClassName ?? ''
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES — FLIP CARDS ──────────────────────────────── */}
      <AboutValuesSection />

      {/* ── JOURNEY WAVY FLOWCHART (Dark Palette + Years + Event Photos) ── */}
      <section className="section px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <span className="pill pill-green mb-4 inline-flex">Milestones</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white drop-shadow-[4px_4px_0_#111]">
              Our <span className="text-[#e5ff00]">Journey</span>
            </h2>
            <p className="text-text-muted mt-3 max-w-2xl mx-auto font-body text-sm sm:text-base">
              Trace the Hashtag timeline from our 2019 spark to Hacktivate 2.0 in 2026.
            </p>
          </div>

          {/* ── Top Wavy Year Selector Strip ── */}
          <div className="xp-window mb-8 bg-[#120826] p-4 sm:p-6 relative overflow-hidden">
            {/* Wavy SVG Flowstrip behind the year nodes */}
            <svg
              className="hidden lg:block absolute inset-x-8 top-1/2 -translate-y-1/2 w-[calc(100%-4rem)] h-12 pointer-events-none z-0"
              viewBox="0 0 1000 60"
              preserveAspectRatio="none"
            >
              <path
                d="M 20 30 Q 140 5, 260 30 T 500 30 T 740 30 T 980 30"
                fill="none"
                stroke="#4c1d95"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M 20 30 Q 140 5, 260 30 T 500 30 T 740 30 T 980 30"
                fill="none"
                stroke="#e5ff00"
                strokeWidth="3"
                strokeDasharray="10 6"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 lg:gap-4">
              {MILESTONES.map((m, idx) => {
                const isActive = idx === activeStep
                const accent = CHAPTER_ACCENTS[idx % CHAPTER_ACCENTS.length]
                const waveOffset = idx % 2 === 0 ? 'lg:-translate-y-1.5' : 'lg:translate-y-1.5'
                return (
                  <button
                    key={`${m.year}-${m.title}`}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`flex items-center lg:flex-col gap-3 lg:gap-1.5 px-4 py-2.5 rounded-md border-[3px] border-[#111111] transition-all cursor-pointer text-left lg:text-center lg:flex-1 ${waveOffset} ${
                      isActive
                        ? 'bg-[#e5ff00] text-[#111111] shadow-[4px_4px_0_#111] scale-[1.03]'
                        : 'bg-[#26124b] text-white shadow-[3px_3px_0_#111] hover:bg-[#381b6e]'
                    }`}
                  >
                    <span
                      className="px-3 py-0.5 border-2 border-[#111111] font-cartoon text-sm font-bold tracking-wider flex-shrink-0"
                      style={{
                        background: isActive ? '#111111' : accent,
                        color: isActive ? '#e5ff00' : '#111111',
                      }}
                    >
                      {m.year}
                    </span>
                    <span className="font-display text-xs font-bold leading-tight truncate max-w-[170px]">
                      {m.title}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* ── Active Milestone Spotlight Window (Rich Dark Purple Palette) ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeMilestone.year}-${activeMilestone.title}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="xp-window mb-12 overflow-hidden"
            >
              <div className="xp-titlebar px-4 py-2.5">
                <span className="font-cartoon text-sm sm:text-base font-bold tracking-wider text-[#e5ff00]">
                  {activeMilestone.year} — {activeMilestone.title}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStep((prev) => (prev - 1 + MILESTONES.length) % MILESTONES.length)
                    }
                    className="xp-win-ctrl w-6 h-6 flex items-center justify-center cursor-pointer"
                    aria-label="Previous journey milestone"
                  >
                    <ChevronLeft size={14} strokeWidth={2.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStep((prev) => (prev + 1) % MILESTONES.length)}
                    className="xp-win-ctrl w-6 h-6 flex items-center justify-center cursor-pointer"
                    aria-label="Next journey milestone"
                  >
                    <ChevronRight size={14} strokeWidth={2.8} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#1c0d38] text-white halftone-dots">
                <div className="lg:col-span-5 p-4 sm:p-6 bg-[#130729] border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#111111] flex items-center justify-center">
                  <div className="w-full overflow-hidden border-[3px] border-[#111111] shadow-[5px_5px_0_#111] bg-[#2a1554] aspect-[4/3]">
                    <img
                      src={activeMilestone.image}
                      alt={activeMilestone.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="mb-4">
                      <span
                        className="inline-block px-4 py-1 border-2 border-[#111111] shadow-[3px_3px_0_#111] font-cartoon text-lg font-bold text-[#111111] tracking-wide"
                        style={{ background: CHAPTER_ACCENTS[activeStep % CHAPTER_ACCENTS.length] }}
                      >
                        {activeMilestone.year}
                      </span>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-display font-bold text-white drop-shadow-[2px_2px_0_#111] mb-4 leading-tight">
                      {activeMilestone.title}
                    </h3>
                    <p className="text-[#e2d9f3] font-body text-base sm:text-lg leading-relaxed">
                      {activeMilestone.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-white/15">
                    <span className="font-mono text-xs text-[#e5ff00] font-bold uppercase">
                      Select any year card in the wavy strip below
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStep((prev) => (prev - 1 + MILESTONES.length) % MILESTONES.length)
                        }
                        className="xp-bevel-btn px-4 py-2 text-xs font-bold cursor-pointer inline-flex items-center gap-1"
                      >
                        <ChevronLeft size={14} /> PREV
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveStep((prev) => (prev + 1) % MILESTONES.length)}
                        className="px-4 py-2 rounded-md bg-[#e5ff00] hover:bg-white text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0_#111] font-display font-bold text-xs cursor-pointer inline-flex items-center gap-1 transition-colors"
                      >
                        NEXT <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ── Wavy Flowchart Cards with Continuous Flowstrip (Dark Palette, Years Only) ── */}
          <div className="relative py-4">
            {/* Wavy SVG Flowstrip weaving across all 6 milestone cards on desktop */}
            <svg
              className="hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-36 pointer-events-none z-0 overflow-visible"
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
            >
              <path
                d="M 60 50 C 160 15, 220 105, 300 95 C 380 85, 420 25, 500 45 C 580 65, 620 115, 700 95 C 780 75, 820 25, 900 45 C 980 65, 1040 105, 1140 90"
                fill="none"
                stroke="#111111"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M 60 50 C 160 15, 220 105, 300 95 C 380 85, 420 25, 500 45 C 580 65, 620 115, 700 95 C 780 75, 820 25, 900 45 C 980 65, 1040 105, 1140 90"
                fill="none"
                stroke="#e5ff00"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 60 50 C 160 15, 220 105, 300 95 C 380 85, 420 25, 500 45 C 580 65, 620 115, 700 95 C 780 75, 820 25, 900 45 C 980 65, 1040 105, 1140 90"
                fill="none"
                stroke="#ff2e93"
                strokeWidth="2.5"
                strokeDasharray="12 10"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 xl:gap-5 items-start">
              {MILESTONES.map((m, idx) => {
                const isSelected = idx === activeStep
                const accent = CHAPTER_ACCENTS[idx % CHAPTER_ACCENTS.length]
                const waveStagger = idx % 2 === 0 ? 'lg:-translate-y-4' : 'lg:translate-y-6'
                return (
                  <motion.button
                    type="button"
                    key={`card-${m.year}-${m.title}`}
                    onClick={() => setActiveStep(idx)}
                    whileHover={{ y: -6 }}
                    className={`xp-window text-left flex flex-col cursor-pointer transition-all ${waveStagger} ${
                      isSelected
                        ? 'ring-4 ring-[#e5ff00]'
                        : 'opacity-95 hover:opacity-100'
                    }`}
                  >
                    <div
                      className="px-3.5 py-2 border-b-[3px] border-[#111111] flex items-center justify-between"
                      style={{ background: accent }}
                    >
                      <span className="font-cartoon text-base font-bold text-[#111111] tracking-wider">
                        {m.year}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#111111]" />
                    </div>
                    <div className="p-2.5 bg-[#14082b] border-b-2 border-[#111111]">
                      <img
                        src={m.image}
                        alt={m.title}
                        className="w-full h-36 object-cover border border-[#111111]"
                      />
                    </div>
                    <div className="p-4 bg-[#221044] text-white halftone-dots flex-1 flex flex-col justify-between gap-2">
                      <h4 className="font-display font-bold text-base leading-snug text-[#e5ff00]">
                        {m.title}
                      </h4>
                      <p className="font-body text-xs text-[#e2d9f3] line-clamp-3 leading-relaxed">
                        {m.description}
                      </p>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
