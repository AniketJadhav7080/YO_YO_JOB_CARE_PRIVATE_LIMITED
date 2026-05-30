import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "What services does your company provide?",
    answer:
      "We provide recruitment services, HR consultancy, international placement support, campus hiring, and business consultancy solutions.",
  },
  {
    question: "Do you provide international job opportunities?",
    answer:
      "Yes, we help candidates explore verified international career opportunities across multiple industries and locations.",
  },
  {
    question: "How can companies hire candidates through your consultancy?",
    answer:
      "Businesses can contact us through our website or HR team to discuss recruitment requirements and hiring solutions.",
  },
  {
    question: "Do you assist freshers and graduates?",
    answer:
      "Yes, we support freshers and graduates through campus hiring programs, career guidance, and placement opportunities.",
  },
]

function FAQSection() {

  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (

    <section className="py-24 bg-white">

      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">

        {/* HEADING */}
        <div className="text-center mb-16">

          <p className="text-blue-600 font-semibold mb-4">
            FAQ
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>

          <p className="text-slate-600 text-lg">
            Answers to common questions about our recruitment and consultancy services.
          </p>

        </div>

        {/* FAQ LIST */}
        <div className="space-y-6">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="group border border-slate-200 rounded-3xl p-6 shadow-sm hover:bg-orange-500 hover:shadow-lg transition-all duration-300"
            >

              {/* QUESTION */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between text-left"
              >

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-white transition duration-300">
                  {faq.question}
                </h3>

                {openIndex === index ? (
                  <Minus className="text-blue-600" />
                ) : (
                  <Plus className="text-blue-600" />
                )}

              </button>

              {/* ANSWER */}
              {openIndex === index && (

                <p className="text-slate-600 group-hover:text-white/90 leading-relaxed mt-6 transition duration-300">
                  {faq.answer}
                </p>

              )}

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}

export default FAQSection