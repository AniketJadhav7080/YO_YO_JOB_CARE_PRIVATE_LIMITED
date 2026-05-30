import { motion } from "framer-motion"

import {
  Building2,
  Briefcase,
  GraduationCap,
  Globe2,
} from "lucide-react"

function ProjectsSection() {

  const projects = [
    {
      title: "Corporate Hiring Solutions",
      desc: "Helping companies hire skilled professionals across multiple industries.",
      icon: Building2,
    },
    {
      title: "International Placements",
      desc: "Providing verified overseas job opportunities for career growth.",
      icon: Globe2,
    },
    {
      title: "Campus Recruitment",
      desc: "Connecting fresh graduates with trusted organizations and employers.",
      icon: GraduationCap,
    },
    {
      title: "HR Consultancy Services",
      desc: "Supporting businesses with recruitment and workforce management solutions.",
      icon: Briefcase,
    },
  ]

  return (

    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* HEADER */}
        <div className="text-center mb-16">

          <p className="text-blue-600 font-semibold mb-3">
            OUR EXPERTISE
          </p>

          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Industries & Recruitment Solutions
          </h2>

          <p className="text-slate-600 text-lg max-w-3xl mx-auto">
            We provide trusted recruitment and HR consultancy services
            helping businesses hire qualified talent and helping
            candidates build successful careers.
          </p>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {projects.map((project, index) => {

            const Icon = project.icon

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="group bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:bg-orange-500 hover:shadow-2xl transition-all duration-300"
              >

                {/* ICON BOX */}
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-8 group-hover:from-white/20 group-hover:to-white/20 transition duration-300">

                  <Icon
                    size={38}
                    className="text-white"
                  />

                </div>

                {/* TITLE */}
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-white mb-4 transition duration-300">
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-slate-600 group-hover:text-white/90 leading-relaxed transition duration-300">
                  {project.desc}
                </p>

              </motion.div>

            )

          })}

        </div>

      </div>

    </section>
  )
}

export default ProjectsSection