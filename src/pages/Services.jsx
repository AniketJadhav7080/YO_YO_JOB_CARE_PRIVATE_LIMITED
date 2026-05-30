import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

import { motion } from "framer-motion"

import {
  Globe,
  Smartphone,
  Monitor,
  Server,
  Palette,
  Brain,
  Cloud,
  Mic,
} from "lucide-react"

const services = [
  {
    title: "Website Development",
    description:
      "Modern responsive websites for startups and businesses.",
    icon: Globe,
  },
  {
    title: "Android App Development",
    description:
      "High-performance Android applications with modern UI.",
    icon: Smartphone,
  },
  {
    title: "iOS App Development",
    description:
      "Premium iOS applications for Apple ecosystem devices.",
    icon: Smartphone,
  },
  {
    title: "Frontend Development",
    description:
      "Beautiful and interactive frontend user experiences.",
    icon: Monitor,
  },
  {
    title: "Backend Development",
    description:
      "Scalable APIs and secure backend systems.",
    icon: Server,
  },
  {
    title: "UI/UX Design",
    description:
      "Creative and modern user interface designs.",
    icon: Palette,
  },
  {
    title: "AI Based Solutions",
    description:
      "Smart automation and AI-powered business systems.",
    icon: Brain,
  },
  {
    title: "Cloud Hosting",
    description:
      "Secure cloud hosting and infrastructure management.",
    icon: Cloud,
  },
  {
    title: "Voice Chat Applications",
    description:
      "Real-time communication and voice platform systems.",
    icon: Mic,
  },
]

function Services() {

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="pt-40 pb-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">

          <p className="text-blue-600 font-semibold mb-4">
            OUR SERVICES
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
            IT & Digital Solutions
          </h1>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We provide recruitment services, software development,
            AI systems, mobile applications, cloud hosting,
            and scalable digital business solutions.
          </p>

        </div>

      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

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
                  className="group bg-white border border-slate-200 rounded-3xl p-8 hover:bg-orange-500 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
                >

                  {/* ICON */}
                  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition duration-300">

                    <Icon
                      size={30}
                      className="text-blue-600 group-hover:text-white transition duration-300"
                    />

                  </div>

                  {/* TITLE */}
                  <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-white transition duration-300">
                    {service.title}
                  </h2>

                  {/* DESCRIPTION */}
                  <p className="text-slate-600 leading-relaxed group-hover:text-white transition duration-300">
                    {service.description}
                  </p>

                </motion.div>

              )

            })}

          </div>

        </div>

      </section>

      {/* PROCESS */}
      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">

            <p className="text-blue-600 font-semibold mb-4">
              OUR PROCESS
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
              How We Work
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              "Planning",
              "Design",
              "Development",
              "Deployment",
            ].map((step, index) => (

              <div
                key={index}
                className="group bg-white border border-slate-200 rounded-3xl p-8 shadow-lg hover:bg-orange-500 hover:shadow-2xl transition duration-300"
              >

                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">

                  {index + 1}

                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {step}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </section>

      <Footer />
    </>
  )
}

export default Services