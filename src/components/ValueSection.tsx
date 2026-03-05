import Container from "./Container"

export default function ValueSection() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-white to-[#F4F7FD]">
      <Container>

        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl font-semibold text-[#0A3994] tracking-tight">
            Built for intelligent living.
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            A refined smart infrastructure designed with precision,
            security and seamless integration at its core.
          </p>
        </div>

        {/* PREMIUM GRID */}
        <div className="mt-20 grid grid-cols-3 gap-12">

          {/* CARD 1 */}
          <div className="group bg-white rounded-3xl p-12 border border-[#0A3994]/10 shadow-[0_20px_60px_rgba(10,57,148,0.06)] transition duration-300 hover:shadow-[0_30px_80px_rgba(10,57,148,0.12)]">

            <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-[#0A3994]/10 text-[#0A3994] mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
              </svg>
            </div>

            <h3 className="text-2xl font-semibold text-[#0A3994]">
              Engineered Precision
            </h3>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Every system is carefully designed and configured
              to match your architecture and lifestyle.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="group bg-white rounded-3xl p-12 border border-[#0A3994]/10 shadow-[0_20px_60px_rgba(10,57,148,0.06)] transition duration-300 hover:shadow-[0_30px_80px_rgba(10,57,148,0.12)]">

            <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-[#0A3994]/10 text-[#0A3994] mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0-3.314 2.239-6 5-6s5 2.686 5 6-2.239 6-5 6-5-2.686-5-6zM12 11V7m0 4v10m0 0H7m5 0h5" />
              </svg>
            </div>

            <h3 className="text-2xl font-semibold text-[#0A3994]">
              Secure Infrastructure
            </h3>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Advanced protection protocols, encrypted systems
              and reliable monitoring for complete peace of mind.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="group bg-white rounded-3xl p-12 border border-[#0A3994]/10 shadow-[0_20px_60px_rgba(10,57,148,0.06)] transition duration-300 hover:shadow-[0_30px_80px_rgba(10,57,148,0.12)]">

            <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-[#0A3994]/10 text-[#0A3994] mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h5l5 5v9a2 2 0 01-2 2z" />
              </svg>
            </div>

            <h3 className="text-2xl font-semibold text-[#0A3994]">
              Seamless Integration
            </h3>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Lighting, security, climate and access unified
              into one intelligent control platform.
            </p>
          </div>

        </div>

      </Container>
    </section>
  )
}