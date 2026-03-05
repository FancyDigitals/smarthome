"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function ControlCenterSection() {
  return (
    <section className="relative py-32 bg-[#F4F7FB] overflow-hidden">

      {/* Subtle background wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#EEF2FA] to-[#E6ECF8]" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-sm font-semibold tracking-wider text-[#0A3994] uppercase">
            Control Center
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-semibold tracking-tight text-[#0A1B3F] leading-tight">
            Live Control Intelligence
          </h2>

          <p className="mt-8 text-lg text-[#0A1B3F]/70 leading-relaxed">
            Every device. Every signal. Every automation — unified
            into one intelligent control environment built for clarity,
            speed, and absolute reliability.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* LEFT FEATURES */}
          <div className="space-y-10">

            <div>
              <div className="w-12 h-[2px] bg-[#0A3994] mb-6" />
              <h3 className="text-xl font-semibold text-[#0A1B3F] mb-3">
                Security Status
              </h3>
              <p className="text-[#0A1B3F]/70 leading-relaxed">
                Real-time monitoring with perimeter awareness,
                motion analytics, and encrypted remote access.
              </p>
            </div>

            <div>
              <div className="w-12 h-[2px] bg-[#0A3994] mb-6" />
              <h3 className="text-xl font-semibold text-[#0A1B3F] mb-3">
                Climate Optimization
              </h3>
              <p className="text-[#0A1B3F]/70 leading-relaxed">
                Intelligent temperature balancing and energy-saving
                automation across rooms and zones.
              </p>
            </div>

            <div>
              <div className="w-12 h-[2px] bg-[#0A3994] mb-6" />
              <h3 className="text-xl font-semibold text-[#0A1B3F] mb-3">
                Network Integrity
              </h3>
              <p className="text-[#0A1B3F]/70 leading-relaxed">
                Structured infrastructure ensuring zero packet loss,
                stable connectivity, and secure data flow.
              </p>
            </div>

          </div>

          {/* RIGHT MOCKUP */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.08)]">

              {/* Replace with your mockup */}
              <Image
                src="/control-mockup.png"
                alt="Control Center Mockup"
                width={900}
                height={700}
                className="w-full h-auto"
                priority
              />

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}