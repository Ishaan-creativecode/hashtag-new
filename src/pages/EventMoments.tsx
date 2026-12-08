import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { EVENT_MOMENTS } from '../constants/data'

const ACCENTS = ['#e5ff00', '#c084fc', '#38bdf8', '#ff2e93', '#a3e635']

function useColumnCount(): number {
  const [cols, setCols] = useState(() => {
    if (typeof window === 'undefined') return 3
    if (window.innerWidth >= 1024) return 3
    if (window.innerWidth >= 640) return 2
    return 1
  })

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setCols(3)
      else if (window.innerWidth >= 640) setCols(2)
      else setCols(1)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return cols
}

export default function EventMoments(): JSX.Element {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const colCount = useColumnCount()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const stepLightbox = useCallback((delta: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null
      return (((prev + delta) % EVENT_MOMENTS.length) + EVENT_MOMENTS.length) % EVENT_MOMENTS.length
    })
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      else if (e.key === 'ArrowRight') stepLightbox(1)
      else if (e.key === 'ArrowLeft') stepLightbox(-1)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [lightboxIndex, stepLightbox])

  // Explicit balanced masonry distribution so newly added photos stay at the top
  // and the classroom group photo sits neatly at the bottom of the rightmost column.
  const entries = EVENT_MOMENTS.map((item, idx) => ({ item, idx }))
  const columns =
    colCount === 3
      ? [
          [entries[0], entries[3], entries[7], entries[6]],
          [entries[1], entries[9], entries[11]],
          [entries[2], entries[4], entries[5], entries[8], entries[10]],
        ]
      : colCount === 2
        ? [
            [entries[0], entries[3], entries[4], entries[5], entries[8], entries[9]],
            [entries[1], entries[2], entries[6], entries[7], entries[11], entries[10]],
          ]
        : [entries]

  return (
    <div className="relative z-10 pt-24 pb-20">
      <section className="section-sm px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Top Back Action */}
          <div className="mb-8 flex items-center justify-start">
            <Link
              to="/"
              className="xp-bevel-btn inline-flex items-center gap-2 text-xs font-bold uppercase px-4 py-2"
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Page Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-center flex flex-col items-center mx-auto mb-12 md:mb-16"
          >
            <span className="pill pill-green mb-4 inline-flex">Hashtag Gallery</span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.0] mb-5 tracking-tight text-white drop-shadow-[4px_4px_0_#111] uppercase">
              EVENT <span className="text-[#e5ff00]">MOMENTS</span>
            </h1>
            <p className="text-text-muted text-base md:text-lg max-w-2xl font-body leading-relaxed mx-auto">
              Highlights, candid frames, and unforgettable memories from Hashtag workshops,
              hackathons, and campus tech fests at JIMS Greater Noida.
            </p>
          </motion.div>

          {/* Pinterest Zig-Zag Masonry Grid */}
          <div
            className={`grid gap-6 items-start ${
              colCount === 3
                ? 'grid-cols-3'
                : colCount === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-1'
            }`}
          >
            {columns.map((colItems, colIdx) => (
              <div
                key={colIdx}
                className={`flex flex-col gap-6 ${
                  colCount > 1 && colIdx % 2 === 1 ? 'sm:mt-8' : ''
                }`}
              >
                {colItems.map(({ item: img, idx }) => {
                  const barColor = ACCENTS[idx % ACCENTS.length]
                  return (
                    <motion.div
                      key={img.src}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(idx * 0.04, 0.4), duration: 0.45 }}
                      whileHover={{ y: -6 }}
                      onClick={() => setLightboxIndex(idx)}
                      className="xp-window flex flex-col overflow-hidden cursor-pointer group bg-[#160a2e] transition-shadow duration-300 hover:shadow-[6px_6px_0_#e5ff00]"
                    >
                      <div
                        className="px-3.5 py-2 border-b-[3px] border-[#111111] flex items-center justify-between gap-2"
                        style={{ background: barColor }}
                      >
                        <span className="font-display text-xs font-bold text-[#111111] tracking-wide truncate">
                          Image
                        </span>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <span className="xp-win-ctrl w-4 h-4 text-[8px]">_</span>
                          <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[8px]">×</span>
                        </div>
                      </div>

                      <div className="p-2.5 sm:p-3 bg-[#1e0e3d] halftone-dots relative">
                        <div className="relative overflow-hidden border-2 border-[#111111] bg-[#0e0620] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading={idx < 6 ? 'eager' : 'lazy'}
                            className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120826]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 absolute bottom-3 right-3 px-2.5 py-1 bg-[#e5ff00] text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0_#111] font-display text-[10px] font-bold uppercase inline-flex items-center gap-1 pointer-events-none">
                            <Maximize2 size={10} />
                            Expand
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Retro XP Image Lightbox */}
      {lightboxIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-[#160a2e]/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Event Moment Fullscreen Viewer"
          >
            <div
              className="xp-window w-full max-w-[96vw] lg:max-w-[90vw] max-h-[95vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="xp-titlebar px-4 py-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="px-2.5 py-0.5 bg-[#e5ff00] text-[#111111] border border-[#111111] font-mono text-[11px] font-bold">
                    {lightboxIndex + 1} / {EVENT_MOMENTS.length}
                  </span>
                  <span className="font-display text-xs sm:text-sm font-bold truncate">
                    Event Moments — Image
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="xp-win-ctrl xp-win-ctrl-close w-7 h-7 flex items-center justify-center cursor-pointer"
                  aria-label="Close fullscreen view"
                >
                  <X size={15} strokeWidth={3} />
                </button>
              </div>

              <div className="relative bg-[#0e0620] halftone-dots flex-1 flex items-center justify-center p-3 sm:p-6 min-h-[72vh] max-h-[88vh]">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-md bg-[#faf7ee] hover:bg-[#e5ff00] text-[#111111] border-[3px] border-[#111111] shadow-[4px_4px_0_#111] cursor-pointer transition-all hover:scale-105"
                  aria-label="Previous fullscreen image"
                >
                  <ChevronLeft size={28} strokeWidth={2.8} />
                </button>

                <img
                  src={EVENT_MOMENTS[lightboxIndex].src}
                  alt={EVENT_MOMENTS[lightboxIndex].alt}
                  className="max-h-[82vh] max-w-[92%] w-auto object-contain border-[3px] border-[#111111] shadow-[8px_8px_0_#111] bg-[#160a2e]"
                />

                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-md bg-[#e5ff00] hover:bg-white text-[#111111] border-[3px] border-[#111111] shadow-[4px_4px_0_#111] cursor-pointer transition-all hover:scale-105"
                  aria-label="Next fullscreen image"
                >
                  <ChevronRight size={28} strokeWidth={2.8} />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}
