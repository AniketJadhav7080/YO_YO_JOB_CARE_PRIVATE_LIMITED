import { motion } from "framer-motion"

import rochakImage from "../assets/team/rochak.png"
import ankitImage from "../assets/team/ankit.png" 
import radhaImage from "../assets/team/radha.png"
import mitaliImage from "../assets/team/mitali.png"

const testimonials = [
  {
    name: "Rochak Dwivedi",
    role: "Founder & CEO",
    image: rochakImage,
    review:
      "Our goal is to build India's most trusted recruitment ecosystem with transparency and innovation.",
  },
  {
    name: "Ankit Singh",
    role: "Director",
    image: ankitImage,
    review:
      "We are committed to delivering reliable staffing and business solutions for companies and job seekers.",
  },
  {
    name: "Radha Bhalotia",
    role: "Chief Operating Officer (COO)",
    image: radhaImage,
    review:
      "Our focus is operational excellence and ensuring smooth hiring experiences for every client.",
  },
  {
    name: "Mitali Mittal",
    role: "Chief Marketing Officer (CMO)",
    image: mitaliImage,
    review:
      "We believe in empowering youth with verified career opportunities and professional growth.",
  },
]

function TestimonialsSection() {
  return (

    <section className="py-24 bg-slate-50">

      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">

        {/* HEADING */}
        <div className="text-center mb-16">

          <p className="text-blue-600 font-semibold mb-4">
            OUR LEADERSHIP
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Meet Our Leadership Team
          </h2>

          <p className="text-slate-600 text-lg max-w-3xl mx-auto">
            Experienced professionals leading YYJCPL with innovation,
            trust, and commitment towards recruitment excellence.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {testimonials.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-3xl p-8 shadow-lg border border-slate-200 hover:bg-orange-500 hover:shadow-2xl transition-all duration-300"
            >

              {/* PROFILE */}
              <div className="flex flex-col items-center text-center mb-6">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 rounded-full object-cover border-4 border-blue-100 shadow-lg mb-5"
                />

                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-white transition duration-300">
                  {item.name}
                </h3>

                <p className="text-blue-600 group-hover:text-white font-medium mt-1 transition duration-300">
                  {item.role}
                </p>

              </div>

              {/* REVIEW */}
              <p className="text-slate-600 group-hover:text-white/90 leading-relaxed text-lg text-center transition duration-300">
                “{item.review}”
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default TestimonialsSection