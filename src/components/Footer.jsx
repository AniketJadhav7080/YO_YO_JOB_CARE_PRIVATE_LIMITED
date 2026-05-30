import { Link } from "react-router-dom"
import BrandLogo from "./BrandLogo"

// icons
import { FaInstagram, FaTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa"

function Footer() {

  // 👇 CHANGE SOCIAL LINKS ONLY HERE IN FUTURE
  const socialLinks = {
    instagram: "https://www.instagram.com/yyjcpl.in?igsh=MWZ1MzdwdmZrc2x3OQ==",
    twitter: "https://twitter.com",
    facebook: "https://www.facebook.com/share/1Ds6NGfHTN/",
    linkedin: "https://www.linkedin.com/company/yyjcpl-job-industrie-s/"
  }

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">

      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">

        {/* TOP SECTION */}
        <div className="grid md:grid-cols-4 gap-10 mb-16">

          {/* BRAND */}
          <div>

            <div className="mb-5">
              <BrandLogo footer={true} />
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              Yo Yo Job Care Private Limited is a trusted recruitment
              and HR consultancy company helping businesses hire
              qualified talent and helping candidates build successful careers.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-6">

              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-800 hover:bg-pink-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-400 transition"
              >
                <FaTwitter />
              </a>

              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-700 transition"
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

          {/* COMPANY */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Company</h3>
            <ul className="space-y-3 text-slate-400">

              <li><Link to="/about" className="hover:text-white transition">About</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
              <li><Link to="/careers" className="hover:text-white transition">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>

            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Services</h3>
            <ul className="space-y-3 text-slate-400">
              <li>Domestic Recruitment</li>
              <li>International Placement</li>
              <li>HR Consultancy</li>
              <li>Campus Hiring</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Contact</h3>
            <ul className="space-y-3 text-slate-400">
              <li>
                131, Saha Urf Pipalgaon Jhalwa, Prayagraj, Uttar Pradesh India, 211012
              </li>
              <li>+91 97841 11081</li>
              <li>info@yyjcpl.com</li>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-sm text-center md:text-left">
            © 2026 YO YO JOB CARE PRIVATE LIMITED. All rights reserved.
          </p>

          <div className="flex gap-6 text-slate-400 text-sm">

            <Link to="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>

            <span className="hover:text-white transition cursor-pointer">
              Terms
            </span>

            <span className="hover:text-white transition cursor-pointer">
              Support
            </span>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer