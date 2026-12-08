import React, { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

interface HorizontalGalleryProps {
  images: Array<{ src: string; alt: string }>
  label?: string
}

const TOTAL_SEGMENTS = 24
const SEGMENT_PALETTE = [
  { color: '#e5ff00', glow: 'rgba(229, 255, 0, 0.65)' },
  { color: '#ff2e93', glow: 'rgba(255, 46, 147, 0.65)' },
  { color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.65)' },
]

const HorizontalGallery: React.FC<HorizontalGalleryProps> = ({
  images,
  label = 'Event Moments',
}) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const isHoveredRef = useRef(false)
  const isDownRef = useRef(false)
  const didDragRef = useRef(false)
  const startXRef = useRef(0)
  const scrollStartRef = useRef(0)

  const scrollToCard = useCallback(
    (index: number) => {
      const clamped = ((index % images.length) + images.length) % images.length
      setActiveIndex(clamped)
      const track = trackRef.current
      const card = cardRefs.current[clamped]
      if (!track || !card) return

      const targetLeft =
        card.offsetLeft - track.clientWidth / 2 + card.offsetWidth / 2
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
    },
    [images.length]
  )

  useEffect(() => {
    if (images.length <= 1) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = setInterval(() => {
      if (isHoveredRef.current || isDownRef.current || lightboxIndex !== null) return
      setActiveIndex((prev) => {
        const next = (prev + 1) % images.length
        const track = trackRef.current
        const card = cardRefs.current[next]
        if (track && card) {
          const targetLeft =
            card.offsetLeft - track.clientWidth / 2 + card.offsetWidth / 2
          track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
        }
        return next
      })
    }, 2600)

    return () => clearInterval(timer)
  }, [images.length, lightboxIndex])

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current
    if (!track) return
    isDownRef.current = true
    didDragRef.current = false
    startXRef.current = e.pageX - track.offsetLeft
    scrollStartRef.current = track.scrollLeft
  }

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current) return
    const track = trackRef.current
    if (!track) return
    e.preventDefault()
    const x = e.pageX - track.offsetLeft
    if (Math.abs(x - startXRef.current) > 6) {
      didDragRef.current = true
    }
    const walk = (x - startXRef.current) * 1.35
    track.scrollLeft = scrollStartRef.current - walk
  }

  const onMouseUpOrLeaveTrack = () => {
    isDownRef.current = false
  }

  const openLightbox = (index: number) => {
    const clamped = ((index % images.length) + images.length) % images.length
    scrollToCard(clamped)
    setLightboxIndex(clamped)
  }

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => {
        if (prev === null) return null
        const next = (((prev + delta) % images.length) + images.length) % images.length
        scrollToCard(next)
        return next
      })
    },
    [images.length, scrollToCard]
  )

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

  const activeSegments = Math.max(
    1,
    Math.round(((activeIndex + 1) / Math.max(1, images.length)) * TOTAL_SEGMENTS)
  )

  return (
    <section className="section px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white drop-shadow-[3px_3px_0_#111]">
              {label.split(' ')[0]}{' '}
              <span className="text-[#e5ff00]">
                {label.split(' ').slice(1).join(' ') || 'Gallery'}
              </span>
            </h2>
            <p className="text-text-muted text-sm sm:text-base font-body mt-2">
              Highlights and memories from our workshops, hackathons, and campus events.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              className="xp-bevel-btn px-4 py-2 text-xs font-bold cursor-pointer"
              aria-label="Previous Image"
            >
              &lt; PREV
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              className="px-4 py-2 rounded-md bg-[#e5ff00] hover:bg-white text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0_#111] font-display font-bold text-xs cursor-pointer transition-colors"
              aria-label="Next Image"
            >
              NEXT &gt;
            </button>
          </div>
        </div>

        {/* Outer Retro OS Gallery Window Frame */}
        <div className="xp-window">
          <div className="xp-titlebar">
            <span className="font-display text-xs font-bold">
              Hashtag Photo Viewer — {label}
            </span>
            <div className="flex items-center gap-1">
              <span className="xp-win-ctrl w-4 h-4 text-[9px]">_</span>
              <span className="xp-win-ctrl w-4 h-4 text-[9px]">□</span>
              <span className="xp-win-ctrl xp-win-ctrl-close w-4 h-4 text-[9px]">×</span>
            </div>
          </div>

          {/* Gallery Track (pauses slideshow while cursor is over the image block, resumes on leave) */}
          <div
            className="bg-[#1b0b38]/55 halftone-dots py-5 sm:py-6"
            onMouseEnter={() => {
              isHoveredRef.current = true
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false
              onMouseUpOrLeaveTrack()
            }}
          >
            <div
              ref={trackRef}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUpOrLeaveTrack}
              onMouseLeave={onMouseUpOrLeaveTrack}
              className="flex gap-4 sm:gap-6 overflow-x-auto px-5 sm:px-10 pb-2 snap-x snap-mandatory cursor-grab active:cursor-grabbing no-scrollbar"
              style={{ scrollbarWidth: 'none' }}
            >
              {images.map((img, i) => {
                const isActive = activeIndex === i
                return (
                  <div
                    key={i}
                    ref={(el) => {
                      cardRefs.current[i] = el
                    }}
                    onClick={() => {
                      if (didDragRef.current) {
                        didDragRef.current = false
                        return
                      }
                      openLightbox(i)
                    }}
                    className={`flex-shrink-0 snap-center w-[80vw] sm:w-[440px] md:w-[520px] xp-window cursor-pointer transition-all duration-300 group/card ${
                      isActive
                        ? 'scale-100 ring-4 ring-[#e5ff00]'
                        : 'scale-95 opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`px-3 py-1.5 border-b-2 border-[#111111] flex items-center justify-between font-display text-[11px] font-bold ${
                        isActive ? 'bg-[#e5ff00] text-[#111111]' : 'bg-[#ece9d8] text-[#111111]'
                      }`}
                    >
                      <span>IMG_0{i + 1}.JPG</span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] opacity-85">
                        <Maximize2 size={11} />
                        #{i + 1}
                      </span>
                    </div>
                    <div className="p-2 bg-[#faf7ee] relative">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-52 sm:h-72 object-cover border border-[#111111] select-none pointer-events-none"
                        loading={i < 2 ? 'eager' : 'lazy'}
                      />
                      <span className="opacity-0 group-hover/card:opacity-100 transition-opacity absolute bottom-4 right-4 px-2.5 py-1 bg-[#111111]/85 text-[#e5ff00] border border-[#e5ff00] font-retro text-[10px] font-bold uppercase pointer-events-none">
                        Click to Expand
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Bottom File Status + 24 Segmented XP Progress Blocks */}
          <div className="bg-[#160a2e] border-t-2 border-[#111111] px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-start">
              <span className="font-mono text-xs font-bold text-[#e5ff00]">
                VIEWING: IMG_0{activeIndex + 1}.JPG
              </span>
              <span className="font-mono text-[11px] bg-[#2d175e] text-[#06b6d4] px-2.5 py-0.5 rounded border border-[#111111] font-bold">
                {activeIndex + 1} / {images.length}
              </span>
            </div>

            <div className="flex items-center gap-1 w-full sm:w-auto sm:min-w-[260px] bg-[#0e0620] p-1 border-2 border-[#111111] rounded">
              {Array.from({ length: TOTAL_SEGMENTS }).map((_, idx) => {
                const swatch =
                  SEGMENT_PALETTE[Math.floor((idx / TOTAL_SEGMENTS) * SEGMENT_PALETTE.length)]
                const filled = idx < activeSegments
                const targetSlide = Math.min(
                  images.length - 1,
                  Math.floor((idx / TOTAL_SEGMENTS) * images.length)
                )
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Jump to image ${targetSlide + 1}`}
                    onClick={() => scrollToCard(targetSlide)}
                    className="flex-1 h-3 transition-all cursor-pointer"
                    style={{
                      background: filled ? swatch.color : 'rgba(255,255,255,0.08)',
                      boxShadow: filled ? `0 0 6px ${swatch.glow}` : 'none',
                    }}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>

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
              {/* Titlebar */}
              <div className="xp-titlebar px-4 py-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="px-2.5 py-0.5 bg-[#e5ff00] text-[#111111] border border-[#111111] font-mono text-[11px] font-bold">
                    {lightboxIndex + 1} / {images.length}
                  </span>
                  <span className="font-display text-xs sm:text-sm font-bold truncate">
                    {label} — IMG_0{lightboxIndex + 1}.JPG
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

              {/* Expanded Image Viewport + Left/Right Prev/Next Buttons */}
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
                  src={images[lightboxIndex].src}
                  alt={images[lightboxIndex].alt}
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
    </section>
  )
}

export default HorizontalGallery
