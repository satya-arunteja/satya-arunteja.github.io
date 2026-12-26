'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'

// Dark by default; the switch in the header remembers the visitor's choice.
export default function ThemeProvider({ children }: { children: React.ReactNode })
{
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
    </NextThemesProvider>
  )
}
