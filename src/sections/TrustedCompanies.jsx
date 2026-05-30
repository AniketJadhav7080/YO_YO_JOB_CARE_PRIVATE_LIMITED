function TrustedCompanies() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Infosys",
    "TCS",
    "Accenture",
  ]

  return (
    <section className="py-16 bg-white border-y border-slate-100">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <p className="text-center text-slate-500 mb-8 font-medium">
          TRUSTED BY COMPANIES WORLDWIDE
        </p>

        <div className="flex flex-wrap justify-center items-center gap-10">

          {companies.map((name, index) => (
            <div
              key={index}
              className="text-slate-400 font-semibold text-lg hover:text-slate-700 transition"
            >
              {name}
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default TrustedCompanies