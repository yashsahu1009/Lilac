"use client"

import { useState } from "react"
import Image from "next/image"

const faqs = [
  {
    question: "Do you take insurance?",
    answer:
      "Yes, I accept a limited number of insurance plans. Please contact me to confirm coverage and details."
  },
  {
    question: "What are your rates?",
    answer:
      "Session rates vary depending on the type of therapy. Reach out for a detailed breakdown."
  },
  {
    question: "Do you have any openings?",
    answer:
      "Availability changes regularly. Please get in touch to check current openings."
  }
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="bg-[#FBF7F2] py-28">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* LEFT IMAGE */}
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-[300px] h-[420px] sm:w-[360px] sm:h-[520px] rounded-t-full overflow-hidden">
            <Image
              src="/Faq.jpg"
              alt="Decorative flowers"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* RIGHT FAQ */}
        <div>
          <h2 className="font-serif text-[#1F3A1F] text-4xl mb-12">
            FAQs
          </h2>

          <div className="space-y-6">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index

              return (
                <div key={index} className="border-t border-[#1F3A1F] pt-6">
                  <button
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="flex items-center justify-between w-full text-left text-[#1F3A1F] text-xl font-medium"
                  >
                    {faq.question}
                    <span
                      className={`text-3xl transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      isOpen ? "max-h-40 mt-4" : "max-h-0"
                    }`}
                  >
                    <p className="text-[#1F3A1F]/80 text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
