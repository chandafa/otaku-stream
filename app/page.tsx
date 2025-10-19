import { Navbar } from "@/components/layout/navbar"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/home/hero-section"
import { TopHitsSection } from "@/components/home/top-hits-section"
import { NewEpisodesSection } from "@/components/home/new-episodes-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Navbar />
      <main>
        <HeroSection />
        <TopHitsSection />
        <NewEpisodesSection />
      </main>
      <Footer />
      <MobileNav />
    </div>
  )
}
