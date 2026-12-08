import { useEffect, useRef, useState } from 'react'

type CursorMode = 'default' | 'pointer' | 'text'

interface ClickSpark {
  id: number
  x: number
  y: number
}

export default function CustomCursor(): JSX.Element | null {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<CursorMode>('default')
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [sparks, setSparks] = useState<ClickSpark[]>([])

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (isCoarse) return

    const onMouseMove = (e: MouseEvent) => {
      setVisible(true)
      document.documentElement.classList.add('no-cursor')

      const el = cursorRef.current
      if (el) {
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      }
    }

    const onMouseLeave = () => {
      setVisible(false)
    }

    const onMouseDown = (e: MouseEvent) => {
      setPressed(true)
      const id = Date.now() + Math.random()
      setSparks((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }])
      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== id))
      }, 400)
    }

    const onMouseUp = () => setPressed(false)

    const onTouchStart = () => {
      setVisible(false)
      document.documentElement.classList.remove('no-cursor')
    }

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      if (
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('[data-cursor="pointer"]') ||
        target.tagName === 'SELECT'
      ) {
        setMode('pointer')
      } else if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        setMode('text')
      } else {
        setMode('default')
      }
    }

    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mousedown', onMouseDown, { passive: true })
    document.addEventListener('mouseup', onMouseUp, { passive: true })
    document.addEventListener('touchstart', onTouchStart, { passive: true })
    document.addEventListener('mouseover', onMouseOver, { passive: true })

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('mouseover', onMouseOver)
      document.documentElement.classList.remove('no-cursor')
    }
  }, [])

  if (!visible) return null

  return (
    <>
      {/* Pixel Sparkle Click Bursts */}
      {sparks.map((spark) => (
        <div
          key={spark.id}
          className="custom-cursor fixed pointer-events-none z-[99998] top-0 left-0"
          style={{ transform: `translate3d(${spark.x}px, ${spark.y}px, 0)` }}
        >
          <span className="xp-click-pixel xp-click-pixel-1" />
          <span className="xp-click-pixel xp-click-pixel-2" />
          <span className="xp-click-pixel xp-click-pixel-3" />
          <span className="xp-click-pixel xp-click-pixel-4" />
        </div>
      ))}

      {/* Windows XP Original Pixel Cursor */}
      <div
        ref={cursorRef}
        className="custom-cursor fixed pointer-events-none z-[100001] top-0 left-0"
        style={{
          willChange: 'transform',
          filter: 'drop-shadow(2px 3px 0px rgba(17, 17, 17, 0.55))',
        }}
      >
        <div
          style={{
            transform: pressed
              ? mode === 'pointer'
                ? 'translate(-7px, -1px) scale(0.9)'
                : mode === 'text'
                  ? 'translate(-6px, -11px) scale(0.92)'
                  : 'translate(0px, 0px) scale(0.9)'
              : mode === 'pointer'
                ? 'translate(-7px, -1px) scale(1)'
                : mode === 'text'
                  ? 'translate(-6px, -11px) scale(1)'
                  : 'translate(0px, 0px) scale(1)',
            transition: 'transform 0.08s ease-out',
            transformOrigin: 'top left',
          }}
        >
          {mode === 'default' && (
            /* Authentic Windows XP Pixel Arrow Cursor (24x28 crisp SVG) */
            <svg
              width="24"
              height="28"
              viewBox="0 0 18 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              shapeRendering="crispEdges"
            >
              {/* Black pixel outline */}
              <path
                d="M1 1H2V2H3V3H4V4H5V5H6V6H7V7H8V8H9V9H10V10H11V11H12V12H13V13H14V14H15V15H16V16H10V17H11V19H12V21H13V23H11V22H10V20H9V18H8V16H6V17H5V18H4V19H3V20H1V1Z"
                fill="#111111"
              />
              {/* Classic crisp white inner arrow */}
              <path
                d="M2 3H3V4H4V5H5V6H6V7H7V8H8V9H9V10H10V11H11V12H12V13H13V14H14V15H8V16H9V18H10V20H11V22H10V20H9V18H8V16H7V15H6V16H5V17H4V18H3V19H2V3Z"
                fill="#FFFFFF"
              />
            </svg>
          )}

          {mode === 'pointer' && (
            /* Classic Windows XP Pixel Pointing Hand Cursor */
            <svg
              width="26"
              height="28"
              viewBox="0 0 20 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              shapeRendering="crispEdges"
            >
              {/* Outline */}
              <path
                d="M7 1H9V2H10V7H12V8H15V9H17V10H18V15H17V17H16V19H15V21H6V19H5V17H4V15H3V13H2V11H3V10H5V11H6V12H7V1Z"
                fill="#111111"
              />
              {/* White glove fill */}
              <path
                d="M8 2H9V9H11V8H12V10H14V9H15V11H16V10H17V15H16V17H15V19H14V20H7V18H6V16H5V14H4V12H3V11H5V12H6V13H8V2Z"
                fill="#FFFFFF"
              />
              {/* Subtle finger divider pixels */}
              <rect x="11" y="10" width="1" height="4" fill="#111111" />
              <rect x="14" y="11" width="1" height="3" fill="#111111" />
              {/* Yellow accent cuff matching Hashtag XP theme */}
              <rect x="7" y="19" width="7" height="1" fill="#E5FF00" />
            </svg>
          )}

          {mode === 'text' && (
            /* Classic Windows XP I-Beam Text Cursor */
            <svg
              width="14"
              height="22"
              viewBox="0 0 12 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              shapeRendering="crispEdges"
            >
              <path
                d="M2 1H5V2H7V1H10V3H7V19H10V21H7V20H5V21H2V19H5V3H2V1Z"
                fill="#111111"
              />
              <rect x="5.5" y="2" width="1" height="18" fill="#E5FF00" />
            </svg>
          )}
        </div>
      </div>

      <style>{`
        @keyframes xpClickBurst1 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(-12px, -12px) scale(0.4); opacity: 0; }
        }
        @keyframes xpClickBurst2 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(12px, -10px) scale(0.4); opacity: 0; }
        }
        @keyframes xpClickBurst3 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(-10px, 12px) scale(0.4); opacity: 0; }
        }
        @keyframes xpClickBurst4 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(12px, 12px) scale(0.4); opacity: 0; }
        }
        .xp-click-pixel {
          position: absolute;
          width: 5px;
          height: 5px;
          border: 1px solid #111111;
        }
        .xp-click-pixel-1 { background: #e5ff00; animation: xpClickBurst1 0.38s ease-out forwards; }
        .xp-click-pixel-2 { background: #a855f7; animation: xpClickBurst2 0.38s ease-out forwards; }
        .xp-click-pixel-3 { background: #ffffff; animation: xpClickBurst3 0.38s ease-out forwards; }
        .xp-click-pixel-4 { background: #ff2e93; animation: xpClickBurst4 0.38s ease-out forwards; }
      `}</style>
    </>
  )
}
