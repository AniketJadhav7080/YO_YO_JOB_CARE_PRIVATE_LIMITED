import { motion } from "framer-motion"

function AboutSection() {
  return (

    <section className="py-24 bg-slate-50">

      <div className="max-w-[1400px] mx-auto px-4 lg:px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-[40px] h-[500px] shadow-2xl flex flex-col items-center justify-center text-center px-8">

            <h2 className="text-white text-4xl lg:text-5xl font-bold mb-6">
              Company Overview
            </h2>

            <p className="text-blue-100 text-lg leading-relaxed max-w-md">
              Trusted recruitment and HR consultancy services helping
              businesses hire qualified talent and helping candidates
              build successful careers.
            </p>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <p className="text-blue-600 font-semibold mb-4">
            ABOUT COMPANY
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
            Empowering Businesses With Trusted Recruitment Solutions
          </h2>

          <p className="text-slate-600 text-lg leading-relaxed mb-8">
            Yo Yo Job Care Private Limited is a trusted recruitment and
            HR consultancy company established in 2022. We help businesses
            hire skilled professionals and support candidates in finding
            verified career opportunities across multiple industries.
          </p>

          {/* FEATURES */}
          <div className="space-y-5">

            <div className="group bg-white rounded-2xl p-5 shadow-md border border-slate-100 hover:bg-orange-500 hover:shadow-xl transition-all duration-300">


              <h3 className="font-bold text-lg mb-2 group-hover:text-white transition duration-300">
                Trusted Recruitment Services
              </h3>

              <p className="text-slate-600 group-hover:text-white/90 transition duration-300">
                Professional hiring and staffing solutions tailored for
                modern businesses and organizations.
              </p>

            </div>

            <div className="group bg-white rounded-2xl p-5 shadow-md border border-slate-100 hover:bg-orange-500 hover:shadow-xl transition-all duration-300">

              <h3 className="font-bold text-lg mb-2 group-hover:text-white transition duration-300">
                HR Consultancy & Support
              </h3>

              <p className="text-slate-600 group-hover:text-white/90 transition duration-300 ">
                Reliable HR consultancy services helping companies manage
                workforce growth and recruitment processes.
              </p>

            </div>

            <div className="group bg-white rounded-2xl p-5 shadow-md border border-slate-100 hover:bg-orange-500 hover:shadow-xl transition-all duration-300">

              <h3 className="font-bold text-lg mb-2 group-hover:text-white transition duration-300">
                Career Opportunities
              </h3>

              <p className="text-slate-600 group-hover:text-white/90 transition duration-300">
                Helping candidates discover trusted domestic and
                international job opportunities for career growth.
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>

  )
}

export default AboutSection