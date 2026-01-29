import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export default function AboutPage() {
    return (
        <main className="bg-white overflow-hidden">

            {/* 1. HERO SECTION */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto">
                <ScrollReveal>
                    <div className="max-w-4xl">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                            Engineering Excellence <br />
                            <span className="text-slate-400">is our foundation.</span>
                        </h1>
                        <p className="mt-8 text-xl text-slate-600 leading-relaxed max-w-2xl">
                            We don&apos;t just manufacture components; we build the backbone of safety-critical industries.
                            Driven by precision, powered by technology.
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            {/* 2. THE STORY */}
            <section className="border-t border-slate-100 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Text Side */}
                    <div>
                        <ScrollReveal>
                            <div className="inline-block px-3 py-1 mb-6 bg-white border border-slate-200 rounded-full shadow-sm">
                                <span className="text-xs font-bold text-slate-900 tracking-widest uppercase">
                                    Our Story
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                                A Dynamic Manufacturing <br /> Partner in Mohali.
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                                <p>
                                    H.S. Industries was formed with a singular objective: to supply quality-engineered products to the automotive sector.
                                    Headquartered in Mohali, Punjab, we have grown into a professionally managed firm specializing in complex machined fabrications.
                                </p>
                                <p>
                                    We are a young, dynamic company, but our roots are deep in engineering fundamentals. By adopting the latest technological advancements,
                                    we ensure that every sheet metal part and precision component we ship meets the rigorous demands of Tier-1 OEMs.
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-slate-200 pt-8">
                                <div>
                                    <p className="text-3xl font-bold text-slate-900">10+</p>
                                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mt-1">Years Experience</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-slate-900">Tier-1</p>
                                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mt-1">OEM Supplier</p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Image Side */}
                    <div className="relative">
                        <ScrollReveal delay={0.3}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4 translate-y-8">
                                    <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-lg">
                                        <Image src="/hero/cnc.jpg" alt="CNC Machine" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                                    </div>
                                    <div className="p-6 bg-slate-900 rounded-2xl text-white shadow-lg">
                                        <p className="font-bold text-2xl">100%</p>
                                        <p className="text-sm text-slate-400 mt-1">In-House R&D</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-lg">
                                        <p className="font-bold text-2xl">ISO</p>
                                        <p className="text-sm text-slate-500 mt-1">9001:2015 Standards</p>
                                    </div>
                                    <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-lg">
                                        <Image src="/hero/manufacturing.jpg" alt="Factory Floor" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                </div>
            </section>

            {/* 3. FOUNDER'S MESSAGE */}
            <section className="bg-slate-900 py-24 md:py-32 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <ScrollReveal>
                        <div className="max-w-3xl">
                            <h2 className="text-white text-3xl md:text-5xl font-bold leading-tight">
                                &quot;Our endeavour has always been to satisfy and sustain our customers, looking beyond the present to build long-term partnerships.&quot;
                            </h2>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="mt-12 flex items-center gap-6">
                            <div className="h-16 w-16 bg-slate-800 rounded-full flex items-center justify-center text-2xl border border-slate-700">
                                👨‍💼
                            </div>
                            <div>
                                <p className="text-white font-bold text-lg">Mr. Manpreet Singh</p>
                                <p className="text-slate-400 text-sm">Proprietor, B.Tech Mechanical</p>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* 4. WHAT WE DO */}
            <section className="py-24 md:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <ScrollReveal>
                        <div className="mb-16 md:flex justify-between items-end">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Manufacturing Capabilities</h2>
                                <p className="mt-4 text-slate-600 max-w-xl">
                                    We specialize in high-precision components tailored for the automotive and heavy engineering sectors.
                                </p>
                            </div>
                            <Link href="/products" className="hidden md:block text-slate-900 font-bold border-b-2 border-slate-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-all">
                                View Full Catalog →
                            </Link>
                        </div>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Sheet Metal Parts", desc: "Precision stamping & forming", icon: "⚙️" },
                            { title: "Fabricated Components", desc: "Structural automotive parts", icon: "🏗️" },
                            { title: "Precision Machining", desc: "Complex engineering assemblies", icon: "🎯" },
                            { title: "Dies & Fixtures", desc: "In-house tooling development", icon: "🛠️" },
                            { title: "Automobile Parts", desc: "Critical safety components", icon: "🚙" },
                            { title: "Robotic Welding", desc: "Automated joining processes", icon: "🤖" },
                        ].map((item, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div className="group p-8 border border-slate-100 rounded-xl hover:shadow-xl hover:border-slate-200 transition-all duration-300 bg-slate-50/30 hover:bg-white">
                                    <div className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-300">{item.icon}</div>
                                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{item.title}</h3>
                                    <p className="mt-2 text-slate-500 text-sm group-hover:text-slate-600">{item.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. QUALITY PROMISE */}
            <section className="border-t border-slate-100 bg-slate-50 py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                    <ScrollReveal>
                        <div className="relative h-[500px] w-full bg-white rounded-2xl shadow-2xl p-2 border border-slate-100 rotate-1 hover:rotate-0 transition-transform duration-700">
                            <div className="relative h-full w-full rounded-xl overflow-hidden bg-slate-200">
                                <Image src="/hero/sheet-metal.jpg" alt="Quality Inspection" fill className="object-cover" />
                                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-6 py-4 rounded-lg shadow-lg">
                                    <p className="font-bold text-slate-900 text-lg">Quality First</p>
                                    <p className="text-xs text-slate-600 uppercase tracking-wider">Strict Inspection</p>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div>
                            <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">Quality Assurance</span>
                            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
                                Quality is built into <br /> every process.
                            </h2>
                            <div className="mt-8 space-y-6 text-lg text-slate-600">
                                <p>
                                    We don&apos;t just inspect quality; we manufacture it. Our in-house testing unit is equipped with advanced tools to ensure strict compliance with international standards.
                                </p>
                                <ul className="space-y-4 mt-6">
                                    {[
                                        "Raw material sourced from authentic vendors",
                                        "Stringent quality inspection at every stage",
                                        "Continuous improvement of management systems"
                                    ].map((point, i) => (
                                        <li key={i} className="flex items-center gap-3 text-base font-medium text-slate-800">
                                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </ScrollReveal>

                </div>
            </section>

        </main>
    );
}