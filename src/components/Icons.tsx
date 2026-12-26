/** Small line icons. Brand marks (GitHub, LinkedIn) use their public logo shapes. */

type P = { className?: string }

export function GitHubIcon({ className = 'h-5 w-5' }: P)
{
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

export function LinkedInIcon({ className = 'h-5 w-5' }: P)
{
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function MailIcon({ className = 'h-5 w-5' }: P)
{
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
    </svg>
  )
}

export function DocIcon({ className = 'h-5 w-5' }: P)
{
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinejoin="round" d="M6 3h8l4 4v14H6z" />
      <path strokeLinecap="round" d="M14 3v4h4M9 12h6M9 16h6" />
    </svg>
  )
}

/** Icons beside each experience line. Simple shapes, no company logos. */
export function WorkIcon({ kind, className = 'h-5 w-5' }: P & { kind: 'robot' | 'teach' | 'plant' | 'cad' | 'car' | 'cap' | 'gear' })
{
  const common = { className, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, viewBox: '0 0 24 24', 'aria-hidden': true } as const
  switch (kind)
  {
    case 'robot': // a two-link arm on a base
      return (
        <svg {...common}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 21h8M8 21v-3M8 18l3-7 7-3" />
          <circle cx="11" cy="11" r="1.4" />
          <path strokeLinecap="round" d="M18 8l2-2M18 8l2 1" />
        </svg>
      )
    case 'teach': // a drawing board
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="1" />
          <path strokeLinecap="round" d="M8 20l2-4M16 20l-2-4M7 12l4-4 3 3 3-3" />
        </svg>
      )
    case 'plant': // a power station
      return (
        <svg {...common}>
          <path strokeLinejoin="round" d="M3 21V11l5 3V11l5 3V5h3v4h2v12z" />
          <path strokeLinecap="round" d="M7 18h2M12 18h2" />
        </svg>
      )
    case 'cad': // a cube
      return (
        <svg {...common}>
          <path strokeLinejoin="round" d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
          <path strokeLinejoin="round" d="M4 7.5l8 4.5 8-4.5M12 12v9" />
        </svg>
      )
    case 'car': // an off-road buggy
      return (
        <svg {...common}>
          <path strokeLinejoin="round" d="M4 14l2-5h8l4 5h2v2H3v-2z" />
          <circle cx="7" cy="17" r="2.2" />
          <circle cx="17" cy="17" r="2.2" />
        </svg>
      )
    case 'gear': // a gear
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
          <circle cx="12" cy="12" r="6.5" />
        </svg>
      )
    case 'cap': // a graduation cap
      return (
        <svg {...common}>
          <path strokeLinejoin="round" d="M2 9l10-5 10 5-10 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 11v5c2 2 10 2 12 0v-5M22 9v6" />
        </svg>
      )
  }
}
