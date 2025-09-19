"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqData = [
  {
    key: "faq1",
    question: "What types of businesses do you work with?",
    answer:
      "We specialize in supporting small and medium-sized businesses across various industries, including technology, retail, real estate, manufacturing, services, logistics, agriculture, healthcare, education, hospitality, energy, construction, and professional services. Whether you're a startup or an established company, our solutions are tailored to your size, industry, and growth goals.",
  },
  {
    key: "faq2",
    question: "Do you only work with businesses in Nigeria?",
    answer:
      "Our core client base is in Nigeria, but we also assist Nigerian-owned businesses and individuals operating abroad. Many of our services are virtual, so location is never a barrier.",
  },
  {
    key: "faq3",
    question: "What is the difference between bookkeeping and accounting?",
    answer:
      "Bookkeeping focuses on recording day-to-day financial transactions - sales, purchases, receipts and payments. Accounting uses that information to prepare reports, analyze performance, and provide insights for decision-making. We offer both to keep your business financially healthy.",
  },
  {
    key: "faq4",
    question: "How much do your services cost?",
    answer:
      "Kindly check our service package section. Custom packages are also available for unique needs.",
  },
  {
    key: "faq5",
    question: "Can you help reduce my taxes legally?",
    answer:
      "Absolutely, our tax planning and advisory services focus on legitimate ways to minimize your tax liabilities, ensure compliance with Nigerian tax laws, and take advantage of incentives.",
  },
  {
    key: "faq6",
    question: "What is a Virtual CFO and do I need one?",
    answer:
      "A Virtual CFO is an outsourced finance professional who delivers the same strategic insight and leadership as a full-time Chief Financial Officer - at a fraction of the cost. For businesses seeking to improve profitability, optimize cash flow, and plan for sustainable growth without the expense of a senior in-house executive, a virtual CFO is a highly valuable solution.",
  },
  {
    key: "faq7",
    question: "How do I get started?",
    answer:
      "It's simple. Book a free 30-minute consultation with us. We'll assess your needs, recommend the right package and set up your services so you can focus on running your business while we handle the finances.",
  },
  {
    key: "faq8",
    question: "Is my financial data secure with you?",
    answer:
      "Yes. We use secure, encrypted systems for storing and transferring financial data. Client confidentiality is a top priority and we adhere to strict professional and ethical standards.",
  },
]

export default function FAQSection() {
  const [faqOpen, setFaqOpen] = useState<{ [key: string]: boolean }>({
    faq1: true,
    faq2: false,
    faq3: false,
    faq4: false,
    faq5: false,
    faq6: false,
    faq7: false,
    faq8: false,
  })

  const toggleFaq = (faqKey: string) => {
    setFaqOpen((prev) => ({
      ...prev,
      [faqKey]: !prev[faqKey],
    }))
  }

  return (
    <section
      id="faq"
      className="bg-purple-100 px-2 sm:px-8 py-12"
      style={{ backgroundColor: "#D6D6FF", width: "100%" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-slate-800 text-2xl font-bold mb-3" style={{ fontFamily: "Poppins", fontWeight: 700 }}>
            FAQs: Frequently Asked Questions (FAQ)
          </h2>
          <p className="text-slate-600 text-base text-pretty" style={{ fontFamily: "Poppins", fontWeight: 400 }}>
            Everything You Need to Know Before Getting Started
          </p>
        </div>
        <div className="space-y-4">
          {faqData.map((faq) => (
            <div
              key={faq.key}
              className="rounded-lg shadow-sm"
              style={{
                background: "var(--Color-Palette-bg-color2, #C2C2FF)",
                borderTop: "1px solid var(--Border-Default-Default, #D9D9D9)",
              }}
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between"
                onClick={() => toggleFaq(faq.key)}
              >
                <h3
                  className="text-slate-800 text-base font-semibold text-pretty pr-4"
                  style={{ fontFamily: "Poppins", fontWeight: 600 }}
                >
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-slate-600 flex-shrink-0 transition-transform ${
                    faqOpen[faq.key] ? "rotate-180" : ""
                  }`}
                />
              </button>
              {faqOpen[faq.key] && (
                <div className="px-6 pb-4">
                  <p
                    className="text-slate-600 text-sm leading-relaxed text-pretty"
                    style={{ fontFamily: "Poppins", fontWeight: 400 }}
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}