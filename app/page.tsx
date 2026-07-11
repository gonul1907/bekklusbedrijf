import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import StatsSection from '@/components/home/StatsSection'
import ServicesSection from '@/components/home/ServicesSection'
import WhyUsSection from '@/components/home/WhyUsSection'
import WorkProcess from '@/components/home/WorkProcess'
import ProjectsPreview from '@/components/home/ProjectsPreview'
import ReviewsSection from '@/components/home/ReviewsSection'
import FAQSection from '@/components/home/FAQSection'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Bekklusbedrijf Renovatie | Badkamerrenovatie Schiedam & Rotterdam',
  description:
    'Specialist in complete badkamerrenovaties, stucwerk, tegelwerk en loodgieterswerk in Schiedam, Rotterdam en heel Zuid-Holland. Gratis offerte aan huis!',
  alternates: { canonical: 'https://bekklusbedrijf-renovatie.nl' },
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <StatsSection />
      <ServicesSection />
      <WhyUsSection />
      <WorkProcess />
      <ProjectsPreview />
      <ReviewsSection />
      <FAQSection />
      <CTABanner />
    </main>
  )
}
