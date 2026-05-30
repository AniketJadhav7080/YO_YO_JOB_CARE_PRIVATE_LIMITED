import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ApplyModal from "../components/ApplyModal"

import { motion } from "framer-motion"
import { useState } from "react"

import {
  Briefcase,
  GraduationCap,
  Globe,
  TrendingUp,
  MapPin,
  Clock3,
  ArrowRight,
} from "lucide-react"

const jobs = [
  {
    title: "Frontend Developer",
    location: "Remote",
    experience: "1-3 Years",
  },
  {
    title: "Backend Developer",
    location: "Mumbai",
    experience: "2-4 Years",
  },
  {
    title: "UI/UX Designer",
    location: "Remote",
    experience: "1-2 Years",
  },
  {
    title: "HR Recruiter",
    location: "Pune",
    experience: "1-3 Years",
  },
  {
    title: "Mobile App Developer",
    location: "Remote",
    experience: "2-5 Years",
  },
  {
    title: "AI Engineer",
    location: "Hybrid",
    experience: "3+ Years",
  },
]

const benefits = [
  {
    title: "Flexible Work",
    desc: "Hybrid and remote opportunities for better work-life balance.",
    icon: Globe,
  },
  {
    title: "Career Growth",
    desc: "Strong learning environment with long-term growth opportunities.",
    icon: TrendingUp,
  },
  {
    title: "Learning Programs",
    desc: "Upskill with modern technologies and industry training.",
    icon: GraduationCap,
  },
  {
    title: "Modern Culture",
    desc: "Collaborative and innovative work environment for professionals.",
    icon: Briefcase,
  },
]

function Careers() {

  const [selectedJob, setSelectedJob] = useState(null)

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden pt-40 pb-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">

        {/* BLUR EFFECTS */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 blur-[140px] opacity-40 rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 blur-[140px] opacity-40 rounded-full"></div>

        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 text-center relative z-10">

          <p className="text-blue-600 font-semibold mb-4">
            CAREERS
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            Join Our Growing Team
          </h1>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Build your future with YO YO JOB CARE PRIVATE LIMITED.
            Explore exciting career opportunities in technology,
            recruitment, and digital innovation.
          </p>

        </div>

      </section>

      {/* JOB LISTINGS */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">

            <p className="text-blue-600 font-semibold mb-4">
              OPEN POSITIONS
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
              Current Job Openings
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">

            {jobs.map((job, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group bg-white border border-slate-200 rounded-3xl p-8 shadow-lg hover:bg-orange-500 hover:shadow-2xl transition duration-300"
              >

                {/* TOP ICON */}
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-8 group-hover:scale-110 transition duration-300">

                  <Briefcase
                    size={26}
                    className="text-white"
                  />

                </div>

                {/* TITLE */}
                <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-white transition duration-300">
                  {job.title}
                </h2>

                {/* DETAILS */}
                <div className="space-y-3 mb-6">

                  <div className="flex items-center gap-3 text-slate-600 group-hover:text-white transition duration-300">

                    <MapPin size={20} className="text-blue-600" />

                    <p>
                      {job.location}
                    </p>

                  </div>

                  <div className="flex items-center gap-3 text-slate-600 group-hover:text-white transition duration-300">

                    <Clock3 size={20} className="text-blue-600" />

                    <p>
                      {job.experience}
                    </p>

                  </div>

                </div>

                {/* BUTTON */}
                <button
                  onClick={() => setSelectedJob(job.title)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 transition duration-300 shadow-lg"
                >

                  Apply Now

                  <ArrowRight size={20} />

                </button>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* WHY JOIN US */}
      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">

            <p className="text-blue-600 font-semibold mb-4">
              WHY JOIN US
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
              Grow Your Career With Us
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {benefits.map((item, index) => {

              const Icon = item.icon

              return (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="group bg-white border border-slate-200 rounded-3xl p-6 hover:bg-orange-500 hover:shadow-xl transition duration-300"
                >

                  {/* ICON */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-5">

                    <Icon
                      size={38}
                      className="text-white"
                    />

                  </div>

                  {/* TITLE */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-white transition duration-300">
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-slate-600 leading-relaxed group-hover:text-white transition duration-300">
                    {item.desc}
                  </p>

                </motion.div>

              )

            })}

          </div>

        </div>

      </section>

      {/* APPLY MODAL */}
      <ApplyModal
        isOpen={selectedJob !== null}
        onClose={() => setSelectedJob(null)}
        jobTitle={selectedJob}
      />

      <Footer />
    </>
  )
}

export default Careers