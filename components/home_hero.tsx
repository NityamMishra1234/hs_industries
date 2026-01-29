'use client'

import Image from "next/image";
import { useRouter } from "next/navigation";


export default function HomeHero() {

    const router = useRouter();
    return (
        <section className="bg-white">
            <div className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-2 gap-16 items-center">

                {/* LEFT: TEXT */}
                <div>
                    <h1 className="text-[44px] leading-tight font-semibold text-slate-900">
                        Precision Manufacturing
                        <br />
                        for Critical & Performance Applications
                    </h1>

                    <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
                        We design and manufacture sheet metal, automobile,
                        and engineered components for safety-critical and
                        high-precision industrial use.
                    </p>

                    <div className="mt-10 flex gap-4">
                        <button
                            onClick={() => router.push("/products")}
                            className="px-8 py-3 bg-slate-900 text-white text-sm font-medium
               hover:bg-slate-800 transition-colors"
                        >
                            View Products
                        </button>

                        <button
                            onClick={() => router.push("/contact")}
                            className="px-8 py-3 border border-slate-300 text-slate-900 text-sm font-medium
               hover:border-slate-900 hover:text-slate-900 transition-colors"
                        >
                            Contact Manufacturing Team
                        </button>
                    </div>
                </div>

                {/* RIGHT: IMAGE FRAME */}
                <div className="grid grid-rows-2 gap-4">

                    {/* MAIN IMAGE */}
                    <div className="relative h-64">
                        <Image
                            src="/hero/manufacturing.jpg"
                            alt="Manufacturing facility"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* SUPPORT IMAGES */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative h-40">
                            <Image
                                src="/hero/cnc.jpg"
                                alt="CNC machining"
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="relative h-40">
                            <Image
                                src="/hero/sheet-metal.jpg"
                                alt="Sheet metal fabrication"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
