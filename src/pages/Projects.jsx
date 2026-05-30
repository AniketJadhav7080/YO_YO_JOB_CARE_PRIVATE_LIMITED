import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { motion } from "framer-motion"

import project1 from "../assets/projects/project1.png"
import project2 from "../assets/projects/project2.png"
import project3 from "../assets/projects/project3.png"
import project4 from "../assets/projects/project4.png"
import project5 from "../assets/projects/project5.png"
import project6 from "../assets/projects/project6.png"


const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    image: project1,
  },
  {
    title: "Recruitment Management System",
    category: "HR Solution",
    image: project2,
  },
  {
    title: "AI Chat Application",
    category: "AI Solution",
    image: project3,
  },
  {
    title: "Voice Calling App",
    category: "Mobile Application",
    image: project4,
  },
  {
    title: "Cloud Dashboard",
    category: "Cloud Platform",
    image: project5,
  },
  {
    title: "Business Analytics System",
    category: "Data & Analytics",
    image: project6,
  },
]

function Projects() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="pt-40 pb-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">

        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 text-center">

          <p className="text-blue-600 font-semibold mb-4">
            OUR PROJECTS
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
            Innovative Digital Solutions
          </h1>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Explore our latest software development, AI,
            recruitment, mobile app, and cloud-based projects
            built for modern businesses.
          </p>

        </div>

      </section>

      {/* PROJECTS GRID */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="group overflow-hidden rounded-3xl border border-slate-200 hover:bg-orange-500 hover:shadow-2xl transition-all duration-300"
              >

                {/* IMAGE AREA */}
                <div className="h-64 overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                </div>

                {/* CONTENT */}
                <div className="p-8">

                  <p className="text-blue-600 group-hover:text-white font-semibold mb-3 transition duration-300">
                    {project.category}
                  </p>

                  <h2 className="text-3xl font-bold text-slate-900 group-hover:text-white mb-5 transition duration-300">
                    {project.title}
                  </h2>

                  <button className="text-blue-600 group-hover:text-white font-semibold hover:translate-x-2 transition duration-300">

                    View Project →

                  </button>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-slate-950 text-white">

        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">

          <p className="text-cyan-400 font-semibold mb-4">
            START YOUR PROJECT
          </p>

          <h2 className="text-5xl font-bold mb-8">
            Let’s Build Something Amazing Together
          </h2>

          <p className="text-slate-300 text-lg leading-relaxed mb-10">
            We create scalable software solutions, AI systems,
            mobile apps, recruitment platforms, and cloud products
            tailored for your business growth.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-semibold transition">

            Contact Us

          </button>

        </div>

      </section>

      <Footer />
    </>
  )
}

export default Projects