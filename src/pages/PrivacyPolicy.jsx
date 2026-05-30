import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function PrivacyPolicy() {

  return (
    <>

      <Navbar />

      <section className="pt-40 pb-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50 min-h-screen">

        <div className="max-w-5xl mx-auto px-6 lg:px-10">

          <div className="mb-14 text-center">

            <p className="text-blue-600 font-semibold mb-4">
              PRIVACY POLICY
            </p>

            <h1 className="text-5xl font-bold text-slate-900 mb-6">
              Privacy Policy
            </h1>

            <p className="text-slate-600 text-lg leading-relaxed">
              YO YO JOB CARE PRIVATE LIMITED values your privacy and is committed
              to protecting your personal information.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-xl p-10 space-y-10 border border-slate-100">

            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Information We Collect
              </h2>

              <p className="text-slate-600 leading-relaxed text-lg">
                We may collect personal information including your name,
                email address, phone number, company details, and other
                information submitted through our forms and services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                How We Use Information
              </h2>

              <p className="text-slate-600 leading-relaxed text-lg">
                The collected information is used to improve our services,
                provide customer support, process recruitment requests,
                and communicate important updates.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Data Protection
              </h2>

              <p className="text-slate-600 leading-relaxed text-lg">
                We implement strong security measures to protect your
                personal information against unauthorized access,
                disclosure, or misuse.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Third-Party Services
              </h2>

              <p className="text-slate-600 leading-relaxed text-lg">
                We may use trusted third-party services for analytics,
                hosting, and communication purposes while maintaining
                user data privacy and security.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Contact Us
              </h2>

              <p className="text-slate-600 leading-relaxed text-lg">
                If you have any questions regarding our Privacy Policy,
                please contact YO YO JOB CARE PRIVATE LIMITED.
              </p>
            </div>

          </div>

        </div>

      </section>

      <Footer />

    </>
  )
}

export default PrivacyPolicy