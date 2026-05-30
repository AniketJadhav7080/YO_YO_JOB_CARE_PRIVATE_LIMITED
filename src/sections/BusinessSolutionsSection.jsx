import { motion } from "framer-motion"
import {
  Briefcase,
  BarChart3,
  ShieldCheck,
  Globe,
} from "lucide-react"

function BusinessSolutionsSection() {

  const solutions = [
    {
      icon: <Briefcase size={32} className="text-blue-600" />,
      title: "Business Consulting",
      desc: "Helping companies scale with modern digital strategies and smart solutions.",
    },
    {
      icon: <BarChart3 size={32} className="text-cyan-600" />,
      title: "Growth Analytics",
      desc: "Advanced analytics and reporting systems for better business decisions.",
    },
    {
      icon: <ShieldCheck size={32} className="text-purple-600" />,
      title: "Secure Solutions",
      desc: "Enterprise-grade security solutions for web, cloud, and mobile platforms.",
    },
    {
      icon: <Globe size={32} className="text-green-600" />,
      title: "Global Services",
      desc: "Worldwide recruitment and software services for growing businesses.",
    },
  ]

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* HEADER */}
        <div className="text-center mb-16">

          <p className="text-blue-600 font-semibold mb-4">
            BUSINESS SOLUTIONS
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Smart Solutions For Modern Businesses
          </h2>

          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            We provide innovative IT solutions, recruitment services,
            AI systems, cloud platforms, and digital transformation
            services to help businesses grow faster.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {solutions.map((solution, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:bg-orange-500 hover:shadow-2xl transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center mb-6 group-hover:bg-white/20 transition duration-300">
                {solution.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-white mb-4 transition duration-300">
                {solution.title}
              </h3>

              <p className="text-slate-600 group-hover:text-white/90 leading-relaxed transition duration-300">
                {solution.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default BusinessSolutionsSection