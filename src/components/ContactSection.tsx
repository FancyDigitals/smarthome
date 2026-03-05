"use client"

import Link from "next/link"

export default function ContactSection() {
  return (
    <section className="py-32 bg-white text-[#0A1B3F]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-20 items-start">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Contact Us
            </h2>

            <p className="mt-6 text-[#0A1B3F]/60 leading-relaxed">
              Get in touch with our team to discuss your smart home
              automation, surveillance or security requirements.
            </p>

            <div className="mt-10 space-y-6 text-[#0A1B3F]/70">

              <div>
                <div className="text-sm uppercase tracking-wider text-[#0A3994] font-semibold">
                  Phone
                </div>
                <div className="mt-2">
                  +40 XXX XXX XXX
                </div>
              </div>

              <div>
                <div className="text-sm uppercase tracking-wider text-[#0A3994] font-semibold">
                  Email
                </div>
                <div className="mt-2">
                  info@shebasmarthome.ro
                </div>
              </div>

              <div>
                <div className="text-sm uppercase tracking-wider text-[#0A3994] font-semibold">
                  Location
                </div>
                <div className="mt-2">
                  Bucharest, Romania
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT FORM */}
          <div className="bg-[#F9FBFF] p-10 rounded-2xl border border-[#0A3994]/10 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">

            <form className="space-y-6">

              <div>
                <label className="text-sm font-medium text-[#0A1B3F]/70">
                  Name
                </label>
                <input
                  type="text"
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-[#0A1B3F]/10 focus:outline-none focus:border-[#0A3994]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#0A1B3F]/70">
                  Email
                </label>
                <input
                  type="email"
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-[#0A1B3F]/10 focus:outline-none focus:border-[#0A3994]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#0A1B3F]/70">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-[#0A1B3F]/10 focus:outline-none focus:border-[#0A3994]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#0A3994] text-white font-semibold hover:opacity-90 transition"
              >
                Send Message
              </button>

            </form>

          </div>
          <p>Designed and Developed by <a href="https://www.fancydigitals.com.ng" target="_blank" rel="noopener noreferrer">Fancy Digitals</a></p>
        </div>

      </div>

    </section>
  )
}