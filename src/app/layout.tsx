import type { Metadata } from 'next'
import '@fontsource-variable/manrope'
import ThemeProvider from '@/components/ThemeProvider'
import { profile } from '@/data/profile'
import './globals.css'

const SITE = 'https://satya-arunteja.github.io'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: `${profile.name} | ${profile.title}`,
  description: profile.intro,
  authors: [{ name: profile.name }],
  openGraph: {
    title: profile.name,
    description: profile.title,
    type: 'website',
    url: SITE,
    images: [{ url: profile.photo, alt: profile.name }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode })
{
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
