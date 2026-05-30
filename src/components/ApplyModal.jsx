import { X, CheckCircle } from "lucide-react"
import { useState } from "react"

function ApplyModal({ isOpen, onClose, jobTitle }) {

  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()

    setSubmitted(true)

    setTimeout(() => {
      setSubmitted(false)
      onClose()
    }, 2500)
  }

  return (

    <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-2xl rounded-[40px] p-8 relative">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6"
        >
          <X size={30} />
        </button>

        {/* SUCCESS SCREEN */}
        {submitted ? (

          <div className="py-20 text-center">

            <CheckCircle
              size={90}
              className="text-green-500 mx-auto mb-6"
            />

            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Application Submitted
            </h2>

            <p className="text-slate-600 text-lg">
              Thank you for applying. Our team will contact you soon.
            </p>

          </div>

        ) : (

          <>
            {/* TITLE */}
            <div className="mb-8">

              <p className="text-blue-600 font-semibold mb-3">
                JOB APPLICATION
              </p>

              <h2 className="text-4xl font-bold text-slate-900">
                Apply For {jobTitle}
              </h2>

            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* NAME */}
              <div>

                <label className="block mb-3 font-semibold">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
                />

              </div>

              {/* EMAIL */}
              <div>

                <label className="block mb-3 font-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
                />

              </div>

              {/* EXPERIENCE */}
              <div>

                <label className="block mb-3 font-semibold">
                  Experience
                </label>

                <input
                  type="text"
                  placeholder="Example: 2 Years"
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
                />

              </div>

              {/* RESUME */}
              <div>

                <label className="block mb-3 font-semibold">
                  Upload Resume
                </label>

                <input
                  type="file"
                  required
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4"
                />

              </div>

              {/* MESSAGE */}
              <div>

                <label className="block mb-3 font-semibold">
                  Cover Letter
                </label>

                <textarea
                  rows="5"
                  placeholder="Write something about yourself"
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
                ></textarea>

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold"
              >

                Submit Application

              </button>

            </form>
          </>

        )}

      </div>

    </div>

  )
}

export default ApplyModal