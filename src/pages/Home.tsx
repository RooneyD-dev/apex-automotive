import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { Hero } from '../sections/hero/Hero'
import { Featured } from '../sections/featured/Featured'
import { Story } from '../sections/story/Story'
import { StudioTeaser } from '../sections/studio/StudioTeaser'
import { ServicesSection } from '../sections/services/ServicesSection'
import { ContactCta } from '../sections/contact/ContactCta'

export function Home() {
  useDocumentMeta({
    title: 'APEX AUTOMOTIVE — Exceptional Automobiles. Extraordinary Experiences.',
    description:
      'A curated destination for extraordinary automobiles. Explore our collection, arrange a private viewing, and discover a more considered way to acquire a vehicle.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
  })

  return (
    <>
      <Hero />
      <Featured />
      <Story />
      <StudioTeaser />
      <ServicesSection />
      <ContactCta />
    </>
  )
}
