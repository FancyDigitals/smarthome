"use client"

import Image from "next/image"

const projects = [
  {
    title: "CCTV Installation",
    description:
      "Full exterior and interior surveillance system with structured cabling and secure remote access.",
    image: "/projects/project1.webp"
  },
  {
    title: "Smart Lighting System",
    description:
      "Scene-based lighting automation designed for comfort, efficiency and modern living.",
    image: "/projects/project2.webp"
  },
  {
    title: "Access Control Integration",
    description:
      "Gate control, smart locks and monitored entry systems integrated into one platform.",
    image: "/projects/project3.webp"
  }
]

export default function ProjectsSection() {
  return (
    <section className="py-28 bg-[#F8FAFC] text-[#0A1B3F]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Recent Installations
          </h2>
          <p className="mt-6 text-lg text-[#0A1B3F]/70 max-w-2xl mx-auto">
            Real-world smart infrastructure projects executed with precision and long-term reliability.
          </p>
        </div>

        {/* 2 Column Grid */}
        <div className="grid md:grid-cols-2 gap-16">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group"
            >
              {/* Image */}
              <div className="relative h-[380px] w-full rounded-3xl overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="mt-8">
                <div className="w-12 h-[2px] bg-[#0A3994] mb-6" />

                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-[#0A1B3F]/70 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}