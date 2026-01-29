"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react"; // <--- 1. Import Types
import { MessageCircle, X, Send, User, Briefcase, FileText } from "lucide-react";

interface FormData {
    name: string;
    company: string;
    message: string;
}

export default function WhatsAppWidget() {
    const [showModal, setShowModal] = useState<boolean>(false);

    const [formData, setFormData] = useState<FormData>({
        name: "",
        company: "",
        message: ""
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowModal(true);
        }, 7000);
        return () => clearTimeout(timer);
    }, []);

    // --- 2. FIXED: Added Type for Change Event (Input + Textarea) ---
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        const phoneNumber = "919905805143";
        const text = `*New Website Inquiry*%0A%0A*Name:* ${formData.name}%0A*Company:* ${formData.company}%0A*Requirement:* ${formData.message}`;
        window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");


        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                console.error("Failed to send email");
            } else {
                alert("Email sent")
            }
        } catch (error) {
            console.error("Error sending email:", error);
        }

        setShowModal(false);
        setFormData({ name: "", company: "", message: "" });
    };

    return (
        <>
            {/* ... (The rest of your JSX remains exactly the same) ... */}
            <button
                onClick={() => setShowModal(true)}
                className="fixed bottom-6 right-6 z-50 group flex items-center justify-center p-4 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 hover:shadow-green-500/50"
                aria-label="Chat on WhatsApp"
            >
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
                    Chat with Engineer
                </span>
            </button>

            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:justify-end sm:pr-6 sm:pb-24 pointer-events-none">
                    <div className="pointer-events-auto bg-white/95 backdrop-blur-xl border border-white/50 w-full max-w-sm rounded-t-2xl sm:rounded-2xl shadow-2xl shadow-slate-900/20 p-6 animate-in slide-in-from-bottom-10 fade-in duration-300">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                    <p className="text-xs font-bold text-green-600 uppercase tracking-widest">Online Now</p>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900">Get a Quick Quote</h3>
                                <p className="text-xs text-slate-500">Direct line to Technical Sales.</p>
                            </div>
                            <button
                                title="cross"
                                onClick={() => setShowModal(false)}
                                className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-900 transition-colors"
                                type="button"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-1">
                                <div className="relative">
                                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full  text-gray-700 bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all placeholder:text-slate-400"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <div className="relative">
                                    <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                                    <input
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="Company Name"
                                        className="w-full  text-gray-700 bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all placeholder:text-slate-400"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <div className="relative">
                                    <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={3}
                                        placeholder="Hi, I'm interested in..."
                                        className="w-full  text-gray-700 bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all resize-none placeholder:text-slate-400"
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-green-500/20 active:scale-95"
                            >
                                Start WhatsApp Chat
                                <Send className="w-4 h-4" />
                            </button>

                            <p className="text-[10px] text-center text-slate-400">
                                Instantly opens WhatsApp with your pre-filled inquiry.
                            </p>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}