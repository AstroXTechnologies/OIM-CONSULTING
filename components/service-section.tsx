"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, ChevronDown } from "lucide-react"
import FAQSection from "./faq-section"

export default function ServicesSection() {
  const [isCoreAccountingOpen, setIsCoreAccountingOpen] = useState(false)
  const [isStrategicAdvisoryOpen, setIsStrategicAdvisoryOpen] = useState(false)
  const [isComplianceOpen, setIsComplianceOpen] = useState(false)

  const [faqOpen, setFaqOpen] = useState({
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
      [faqKey as keyof typeof prev]: !prev[faqKey as keyof typeof prev],
    }))
  }

  return (
    <>
      {/* Our Core Services Section */}
      <section id="services" className="px-2 sm:px-8 py-16" style={{ backgroundColor: "#D6D6FF", width: "100%" }}>
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-slate-900 text-2xl font-bold mb-4 text-center"
            style={{ fontFamily: "Poppins", fontWeight: 700 }}
          >
            Our Core Services
          </h2>
          <p
            className="text-center mb-12 text-pretty"
            style={{
              color: "#1e293b",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "24px",
            }}
          >
            Reliable Accounting, Tax, and Advisory Services for Lasting Success
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Core Accounting Service */}
            <div className="mb-0 rounded-xl shadow p-4 flex flex-col justify-between" style={{ backgroundColor: "#D6D6FF" }}>
              <img src="/11.png" alt="Core Accounting Service" className="w-full h-48 object-cover rounded-xl mb-6" />
              <div className="mb-6">
                <h3
                  className="text-center font-bold mb-2"
                  style={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: "18px",
                    lineHeight: "26px",
                    color: "#008080", 
                  }}
                >
                  Core Accounting
                </h3>
                <p
                  className="text-center font-normal"
                  style={{
                    fontFamily: "Poppins",
                    fontWeight: 400,
                    fontSize: "14px", 
                    lineHeight: "22px",
                    color:"#000000"

                  }}
                >
                  Reliable financial management to keep your business organized and compliant
                </p>
              </div>
              <Button
                variant="outline"
                className="border-2"
                style={{
                  borderColor: "#003D3D",
                  color: "#003D3D",
                  fontFamily: "Poppins",
                  fontWeight: 500,
                  backgroundColor: "#D6D6FF",
                  width: "100%",
                  borderRadius: "0.5rem",
                  paddingTop: "0.75rem",
                  paddingBottom: "0.75rem",
                }}
                onClick={() => setIsCoreAccountingOpen(true)}
              >
                Read More
              </Button>
            </div>

            {/* Strategic Advisory Service */}
            <div className="mb-0 rounded-xl shadow p-4 flex flex-col justify-between" style={{ backgroundColor: "#D6D6FF" }}>
              <img src="/12.png" alt="Strategic Advisory Service" className="w-full h-48 object-cover rounded-xl mb-6" />
              <div className="mb-6">
                <h3
                  className="text-center font-bold mb-2"
                  style={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: "18px",
                    lineHeight: "26px",
                    color: "#008080", 
                  }}
                >
                  Strategic Advisory
                </h3>
                <p
                  className="text-center font-normal"
                  style={{
                    fontFamily: "Poppins",
                    fontWeight: 400,
                    fontSize: "14px", 
                    lineHeight: "22px",
                    color: "#000000"
                  }}
                >
                  Expert guidance to help your business grow and succeed
                </p>
              </div>
              <Button
                variant="outline"
                className="border-2"
                style={{
                  borderColor: "#003D3D",
                  color: "#003D3D",
                  fontFamily: "Poppins",
                  fontWeight: 500,
                  backgroundColor: "#D6D6FF",
                  width: "100%",
                  borderRadius: "0.5rem",
                  paddingTop: "0.75rem",
                  paddingBottom: "0.75rem",
                }}
                onClick={() => setIsStrategicAdvisoryOpen(true)}
              >
                Read More
              </Button>
            </div>

            {/* Compliance & Assurance Service */}
            <div className="mb-0 rounded-xl shadow p-4 flex flex-col justify-between" style={{ backgroundColor: "#D6D6FF" }}>
              <img
                src="/13.png"
                alt="Compliance & Assurance Service"
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <div className="mb-6">
                <h3
                  className="text-center font-bold mb-2"
                  style={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: "18px",
                    lineHeight: "26px",
                    color:"#008080",  
                  }}
                >
                  Compliance & Assurance
                </h3>
                <p
                  className="text-center font-normal"
                  style={{
                    fontFamily: "Poppins",
                    fontWeight: 400,
                    fontSize: "14px", 
                    lineHeight: "22px",
                    
                  }}
                >
                  Protect your business with expert compliance and risk management
                </p>
              </div>
              <Button
                variant="outline"
                className="border-2"
                style={{
                  borderColor: "#003D3D",
                  color: "#003D3D",
                  fontFamily: "Poppins",
                  fontWeight: 500,
                  backgroundColor: "#D6D6FF",
                  width: "100%",
                  borderRadius: "0.5rem",
                  paddingTop: "0.75rem",
                  paddingBottom: "0.75rem",
                }}
                onClick={() => setIsComplianceOpen(true)}
              >
                Read More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pop-up Section for Core Accounting */}
      {isCoreAccountingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "#D6D6FF" }}>
          <div
            className="w-full h-full overflow-y-auto p-0 relative"
            style={{ backgroundColor: "#D6D6FF", borderRadius: 0, boxShadow: "none", maxWidth: "none", maxHeight: "none" }}
          >
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={() => setIsCoreAccountingOpen(false)}
              aria-label="Cancel"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-2xl mx-auto pt-20 pb-12 px-6">
              <h3 className="text-slate-800 text-2xl font-bold mb-1">Core Accounting</h3>
              <p className="text-slate-600 text-sm leading-relaxed mt-0 mb-7">
                Reliable financial management to keep your business running smoothly.
              </p>
              {/* Accounting & Bookkeeping */}
              <div className="mb-16 flex flex-col gap-4">
                <img
                  src="/14.png"
                  alt="Accounting & Bookkeeping"
                  className="w-full h-32 object-cover rounded-lg mt-0 mb-8  "
                />
                <h4 className="text-slate-800 text-1xl font-bold mb-0 mt-0">Accounting & Bookeeping</h4>
                <p className="text-slate-600 text-sm leading-relaxed mt-0 mb-2 px-2">
                  We keep your financial records accurate, organized, and up-to-date. Our team always knows where your
                  business stands. Comprehensive bookkeeping, financial statement preparation, and bank reconciliation
                  services.
                </p>
              </div>
              {/* Payroll Management */}
              <div className="mb-16 flex flex-col gap-4">
                <img src="/15.png" alt="Payroll Management" className="w-full h-32 object-cover rounded-lg mb-8 mt-0  bg-white" />
                <h4 className="text-slate-800 text-base font-bold mb-0 mt-0">Payroll Management</h4>
                <p className="text-slate-600 text-sm leading-relaxed mt-0 mb-2 px-2">
                  We ensure your payroll is processed accurately, on time, and in full compliance with all regulatory
                  requirements. From salary calculations to tax deductions, we handle the details, so you can focus on
                  growing your business.
                </p>
              </div>
              {/* Budgeting & Forecasting */}
              <div className="mb-16 flex flex-col gap-4">
                <img src="/16.png" alt="Budgeting & Forecasting" className="w-full h-32 object-cover rounded-lg mb-8 mt-0  bg-white" />
                <h4 className="text-slate-800 text-base font-bold mb-0 mt-0">Budgeting & Forecasting</h4>
                <p className="text-slate-600 text-sm leading-relaxed mt-0 mb-2 px-2">
                  We help you create realistic budgets and accurate financial forecasts that align with your business
                  goals. By analyzing trends and market conditions, we provide insights that help you make informed
                  decisions, manage cash flow, and keep your business on track for sustainable growth.
                </p>
              </div>
              {/* Cash Flow Management */}
              <div className="mb-16 flex flex-col gap-4">
                <img src="/17.png" alt="Cash Flow Management" className="w-full h-32 object-cover rounded-lg mb-8 mt-0  bg-white" />
                <h4 className="text-slate-800 text-base font-bold mb-0 mt-0">Cash Flow Management</h4>
                <p className="text-slate-600 text-sm leading-relaxed mt-0 mb-2 px-2">
                  We help you monitor, analyze, and manage your cash flow to ensure your business has the liquidity it
                  needs for day-to-day operations and long-term investments. By identifying patterns and anticipating
                  gaps, we optimize inflows and outflows so you maintain stability.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Section for Strategic Advisory */}
      {isStrategicAdvisoryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "#D6D6FF" }}>
          <div
            className="w-full h-full overflow-y-auto p-0 relative"
            style={{ backgroundColor: "#D6D6FF", borderRadius: 0, boxShadow: "none", maxWidth: "none", maxHeight: "none" }}
          >
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={() => setIsStrategicAdvisoryOpen(false)}
              aria-label="Cancel"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-2xl mx-auto pt-20 pb-12 px-6">
              <h3 className="text-slate-800 text-2xl font-bold mb-3">Strategic Advisory</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Expert guidance to help your business grow and succeed
              </p>
              <img src="/30.png" alt="Virtual CFO Services" className="w-full h-32 object-cover rounded-lg mb-8" />
              {/* Virtual CFO Services */}
              <div className="mb-23 flex flex-col gap-1">
                <h4 className="text-slate-800 text-base font-bold mb-1">Virtual CFO Services</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Get on-demand access to seasoned financial leadership without the cost of a full-time executive. We
                  provide budgeting, forecasting, financial strategy, and performance monitoring to guide your business
                  toward sustainable growth.
                </p>
              </div>
              {/* Financial Advisory */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/31.png" alt="Financial Advisory" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">Financial Advisory</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Comprehensive financial insights to improve profitability, manage risks, and enhance long-term business
                  value. We help you make smarter financial decisions backed by data and market expertise.
                </p>
              </div>
              {/* Business Valuation */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/32.png" alt="Business Valuation" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">Business Valuation</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Accurate and reliable valuations for mergers, acquisitions, fundraising, succession planning, and
                  strategic decision-making. We apply globally recognized methods tailored to the Nigerian market context.
                </p>
              </div>
              {/* Corporate Structuring & Advisory */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/33.png" alt="Corporate Structuring" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">Corporate Structuring & Advisory</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Restructure or optimize your business for tax efficiency, operational effectiveness, and future
                  scalability. We advise on compliance, ownership structures, and regulatory requirements.
                </p>
              </div>
              {/* In-House Training */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/34.png" alt="In-House Training" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">In-House Training</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Build a stronger finance team with customized training in accounting, tax compliance, financial reporting, and business analysis-tailored to your industry and growth stage.
                </p>
              </div>
              {/* Recruitment & Talent Solutions */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/35.png" alt="Recruitment & Talent Solutions" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">Recruitment & Talent Solutions</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Hire and retain the right finance professionals for your business. 
                  We support you with targeted recruitment and onboarding solutions.
                </p>
              </div>
              {/* Business Performance Analysis */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/36.png" alt="Business Performance Analysis" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">Business Performance Analysis</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Data-driven performance reviews to identify strengths, inefficiencies, and opportunities 
                  for improvement, 
                  helping you achieve operational and financial excellence.
                </p>
              </div>
              {/* Investment Evaluation */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/37.png" alt="Investment Evaluation" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">Investment Evaluation</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Independent assessment of 
                  potential investments to guide decision-making and ensure maximum returns while minimizing risks.
                </p>
              </div>
              {/* Loan & Financing Advisory */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/38.png" alt="Loan & Financing Advisory" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">Loan & Financing Advisory</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Expert guidance in accessing financing, preparing bankable proposals, 
                  negotiating with lenders, and structuring facilities that align with your business goals.
                </p>
              </div>
              {/* Expansion & Market Entry Strategies */}
              <div className="mb-23 flex flex-col gap-1">
                <img src="/39.png" alt="Expansion & Market Entry Strategies" className="w-full h-32 object-cover rounded-lg mb-4" />
                <h4 className="text-slate-800 text-base font-bold mb-1">Expansion & Market Entry Strategies</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-0">
                  Practical strategies for entering new markets -locally or internationally. We analyze opportunities, 
                  assess risks, and provide financial roadmaps to support successful expansion.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Section for Compliance & Assurance */}
      {isComplianceOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "#D6D6FF" }}>
          <div
            className="w-full h-full overflow-y-auto p-0 relative"
            style={{ backgroundColor: "#D6D6FF", borderRadius: 0, boxShadow: "none", maxWidth: "none", maxHeight: "none" }}
          >
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={() => setIsComplianceOpen(false)}
              aria-label="Cancel"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-2xl mx-auto pt-20 pb-12 px-6">
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-slate-800 text-2xl font-bold mb-3">Compliance & Assurance</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-8">
                    Protect your business with expert compliance and risk management.
                  </p>
                  <img src="/70.png" alt="Tax Planning" className="w-full h-32 object-cover rounded-lg mb-20 mt-4" />
                </div>
                <div>
                  <h4 className="text-slate-800 text-base font-bold mb-2">Tax Planning & Advisory</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-14">
                    We help you minimize your tax burden, avoid penalties, and make the most of available incentives.
                    Monthly, Quarterly, and Annual tax planning. VAT, PAYE, and corporate tax compliance. Advisory on
                    tax-efficient business structures. Support during tax audits. Minimize taxes and maximize savings
                    proactively.
                  </p>
                  <img src="/71.png" alt="Tax Planning" className="w-full h-32 object-cover rounded-lg mb-20 mt-4" />
                </div>
                <div>
                  <h4 className="text-slate-800 text-base font-bold mb-2">Audits</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-14">
                    Audits that enhance the credibility and transparency of your financial statements. Our audit process not
                    only ensures compliance with accounting standards but also provides stakeholders with confidence in the
                    integrity of your business operations.
                  </p>
                  <img src="/73.png" alt="Audits" className="w-full h-32 object-cover rounded-lg mb-20 mt-4" />
                </div>
                <div>
                  <h4 className="text-slate-800 text-base font-bold mb-2">Compliance & Regulatory Reporting</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-14">
                    Comprehensive support to help your business stay compliant with statutory and regulatory requirements in
                    Nigeria. We manage tax filings, corporate returns, industry-specific compliance, and reporting
                    obligations - allowing you to focus on growth while avoiding penalties.
                  </p>
                  <img src="/72.png" alt="Regulatory Reporting" className="w-full h-32 object-cover rounded-lg mb-20 mt-4" />
                </div>
                <div>
                  <h4 className="text-slate-800 text-base font-bold mb-2">Risk Management & Internal Controls</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-14">
                    Robust frameworks to identify, assess, and mitigate financial and operational risks. We design and
                    implement effective internal controls that safeguard assets, prevent fraud, and strengthen governance
                    for long-term business stability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

     
      </>
  )
}
