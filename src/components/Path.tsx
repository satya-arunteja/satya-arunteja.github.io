'use client'

import { useState } from 'react'
import { WorkIcon } from '@/components/Icons'
import { profile } from '@/data/profile'
import { path, courses, type PathEntry } from '@/data/path'

/**
 * A vertical timeline of ID-style cards, newest at the top.
 * Hover (mouse) or tap / Enter (touch, keyboard) flips a card to its back.
 */
export default function Path()
{
  return (
    <section id="path" className="bg-white px-6 py-14 dark:bg-slate-900">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-2 text-center text-3xl font-bold text-gray-900 dark:text-white">Path</h2>
        <p className="mb-10 text-center text-sm text-gray-500 dark:text-gray-400">
          Hover or tap a card to turn it over.
        </p>

        <ol className="relative">
          {/* the timeline line */}
          <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-px bg-gray-200 dark:bg-slate-700 md:left-1/2" />

          {path.map((e, i) => (
            <li key={e.tag + e.role} className="relative mb-8 pl-10 last:mb-0 md:grid md:grid-cols-2 md:gap-14 md:pl-0">
              {/* dot on the line */}
              <span
                aria-hidden="true"
                className={`absolute left-[5px] top-6 h-3.5 w-3.5 rounded-full ring-4 ring-white dark:ring-slate-900 md:left-1/2 md:-ml-[7px] ${e.kind === 'Study' ? 'bg-slate-400 dark:bg-slate-500' : 'bg-primary'}`}
              />

              {/* years, on the side away from the card (desktop) */}
              <p
                className={`mb-2 text-sm font-semibold text-gray-500 dark:text-gray-400 md:mb-0 md:pt-5 ${i % 2 === 0 ? 'md:order-2 md:text-left' : 'md:order-1 md:text-right'}`}
              >
                {e.years}
              </p>

              <div className={`${i % 2 === 0 ? 'md:order-1 md:justify-self-end' : 'md:order-2 md:justify-self-start'} w-full max-w-[380px]`}>
                <IdCard entry={e} />
                {e.link && (
                  <a href={e.link.href} className="mt-2 inline-block text-[13px] font-semibold text-primary hover:underline">
                    {e.link.text} →
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-14 max-w-3xl">
          <h3 className="mb-4 text-center text-xl font-semibold text-gray-900 dark:text-white">Courses</h3>
          <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-slate-700 dark:border-slate-700">
            {courses.map(c => (
              <li key={c.name + c.by} className="flex gap-4 px-4 py-2.5 text-sm">
                <span className="w-24 shrink-0 text-gray-500 dark:text-gray-400">{c.years}</span>
                <span className="text-gray-900 dark:text-white">
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-gray-600 dark:text-gray-400"> · {c.by}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function IdCard({ entry: e }: { entry: PathEntry })
{
  const [flipped, setFlipped] = useState(false)
  const flips = !!e.back
  const band = e.kind === 'Study' ? 'bg-slate-700 text-white dark:bg-slate-600' : 'bg-primary-dark text-white'

  const front = (
    <div className="idcard-face flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md dark:border-slate-600 dark:bg-slate-800">
      <div className={`relative flex items-center justify-between px-4 py-2 text-[11px] font-bold tracking-[0.14em] ${band}`}>
        <span>{e.tag}</span>
        <span className="font-semibold opacity-80">{e.kind.toUpperCase()}</span>
        {/* lanyard slot */}
        <span aria-hidden="true" className="absolute left-1/2 top-1.5 h-1.5 w-8 -translate-x-1/2 rounded-full bg-black/25" />
      </div>
      <div className="flex flex-1 items-center gap-4 p-4">
        <div className="flex h-[76px] w-[64px] shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-500 dark:bg-slate-700 dark:text-gray-300">
          <WorkIcon kind={e.icon} className="h-8 w-8" />
        </div>
        <div className="min-w-0 text-left">
          <p className="text-[11px] uppercase tracking-wider text-gray-400 dark:text-gray-500">{profile.name}</p>
          <p className="mt-0.5 font-semibold leading-snug text-gray-900 dark:text-white">{e.role}</p>
          <p className="mt-1 text-[13px] leading-snug text-gray-600 dark:text-gray-400">{e.org}</p>
        </div>
      </div>
      {flips && (
        <div className="border-t border-gray-100 px-4 py-1.5 text-right text-[11px] text-gray-500 dark:border-slate-700 dark:text-gray-400">
          <span aria-hidden="true">turn over ↻</span>
        </div>
      )}
    </div>
  )

  if (!flips) return <div className="idcard-static">{front}</div>

  return (
    <div className="idcard" data-flipped={flipped}>
      <button
        type="button"
        onClick={() => setFlipped(f => !f)}
        aria-pressed={flipped}
        aria-label={`${e.role}, ${e.org}: ${flipped ? 'show front' : 'show what I did'}`}
        className="idcard-inner w-full rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
      >
        {front}
        <div className="idcard-face idcard-back flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-slate-50 shadow-md dark:border-slate-600 dark:bg-slate-800">
          <div className={`px-4 py-2 text-[11px] font-bold tracking-[0.14em] ${band}`}>{e.tag} · WHAT I DID</div>
          <ul className="flex-1 space-y-1.5 px-4 py-3 text-[13px] leading-snug text-gray-700 dark:text-gray-300">
            {e.back!.map(line => (
              <li key={line} className="flex gap-2">
                <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gray-400" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </button>
    </div>
  )
}
