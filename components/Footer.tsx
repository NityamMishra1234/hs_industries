import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white mt-32">
            <div className="max-w-7xl mx-auto px-6 py-16">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">
                            H.S Industries
                        </h3>
                        <p className="mt-4 text-sm text-slate-500 leading-relaxed max-w-xs">
                            Precision manufacturing partner for Tier-1 OEMs, delivering
                            safety-critical and high-performance engineered components.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                            Company
                        </p>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/about" className="text-slate-600 hover:text-slate-900 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-slate-600 hover:text-slate-900 transition-colors">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/facility" className="text-slate-600 hover:text-slate-900 transition-colors">
                                    Facility
                                </Link>
                            </li>
                            <li>
                                <Link href="/quality" className="text-slate-600 hover:text-slate-900 transition-colors">
                                    Quality
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                            Contact
                        </p>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li>📍 Mohali, Punjab, India</li>
                            <li>📞 +91 9XXXXXXXXX</li>
                            <li>✉️ info@hsindustries.com</li>
                        </ul>
                    </div>

                    {/* Trust */}
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                            Credentials
                        </p>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li>• Tier-1 OEM Vendor</li>
                            <li>• Robotic Welding Facility</li>
                            <li>• In-House R&D</li>
                            <li>• ISO-Aligned Quality Systems</li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
                    <p>
                        © {new Date().getFullYear()} H.S Industries. All rights reserved.
                    </p>
                    <p>
                        Designed & engineered for industrial excellence.
                    </p>
                </div>

            </div>
        </footer>
    );
}
