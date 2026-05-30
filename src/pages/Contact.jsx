import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { motion } from "framer-motion"

function Contact() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="pt-40 pb-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">

        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 text-center">

          <p className="text-blue-600 font-semibold mb-4">
            CONTACT US
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
            Let’s Connect Together
          </h1>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Have a project idea, recruitment requirement,
            or business inquiry? Get in touch with us today.
          </p>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <p className="text-blue-600 font-semibold mb-4">
              GET IN TOUCH
            </p>

            <h2 className="text-5xl font-bold text-slate-900 mb-8">
              We’d Love To Hear From You
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-10">
              Contact us for software development, recruitment,
              AI solutions, mobile applications, cloud services,
              and digital business support.
            </p>

            <div className="space-y-6">

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">

                <h3 className="text-xl font-bold mb-2">
                  Email
                </h3>

                <p className="text-slate-600">
                  info@yyjcpl.com
                </p>

              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">

                <h3 className="text-xl font-bold mb-2">
                  Phone
                </h3>

                <p className="text-slate-600">
                  +91 97841 11081
                </p>

              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">

                <h3 className="text-xl font-bold mb-2">
                  Address
                </h3>

                <p className="text-slate-600">
                  131,Saha Urf Pipalgaon Jhalwa, Prayagraj,Uttar Pradesh India, 211012
                </p>

              </div>

            </div>

          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-slate-50 rounded-[40px] p-10 border border-slate-200"
          >

            <form className="space-y-6">

              <div>

                <label className="block mb-3 font-semibold text-slate-700">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
                />

              </div>

              <div>

                <label className="block mb-3 font-semibold text-slate-700">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
                />

              </div>

              <div>

                <label className="block mb-3 font-semibold text-slate-700">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
                />

              </div>

              <div>

                <label className="block mb-3 font-semibold text-slate-700">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message"
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
                ></textarea>

              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold transition"
              >

                Send Message

              </button>

            </form>

          </motion.div>

        </div>

      </section>

      <Footer />
    </>
  )
}

export default Contact