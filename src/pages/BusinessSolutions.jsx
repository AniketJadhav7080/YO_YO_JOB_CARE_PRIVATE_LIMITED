import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

import BusinessSolutionsSection from "../sections/BusinessSolutionsSection"
import ServicesSection from "../sections/ServicesSection"
import ProjectsSection from "../sections/ProjectsSection"

function BusinessSolutions() {

  return (
    <>
      <Navbar />

      {/* BUSINESS SOLUTIONS */}
      <BusinessSolutionsSection />

      {/* OUR SERVICES */}
      <ServicesSection />

      {/* OUR EXPERTISE */}
      <ProjectsSection />

      <Footer />
    </>
  )
}

export default BusinessSolutions