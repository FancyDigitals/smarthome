"use client"

export default function TestimonialsSection() {
  return (
    <section className="py-32 bg-[#0A3994] text-white relative overflow-hidden">

      {/* Subtle Depth Layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_50%)]" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">

        {/* Large Quote Mark */}
        <div className="text-[120px] leading-none text-white/10 font-serif select-none">
          “
        </div>

        <p className="text-2xl md:text-3xl font-medium leading-relaxed -mt-10">
          Sheba transformed our entire property into a fully
          automated environment. The integration was seamless,
          and the system performance has been flawless.
        </p>

        <div className="mt-14">
          <div className="font-semibold text-xl text-white">
            Andrei Popescu
          </div>
          <div className="text-[#9CB0D5] text-sm mt-2 tracking-wide">
            Property Developer, Bucharest
          </div>
        </div>

      </div>

    </section>
  )
}