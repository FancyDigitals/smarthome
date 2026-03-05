"use client"

import { useEffect, useRef, useState } from "react"

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement | null>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true
          let start = 0
          const increment = target / (duration / 16)

          const counter = setInterval(() => {
            start += increment
            if (start >= target) {
              setCount(target)
              clearInterval(counter)
            } else {
              setCount(Math.floor(start))
            }
          }, 16)
        }
      },
      { threshold: 0.4 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => {
      if (ref.current) observer.unobserve(ref.current)
    }
  }, [target, duration])

  return { count, ref }
}

export default function StatsSection() {
  const installs = useCountUp(120)
  const clients = useCountUp(300)
  const uptime = useCountUp(99)
  const support = useCountUp(24)

  return (
    <section className="py-28 bg-white text-[#0A1B3F]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Results That Matter
            </h2>

            <p className="mt-6 text-[#0A1B3F]/60 max-w-md leading-relaxed">
              Real installations. Real reliability. Real security performance.
            </p>
          </div>

          {/* RIGHT SIDE STATS */}
          <div className="grid grid-cols-2 gap-x-16 gap-y-16">

            <Stat
              refProp={installs.ref}
              value={`${installs.count}+`}
              label="Installations Delivered"
            />

            <Stat
              refProp={clients.ref}
              value={`${clients.count}+`}
              label="Satisfied Clients"
            />

            <Stat
              refProp={uptime.ref}
              value={`${uptime.count}%`}
              label="System Uptime"
            />

            <Stat
              refProp={support.ref}
              value={`${support.count}/7`}
              label="Technical Support"
            />

          </div>

        </div>

      </div>
    </section>
  )
}

function Stat({ value, label, refProp }: any) {
  return (
    <div ref={refProp} className="relative">

      {/* Thin architectural line */}
      <div className="absolute -left-6 top-2 w-1 h-10 bg-[#0A3994]" />

      <div className="text-6xl font-semibold tracking-tight leading-none">
        {value}
      </div>

      <p className="mt-4 text-sm uppercase tracking-wider text-[#0A1B3F]/60">
        {label}
      </p>

    </div>
  )
}