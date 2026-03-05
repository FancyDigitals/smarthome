"use client"

import { useEffect, useRef, useState } from "react"
import Container from "./Container"

export default function Hero() {
  const videos = [
    "/hero-video1.mp4",
    "/hero-video2.mp4",
    "/hero-video3.mp4",
  ]

  const [currentVideo, setCurrentVideo] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement) return

    const handleEnded = () => {
      setCurrentVideo((prev) => (prev + 1) % videos.length)
    }

    videoElement.addEventListener("ended", handleEnded)

    return () => {
      videoElement.removeEventListener("ended", handleEnded)
    }
  }, [videos.length])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load()
      videoRef.current.play()
    }
  }, [currentVideo])

  return (
    <section className="relative h-screen w-full overflow-hidden pt-[140px]">

      {/* VIDEO BACKGROUND */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        playsInline
      >
        <source src={videos[currentVideo]} type="video/mp4" />
      </video>

      {/* BRAND OVERLAY */}
      <div className="absolute inset-0 bg-[#0A3994]/75" />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center justify-center h-full text-center text-white">
        <Container>

          <h1 className="text-6xl md:text-7xl font-semibold leading-tight">
            Intelligent Living.
            <br />
            <span className="text-[#9CB0D5]">
              Smart Total Control.
            </span>
          </h1>

          <p className="mt-8 text-lg max-w-2xl mx-auto text-white/85">
            Advanced home automation designed for comfort,
            security, and complete control from one unified system.
          </p>

          <div className="mt-12 flex justify-center gap-6">
            <button className="rounded-full bg-white text-[#0A3994] px-10 py-4 text-sm font-semibold transition hover:opacity-90">
              Get Started
            </button>

            <button className="rounded-full border border-white/40 px-10 py-4 text-sm font-semibold transition hover:bg-white/10">
              View Solutions
            </button>
          </div>

        </Container>
      </div>

    </section>
  )
}