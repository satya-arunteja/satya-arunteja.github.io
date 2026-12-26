import Showcase from '@/components/Showcase'
import ScrollCue from '@/components/ScrollCue'
import { GitHubIcon, LinkedInIcon, MailIcon, DocIcon } from '@/components/Icons'
import { profile } from '@/data/profile'

const iconLink =
  'rounded-full bg-white p-3 shadow-md transition-all hover:scale-110 hover:shadow-lg dark:bg-slate-800'

/** Front page: who on the left, the work on the right. */
export default function Hero()
{
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-start bg-gradient-to-br from-teal-50 via-sky-50 to-slate-100 px-6 pb-20 pt-24 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 sm:px-8 lg:pb-24 xl:px-12"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="grid items-start gap-10 lg:grid-cols-[22rem_1fr] lg:gap-8 xl:grid-cols-[minmax(320px,28rem)_1fr] xl:gap-12">

          {/* Left: who */}
          <div>
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left lg:flex-col">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full shadow-2xl ring-4 ring-white/50 dark:ring-slate-700/50 sm:h-36 sm:w-36">
                <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0">
                <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl lg:text-[clamp(2.25rem,3vw,2.75rem)]">
                  {profile.name}
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">{profile.title}</p>
              </div>
            </div>

            <div className="mt-5 flex justify-center gap-3 sm:justify-start">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="GitHub"><GitHubIcon /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={`mailto:${profile.email}`} className={iconLink} aria-label="Email"><MailIcon /></a>
              <a href={profile.cv} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="CV (PDF)"><DocIcon /></a>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">{profile.intro}</p>

            <a href="#path" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              Where I have worked and studied ↓
            </a>
          </div>

          {/* Right: what */}
          <Showcase />
        </div>
      </div>

      <ScrollCue />
    </section>
  )
}
