import { panels, repos, type Panel } from '@/data/showcase'

/** The hero's right half: a 3 x 2 grid of project panels, and public repos underneath. */
export default function Showcase()
{
  return (
    <div className="space-y-3 lg:mt-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {panels.map(p => <Tile key={p.label} panel={p} />)}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {repos.map(r => (
          <a
            key={r.name}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border-[3px] border-white bg-white/70 px-3 py-2.5 shadow-md ring-1 ring-black/10 backdrop-blur-sm transition-shadow hover:shadow-xl dark:border-slate-700 dark:bg-slate-800/70 dark:ring-white/10"
          >
            <span className="block truncate text-[14px] font-semibold text-gray-900 transition-colors group-hover:text-primary dark:text-white">
              {r.name}
            </span>
            <span className="mt-0.5 block truncate text-[13px] text-gray-600 dark:text-gray-400">{r.blurb}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

function Tile({ panel }: { panel: Panel })
{
  const moving = panel.src ? /\.(mp4|webm)$/i.test(panel.src) : false

  const media = panel.src && (moving
    ? <video src={panel.src} poster={panel.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
    : <img src={panel.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />)

  // No picture yet: a dashed placeholder, so it reads as "to be filled", not broken.
  if (!panel.src)
  {
    return (
      <a href={panel.href} className="group relative block aspect-video overflow-hidden rounded-lg border border-dashed border-gray-300 transition-colors hover:border-primary dark:border-slate-600">
        <span className="absolute left-3 top-2.5 text-[10px] uppercase tracking-wider text-gray-400 dark:text-gray-500">
          Photo coming
        </span>
        <span className="pointer-events-none absolute inset-x-0 bottom-0 px-3 pb-2 text-[14px] font-semibold leading-tight text-gray-600 group-hover:text-primary dark:text-gray-300">
          {panel.label}
        </span>
      </a>
    )
  }

  return (
    <a
      href={panel.href}
      aria-label={panel.label}
      className="group relative block aspect-video overflow-hidden rounded-lg border-[3px] border-white bg-slate-200 shadow-md ring-1 ring-black/10 transition-shadow duration-300 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800 dark:ring-white/10"
    >
      {media}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-9 text-[14px] font-semibold leading-tight text-white">
        {panel.label}
      </span>
    </a>
  )
}
