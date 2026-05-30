import { motion } from "framer-motion"

import {
  Users,
  Briefcase,
  Building2,
  GraduationCap,
  BadgeCheck,
  Handshake,
} from "lucide-react"

const services = [
  {
    title: "Domestic Recruitment",
    description:
      "Professional hiring solutions for businesses across multiple industries in India.",
    icon: Users,
  },
  {
    title: "International Placement",
    description:
      "Helping candidates explore verified overseas job opportunities and careers.",
    icon: Briefcase,
  },
  {
    title: "HR Consultancy",
    description:
      "Reliable HR consulting services for workforce management and business growth.",
    icon: Building2,
  },
  {
    title: "Campus Hiring",
    description:
      "Connecting companies with fresh graduates and skilled young talent.",
    icon: GraduationCap,
  },
  {
    title: "Skill Development",
    description:
      "Enhancing candidate skills through training and career guidance programs.",
    icon: BadgeCheck,
  },
  {
    title: "Business Consultancy",
    description:
      "Providing strategic business support and operational consulting solutions.",
    icon: Handshake,
  },
]

function ServicesSection() {

  return (

    <section className="py-24 bg-white">

      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">

        {/* HEADING */}
        <div className="text-center mb-16">

          <p className="text-blue-600 font-semibold mb-4">
            OUR SERVICES
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Recruitment & Business Solutions
          </h2>

          <p className="text-slate-600 text-lg max-w-3xl mx-auto">
            We provide trusted recruitment, HR consultancy, and business
            solutions to help organizations hire the right talent and grow
            successfully.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => {

            const Icon = service.icon

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="group bg-white border border-slate-200 rounded-3xl p-8 hover:bg-orange-500 hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
              >

                {/* ICON */}
<div className="w-16 h-16 rounded-3xl p-4 bg-white flex items-center justify-center mb-6 group-hover:bg-blue-600 transition duration-300">

  <Icon
    size={32}
    className="text-blue-600 group-hover:text-white transition duration-300"
  />

</div>

                {/* TITLE */}
                <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-white transition duration-300">

                  {service.title}

                </h3>

                {/* DESCRIPTION */}
                <p className="text-slate-600 leading-relaxed group-hover:text-white/90 transition duration-300">

                  {service.description}

                </p>

              </motion.div>

            )

          })}

        </div>

      </div>

    </section>

  )
}

export default ServicesSection