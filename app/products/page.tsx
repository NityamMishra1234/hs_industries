"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ChevronRight, Download } from "lucide-react"; // Assuming you have lucide-react, or use generic icons

// 1. DATA FROM BROCHURE [cite: 304-327]
// Organized into the 3 core verticals mentioned in the brochure 
const allProducts = [
    // FABRICATED COMPONENTS (Heavy Duty / Structural)
    {
        id: "FAB-001",
        name: "Steering Tank Assembly",
        category: "Fabricated Components",
        desc: "Heavy-duty welded assembly for automotive steering systems.",
        image: "/products/Steering Tank Assembly.jpg",
    },
    {
        id: "FAB-002",
        name: "Radiator Cowl",
        category: "Fabricated Components",
        desc: "Structural housing for radiator units, precision welded.",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80", // Metal Housing
    },
    {
        id: "FAB-003",
        name: "Floor Assembly",
        category: "Fabricated Components",
        desc: "Complete floor structural unit for tractor/automotive cabins.",
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80", // Welding/Structure
    },
    {
        id: "FAB-004",
        name: "Air Cleaner Assembly",
        category: "Fabricated Components",
        desc: "Intake air filtration housing unit.",
        image: "https://images.unsplash.com/photo-1530982011887-3cc11cc85693?auto=format&fit=crop&w=800&q=80", // Tractor Part
    },
    {
        id: "FAB-005",
        name: "Lower Link Assembly",
        category: "Fabricated Components",
        desc: "Critical suspension linkage component.",
        image: "/products/Lower Link Assembly.webp",
    },
    {
        id: "SM-001",
        name: "Bonnet Stopper Bracket",
        category: "Sheet Metal Parts",
        desc: "Stamped heavy-gauge steel bracket for hood support.",
        image: "/products/Bonnet Stopper Bracket.jpg"
    },
    {
        id: "SM-002",
        name: "Bracket Unit Reverse",
        category: "Sheet Metal Parts",
        desc: "Precision formed mounting unit.",
        image: "/products/Bracket Unit Reverse.jpg"
    },
    {
        id: "SM-003",
        name: "Hinge Assembly",
        category: "Sheet Metal Parts",
        desc: "High-durability door/bonnet hinge mechanism.",
        image: "https://images.unsplash.com/photo-1518112390430-f4ab02e9c2c8?auto=format&fit=crop&w=800&q=80", // Mechanism
    },
    {
        id: "SM-004",
        name: "Bush Plate",
        category: "Sheet Metal Parts",
        desc: "Reinforced plate for bushing retention.",
        image: "/products/Bush Plate.webp"
    },

    // PRECISION COMPONENTS (Machined / Shiny)
    {
        id: "PR-001",
        name: "Inlet Manifold (4 Cyl)",
        category: "Precision Components",
        desc: "Machined intake manifold for 4-cylinder engines.",
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80", // Engine Manifold
    },
    {
        id: "PR-002",
        name: "Yanmar Brake Pedal",
        category: "Precision Components",
        desc: "Precision-engineered brake pedal assembly.",
        image: "/products/Yanmar Brake Pedal.jpg"
    },
    {
        id: "PR-003",
        name: "Yanmar Clutch Pedal",
        category: "Precision Components",
        desc: "High-tolerance clutch pedal mechanism.",
        image: "/products/Yanmar Clutch Pedal.jpg"
    },
    {
        id: "PR-004",
        name: "Rocker Link",
        category: "Precision Components",
        desc: "Engine rocker arm linkage component.",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80", // Precision Part
    },
];
const categories = [
    "All Products",
    "Fabricated Components",
    "Sheet Metal Parts",
    "Precision Components",
];

export default function ProductCatalog() {
    const [activeCategory, setActiveCategory] = useState("All Products");
    const [searchQuery, setSearchQuery] = useState("");

    // Filter Logic
    const filteredProducts = allProducts.filter((product) => {
        const matchesCategory =
            activeCategory === "All Products" || product.category === activeCategory;
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-white">

            {/* HEADER - Technical & Minimal */}
            <header className="bg-white border-b border-slate-200 pt-12 pb-12">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <p className="font-mono text-xs text-blue-600 mb-2 uppercase tracking-widest">
                                Catalog v2026.1
                            </p>
                            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                                Product Specifications
                            </h1>
                            <p className="mt-4 text-slate-500 max-w-xl">
                                Comprehensive index of engineered components manufactured at our Mohali facility.
                            </p>
                        </div>

                        {/* Download Button (Optional functionality) */}
                        <a
                            href="/brochure/hs ppt N (1).pptx"
                            download
                            className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            <span>Download Brochure (PDF)</span>
                        </a>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* SIDEBAR NAVIGATION - "Document Style" */}
                    <aside className="w-full lg:w-64 flex-shrink-0">
                        <div className="sticky top-32 space-y-8">

                            {/* Search Box */}
                            <div className="relative text-stone-800">
                                <input
                                    type="text"
                                    placeholder="Search by name or ID..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2   bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                />
                                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                            </div>

                            {/* Category List */}
                            <div className="space-y-1">
                                <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                                    Filter By Category
                                </p>
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-all ${activeCategory === cat
                                            ? "bg-slate-900 text-white shadow-md"
                                            : "text-slate-600 hover:bg-slate-100"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            {cat}
                                            {activeCategory === cat && <ChevronRight className="w-3 h-3" />}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Stats Mini-Widget */}
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-xs font-mono text-slate-500 mb-2">PRODUCTION CAPACITY</p>
                                <p className="text-2xl font-bold text-slate-900">1 Ton<span className="text-base font-normal text-slate-400">/day</span></p>
                            </div>

                        </div>
                    </aside>

                    {/* MAIN GRID - "Spec Sheet" Look */}
                    <div className="flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                            {/* We use a gap-px with a gray background to create perfect thin borders between white cards */}

                            {filteredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white p-8 group hover:bg-blue-50/30 transition-colors duration-300 flex flex-col h-full"
                                >
                                    {/* Header: ID and Category */}
                                    <div className="flex justify-between items-start mb-6">
                                        <span className="font-mono text-xs font-medium text-slate-400 border border-slate-100 px-2 py-1 rounded">
                                            {product.id}
                                        </span>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                                            {product.category.split(" ")[0]}
                                        </span>
                                    </div>

                                    {/* Product Title */}
                                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                                        {product.name}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-grow">
                                        {product.desc}
                                    </p>

                                    {/* Image Placeholder area - kept subtle for doc style */}
                                    <div className="relative h-48 w-full bg-slate-50 rounded-lg overflow-hidden border border-slate-100 mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover mix-blend-multiply"
                                        />
                                        {/* Fallback overlay if no image */}
                                        <div className="absolute inset-0 flex items-center justify-center text-slate-300 font-mono text-xs">
                                            [PRODUCT IMAGE]
                                        </div>
                                    </div>

                                    {/* Action */}
                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                        <span className="text-xs font-medium text-slate-400">
                                            In Stock: Made to Order
                                        </span>
                                        <Link href="/contact" className="text-sm font-bold text-slate-900 hover:text-blue-600 hover:underline">
                                            Request Quote →
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Empty State */}
                        {filteredProducts.length === 0 && (
                            <div className="text-center py-20 border border-dashed border-slate-200 rounded-lg">
                                <p className="text-slate-400">No products found matching your criteria.</p>
                                <button
                                    onClick={() => { setActiveCategory("All Products"); setSearchQuery("") }}
                                    className="mt-4 text-blue-600 text-sm font-bold hover:underline"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}