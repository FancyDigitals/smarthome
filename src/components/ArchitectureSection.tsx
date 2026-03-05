"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function ArchitectureSection() {
  return (
    <section className="py-32 bg-[#F9FBFF] text-[#0A1B3F]">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Unified System Architecture
          </h2>
          <p className="mt-6 text-[#0A1B3F]/60 leading-relaxed">
            Surveillance, automation, access and networking —
            designed to operate as one intelligent infrastructure.
          </p>
        </div>

        {/* Visual Layout */}
        <div className="relative flex items-center justify-center">

          {/* Main Mockup */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <Image
              src="/system-mockup1.png"
              alt="System Overview"
              width={1000}
              height={700}
              className="rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.08)]"
              priority
            />
          </motion.div>

          {/* Floating Labels */}

          <div className="absolute left-0 top-1/4 hidden lg:block z-20">
            <LabelLeft text="Smart Surveillance Layer" />
          </div>

          <div className="absolute right-0 top-1/3 hidden lg:block z-20">
            <LabelRight text="Access Control Integration" />
          </div>

          <div className="absolute left-0 bottom-1/4 hidden lg:block z-20">
            <LabelLeft text="Climate & Lighting Automation" />
          </div>

          <div className="absolute right-0 bottom-1/4 hidden lg:block z-20">
            <LabelRight text="Structured Network Core" />
          </div>

        </div>

      </div>
    </section>
  )
}

/* ---------- Premium Labels ---------- */

function LabelLeft({ text }: { text: string }) {
  return (
    <div className="relative">

      {/* Connector Line */}
      <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-6 h-[1px] bg-[#0A3994]/60" />

      {/* Panel */}
      <div
        className="
        px-7 py-4
        bg-white/80 backdrop-blur-md
        border border-[#0A3994]/20
        rounded-xl
        shadow-[0_15px_35px_rgba(10,57,148,0.08)]
        text-sm font-semibold
        tracking-wide
        text-[#0A1B3F]
      "
      >
        {text}
      </div>
    </div>
  )
}

function LabelRight({ text }: { text: string }) {
  return (
    <div className="relative">

      {/* Panel */}
      <div
        className="
        px-7 py-4
        bg-white/80 backdrop-blur-md
        border border-[#0A3994]/20
        rounded-xl
        shadow-[0_15px_35px_rgba(10,57,148,0.08)]
        text-sm font-semibold
        tracking-wide
        text-[#0A1B3F]
      "
      >
        {text}
      </div>

      {/* Connector Line */}
      <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-6 h-[1px] bg-[#0A3994]/60" />
    </div>
  )
}