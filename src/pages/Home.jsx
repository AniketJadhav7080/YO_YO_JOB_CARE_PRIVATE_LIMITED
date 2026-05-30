import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

import HeroSection from "../sections/HeroSection"
import ServicesSection from "../sections/ServicesSection"
import StatsSection from "../sections/StatsSection"
import AboutSection from "../sections/AboutSection"
import TestimonialsSection from "../sections/TestimonialsSection"
import FAQSection from "../sections/FAQSection"
import TrustedCompanies from "../sections/TrustedCompanies"
import ProjectsSection from "../sections/ProjectsSection"
import BusinessSolutionsSection from "../sections/BusinessSolutionsSection"

import Reveal from "../components/Reveal"

function Home() {
  return (
    <>
      <Navbar />

      <HeroSection />

      <TrustedCompanies />

      <StatsSection />

      <ProjectsSection />

      <Reveal>
        <ServicesSection />
      </Reveal>

      {/* NEW BUSINESS SOLUTIONS SECTION */}
      <Reveal>
        <BusinessSolutionsSection />
      </Reveal>

      <Reveal>
        <AboutSection />
      </Reveal>

      <Reveal>
        <TestimonialsSection />
      </Reveal>

      <Reveal>
        <FAQSection />
      </Reveal>

      <Footer />
    </>
  )
}

export default Home