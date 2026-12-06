import React, { useEffect, useRef, useState, useCallback } from 'react'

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
  const autoplayStoppedRef = useRef(false)
  const autoplayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const isDownRef = useRef(false)
  const startXRef = useRef(0)
  const scrollStartRef = useRef(0)

  const stopAutoplay = useCallback(() => {
    autoplayStoppedRef.current = true
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current)
      autoplayTimerRef.current = null
    }
  }, [])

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

    autoplayTimerRef.current = setInterval(() => {
      if (autoplayStoppedRef.current) return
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
    }, 2800)

    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current)
    }
  }, [images.length])

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    stopAutoplay()
    const track = trackRef.current
    if (!track) return
    isDownRef.current = true
    startXRef.current = e.pageX - track.offsetLeft
    scrollStartRef.current = track.scrollLeft
  }

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current) return
    const track = trackRef.current
    if (!track) return
    e.preventDefault()
    const x = e.pageX - track.offsetLeft
    const walk = (x - startXRef.current) * 1.35
    track.scrollLeft = scrollStartRef.current - walk
  }

  const onMouseUpOrLeave = () => {
    if (!isDownRef.current) return
    isDownRef.current = false
  }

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
              onClick={() => {
                stopAutoplay()
                scrollToCard(activeIndex - 1)
              }}
              className="xp-bevel-btn px-4 py-2 text-xs font-bold cursor-pointer"
              aria-label="Previous Image"
            >
              &lt; PREV
            </button>
            <button
              type="button"
              onClick={() => {
                stopAutoplay()
                scrollToCard(activeIndex + 1)
              }}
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

          {/* Gallery Track */}
          <div className="bg-[#1b0b38]/55 halftone-dots py-5 sm:py-6">
            <div
              ref={trackRef}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUpOrLeave}
              onMouseLeave={onMouseUpOrLeave}
              onTouchStart={stopAutoplay}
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
                      stopAutoplay()
                      scrollToCard(i)
                    }}
                    className={`flex-shrink-0 snap-center w-[80vw] sm:w-[440px] md:w-[520px] xp-window cursor-pointer transition-all duration-300 ${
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
                      <span className="text-[10px] opacity-75">#{i + 1}</span>
                    </div>
                    <div className="p-2 bg-[#faf7ee]">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-52 sm:h-72 object-cover border border-[#111111] select-none pointer-events-none"
                        loading={i < 2 ? 'eager' : 'lazy'}
                      />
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
                    onClick={() => {
                      stopAutoplay()
                      scrollToCard(targetSlide)
                    }}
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
    </section>
  )
}

export default HorizontalGallery
