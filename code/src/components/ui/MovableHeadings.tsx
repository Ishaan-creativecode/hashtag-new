import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * MovableHeadings — Makes all headings (h1, h2, h3, .footer-display-text)
 * across the entire site react smoothly to cursor movement using the independent
 * CSS `translate` property so existing transforms are never overwritten.
 */
export default function MovableHeadings(): null {
  const location = useLocation()

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (isCoarse) return

    let mouseX = -9999
    let mouseY = -9999
    let rafId = 0
    let scheduled = false

    const resetAll = () => {
      const headings = document.querySelectorAll<HTMLElement>(
        'h1, h2, h3, .footer-display-text'
      )
      headings.forEach((el) => {
        el.style.translate = '0px 0px'
      })
    }

    const updateHeadings = () => {
      scheduled = false
      const headings = document.querySelectorAll<HTMLElement>(
        'h1, h2, h3, .footer-display-text'
      )

      headings.forEach((el) => {
        if (!el.dataset.movableReady) {
          el.dataset.movableReady = 'true'
          el.style.transition =
            (el.style.transition ? `${el.style.transition}, ` : '') +
            'translate 0.22s cubic-bezier(0.22, 1, 0.36, 1)'
          el.style.willChange = el.style.willChange
            ? `${el.style.willChange}, translate`
            : 'translate'
        }

        const rect = el.getBoundingClientRect()
        // Skip off-screen headings for performance
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) {
          el.style.translate = '0px 0px'
          return
        }

        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = mouseX - cx
        const dy = mouseY - cy
        const dist = Math.hypot(dx, dy)

        const tag = el.tagName
        const radius = tag === 'H1' || el.classList.contains('footer-display-text') ? 420 : tag === 'H2' ? 340 : 240
        const maxShift = tag === 'H1' || el.classList.contains('footer-display-text') ? 14 : tag === 'H2' ? 10 : 6

        if (dist < radius && dist > 0.5) {
          const strength = 1 - dist / radius
          const tx = Math.max(-maxShift, Math.min(maxShift, (dx / radius) * maxShift * 2.2 * strength))
          const ty = Math.max(-maxShift, Math.min(maxShift, (dy / radius) * maxShift * 2.2 * strength))
          el.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`
        } else {
          el.style.translate = '0px 0px'
        }
      })
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!scheduled) {
        scheduled = true
        rafId = requestAnimationFrame(updateHeadings)
      }
    }

    const onMouseLeave = () => {
      mouseX = -9999
      mouseY = -9999
      resetAll()
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      cancelAnimationFrame(rafId)
      resetAll()
    }
  }, [location.pathname])

  return null
}
