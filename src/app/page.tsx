import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Path from '@/components/Path'
import Projects from '@/components/Projects'
import CadWork from '@/components/CadWork'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home()
{
  return (
    <main id="main-content" className="min-h-screen">
      <Header />
      <Hero />
      <Path />
      <Projects />
      <CadWork />
      <Contact />
      <Footer />
    </main>
  )
}
