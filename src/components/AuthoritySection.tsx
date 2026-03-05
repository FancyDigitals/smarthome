"use client"

import { motion } from "framer-motion"

export default function AuthoritySection() {
  return (
    <section className="relative py-28 bg-white text-[#0A1B3F]">

      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Trusted Infrastructure Partner
          </h2>
          <p className="mt-6 text-lg text-[#0A1B3F]/70 max-w-2xl mx-auto">
            We design, install and maintain intelligent systems for residential,
            commercial and multi-unit properties across Romania.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-16">

          <motion.div
            whileHover={{ y: -6 }}
            className="space-y-4"
          >
            <div className="w-14 h-1 bg-[#0A3994]" />
            <h3 className="text-xl font-semibold">
              Residential Projects
            </h3>
            <p className="text-[#0A1B3F]/70 leading-relaxed">
              Smart homes, villas, and apartments engineered for long-term
              comfort and security.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="space-y-4"
          >
            <div className="w-14 h-1 bg-[#0A3994]" />
            <h3 className="text-xl font-semibold">
              Commercial Installations
            </h3>
            <p className="text-[#0A1B3F]/70 leading-relaxed">
              Offices, retail spaces and mixed-use properties with structured
              network and automation systems.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="space-y-4"
          >
            <div className="w-14 h-1 bg-[#0A3994]" />
            <h3 className="text-xl font-semibold">
              Long-Term Support
            </h3>
            <p className="text-[#0A1B3F]/70 leading-relaxed">
              Maintenance, upgrades and monitoring to ensure system
              performance remains stable and secure.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  )
}