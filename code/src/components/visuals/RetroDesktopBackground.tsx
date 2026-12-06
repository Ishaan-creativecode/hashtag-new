import { useEffect, useRef } from 'react'

/**
 * RetroDesktopBackground — Animated version of the vibrant purple halftone
 * background from the reference poster: moving halftone dot pattern, drifting
 * chunky pixel (+) signs, floating pixel squares, and subtle corner halftone bursts.
 */
export default function RetroDesktopBackground({
  fixed = true,
}: {
  fixed?: boolean
} = {}): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext('2d', { alpha: true })
    if (!ctx) return

    const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    const plusCount = isMobile ? 10 : 18
    const squareCount = isMobile ? 14 : 26
    const sparkleCount = isMobile ? 16 : 32

    let W = 0
    let H = 0
    let raf = 0
    let lastTime = 0
    const INTERVAL = 1000 / 30

    interface PixelPlus {
      x: number
      y: number
      vx: number
      vy: number
      block: number
      dark: boolean
      alpha: number
      phase: number
    }

    interface PixelSquare {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      color: string
      alpha: number
      phase: number
    }

    interface Sparkle {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      color: string
      phase: number
    }

    let pluses: PixelPlus[] = []
    let squares: PixelSquare[] = []
    let sparkles: Sparkle[] = []

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      pluses = Array.from({ length: plusCount }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (i % 2 === 0 ? 1 : -1) * (0.18 + Math.random() * 0.25),
        vy: -0.18 - Math.random() * 0.25,
        block: isMobile ? 10 + (i % 2) * 3 : 12 + (i % 3) * 4,
        dark: i % 2 === 1,
        alpha: i % 2 === 0 ? 0.22 + Math.random() * 0.14 : 0.45 + Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
      }))

      squares = Array.from({ length: squareCount }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.22 - Math.random() * 0.28,
        size: isMobile ? 8 + (i % 3) * 3 : 10 + (i % 3) * 4,
        color: i % 3 === 0 ? '#a78bfa' : i % 3 === 1 ? '#1a0638' : '#7c3aed',
        alpha: 0.25 + Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
      }))

      sparkles = Array.from({ length: sparkleCount }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: -0.2 - Math.random() * 0.25,
        vy: -0.1 - Math.random() * 0.2,
        size: i % 4 === 0 ? 3 : 2,
        color: i % 3 === 0 ? '#e5ff00' : i % 3 === 1 ? '#ffffff' : '#f9a8d4',
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const drawPixelPlus = (p: PixelPlus) => {
      const b = p.block
      const x = Math.round(p.x)
      const y = Math.round(p.y)
      const pulse = 0.85 + 0.15 * Math.sin(p.phase)

      ctx.save()
      ctx.globalAlpha = p.alpha * pulse
      ctx.fillStyle = p.dark ? '#150530' : '#a78bfa'

      // 3x3 grid chunky pixel cross matching reference poster
      // Horizontal bar (3 blocks wide, 1 block tall)
      ctx.fillRect(x - Math.round(b * 1.5), y - Math.round(b * 0.5), b * 3, b)
      // Top & bottom blocks
      ctx.fillRect(x - Math.round(b * 0.5), y - Math.round(b * 1.5), b, b)
      ctx.fillRect(x - Math.round(b * 0.5), y + Math.round(b * 0.5), b, b)
      ctx.restore()
    }

    const drawFrame = (now: number) => {
      raf = requestAnimationFrame(drawFrame)
      if (now - lastTime < INTERVAL) return
      lastTime = now

      ctx.clearRect(0, 0, W, H)

      // 1. Floating pixel squares (light lavender & deep purple)
      for (let i = 0; i < squares.length; i++) {
        const s = squares[i]
        s.x += s.vx
        s.y += s.vy
        s.phase += 0.025
        if (s.y < -30) s.y = H + 30
        if (s.x < -30) s.x = W + 30
        if (s.x > W + 30) s.x = -30

        const pulse = 0.8 + 0.2 * Math.sin(s.phase)
        ctx.globalAlpha = s.alpha * pulse
        ctx.fillStyle = s.color
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size)
      }

      // 2. Chunky moving pixel (+) signs
      for (let i = 0; i < pluses.length; i++) {
        const p = pluses[i]
        p.x += p.vx
        p.y += p.vy
        p.phase += 0.022
        if (p.y < -60) p.y = H + 60
        if (p.x < -60) p.x = W + 60
        if (p.x > W + 60) p.x = -60

        drawPixelPlus(p)
      }

      // 3. Light twinkling pixel stars
      for (let i = 0; i < sparkles.length; i++) {
        const sp = sparkles[i]
        sp.x += sp.vx
        sp.y += sp.vy
        sp.phase += 0.04
        if (sp.x < -10) sp.x = W + 10
        if (sp.y < -10) sp.y = H + 10

        const twinkle = 0.45 + 0.55 * Math.sin(sp.phase)
        ctx.globalAlpha = 0.75 * twinkle
        ctx.fillStyle = sp.color
        ctx.fillRect(Math.round(sp.x), Math.round(sp.y), sp.size, sp.size)
      }
      ctx.globalAlpha = 1
    }

    resize()
    raf = requestAnimationFrame(drawFrame)
    window.addEventListener('resize', resize, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className={`${fixed ? 'fixed' : 'absolute'} inset-0 z-0 pointer-events-none overflow-hidden`}>
      <style>{`
        @keyframes halftoneDrift {
          0%   { background-position: 0px 0px, 9px 9px; }
          100% { background-position: 36px 36px, 45px 45px; }
        }
        @keyframes burstPulse {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.72; }
          50%      { transform: scale(1.06) rotate(4deg); opacity: 0.88; }
        }
        .avishka-halftone-scroll {
          background-image:
            radial-gradient(rgba(17, 5, 38, 0.5) 3px, transparent 3px),
            radial-gradient(rgba(17, 5, 38, 0.38) 3px, transparent 3px);
          background-size: 18px 18px;
          background-position: 0px 0px, 9px 9px;
          animation: halftoneDrift 6s linear infinite;
        }
      `}</style>

      {/* Deep Dark Purple Base */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 28%, rgba(109, 40, 217, 0.35) 0%, transparent 58%), linear-gradient(155deg, #2e1065 0%, #3b0764 48%, #1e0842 100%)',
        }}
      />

      {/* Moving Polka-Dot / Diamond Halftone Texture */}
      <div className="absolute inset-0 z-[1] avishka-halftone-scroll" />

      {/* Bottom-Left & Bottom-Right Pop Halftone Starbursts */}
      <svg
        className="hidden sm:block absolute -bottom-16 -left-16 w-64 h-64 z-[2] pointer-events-none"
        viewBox="0 0 200 200"
        style={{ animation: 'burstPulse 7s ease-in-out infinite' }}
      >
        <polygon
          points="100,8 122,58 176,34 148,84 196,112 142,126 164,180 112,150 86,196 74,142 20,160 52,110 8,80 62,72 44,18 90,52"
          fill="#db2777"
          opacity="0.38"
        />
        <polygon
          points="100,34 116,70 154,54 134,90 168,108 130,118 144,156 108,134 90,166 82,128 44,140 66,106 36,86 74,80 62,44 92,66"
          fill="#f9a8d4"
          opacity="0.32"
        />
      </svg>

      <svg
        className="hidden sm:block absolute -bottom-16 -right-16 w-64 h-64 z-[2] pointer-events-none"
        viewBox="0 0 200 200"
        style={{ animation: 'burstPulse 8s ease-in-out infinite reverse' }}
      >
        <polygon
          points="100,8 122,58 176,34 148,84 196,112 142,126 164,180 112,150 86,196 74,142 20,160 52,110 8,80 62,72 44,18 90,52"
          fill="#db2777"
          opacity="0.38"
        />
        <polygon
          points="100,34 116,70 154,54 134,90 168,108 130,118 144,156 108,134 90,166 82,128 44,140 66,106 36,86 74,80 62,44 92,66"
          fill="#f9a8d4"
          opacity="0.32"
        />
      </svg>

      {/* Moving Chunky Pixel (+) Signs, Pixel Squares & Sparkles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 block w-full h-full" />
    </div>
  )
}
