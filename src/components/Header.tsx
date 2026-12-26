'use client'

import { useState } from 'react'
import ThemeToggle from '@/components/ThemeToggle'
import { profile } from '@/data/profile'

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Path', href: '#path' },
  { name: 'Projects', href: '#projects' },
  { name: 'CAD', href: '#cad' },
  { name: 'Contact', href: '#contact' },
  { name: 'CV', href: profile.cv },
]

export default function Header()
{
  const [open, setOpen] = useState(false)

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${open ? 'bg-white/95 shadow-sm backdrop-blur-md dark:bg-slate-900/95' : ''}`}
    >
      {!open && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/85 via-white/55 to-transparent backdrop-blur-[3px] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] dark:from-slate-900/85 dark:via-slate-900/55"
        />
      )}
      <nav className="relative mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#about" className="text-xl font-bold text-gray-900 transition-colors hover:text-primary dark:text-white">
            {profile.name}
          </a>

          <div className="hidden items-center space-x-8 md:flex">
            {navItems.map(item => (
              <a
                key={item.name}
                href={item.href}
                {...(item.name === 'CV' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="font-medium text-gray-700 transition-colors hover:text-primary dark:text-gray-300"
              >
                {item.name}
              </a>
            ))}
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              className="text-gray-700 dark:text-gray-300"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {open
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-4 flex flex-col space-y-3 border-t border-gray-200 pb-4 pt-4 dark:border-gray-700 md:hidden">
            {navItems.map(item => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 font-medium text-gray-700 transition-colors hover:text-primary dark:text-gray-300"
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
