"use client";

import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from "lucide-react";
import { useState } from "react";
export default function ContactPage() {

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;
        setLoading(true);

        const formData = new FormData(form);

        const payload = {
            name: formData.get("name"),
            company: formData.get("company"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            message: formData.get("message"),
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                alert("Failed to send message. Please try again.");
            } else {
                alert("Message sent successfully. We’ll contact you soon.");
                form.reset(); // ✅ SAFE
            }
        } catch (error) {
            console.error("Error sending email:", error);
            alert("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <main className="bg-white selection:bg-blue-100 selection:text-blue-900">

            {/* 1. HERO SECTION: Clean & Inviting */}
            <section className="relative pt-12 pb-20 px-6 max-w-7xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-100 bg-blue-50 mb-6">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    <span className="text-xs font-bold text-blue-900 tracking-widest uppercase">
                        Open for New Projects
                    </span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-tight">
                    Let&apos;s Engineering <br /> <span className="text-slate-400">The Future.</span>
                </h1>
                <p className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                    Whether you need a quote for a 200-ton press component or a custom robotic welding solution, our engineering team is ready to assist.
                </p>
            </section>

            <section className="max-w-7xl mx-auto px-6 pb-24">
                <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

                    <div className="lg:col-span-1 space-y-6">

                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Headquarters</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm text-blue-600">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-slate-900 font-bold">Mohali, Punjab</p>
                                        <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                                            Plot No. XX, Industrial Area,<br /> Phase X, Mohali, India
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm text-blue-600">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-slate-900 font-bold">General Line</p>
                                        <p className="text-slate-500 text-sm mt-1">
                                            +91 9XXXXXXXXX
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm text-blue-600">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-slate-900 font-bold">Email Us</p>
                                        <p className="text-slate-500 text-sm mt-1">
                                            info@hsindustries.com
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-900 p-8 rounded-2xl text-white shadow-xl shadow-slate-200">
                            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">Direct Line</h3>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-xl">
                                    👨‍💼
                                </div>
                                <div>
                                    <p className="font-bold text-lg">Mr. Manpreet Singh</p>
                                    <p className="text-slate-400 text-xs uppercase tracking-wider">Proprietor</p>
                                </div>
                            </div>
                            <div className="mt-6 pt-6 border-t border-slate-800">
                                <p className="text-slate-400 text-sm italic">
                                    &quot;I personally oversee all Tier-1 OEM partnerships to ensure absolute precision.&quot;
                                </p>
                            </div>
                        </div>

                    </div>

                    <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 md:p-12 shadow-sm hover:shadow-md transition-shadow">
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-slate-900">Send an Inquiry</h2>
                            <p className="text-slate-500 mt-2">Guaranteed response within 24 hours for RFQs.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        Full Name
                                    </label>
                                    <input
                                        name="name"
                                        required
                                        placeholder="John Doe"
                                        className="w-full text-gray-700 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500/20"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        Company Name
                                    </label>
                                    <input
                                        name="company"
                                        placeholder="Tech Corp Ltd."
                                        className="w-full bg-slate-50  text-gray-700 border border-slate-200 rounded-lg px-4 py-3"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        Email Address
                                    </label>
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="john@company.com"
                                        className="w-full  text-gray-700 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        Phone Number
                                    </label>
                                    <input
                                        name="phone"
                                        required
                                        placeholder="+91 9XXXXXXXXX"
                                        className="w-full  text-gray-700 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                    Project Details
                                </label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    placeholder="Tell us about your requirements..."
                                    className="w-full  text-gray-700 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 resize-none"
                                />
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="group px-8 py-4 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-blue-600 transition-all flex items-center gap-2"
                                >
                                    {loading ? "Sending..." : "Send Message"}
                                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </section>
            <section className="relative h-[500px] w-full bg-slate-100">

                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.334796792468!2d76.6917!3d30.7046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fee9d9b000001%3A0x0!2sMohali%2C%20Punjab!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(100%) invert(0%)" }}

                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                ></iframe>

                {/* Floating Map Card */}
                <div className="absolute bottom-10 left-6 md:left-10 bg-white p-6 rounded-xl shadow-2xl border border-slate-100 max-w-xs">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                            <Clock className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-bold text-slate-900 text-sm">Operating Hours</p>
                            <p className="text-xs text-slate-500">Mon - Sat: 9:00 AM - 6:00 PM</p>
                        </div>
                    </div>
                    <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noopener"
                        className="flex items-center justify-between w-full px-4 py-3 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors"
                    >
                        Get Directions
                        <ArrowRight className="w-3 h-3" />
                    </a>
                </div>
            </section>

        </main>
    );
}