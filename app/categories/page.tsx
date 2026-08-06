import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, LayoutGrid } from "lucide-react";
import { allCategories } from "@/lib/mockData";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";

export const metadata: Metadata = {
  title: "Collections | LuxeCart",
  description: "Browse our curated collections of premium products.",
};

export default function CategoriesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30">
        
        {/* Premium Hero Section */}
        <section className="relative pt-6 pb-12 md:pt-10 md:pb-16 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-slate-900/70 to-slate-950"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
          
          <div className="container-xl relative z-10 text-center max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Curated Collections</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              Shop by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-300">Category</span>
            </h1>
            <p className="text-purple-100/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light tracking-wide">
              Explore our meticulously curated selection of premium fashion, accessories, and exclusive pieces designed for the modern connoisseur.
            </p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16 md:py-24 container-xl px-4 mx-auto relative z-20 -mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {allCategories.map((cat, i) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="group relative block h-[400px] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-black/10 dark:shadow-black/40 border border-slate-100 dark:border-slate-800 transition-all duration-500 hover:-translate-y-2 hover:shadow-purple-900/20"
              >
                {/* Background Image */}
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-purple-900/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-500 delay-100">
                          <LayoutGrid className="w-4 h-4 text-amber-400" />
                          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">{cat.count} Items</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-1 group-hover:text-purple-200 transition-colors">{cat.name}</h3>
                      </div>
                      
                      {/* Arrow Button */}
                      <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shrink-0 -translate-x-6 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-hover:bg-purple-600 transition-all duration-500 shadow-[0_0_20px_rgba(147,51,234,0)] group-hover:shadow-[0_0_20px_rgba(147,51,234,0.5)]">
                        <ArrowRight className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
