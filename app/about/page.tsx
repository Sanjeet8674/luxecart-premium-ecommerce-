import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { ShieldCheck, Target, Heart, Zap, RotateCcw, Medal } from "lucide-react";

export const metadata: Metadata = { title: "About Us", description: "Discover the story behind India's premier luxury destination." };

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-[#0a0a0f] selection:bg-purple-500/30">
        
        {/* Hero Section */}
        <section className="relative pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-80 contrast-125 saturate-150 brightness-110 mix-blend-luminosity dark:mix-blend-normal"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-slate-900/40 to-[#1c0d38] dark:to-[#0F0F1A]"></div>
          <div className="container-xl relative z-10 text-center max-w-4xl mx-auto px-4">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              Redefining <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-300">Luxury</span> Shopping
            </h1>
            <p className="text-purple-100/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-medium">
              LuxeCart is India's premier destination for curated premium products. We bridge the gap between world-class craftsmanship and discerning customers.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative z-20 transform -translate-y-1/2 max-w-5xl mx-auto px-4 mb-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 bg-white dark:bg-slate-900 p-3 md:p-4 rounded-3xl shadow-xl shadow-purple-900/5 dark:shadow-black/50 border border-slate-100 dark:border-slate-800">
            {[
              { value: "2019", label: "Founded in India", suffix: "" },
              { value: "50", label: "Happy Customers", suffix: "K+" },
              { value: "10", label: "Premium Brands", suffix: "K+" },
              { value: "99.9", label: "Satisfaction Rate", suffix: "%" },
            ].map((s) => (
              <div key={s.label} className="text-center p-2 border-r last:border-0 border-slate-100 dark:border-slate-800">
                <p className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white mb-1">
                  {s.value}<span className="text-purple-500">{s.suffix}</span>
                </p>
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Story */}
        <section className="py-12 md:py-16 bg-white dark:bg-slate-950">
          <div className="container-xl px-4">
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className="relative rounded-2xl overflow-hidden aspect-video md:aspect-[4/3] shadow-lg border border-slate-200/50 dark:border-slate-800/50">
                <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1000&auto=format&fit=crop" alt="Our Story" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 to-transparent pointer-events-none"></div>
              </div>
              <div className="max-w-xl">
                <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Our Story</h2>
                <h3 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-5 leading-tight">
                  A Passion for Uncompromising Quality.
                </h3>
                <div className="space-y-4 text-slate-600 dark:text-slate-400 text-[15px] md:text-base leading-relaxed">
                  <p>
                    It started with a simple observation: accessing truly premium, authentic products in the Indian market was a fragmented and frustrating experience. We decided to change that.
                  </p>
                  <p>
                    Since 2019, LuxeCart has been meticulously curating the world's finest electronics, fashion, and lifestyle products. Our rigorous authentication process ensures that every item shipped from our warehouse meets the absolute highest standards of quality.
                  </p>
                  <p className="font-medium text-slate-800 dark:text-slate-300 border-l-2 border-slate-300 dark:border-slate-700 pl-4 py-1 italic">
                    "We don't just sell products; we deliver an experience of luxury, trust, and exceptional service."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="pt-8 pb-12 md:pt-12 md:pb-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container-xl px-4">
            <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
              <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Our Foundation</h2>
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Our Commitment to Excellence
              </h3>
            </div>
            
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {[
                { icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-500/10", title: "100% Authenticity", desc: "Every product is sourced directly from brands and verified through our 5-step authentication process." },
                { icon: Target, color: "text-purple-500", bg: "bg-purple-500/10", title: "Curated Excellence", desc: "We reject 80% of brands that apply to sell on LuxeCart. Only the absolute best make the cut." },
                { icon: Heart, color: "text-pink-500", bg: "bg-pink-500/10", title: "Customer Obsession", desc: "Our white-glove concierge service is available 24/7 to assist you with styling, tech setup, and more." },
                { icon: Zap, color: "text-amber-500", bg: "bg-amber-500/10", title: "Lightning Fast", desc: "Premium shouldn't mean slow. We offer same-day delivery in major metros and express worldwide shipping." },
                { icon: RotateCcw, color: "text-blue-500", bg: "bg-blue-500/10", title: "Zero Hassle Returns", desc: "Don't love it? Our no-questions-asked 30-day return policy includes free door-step pickup." },
                { icon: Medal, color: "text-indigo-500", bg: "bg-indigo-500/10", title: "Exclusive Rewards", desc: "LuxeClub members enjoy early access to drops, invite-only events, and dedicated personal shoppers." },
              ].map((feature, i) => (
                <div key={i} className="bg-white dark:bg-slate-950 p-7 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-5`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* CTA Section */}
        <section className="pt-16 pb-20 md:pt-20 md:pb-24 relative overflow-hidden bg-slate-950">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-luminosity"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-transparent"></div>
          
          <div className="container-xl relative z-10 px-4 text-center max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to Experience the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Extraordinary?</span>
            </h2>
            <p className="text-slate-300 text-base md:text-lg mb-10 font-light tracking-wide">
              Join thousands of discerning shoppers who trust LuxeCart for their premium lifestyle needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
              <a href="/shop" className="px-8 py-3.5 bg-white text-slate-900 hover:bg-slate-100 font-semibold rounded-full transition-all hover:-translate-y-1 hover:shadow-xl shadow-white/10 w-full sm:w-auto">
                Explore Collection
              </a>
              <a href="/contact" className="px-8 py-3.5 bg-slate-800/50 text-white hover:bg-slate-800 border border-slate-700 font-semibold rounded-full transition-all hover:-translate-y-1 w-full sm:w-auto backdrop-blur-md">
                Contact Concierge
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
