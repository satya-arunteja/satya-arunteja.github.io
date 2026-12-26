'use client'

import { useState } from 'react'
import { projects, kinds, type Project } from '@/data/projects'

const kindColor: Record<string, string> = {
  'Major project': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
  'Mini project': 'bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200',
  'Course project': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
  'Student team': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'B.Tech project': 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200',
  'Side project': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
}

/** Project cards with a search box and type filters. */
export default function Projects()
{
  const [filter, setFilter] = useState<string>('all')
  const [search, setSearch] = useState('')

  const q = search.toLowerCase()
  const shown = projects.filter(p =>
    (filter === 'all' || p.kind === filter) &&
    (q === '' || [p.title, p.summary, ...(p.points ?? [])].some(t => t.toLowerCase().includes(q))))

  return (
    <section id="projects" className="bg-gradient-to-br from-slate-50 via-teal-50 to-sky-50 px-6 py-14 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-center text-3xl font-bold text-gray-900 dark:text-white">Projects</h2>

        <div className="mb-10 space-y-4">
          <input
            type="text"
            placeholder="Search projects (e.g. ESP32, ANSYS, servo)…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-slate-700 dark:text-white"
          />
          <div className="flex flex-wrap gap-3">
            {['all', ...kinds].map(k => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`rounded-lg px-4 py-2 font-medium transition-all ${filter === k
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-slate-700 dark:text-gray-300 dark:hover:bg-slate-600'}`}
              >
                {k === 'all' ? 'All' : k}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {shown.length === 0
            ? <p className="py-10 text-center text-gray-600 dark:text-gray-400">No projects found.</p>
            : shown.map(p => <Card key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}

function Card({ p }: { p: Project })
{
  const moving = p.image ? /\.(mp4|webm)$/i.test(p.image) : false

  return (
    <article id={p.id} className="group overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:shadow-xl dark:bg-slate-700">
      <div className="flex flex-col gap-6 p-6 md:flex-row">
        <div className="relative h-40 w-full flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-slate-600 md:w-56">
          {p.image
            ? (moving
              ? <video src={p.image} autoPlay loop muted playsInline className="h-full w-full object-cover" />
              : <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />)
            : <span className="absolute inset-0 flex items-center justify-center text-[11px] uppercase tracking-wider text-gray-400 dark:text-gray-500">Photo coming</span>}
        </div>

        <div className="flex-grow">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className={`rounded px-2 py-1 text-xs font-semibold ${kindColor[p.kind] ?? 'bg-gray-100 text-gray-800 dark:bg-slate-600 dark:text-gray-200'}`}>
              {p.kind}
            </span>
            {p.when && <span className="text-sm text-gray-600 dark:text-gray-400">{p.when}</span>}
          </div>
          <h3 className="mb-2 text-xl font-semibold leading-tight text-gray-900 dark:text-white">{p.title}</h3>
          <p className="text-gray-700 dark:text-gray-300">{p.summary}</p>
          {p.points && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] text-gray-700 dark:text-gray-300">
              {p.points.map(pt => <li key={pt}>{pt}</li>)}
            </ul>
          )}
          {p.status && <p className="mt-3 text-sm italic text-gray-600 dark:text-gray-400">{p.status}</p>}
          {p.links && (
            <div className="mt-4 flex flex-wrap gap-4">
              {p.links.map(l => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline">
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
