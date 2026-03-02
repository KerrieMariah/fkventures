import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MarqueeTicker } from "@/components/marquee-ticker"
import { ProjectsSection } from "@/components/projects-section"
import { AboutSection } from "@/components/about-section"
import { FoundersSection } from "@/components/founders-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"

export default function Home() {
  return (
    <main className="relative">
      <CustomCursor />
      <Navigation />
      <HeroSection />
      <MarqueeTicker />
      <ProjectsSection />
      <AboutSection />
      <FoundersSection />
      <MarqueeTicker />
      <ContactSection />
      <Footer />
    </main>
  )
}
