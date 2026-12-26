import { GitHubIcon, LinkedInIcon, MailIcon, DocIcon } from '@/components/Icons'
import { profile } from '@/data/profile'

export default function Contact()
{
  const items = [
    { label: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon />, external: false },
    { label: 'linkedin.com/in/satya-arunteja', href: profile.linkedin, icon: <LinkedInIcon />, external: true },
    { label: 'github.com/satya-arunteja', href: profile.github, icon: <GitHubIcon />, external: true },
    { label: 'CV (PDF)', href: profile.cv, icon: <DocIcon />, external: true },
  ]

  return (
    <section id="contact" className="bg-white px-6 py-14 dark:bg-slate-900">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">Contact</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {items.map(i => (
            <a
              key={i.href}
              href={i.href}
              {...(i.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex items-center gap-3 rounded-lg bg-slate-50 px-4 py-3 text-left text-gray-800 shadow-sm transition-all hover:shadow-md hover:text-primary dark:bg-slate-800 dark:text-gray-200"
            >
              <span className="text-gray-500 dark:text-gray-400">{i.icon}</span>
              <span className="truncate">{i.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
