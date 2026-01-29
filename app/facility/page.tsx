"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Hammer, Zap, Settings, ShieldCheck, Warehouse } from "lucide-react";

const heroImages = [
    "/products/factoryone.jpg",
    "/products/factorytwo.jpg",
    "/products/factory3.webp"
];

export default function FacilityPage() {

    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);
    return (
        <main className="bg-white selection:bg-blue-100 selection:text-blue-900">

            <section className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden bg-slate-900">

                {/* Background Carousel */}
                {heroImages.map((src, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImage ? "opacity-60" : "opacity-0"
                            }`}
                    >
                        <Image
                            src={src}
                            alt={`Facility View ${index + 1}`}
                            fill
                            className="object-cover"
                            priority={index === 0}
                        />
                    </div>
                ))}

                {/* Text Overlay */}
                <div className="relative z-10 text-center max-w-4xl px-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-bold text-white tracking-widest uppercase">
                            Mohali, Punjab, India
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight drop-shadow-lg">
                        State-of-the-Art <br /> Manufacturing Infrastructure
                    </h1>
                    <p className="mt-6 text-lg text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-md">
                        A spacious, well-organized facility equipped with semi-automated operations,
                        robotic welding cells, and heavy-duty press lines.
                    </p>

                    {/* Carousel Indicators */}
                    <div className="flex justify-center gap-3 mt-8">
                        {heroImages.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentImage(idx)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentImage ? "bg-white w-8" : "bg-white/40 w-2 hover:bg-white/80"
                                    }`}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 2. FACILITY OVERVIEW STATS */}
            <section className="py-12 border-b border-slate-200 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Total Capacity", value: "1 Ton / Day", icon: <Hammer className="w-5 h-5" /> },
                            { label: "Raw Material Hold", value: "30 Days", icon: <Warehouse className="w-5 h-5" /> },
                            { label: "Technology", value: "CNC & CAD", icon: <Settings className="w-5 h-5" /> },
                            { label: "Quality Lab", value: "In-House", icon: <ShieldCheck className="w-5 h-5" /> },
                        ].map((stat, i) => (
                            <div key={i} className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className="mb-3 text-blue-600 bg-blue-50 p-3 rounded-lg">{stat.icon}</div>
                                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. CORE MACHINERY INVENTORY */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="mb-16 md:flex justify-between items-end">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900">Machinery Inventory</h2>
                        <p className="mt-2 text-slate-500">Comprehensive list of installed capacity and equipment.</p>
                    </div>
                    <div className="hidden md:block text-xs font-mono text-slate-400 bg-slate-100 px-3 py-1 rounded">
                        AUDIT VERIFIED: 2026
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">

                    {/* CATEGORY 1: PRESS SHOP (Brochure: 141-175) */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                        <div className="px-8 py-6 border-b border-slate-200 bg-white flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                                <Hammer className="w-5 h-5 text-blue-600" /> Press Shop
                            </h3>
                            <span className="text-xs font-bold bg-slate-900 text-white px-2 py-1 rounded">HEAVY DUTY</span>
                        </div>
                        <div className="p-0">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-400 uppercase bg-slate-100/50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Machine</th>
                                        <th className="px-6 py-3 font-medium">Make</th>
                                        <th className="px-6 py-3 font-medium text-right">Capacity</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">Power Press (PP-1)</td>
                                        <td className="px-6 py-4 text-slate-500">Supreme</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">200 Ton</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">Power Press (PP-2, PP-3)</td>
                                        <td className="px-6 py-4 text-slate-500">Supreme</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">100 Ton</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">Hydraulic Press (HP-1)</td>
                                        <td className="px-6 py-4 text-slate-500">Kwality</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">250 Ton</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">Hydraulic Press (HP-2, HP-3)</td>
                                        <td className="px-6 py-4 text-slate-500">Kwality</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">100 Ton</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* CATEGORY 2: WELDING SHOP (Brochure: 176-241) */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                        <div className="px-8 py-6 border-b border-slate-200 bg-white flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                                <Zap className="w-5 h-5 text-yellow-500" /> Welding Shop
                            </h3>
                            <span className="text-xs font-bold bg-blue-600 text-white px-2 py-1 rounded">ROBOTIC</span>
                        </div>
                        <div className="p-0">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-400 uppercase bg-slate-100/50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Machine</th>
                                        <th className="px-6 py-3 font-medium">Make</th>
                                        <th className="px-6 py-3 font-medium text-right">Spec</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    <tr className="bg-blue-50/50 hover:bg-blue-100/50 transition-colors border-l-4 border-l-blue-600">
                                        <td className="px-6 py-4 font-bold text-slate-900">Robotic Welding Arm</td>
                                        <td className="px-6 py-4 text-slate-500">ABB</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">Automated</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">MIG Welding Stations (x16)</td>
                                        <td className="px-6 py-4 text-slate-500">Gaidu</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">250 Amp</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">TIG Welding Stations (x2)</td>
                                        <td className="px-6 py-4 text-slate-500">Gaidu</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">250 Amp</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* CATEGORY 3: MACHINING & DRILL (Brochure: 242-275) */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                        <div className="px-8 py-6 border-b border-slate-200 bg-white flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                                <Settings className="w-5 h-5 text-slate-600" /> Machining & Drill
                            </h3>
                        </div>
                        <div className="p-0">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-400 uppercase bg-slate-100/50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Machine</th>
                                        <th className="px-6 py-3 font-medium">Make</th>
                                        <th className="px-6 py-3 font-medium text-right">Capacity</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">VMC Unit</td>
                                        <td className="px-6 py-4 text-slate-500">Batliboi</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">1000x500</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">CNC Machine</td>
                                        <td className="px-6 py-4 text-slate-500">Jaewoo</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">200 mm</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">Drill Machines (x4)</td>
                                        <td className="px-6 py-4 text-slate-500">Kwality</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">Up to 40mm</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* CATEGORY 4: FINISHING & SPECIAL (Brochure: 252-302) */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                        <div className="px-8 py-6 border-b border-slate-200 bg-white flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-green-600" /> Finishing & Special
                            </h3>
                        </div>
                        <div className="p-0">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-400 uppercase bg-slate-100/50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Machine</th>
                                        <th className="px-6 py-3 font-medium">Make</th>
                                        <th className="px-6 py-3 font-medium text-right">Function</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">Plasma Cutter</td>
                                        <td className="px-6 py-4 text-slate-500">-</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">Cutting (3-20mm)</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">Shot Blasting (x2)</td>
                                        <td className="px-6 py-4 text-slate-500">J.S.P</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">Surface Finish</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-blue-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">SPM Machines (x2)</td>
                                        <td className="px-6 py-4 text-slate-500">Mk Machines</td>
                                        <td className="px-6 py-4 text-slate-900 font-mono font-bold text-right">Special Purpose</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </section>

            {/* 4. WORKFLOW VISUAL */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold">Manufacturing Process Flow</h2>
                        <p className="mt-4 text-slate-400">Our streamlined process ensures speed without compromising quality.</p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-700 -translate-y-1/2 z-0" />

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 relative z-10">
                            {[
                                { title: "Procurement", sub: "Raw Material", icon: "1" },
                                { title: "Fabrication", sub: "Stamping / Cutting", icon: "2" },
                                { title: "Assembly", sub: "Welding / Joining", icon: "3" },
                                { title: "Quality Check", sub: "Testing Unit", icon: "4" },
                                { title: "Dispatch", sub: "Just-In-Time", icon: "5" },
                            ].map((step, i) => (
                                <div key={i} className="flex flex-col items-center text-center group">
                                    <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-300 shadow-xl">
                                        {step.icon}
                                    </div>
                                    <h4 className="font-bold text-lg">{step.title}</h4>
                                    <p className="text-sm text-slate-400 mt-1">{step.sub}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}