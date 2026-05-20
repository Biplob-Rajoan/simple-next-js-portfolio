import PublicLayout from '@/components/layout/PublicLayout'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import SkillsPreview from '@/components/sections/SkillsPreview'
import ServicesPreview from '@/components/sections/ServicesPreview'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import ContactCTA from '@/components/sections/ContactCTA'

export default function HomePage() {
  return (
    <PublicLayout>
      <HeroSection />
      <AboutSection />
      <FeaturedProjects />
      <ServicesPreview />
      <SkillsPreview />
      <TestimonialsSection />
      <ContactCTA />
    </PublicLayout>
  )
}
