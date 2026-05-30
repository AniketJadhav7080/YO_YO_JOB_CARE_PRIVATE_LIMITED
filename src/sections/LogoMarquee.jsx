function LogoMarquee() {

  const logos = [
    "Google",
    "Microsoft",
    "Amazon",
    "Meta",
    "Infosys",
    "TCS",
    "Accenture",
    "IBM",
  ]

  return (
    <section className="py-16 bg-white overflow-hidden border-y border-slate-100">

      <div className="whitespace-nowrap animate-scroll flex gap-16">

        {logos.concat(logos).map((logo, index) => (
          <span
            key={index}
            className="text-slate-400 text-xl font-semibold"
          >
            {logo}
          </span>
        ))}

      </div>

    </section>
  )
}

export default LogoMarquee