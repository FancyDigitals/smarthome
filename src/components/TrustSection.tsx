"use client"

import Image from "next/image"

export default function TrustSection() {
  return (
    <section className="py-32 bg-white text-[#0A1B3F]">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-2xl mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Built for Modern Spaces
          </h2>
          <p className="mt-6 text-[#0A1B3F]/60 leading-relaxed">
            Intelligent systems designed for residential,
            commercial and high-performance environments.
          </p>
        </div>

        {/* Layout */}
        <div className="grid md:grid-cols-3 gap-16">

          <Category
            image="/villa.jpg"
            title="Luxury Residences"
            description="Integrated automation and surveillance systems for private homes and villas."
          />

          <Category
            image="/office.jpg"
            title="Commercial Properties"
            description="Secure access, structured networks and monitored systems for offices and retail."
          />

          <Category
            image="/development.jpg"
            title="Real Estate Developments"
            description="Scalable smart infrastructure solutions for multi-unit and large-scale projects."
          />

        </div>

      </div>
    </section>
  )
}

function Category({
  image,
  title,
  description
}: {
  image: string
  title: string
  description: string
}) {
  return (
    <div className="group">

      <div className="relative h-[340px] overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="mt-8">
        <div className="w-10 h-[2px] bg-[#0A3994] mb-5" />

        <h3 className="text-xl font-semibold mb-3">
          {title}
        </h3>

        <p className="text-[#0A1B3F]/60 leading-relaxed">
          {description}
        </p>
      </div>

    </div>
  )
}