import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { AchievementsSection } from '@/components/sections/AchievementsSection'
import { VolleyballSchoolSection } from '@/components/sections/VolleyballSchoolSection'
import { CoachesSection } from '@/components/sections/CoachesSection'
import { ContactSection } from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AchievementsSection />
      <VolleyballSchoolSection />
      <CoachesSection />
      <ContactSection />
      <Footer />
    </div>
  )
}