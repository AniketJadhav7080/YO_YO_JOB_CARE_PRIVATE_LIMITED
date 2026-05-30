import { Routes, Route, useLocation } from "react-router-dom"
import ScrollProgress from "./components/ScrollProgress"
import PageTransition from "./components/PageTransition"

import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Careers from "./pages/Careers"
import Projects from "./pages/Projects"
import Contact from "./pages/Contact"
import PrivacyPolicy from "./pages/PrivacyPolicy"

import BusinessSolutions from "./pages/BusinessSolutions"

function App() {
  const location = useLocation()

  return (
    <>
      <ScrollProgress />

      <PageTransition>

        <Routes location={location} key={location.pathname}>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route path="/careers" element={<Careers />} />

          <Route path="/projects" element={<Projects />} />

          <Route path="/contact" element={<Contact />} />

          {/* NEW PRIVACY POLICY ROUTE */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* NEW BUSINESS SOLUTIONS ROUTE */}
          <Route path="/business-solutions" element={<BusinessSolutions />} />

        </Routes>

      </PageTransition>
    </>
  )
}

export default App