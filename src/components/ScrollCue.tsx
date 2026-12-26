'use client'

import { useEffect, useState } from 'react'

/** A "more below" hint at the bottom of the front page; fades once the visitor scrolls. */
export default function ScrollCue()
{
  const [hidden, setHidden] = useState(false)

  useEffect(() =>
  {
    const onScroll = () => setHidden(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#projects"
      aria-label="Scroll to projects"
      className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-gray-500 transition-opacity duration-500 hover:text-primary dark:text-gray-400 sm:flex ${hidden ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <span className="text-[11px] uppercase tracking-[0.18em]">Scroll</span>
      <svg className="h-5 w-5 motion-safe:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </a>
  )
}
