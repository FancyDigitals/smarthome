"use client"

import Image from "next/image"
import Link from "next/link"

export default function Header() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-7xl px-6">
      <div className="flex items-center justify-between h-[88px] px-10 bg-white/95 backdrop-blur-md rounded-2xl border border-[#0A3994]/10 shadow-[0_10px_40px_rgba(0,0,0,0.08)]">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={420}
            height={120}
            priority
            className="h-[64px] w-auto"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-[#0A1B3F]/80">
          <Link href="#services" className="hover:text-[#0A3994] transition-colors">
            Services
          </Link>
          <Link href="#projects" className="hover:text-[#0A3994] transition-colors">
            Projects
          </Link>
          <Link href="#plans" className="hover:text-[#0A3994] transition-colors">
            Plans
          </Link>
          <Link href="#contact" className="hover:text-[#0A3994] transition-colors">
            Contact
          </Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-6">

          {/* Cart */}
          <button className="relative text-[#0A1B3F] hover:text-[#0A3994] transition">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.7 13.4a2 2 0 002 1.6h7.7a2 2 0 002-1.6L23 6H6" />
            </svg>

            <span className="absolute -top-2 -right-2 text-xs bg-[#0A3994] text-white w-5 h-5 flex items-center justify-center rounded-full">
              0
            </span>
          </button>

          {/* Get Started */}
          <Link
            href="#contact"
            className="px-7 py-3 rounded-full bg-[#0A3994] text-white text-sm font-semibold hover:opacity-90 transition"
          >
            Get Started
          </Link>

        </div>
      </div>
    </header>
  )
}