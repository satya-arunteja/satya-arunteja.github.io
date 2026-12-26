'use client'

import { useState } from 'react'
import { cad, type CadItem } from '@/data/cad'

/** "CAD and analysis": one card per design, a big picture plus thumbnails. */
export default function CadWork()
{
  return (
    <section id="cad" className="bg-white px-6 py-14 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 text-center text-3xl font-bold text-gray-900 dark:text-white">CAD and analysis</h2>
        <p className="mb-10 text-center text-sm text-gray-500 dark:text-gray-400">
          Click a thumbnail to see it larger.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {cad.map(item => <Card key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  )
}

function Card({ item }: { item: CadItem })
{
  const [i, setI] = useState(0)
  const img = item.images[i]

  return (
    <article id={item.id} className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-slate-50 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <figure className="m-0">
        <div className="flex aspect-[4/3] items-center justify-center bg-white dark:bg-slate-950">
          <img
            src={img.src}
            alt={`${item.title}: ${img.caption}`}
            draggable={false}
            className="max-h-full max-w-full select-none object-contain"
          />
        </div>
        <figcaption className="px-4 pt-2 text-xs text-gray-500 dark:text-gray-400">
          {img.caption}{item.images.length > 1 && ` · ${i + 1} of ${item.images.length}`}
        </figcaption>
      </figure>

      {item.images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto px-4 pt-2">
          {item.images.map((im, k) => (
            <button
              key={im.src}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Show ${im.caption}`}
              aria-pressed={k === i}
              className={`h-12 w-16 shrink-0 overflow-hidden rounded border-2 bg-white dark:bg-slate-950 ${k === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              <img src={im.src} alt="" draggable={false} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 p-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {item.tools.map(t => (
            <span key={t} className="rounded bg-teal-100 px-2 py-0.5 text-xs font-semibold text-teal-800 dark:bg-teal-900 dark:text-teal-200">{t}</span>
          ))}
          {item.when && <span className="text-sm text-gray-500 dark:text-gray-400">{item.when}</span>}
        </div>
        <h3 className="mb-2 text-lg font-semibold leading-tight text-gray-900 dark:text-white">{item.title}</h3>
        {item.lines.map(l => (
          <p key={l} className="mb-1.5 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">{l}</p>
        ))}
      </div>
    </article>
  )
}
