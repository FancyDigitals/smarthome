import Header from "@/components/Header"
import Hero from "@/components/Hero"
import ValueSection from "@/components/ValueSection"
import ServicesSection from "@/components/ServicesSection"
import StatsSection from "@/components/StatsSection"
import ProjectsSection from "@/components/ProjectsSection"
import ControlCenterSection from "@/components/ControlCenterSection"
import AuthoritySection from "@/components/AuthoritySection"
import ArchitectureSection from "@/components/ArchitectureSection"
import TrustSection from "@/components/TrustSection"
import ProcessSection from "@/components/ProcessSection"
import TestimonialsSection from "@/components/TestimonialsSection"
import CTASection from "@/components/CTASection"
import ContactSection from "@/components/ContactSection"

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <ValueSection />
      <StatsSection />
      <ServicesSection />
      <ProjectsSection />
      <ControlCenterSection />
      <AuthoritySection />
      <ArchitectureSection />
      <TrustSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
    </>
  )
}