import AnimatedCounter from "../components/AnimatedCounter"
import { motion } from "framer-motion"

const stats = [
  {
    number: 700,
    label: "Projects Completed",
  },
  {
    number: "6+",
    label: "Happy Clients",
  },
  {
    number: "200+",
    label: "Team Members",
  },
  {
    number: "5+",
    label: "Years Experience",
  },
]

function StatsSection() {
  return (

    <section className="py-24 bg-slate-900">

      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">

        {/* HEADING */}
        <div className="text-center mb-20">

          <p className="text-blue-400 font-semibold mb-4">
            COMPANY ACHIEVEMENTS
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            Trusted By Businesses Worldwide
          </h2>

        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-10 text-center"
            >

              <h3 className="text-5xl font-bold text-blue-400 mb-4">
  <AnimatedCounter target={parseInt(item.number)} />
</h3>

              <p className="text-slate-300 text-lg">
                {item.label}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  )
}

export default StatsSection