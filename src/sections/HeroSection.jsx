import { motion } from "framer-motion";
import {
  Users,
  Briefcase,
  Building2,
  GraduationCap,
  ArrowRight,
  FolderKanban,
  Cpu,
  Cloud,
} from "lucide-react";

import laptopImage from "../assets/images/laptop.png";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-28 pb-24 min-h-screen flex items-center">

      {/* Background blurs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 blur-[140px] opacity-40 rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 blur-[140px] opacity-40 rounded-full"></div>

      <div className="max-w-[1450px] mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-slate-900 mb-6">
            IT Solutions
            <br />

            <span className="text-blue-600">
              For Your Business
            </span>

          </h1>

          <p className="text-lg leading-relaxed text-slate-600 max-w-xl mb-10">
            We deliver modern software, recruitment solutions, AI systems,
            and cloud services to help your business grow faster and smarter.
          </p>

          {/* Service Cards */}
          <div className="grid grid-cols-2 gap-4 mb-10">

            <div className="flex items-start gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-blue-100/50">

              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">

                <FolderKanban className="w-5 h-5 text-blue-600" />

              </div>

              <div>

                <h3 className="font-semibold text-sm text-slate-900">
                  Dashboard
                </h3>

                <p className="text-xs text-slate-500 mt-0.5">
                  Company Analytics
                </p>

              </div>

            </div>

            <div className="flex items-start gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-green-100/50">

              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center shrink-0">

                <Users className="w-5 h-5 text-green-600" />

              </div>

              <div>

                <h3 className="font-semibold text-sm text-slate-900">
                  Recruitment
                </h3>

                <p className="text-xs text-slate-500 mt-0.5">
                  Hiring & staffing solutions
                </p>

              </div>

            </div>

            <div className="flex items-start gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-purple-100/50">

              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">

                <Cpu className="w-5 h-5 text-purple-600" />

              </div>

              <div>

                <h3 className="font-semibold text-sm text-slate-900">
                  AI Solutions
                </h3>

                <p className="text-xs text-slate-500 mt-0.5">
                  Smart automation systems
                </p>

              </div>

            </div>

            <div className="flex items-start gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-cyan-100/50">

              <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center shrink-0">

                <Cloud className="w-5 h-5 text-cyan-600" />

              </div>

              <div>

                <h3 className="font-semibold text-sm text-slate-900">
                  Cloud Services
                </h3>

                <p className="text-xs text-slate-500 mt-0.5">
                  Scalable infrastructure
                </p>

              </div>

            </div>

          </div>

          {/* Button */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold flex items-center gap-2 transition duration-300 shadow-lg shadow-blue-600/20">

            Explore Services

            <ArrowRight size={18} />

          </button>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative flex items-center justify-center w-fit mx-auto"
        >

          <div className="relative">

            {/* Laptop image */}
            <img
              src={laptopImage}
              alt="Digital Solutions"
              className="w-[950px] lg:w-[1100px] object-contain relative z-20"
            />

            {/* Floating card 1 */}
            <div className="group absolute -top-8 -left-10 hidden lg:flex bg-white rounded-2xl p-3 shadow-xl items-center gap-3 w-48 z-20 hover:bg-orange-500 transition-all duration-300">

              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">

                <Users className="text-blue-600" size={24} />

              </div>

              <div>

                <h3 className="font-semibold text-sm text-slate-900 group-hover:text-white transition duration-300">
                  Domestic Hiring
                </h3>

                <p className="text-xs text-slate-500 group-hover:text-white/90 transition duration-300">
                  Trusted recruitment solutions
                </p>

              </div>

            </div>

            {/* Floating card 2 */}
            <div className="group absolute -top-8 -right-10 hidden lg:flex bg-white rounded-2xl p-3 shadow-xl items-center gap-3 w-48 z-20 hover:bg-orange-500 transition-all duration-300">

              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">

                <Briefcase className="text-cyan-600" size={24} />

              </div>

              <div>

                <h3 className="font-semibold text-sm text-slate-900 group-hover:text-white transition duration-300">
                  International Jobs
                </h3>

                <p className="text-xs text-slate-500 group-hover:text-white/90 transition duration-300">
                  Global career opportunities
                </p>

              </div>

            </div>

            {/* Floating card 3 */}
            <div className="group absolute -bottom-8 -left-10 hidden lg:flex bg-white rounded-2xl p-3 shadow-xl items-center gap-3 w-48 z-20 hover:bg-orange-500 transition-all duration-300">

              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">

                <Building2 className="text-purple-600" size={24} />

              </div>

              <div>

                <h3 className="font-semibold text-sm text-slate-900 group-hover:text-white transition duration-300">
                  HR Consultancy
                </h3>

                <p className="text-xs text-slate-500 group-hover:text-white/90 transition duration-300">
                  Professional HR guidance
                </p>

              </div>

            </div>

            {/* Floating card 4 */}
            <div className="group absolute -bottom-8 -right-10 hidden lg:flex bg-white rounded-2xl p-3 shadow-xl items-center gap-3 w-48 z-20 hover:bg-orange-500 transition-all duration-300">

              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">

                <GraduationCap className="text-indigo-600" size={24} />

              </div>

              <div>

                <h3 className="font-semibold text-sm text-slate-900 group-hover:text-white transition duration-300">
                  Campus Hiring
                </h3>

                <p className="text-xs text-slate-500 group-hover:text-white/90 transition duration-300">
                  Fresh talent recruitment
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default HeroSection;