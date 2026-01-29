import Hero from "@/components/home_hero";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  const vendors = [
    {
      name: "Sonalika International",
      logo: "/vendors/sonalika.png",
      relation: "8 Years of Trust",
      sub: "Tier-1 Partner",
    },
    {
      name: "Preet Tractors",
      logo: "/vendors/preet-tactor-img.png",
      relation: "3 Years of Trust",
      sub: "Strategic Vendor",
    },
    {
      name: "Indo-Farm",
      logo: "/vendors/indo-farm.png",
      relation: "1 Year of Trust",
      sub: "Growing Partnership",
    },
  ];

  return (
    <main className="bg-white">

      {/* HERO */}
      <Hero />

      {/* STATS STRIP - Technical Dashboard Feel */}
      <section className="border-y border-slate-100 bg-slate-50/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200 border-x border-slate-200">
            {[
              { label: "Vendor Status", value: "Tier 1 OEM" },
              { label: "Daily Capacity", value: "1 Ton+" },
              { label: "Technology", value: "Robotic Welding" },
              { label: "R&D Facility", value: "In-House" },
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="px-4 py-10 md:py-14 text-center group hover:bg-white transition-colors duration-500 cursor-default">
                  <p className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight group-hover:scale-110 transition-transform duration-300">
                    {item.value}
                  </p>
                  <p className="mt-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-800 transition-colors">
                    {item.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

    
      <section className="relative py-32 bg-gradient-to-b from-white via-slate-50/40 to-white">

        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-xs font-semibold tracking-[0.32em] uppercase text-slate-400 mb-4">
                Trusted Tier-1 Vendor
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Long-Term OEM Partnerships
              </h2>

              <p className="mt-4 text-slate-500 max-w-xl mx-auto leading-relaxed">
                Trusted by leading OEMs for consistency, safety-critical precision,
                and long-term manufacturing reliability.
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {vendors.map((vendor, index) => (
              <ScrollReveal key={vendor.name} delay={index * 0.12}>
                <div
                  className="relative rounded-3xl bg-white p-10
                       border border-slate-200
                       shadow-[0_8px_24px_-8px_rgba(0,0,0,0.08)]
                       hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.18)]
                       transition-all duration-700 ease-out"
                >

              
                  <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/60" />

                  {/* Logo */}
                  <div className="relative h-20 flex items-center justify-center mb-10">
                    <Image
                      src={vendor.logo}
                      alt={vendor.name}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>

                  {/* Divider */}
                  <div className="h-px w-full bg-slate-100 mb-6" />

                  {/* Info */}
                  <div className="text-center">
                    <p className="text-lg font-semibold text-slate-900">
                      {vendor.relation}
                    </p>

                    <p className="mt-2 text-[11px] uppercase tracking-widest text-slate-500">
                      {vendor.sub}
                    </p>
                  </div>

                  {/* Accent Bar */}
                  <div className="absolute bottom-0 left-0 w-full h-1 rounded-b-3xl bg-slate-200/60" />
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>



      {/* WHO WE ARE - Clean Layout */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <ScrollReveal>
            <div>
              <div className="inline-block mb-4 px-3 py-1 bg-blue-50 text-blue-900 rounded-full text-xs font-bold tracking-wide uppercase">
                About Us
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                Engineering Excellence <br /> <span className="text-slate-400">in Mohali, Punjab.</span>
              </h2>
              <p className="mt-6 text-slate-600 text-lg leading-relaxed max-w-lg">
                H.S. Industries is a dynamic manufacturing partner specializing
                in high-safety and critical engineering components. We combine legacy craftsmanship with modern precision.
              </p>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="group inline-flex items-center text-slate-900 font-semibold border-b-2 border-slate-900 pb-1 hover:text-blue-700 hover:border-blue-700 transition-all duration-300"
                >
                  Read Our Story
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl shadow-slate-200">
              <Image
                src="/hero/sheet-metal.jpg"
                alt="Manufacturing Facility"
                fill
                className="object-cover hover:scale-105 transition-transform duration-1000 ease-out"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-slate-900/10 mix-blend-multiply" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CAPABILITIES - Dark Mode Contrast */}
      <section className="bg-slate-900 py-24 md:py-32 text-white overflow-hidden relative">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8 border-b border-slate-800 pb-12">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Production Capabilities
                </h2>
                <p className="mt-4 text-slate-400 text-lg leading-relaxed">
                  Our diverse manufacturing portfolio allows us to handle
                  everything from heavy fabrication to micro-precision components.
                </p>
              </div>

              <Link
                href="/products"
                className="px-8 py-3 bg-white text-slate-900 text-sm font-bold rounded-lg shadow-lg shadow-slate-900/50 hover:bg-blue-50 transition-all active:scale-95"
              >
                View Product Gallery
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Fabricated Components",
                icon: "🏗️",
                desc: "Heavy-duty structural fabrication for automotive and industrial frameworks.",
              },
              {
                title: "Sheet Metal Parts",
                icon: "⚙️",
                desc: "High-volume stamping and precision sheet metal forming (200 Ton+).",
              },
              {
                title: "Precision Components",
                icon: "🎯",
                desc: "Micron-level CNC and VMC machined components for critical use.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="h-full p-8 bg-slate-800/40 border border-slate-700/50 rounded-xl hover:bg-slate-800 hover:border-slate-600 transition-all duration-300 group">
                  <div className="text-4xl mb-6 bg-slate-900 w-16 h-16 flex items-center justify-center rounded-lg group-hover:scale-110 transition-transform">{item.icon}</div>
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors">{item.title}</h3>
                  <p className="mt-3 text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MACHINERY - Technical Spec Cards */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Infrastructure & Machinery
            </h2>
            <p className="text-slate-500">State-of-the-art equipment powering our production.</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "ABB Robotic Welding", desc: "Automated Precision" },
            { name: "200 Ton Power Press", desc: "Heavy Stamping" },
            { name: "VMC & CNC Units", desc: "Complex Machining" },
            { name: "Hydraulic Presses", desc: "Up to 250 Ton" },
          ].map((machine, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <div className="group bg-white p-8 border border-slate-100 rounded-xl shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 relative overflow-hidden">
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-slate-100 group-hover:bg-blue-600 transition-colors duration-300" />

                <div className="mb-4">
                  {/* Placeholder Icon for Machinery */}
                  <div className="w-10 h-10 rounded bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                  </div>
                </div>

                <h4 className="font-bold text-lg text-slate-900 group-hover:text-blue-900 transition-colors">{machine.name}</h4>
                <p className="text-slate-500 text-sm mt-2">{machine.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

    </main>
  );
}