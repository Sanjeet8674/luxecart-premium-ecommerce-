"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Newspaper, Download, ArrowRight, CheckCircle2, Mic } from "lucide-react";

const pressReleases = [
  {
    date: "August 15, 2026",
    title: "LuxeCart Announces Expansion into European Markets",
    excerpt: "The premium e-commerce platform reveals plans to launch in 15 new countries across Europe by the end of Q4.",
    outlet: "Business Insider"
  },
  {
    date: "July 02, 2026",
    title: "Redefining Digital Luxury: LuxeCart's New UI Paradigm",
    excerpt: "How the latest update to the LuxeCart platform is setting a new standard for online premium shopping experiences.",
    outlet: "Vogue Business"
  },
  {
    date: "May 18, 2026",
    title: "LuxeCart Secures Series C Funding to Accelerate Growth",
    excerpt: "The company has raised an additional $150M to invest in AI-driven personalization and sustainable packaging.",
    outlet: "TechCrunch"
  }
];

export default function PressPage() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30 pb-20">
        {/* Hero Section */}
        <section className="relative pt-6 pb-20 md:pt-10 md:pb-32 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/60 via-slate-900/80 to-slate-950"></div>
          
          <div className="container-xl relative z-10 text-center max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-sm font-medium mb-6">
              <Mic className="w-4 h-4" />
              <span>Press & Media</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              In the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-300">Headlines</span>
            </h1>
            <p className="text-purple-100/80 text-lg leading-relaxed max-w-2xl mx-auto font-light">
              Latest news, announcements, and media resources from the LuxeCart team.
            </p>
          </div>
        </section>

        <section className="container-xl px-4 max-w-5xl mx-auto relative z-20 -mt-24 mb-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Press Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-purple-900/5 dark:shadow-black/50 border border-slate-100 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-serif mb-8 flex items-center gap-3">
                <Newspaper className="w-6 h-6 text-purple-600" /> Recent Announcements
              </h2>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-800 before:to-transparent">
                {pressReleases.map((press, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                      <div className="w-2 h-2 rounded-full bg-purple-600 group-hover:scale-150 transition-transform"></div>
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 group-hover:border-purple-300 dark:group-hover:border-purple-700 transition-colors shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{press.date}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        <span className="text-xs font-bold text-purple-600 dark:text-purple-400">{press.outlet}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-serif leading-snug">{press.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{press.excerpt}</p>
                      <button className="mt-4 text-sm font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 flex items-center gap-1 group/btn">
                        Read full story <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Media Kit */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-slate-900 to-purple-950 rounded-[2rem] p-8 shadow-xl shadow-purple-900/20 text-white relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/20 rounded-full blur-[60px] pointer-events-none"></div>
              
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
                <Download className="w-6 h-6 text-purple-200" />
              </div>
              
              <h2 className="text-2xl font-bold font-serif mb-3">Media Kit</h2>
              <p className="text-purple-200/80 text-sm leading-relaxed mb-8 flex-1">
                Download our official media kit containing high-resolution logos, product imagery, brand guidelines, and executive headshots.
              </p>

              <button 
                onClick={handleDownload}
                disabled={isDownloading || downloaded}
                className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  downloaded 
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/30"
                    : "bg-white text-slate-900 hover:bg-slate-100 shadow-xl"
                }`}
              >
                {isDownloading ? (
                  <>Preparing Assets...</>
                ) : downloaded ? (
                  <><CheckCircle2 className="w-5 h-5" /> Downloaded (34MB)</>
                ) : (
                  <><Download className="w-4 h-4" /> Download Brand Assets</>
                )}
              </button>
              <p className="text-center text-xs text-purple-300/50 mt-4">ZIP Archive • 34 MB</p>
            </div>
          </div>

        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
