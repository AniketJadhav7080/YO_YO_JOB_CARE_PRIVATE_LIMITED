import logo from "../assets/logo/logo.png"

function BrandLogo({ footer = false }) {

  return (

    <div className="flex items-center gap-3">

      <img
        src={logo}
        alt="Logo"
        className="w-12 h-12 object-contain"
      />

      <div>

        <h1
          className={`text-lg font-bold leading-tight ${
            footer ? "text-white" : "text-slate-950"
          }`}
        >
          YO YO JOB CARE PRIVATE LIMITED
        </h1>

        <p
          className={`text-sm leading-tight ${
            footer ? "text-slate-300" : "text-slate-500"
          }`}
        >
          Job Searchers & IT Solutions
        </p>

      </div>

    </div>

  )
}

export default BrandLogo