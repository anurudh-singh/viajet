import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Fleet } from "@/components/fleet"
import { About } from "@/components/about"
import { Locations } from "@/components/locations"
import { LuxuryLinks } from "@/components/luxurylinks"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { ScrollIndicator } from "@/components/scroll-indicator"

export const metadata = {
  title: "Fly Via Jets - Private Air Charter Services",
  description:
    "Elite private jet charter services. Luxury travel redefined with instant access to a global fleet of private jets and helicopters.",
}

export default function Home() {
  return (
    <>
      <Navigation />
      <ScrollIndicator />
      <Hero />
      <About />
      <Fleet />
      <Locations />
      <LuxuryLinks />
      <ContactSection />
      <Footer />
    </>
  )
}
