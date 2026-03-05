"use client"

import Image from "next/image"

export default function ProcessSection() {
  return (
    <section className="py-32 bg-[#F9FBFF] text-[#0A1B3F]">

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-2xl mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            How We Deliver
          </h2>
          <p className="mt-6 text-[#0A1B3F]/60 leading-relaxed">
            From consultation to deployment, every system is designed,
            installed and optimized with precision.
          </p>
        </div>

        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#0A3994]/20 -translate-x-1/2 hidden md:block" />

          <Step
            number="01"
            title="Consultation & Assessment"
            description="We analyze your property, infrastructure and security requirements."
            image="/process1.jpg"
            align="left"
          />

          <Step
            number="02"
            title="System Design"
            description="Custom architecture tailored for performance, scalability and reliability."
            image="/process2.jpg"
            align="right"
          />

          <Step
            number="03"
            title="Installation & Integration"
            description="Structured cabling, device mounting and seamless system integration."
            image="/process3.jpg"
            align="left"
          />

          <Step
            number="04"
            title="Testing & Optimization"
            description="Performance calibration and user training to ensure complete control."
            image="/process4.jpg"
            align="right"
          />

        </div>

      </div>
    </section>
  )
}

function Step({
  number,
  title,
  description,
  image,
  align
}: {
  number: string
  title: string
  description: string
  image: string
  align: "left" | "right"
}) {
  const isLeft = align === "left"

  return (
    <div className="relative mb-28">

      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        {isLeft ? (
          <>
            <ProcessImage src={image} />
            <ProcessContent number={number} title={title} description={description} />
          </>
        ) : (
          <>
            <ProcessContent number={number} title={title} description={description} />
            <ProcessImage src={image} />
          </>
        )}

      </div>

    </div>
  )
}

function ProcessImage({ src }: { src: string }) {
  return (
    <div className="relative">

      {/* Blue Glow Layer */}
      <div className="absolute inset-0 rounded-xl bg-[#0A3994]/20 blur-2xl scale-70 translate-y-6" />

      {/* Image Container */}
      <div className="relative h-[320px] overflow-hidden rounded-xl shadow-[0_30px_80px_rgba(10,57,148,0.25)]">
        <Image
          src={src}
          alt="Process Step"
          fill
          className="object-cover"
        />
      </div>

    </div>
  )
}

function ProcessContent({
  number,
  title,
  description
}: {
  number: string
  title: string
  description: string
}) {
  return (
    <div className="relative">

      <div className="flex items-center mb-6">
        <div className="w-10 h-10 rounded-full bg-[#0A3994] text-white flex items-center justify-center text-sm font-semibold">
          {number}
        </div>
      </div>

      <h3 className="text-xl font-semibold mb-4">
        {title}
      </h3>

      <p className="text-[#0A1B3F]/60 leading-relaxed">
        {description}
      </p>

    </div>
  )
}