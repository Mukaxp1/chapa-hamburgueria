import { lazy, Suspense, useEffect } from 'react'
import Lenis from 'lenis'

import { Hero } from '@/sections/Hero'
import { Nav } from '@/sections/Nav'
import { Layers } from '@/sections/Layers'
import { Builder } from '@/sections/Builder'
import { Menu } from '@/sections/Menu'
import { Delivery } from '@/sections/Delivery'
import { Faq } from '@/sections/Faq'
import { Footer } from '@/sections/Footer'

const Scene = lazy(() => import('@/three/Scene').then((m) => ({ default: m.Scene })))

export default function App() {
  useEffect(() => {
    let lenis: Lenis | null = null
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lenis = new Lenis({ lerp: 0.1, anchors: true })
      const raf = (t: number) => { lenis?.raf(t); requestAnimationFrame(raf) }
      requestAnimationFrame(raf)
    }
    // the delivery band turns the ground to night while it crosses the middle of the screen
    const band = document.getElementById('entrega')!
    let night = false, id = 0
    const tick = () => {
      const r = band.getBoundingClientRect(), mid = innerHeight / 2
      const on = r.top < mid && r.bottom > mid
      if (on !== night) {
        night = on
        document.documentElement.style.setProperty('--ground', on ? 'var(--color-night)' : 'var(--color-paper)')
      }
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(id); lenis?.destroy() }
  }, [])

  return (
    <>
      <a className="skip" href="#main">Pular para o conteúdo</a>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <div className="relative z-20"><Nav /></div>
      <main id="main" className="relative z-10">
        <Hero />
        <Layers />
        <Builder />
        <Menu />
        <Delivery />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
