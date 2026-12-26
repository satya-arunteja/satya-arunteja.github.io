import { profile } from '@/data/profile'

export default function Footer()
{
  return (
    <footer className="border-t border-gray-200 bg-white py-8 dark:border-gray-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-gray-600 dark:text-gray-400 md:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Images and designs on this site are mine; please ask before reusing them.</p>
        <a href="#about" className="font-medium text-primary hover:underline">Back to top ↑</a>
      </div>
    </footer>
  )
}
