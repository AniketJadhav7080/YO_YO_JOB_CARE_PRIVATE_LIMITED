import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { motion } from "framer-motion"

import missionImage from "../assets/about/mission.png"
import visionImage from "../assets/about/vision.png"

function About() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden pt-40 pb-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">

        {/* BACKGROUND BLUR */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 blur-[140px] opacity-40 rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 blur-[140px] opacity-40 rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center relative z-10">

          <p className="text-blue-600 font-semibold mb-4">
            ABOUT COMPANY
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
            Building Smart Digital Solutions
          </h1>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            YO YO JOB CARE PRIVATE LIMITED provides recruitment,
            software development, AI solutions, cloud services,
            and scalable business platforms for modern companies.
          </p>

        </div>

      </section>

      {/* COMPANY SECTION */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 rounded-[40px] h-[500px] flex items-center justify-center shadow-2xl hover:scale-[1.02] transition duration-500">

              <h2 className="text-white text-4xl font-bold">
                Company Overview
              </h2>

            </div>

          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <p className="text-blue-600 font-semibold mb-4">
              WHO WE ARE
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
              We Help Businesses Grow Through Technology
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              We provide modern software development, recruitment services,
              mobile applications, AI-powered systems, cloud solutions,
              and scalable digital platforms designed for business growth.
            </p>

            <div className="space-y-5">

              <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:bg-orange-500 transition duration-300">

                <h3 className="text-xl font-bold mb-2 text-slate-900 group-hover:text-white transition duration-300">
                  Expert Team
                </h3>

                <p className="text-slate-600 group-hover:text-white transition duration-300">
                  Skilled developers and recruitment specialists.
                </p>

              </div>

              <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:bg-orange-500 transition duration-300">

                <h3 className="text-xl font-bold mb-2 text-slate-900 group-hover:text-white transition duration-300">
                  Scalable Solutions
                </h3>

                <p className="text-slate-600 group-hover:text-white transition duration-300">
                  Business systems built for future expansion.
                </p>

              </div>

              <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:bg-orange-500 transition duration-300">

                <h3 className="text-xl font-bold mb-2 text-slate-900 group-hover:text-white transition duration-300">
                  Modern Technologies
                </h3>

                <p className="text-slate-600 group-hover:text-white transition duration-300">
                  Using AI, cloud infrastructure, and advanced development tools.
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* MISSION & VISION */}
      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="grid lg:grid-cols-2 gap-10">

            {/* MISSION CARD */}
            <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:bg-orange-500 transition duration-300">

              <img
                src={missionImage}
                alt="Mission"
                className="w-full h-80 object-contain bg-white p-4"

              />

              <div className="p-10">

                <p className="text-blue-600 font-semibold mb-4">
                  OUR MISSION
                </p>

                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Deliver Smart Business Solutions
                </h2>

                <p className="text-slate-600 text-lg leading-relaxed">
                  Our mission is to help businesses grow through
                  modern technology, recruitment support,
                  and scalable digital transformation services.
                </p>

              </div>

            </div>

            {/* VISION CARD */}
            <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:bg-orange-500 transition duration-300">

              <img
                src={visionImage}
                alt="Vision"
                className="w-full h-80 object-contain bg-white p-4"
              />

              <div className="p-10">

                <p className="text-blue-600 font-semibold mb-4">
                  OUR VISION
                </p>

                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Become A Global Technology Brand
                </h2>

                <p className="text-slate-600 text-lg leading-relaxed">
                  We aim to create innovative digital products
                  and provide trusted recruitment services
                  for businesses worldwide.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  )
}

export default About