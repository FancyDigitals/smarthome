"use client"

import Link from "next/link"

export default function CTASection() {
  return (
    <section className="py-36 bg-white text-[#0A1B3F]">

      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* Divider */}
        <div className="w-16 h-[2px] bg-[#0A3994] mx-auto mb-12" />

        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
          Ready to Upgrade Your Environment?
        </h2>

        <p className="mt-8 text-lg text-[#0A1B3F]/60 max-w-2xl mx-auto leading-relaxed">
          Let’s design a fully integrated smart system tailored
          specifically to your property and performance goals.
        </p>

        <div className="mt-14 flex flex-col sm:flex-row justify-center gap-6">

          <Link
            href="#contact"
            className="px-10 py-4 rounded-full bg-[#0A3994] text-white font-semibold text-sm hover:opacity-90 transition"
          >
            Request Consultation
          </Link>

          <Link
            href="#services"
            className="px-10 py-4 rounded-full border border-[#0A3994] text-[#0A3994] font-semibold text-sm hover:bg-[#0A3994] hover:text-white transition"
          >
            Explore Solutions
          </Link>

        </div>

      </div>

    </section>
  )
}