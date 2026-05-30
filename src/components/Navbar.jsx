import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import BrandLogo from "./BrandLogo"

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const location = useLocation()

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Business Solutions", path: "/business-solutions" },
    { name: "Projects", path: "/projects" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ]

  // SCROLL EFFECT
  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)

  }, [])

  return (

    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-slate-200
      ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-md"
          : "bg-white/90"
      }`}
    >

      <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-5 flex items-center justify-between">

        {/* LOGO */}
        <BrandLogo />

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 font-medium">

          {navLinks.map((link, index) => (

            <Link
              key={index}
              to={link.path}
              className={`transition duration-300 ${
                location.pathname === link.path
                  ? "text-blue-600 font-semibold"
                  : "text-slate-700 hover:text-blue-600"
              }`}
            >

              {link.name}

            </Link>

          ))}

        </div>

        {/* DESKTOP BUTTON */}
        <button className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-300">

          Get Started

        </button>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-slate-800"
        >

          {menuOpen ? <X size={32} /> : <Menu size={32} />}

        </button>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (

        <div className="md:hidden bg-white border-t border-slate-200 px-6 py-6 space-y-5 font-medium">

          {navLinks.map((link, index) => (

            <Link
              key={index}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`block transition duration-300 ${
                location.pathname === link.path
                  ? "text-blue-600 font-semibold"
                  : "text-slate-700 hover:text-blue-600"
              }`}
            >

              {link.name}

            </Link>

          ))}

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-300">

            Get Started

          </button>

        </div>

      )}

    </nav>

  )
}

export default Navbar