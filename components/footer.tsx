import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-[#D6D6FF] border-t border-[#C2C2FF] mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-slate-800 mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
              OIM Consulting
            </h2>
            <p className="text-slate-600 text-sm mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Empowering businesses with strategic insights, reliable accounting, and advisory excellence.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" aria-label="Facebook" className="text-[#003D3D] hover:text-teal-700 transition">
                <FaFacebookF size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="text-[#003D3D] hover:text-teal-700 transition">
                <FaTwitter size={20} />
              </a>
              <a 
                href="https://linkedin.com/company/oim-consulting-accounting-bookkeeping-tax-audit-business-consulting" 
                aria-label="LinkedIn" 
                className="text-[#003D3D] hover:text-teal-700 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="text-[#003D3D] hover:text-teal-700 transition">
                <FaInstagram size={20} />
              </a>
              <a 
                href="https://wa.me/2348136619261" 
                aria-label="WhatsApp" 
                className="text-[#003D3D] hover:text-teal-700 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div className="text-center md:text-left">
            <h3 className="text-base font-semibold text-slate-800 mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
              Contact Information
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <FaPhone className="text-[#003D3D]" size={14} />
                <a 
                  href="tel:+2348136619261" 
                  className="text-[#003D3D] hover:underline transition"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  08136619261
                </a>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <FaEnvelope className="text-[#003D3D]" size={14} />
                <a 
                  href="mailto:oimconsultingservices@gmail.com" 
                  className="text-[#003D3D] hover:underline transition"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  oimconsultingservices@gmail.com
                </a>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <FaMapMarkerAlt className="text-[#003D3D]" size={14} />
                <span 
                  className="text-[#003D3D]"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Eti Osa, Victoria Island, Lagos
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-right">
            <h3 className="text-base font-semibold text-slate-800 mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-[#003D3D] hover:underline transition" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#003D3D] hover:underline transition" style={{ fontFamily: "Poppins, sans-serif" }}>
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="text-[#003D3D] hover:underline transition" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-[#003D3D] hover:underline transition" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Pricing
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#003D3D] hover:underline transition" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="border-t text-slate-800 border-[#C2C2FF] py-4 text-center text-xs" style={{ fontFamily: "Poppins, sans-serif" }}>
        &copy; {new Date().getFullYear()} OIM Consulting. All rights reserved.
      </div>
    </footer>
  )
}