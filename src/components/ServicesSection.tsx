"use client"

import { motion } from "framer-motion"

const services = [
  {
    title: "Smart Surveillance",
    description:
      "AI-powered monitoring systems with real-time alerts and remote access.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    )
  },
  {
    title: "Access Control",
    description:
      "Biometric and smart lock integration for secure entry.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <rect x="3" y="11" width="18" height="10" rx="2"/>
        <path d="M7 11V7a5 5 0 0110 0v4"/>
      </svg>
    )
  },
  {
    title: "Home Automation",
    description:
      "Lighting, climate and appliance automation engineered for intelligent living.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2h-4v-6H9v6H5a2 2 0 01-2-2z"/>
      </svg>
    )
  },
  {
    title: "Network Infrastructure",
    description:
      "Enterprise-grade WiFi and structured cabling for stable connectivity.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M2 8a15 15 0 0120 0"/>
        <path d="M5 12a10 10 0 0114 0"/>
        <path d="M8 16a5 5 0 018 0"/>
        <circle cx="12" cy="20" r="1"/>
      </svg>
    )
  },
  {
    title: "Smart Lighting",
    description:
      "Energy-efficient lighting systems with full mobile control.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M9 18h6"/>
        <path d="M10 22h4"/>
        <path d="M12 2a7 7 0 00-4 12c1 1 1 2 1 3h6c0-1 0-2 1-3a7 7 0 00-4-12z"/>
      </svg>
    )
  },
  {
    title: "Integrated Security",
    description:
      "Complete alarm and intrusion systems with mobile monitoring.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M12 2l7 4v6c0 5-3 8-7 10-4-2-7-5-7-10V6l7-4z"/>
      </svg>
    )
  }
]

export default function ServicesSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#071B4A] via-[#0A3994] to-[#061430] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Intelligent Smart Solutions
          </h2>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
            Premium automation and security systems engineered for modern environments.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 transition-all duration-300 hover:border-[#0A3994] hover:shadow-[0_0_40px_rgba(10,57,148,0.4)]"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#0A3994]/20 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-[#0A3994]">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-white/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}