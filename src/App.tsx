import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

import Navbar from './components/layout/Navbar'
import RetroDesktopBackground from './components/visuals/RetroDesktopBackground'
import MovableHeadings from './components/ui/MovableHeadings'
import Footer from './components/layout/Footer'
import PageLoader from './components/ui/PageLoader'
import { useSmoothScroll } from './hooks/useSmoothScroll'

import Home from './pages/Home'
import About from './pages/About'
import Events from './pages/Events'
import Team from './pages/Team'
import Blogs from './pages/Blogs'
import Alumni from './pages/Alumni'
import EventDetail from './pages/EventDetail'
import BlogDetail from './pages/BlogDetail'
import EventMoments from './pages/EventMoments'

const INITIAL_PATH = typeof window !== 'undefined' ? window.location.pathname : '/'
const IS_HOME_LANDING = INITIAL_PATH === '/' || INITIAL_PATH === ''
let siteRevealedOnce = !IS_HOME_LANDING
if (typeof window !== 'undefined' && siteRevealedOnce) {
  ;(window as any).siteRevealedOnce = true
}

function AnimatedRoutes(): JSX.Element {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/team" element={<Team />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/event-moments" element={<EventMoments />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function AppInner(): JSX.Element {
  useSmoothScroll()

  useEffect(() => {
    const bar = document.getElementById('scroll-progress') as HTMLElement | null
    if (!bar) return
    let totalHeight = document.documentElement.scrollHeight - window.innerHeight
    const handleResize = () => {
      totalHeight = document.documentElement.scrollHeight - window.innerHeight
    }
    window.addEventListener('resize', handleResize, { passive: true })

    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY
          bar.style.transform = `scaleX(${totalHeight > 0 ? scrolled / totalHeight : 0})`
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <>
      <div id="scroll-progress" />
      <RetroDesktopBackground />
      <MovableHeadings />

      <Navbar />
      <main className="relative z-10 w-full min-h-screen flex flex-col justify-between overflow-x-clip border-none">
        <div className="flex-grow">
          <AnimatedRoutes />
        </div>
        <Footer />
      </main>
    </>
  )
}

export default function App(): JSX.Element {
  const [loading, setLoading] = useState(IS_HOME_LANDING && !siteRevealedOnce)

  useEffect(() => {
    if (!IS_HOME_LANDING) {
      siteRevealedOnce = true
      if (typeof window !== 'undefined') {
        ;(window as any).siteRevealedOnce = true
        window.dispatchEvent(new Event('site-revealed', { bubbles: true }))
      }
    }
  }, [])

  const handleLoaderComplete = () => {
    siteRevealedOnce = true
    if (typeof window !== 'undefined') (window as any).siteRevealedOnce = true
    setLoading(false)
    setTimeout(() => {
      window.dispatchEvent(new Event('site-revealed', { bubbles: true }))
    }, 150)
  }

  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <div className="relative w-full h-full">
        <AppInner />

        <AnimatePresence mode="wait">
          {loading && (
            <PageLoader key="loader" onComplete={handleLoaderComplete} />
          )}
        </AnimatePresence>
      </div>
    </BrowserRouter>
  )
}
