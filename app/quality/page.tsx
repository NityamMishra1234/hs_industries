"use client";

import Image from "next/image";
import { CheckCircle, Microscope, FileCheck, RefreshCw, Shield, Layers } from "lucide-react";

export default function QualityPage() {
    return (
        <main className="bg-white selection:bg-blue-100 selection:text-blue-900">

            {/* 1. HERO: Clinical & Precise */}
            <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center overflow-hidden bg-slate-900">
                {/* Background Image - Clean Lab/Inspection */}
                <div className="absolute inset-0 z-0 opacity-40">
                    <Image
                        src="/products/quality.jpg"
                        alt="Quality Inspection Lab"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Content */}
                <div className="relative z-10 text-center max-w-3xl px-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-400/30 bg-blue-900/30 backdrop-blur-md mb-6">
                        <Shield className="w-4 h-4 text-blue-400" />
                        <span className="text-xs font-bold text-blue-100 tracking-widest uppercase">
                            Zero Defect Policy
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                        Quality is not checked.<br /> It is manufactured.
                    </h1>
                    <p className="mt-6 text-lg text-slate-300 leading-relaxed">
                        We follow strict international quality standards at every stage—from raw material procurement to final Pre-Delivery Inspection (PDI).
                    </p>
                </div>
            </section>

            {/* 2. THE POLICY (Brochure Data) */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">
                            Our Commitment to <br /> <span className="text-blue-600">Total Quality Management</span>
                        </h2>
                        <div className="space-y-6 text-slate-600 leading-relaxed">
                            <p>
                                At H.S. Industries, quality is the foundation of our manufacturing philosophy.
                                Our in-house quality testing unit is outfitted with advanced testing tools to ensure stringent compliance.
                            </p>
                            <p>
                                We source raw materials only from authentic, verified vendors and maintain a dedicated team of Quality Inspectors and PDI experts to guarantee durability and precision.
                            </p>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex gap-4 mt-10">
                            <div className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-center min-w-[120px]">
                                <p className="text-2xl font-bold text-slate-900">100%</p>
                                <p className="text-[10px] uppercase font-bold text-slate-400">Traceability</p>
                            </div>
                            <div className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-center min-w-[120px]">
                                <p className="text-2xl font-bold text-slate-900">ISO</p>
                                <p className="text-[10px] uppercase font-bold text-slate-400">Compliant</p>
                            </div>
                        </div>
                    </div>

                    {/* Visual: The "System" */}
                    <div className="relative h-96 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200">
                        <Image
                            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80"
                            alt="Digital Micrometer Measurement"
                            fill
                            className="object-cover"
                        />
                        {/* Floating Caption */}
                        <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-xl border border-white/50 shadow-lg">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Precision Verified</p>
                                    <p className="text-xs text-slate-500">Micron-level tolerances maintained.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. THE 4-STAGE QUALITY PROCESS */}
            <section className="bg-slate-900 text-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold">The Inspection Cycle</h2>
                        <p className="mt-4 text-slate-400">Rigorous checks at every milestone of production.</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8 relative">
                        {/* Connector Line */}
                        <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-slate-700 z-0" />

                        {[
                            {
                                step: "01",
                                title: "Input Control",
                                desc: "Strict raw material testing (MS Sheets/Flats) from verified vendors.",
                                icon: <Layers className="w-6 h-6" />
                            },
                            {
                                step: "02",
                                title: "In-Process",
                                desc: "Hourly line inspections during stamping, welding, and machining.",
                                icon: <RefreshCw className="w-6 h-6" />
                            },
                            {
                                step: "03",
                                title: "Lab Testing",
                                desc: "Advanced cleanliness testing using Milli Pore units.",
                                icon: <Microscope className="w-6 h-6" />
                            },
                            {
                                step: "04",
                                title: "Final PDI",
                                desc: "Pre-Delivery Inspection (PDI) by dedicated inspectors before dispatch.",
                                icon: <FileCheck className="w-6 h-6" />
                            },
                        ].map((item, i) => (
                            <div key={i} className="relative z-10 bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500 transition-colors group">
                                <div className="w-12 h-12 bg-slate-900 rounded-full border border-slate-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors text-white">
                                    {item.icon}
                                </div>
                                <span className="absolute top-8 right-8 text-4xl font-bold text-slate-700 opacity-50 group-hover:opacity-20 transition-opacity">
                                    {item.step}
                                </span>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. LAB EQUIPMENT AUDIT */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="bg-blue-50 rounded-3xl p-8 md:p-12 border border-blue-100 flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">
                            Lab Infrastructure
                        </h3>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            We continuously upgrade our testing facility to meet OEM demands.
                            Our lab is equipped with specialized instruments for cleanliness and dimensional accuracy.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { name: "Milli Pore Testing Unit", make: "Aczet", spec: "Cleanliness Test" }, // 
                                { name: "Digital Vernier Calipers", make: "Mitutoyo", spec: "0-300mm" },
                                { name: "Height Gauges", make: "Standard", spec: "Precision" },
                                { name: "Hardness Tester", make: "Standard", spec: "Rockwell" },
                            ].map((tool, i) => (
                                <div key={i} className="bg-white p-4 rounded-xl border border-blue-100 flex items-start gap-4">
                                    <div className="mt-1 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                                    <div>
                                        <p className="font-bold text-slate-900 text-sm">{tool.name}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">{tool.make} • {tool.spec}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="w-full md:w-1/3">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 text-center">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Quality Head</p>
                            <div className="w-20 h-20 bg-slate-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">👨‍🔬</div>
                            <p className="text-lg font-bold text-slate-900">Mr. Sanjay Kumar</p>
                            <p className="text-sm text-slate-500">Leading our QA Division</p>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}