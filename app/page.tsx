import { AboutStrip } from '@/components/home/about-strip'
import { Applications } from '@/components/home/applications'
import { Hero } from '@/components/home/hero'
import { HowToOrder } from '@/components/home/how-to-order'
import { Process } from '@/components/home/process'
import { ProductRange } from '@/components/home/product-range'
import { EnquirySection } from '@/components/contact/enquiry-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductRange />
      <AboutStrip />
      <Process />
      <Applications />
      <HowToOrder />
      <EnquirySection />
    </>
  )
}
