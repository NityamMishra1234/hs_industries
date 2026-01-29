"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Facility", href: "/facility" },
    { name: "Quality", href: "/quality" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
            {/* TOP BAR */}
            <div className="max-w-7xl mx-auto px-6 h-[76px] flex items-center justify-between">

                {/* LOGO */}
                <div className="flex flex-col leading-tight">
                    <span className="text-xl font-semibold text-slate-900">
                        H.S Industries
                    </span>
                    <span className="text-xs text-slate-500">
                        Precision Manufacturing
                    </span>
                </div>

                {/* DESKTOP NAV */}
                <div className="hidden md:flex items-center gap-12 text-sm font-medium">
                    {navLinks.map((link) => {
                        const active = pathname === link.href;

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="relative text-slate-700 hover:text-slate-900 transition"
                            >
                                {link.name}
                                <span
                                    className={`absolute left-0 -bottom-2 h-[2px] bg-slate-900 transition-all duration-300
                    ${active ? "w-full" : "w-0 hover:w-full"}
                  `}
                                />
                            </Link>
                        );
                    })}
                </div>

                {/* RIGHT INFO */}
                <div className="flex items-center gap-6">
                    <div className="hidden lg:flex flex-col text-right leading-tight">
                        <span className="text-sm font-medium text-slate-900">
                            +91 9XXXXXXXXX
                        </span>
                        <span className="text-xs text-slate-500">
                            Mohali, Punjab, India
                        </span>
                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        className="md:hidden text-slate-900"
                        onClick={() => setOpen(true)}
                        aria-label="Open menu"
                    >
                        <div className="w-6 h-[2px] bg-slate-900 mb-1" />
                        <div className="w-6 h-[2px] bg-slate-900 mb-1" />
                        <div className="w-6 h-[2px] bg-slate-900" />
                    </button>
                </div>
            </div>

            {/* MOBILE PANEL */}
            {open && (
                <div className="fixed inset-0 z-50 bg-black/40 md:hidden">
                    <div className="absolute right-0 top-0 h-full w-[88%] bg-white p-8 flex flex-col">

                        {/* HEADER */}
                        <div className="flex justify-between items-start mb-12">
                            <div>
                                <p className="text-lg font-semibold text-slate-900">
                                    H.S Industries
                                </p>
                                <p className="text-xs text-slate-500">
                                    Mohali, Punjab, India
                                </p>
                            </div>
                            <button
                                onClick={() => setOpen(false)}
                                className="text-xl"
                                aria-label="Close menu"
                            >
                                ✕
                            </button>
                        </div>

                        {/* CONTACT */}
                        <div className="mb-12">
                            <p className="text-xs uppercase tracking-wide text-slate-500">
                                Contact
                            </p>
                            <p className="mt-2 text-base font-medium text-slate-900">
                                +91 9XXXXXXXXX
                            </p>
                        </div>

                        {/* LINKS */}
                        <div className="flex flex-col gap-8 text-lg font-medium">
                            {navLinks.map((link) => {
                                const active = pathname === link.href;
                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className={`pb-2 border-b
                      ${active
                                                ? "border-slate-900 text-slate-900"
                                                : "border-slate-200 text-slate-700"
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
