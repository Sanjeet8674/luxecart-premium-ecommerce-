"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { HelpCircle, ChevronDown, MessageCircle, Mail } from "lucide-react";
import Link from "next/link";

const faqData = {
  "Orders & Shipping": [
    { q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days. Express shipping takes 1-2 business days. International delivery times vary by destination." },
    { q: "Do you ship internationally?", a: "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times are calculated at checkout based on your location." },
    { q: "How can I track my order?", a: "Once your order ships, you will receive a confirmation email with a tracking number. You can also track your order directly on our Track Order page." },
  ],
  "Returns & Refunds": [
    { q: "What is your return policy?", a: "We offer a 30-day return window for all unused items in their original packaging. Please see our Returns page for full details." },
    { q: "How long do refunds take?", a: "Once we receive and inspect your return, refunds are processed to your original payment method within 5-7 business days." },
    { q: "Do I have to pay for return shipping?", a: "Return shipping is free for all domestic orders. International customers are responsible for return shipping costs." },
  ],
  "Products & Care": [
    { q: "Are your products sustainable?", a: "Yes, we are committed to sustainability. Our premium materials are ethically sourced and our packaging is 100% recyclable." },
    { q: "How should I care for luxury items?", a: "Each product comes with specific care instructions. Generally, we recommend dry cleaning for premium fabrics and storing items away from direct sunlight." },
  ]
};

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState("Orders & Shipping");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30 pb-20">
        {/* Hero Section */}
        <section className="relative pt-6 pb-12 md:pt-10 md:pb-24 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-slate-900/70 to-slate-950"></div>
          
          <div className="container-xl relative z-10 text-center max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-sm font-medium mb-6">
              <HelpCircle className="w-4 h-4" />
              <span>We're Here to Help</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Questions</span>
            </h1>
            <p className="text-purple-100/80 text-lg leading-relaxed max-w-2xl mx-auto font-light">
              Find answers to common questions about our products, shipping, returns, and more.
            </p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="container-xl px-4 max-w-5xl mx-auto relative z-20 -mt-10">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 md:p-12 shadow-2xl shadow-purple-900/10 dark:shadow-black/50 border border-slate-100 dark:border-slate-800">
            
            {/* Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10 pb-6 border-b border-slate-100 dark:border-slate-800">
              {Object.keys(faqData).map((tab) => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); setOpenIndex(0); }}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${
                    activeTab === tab 
                      ? "bg-purple-600 text-white shadow-md shadow-purple-600/20" 
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Accordion */}
            <div className="max-w-3xl mx-auto space-y-4">
              {faqData[activeTab as keyof typeof faqData].map((faq, index) => (
                <div 
                  key={index} 
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    openIndex === index 
                      ? "border-purple-500 bg-purple-50 dark:bg-purple-900/10 shadow-md" 
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 hover:border-purple-300 dark:hover:border-purple-700"
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left"
                  >
                    <span className="font-bold text-slate-900 dark:text-white pr-4">{faq.q}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 shrink-0 ${openIndex === index ? "bg-purple-600 text-white rotate-180" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed pt-2 border-t border-purple-200 dark:border-purple-900/50">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Contact CTA */}
        <section className="container-xl px-4 max-w-5xl mx-auto mt-16 mb-8">
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-indigo-900/50"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px]"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white font-serif mb-4">Still have questions?</h2>
              <p className="text-purple-200 mb-8 max-w-xl mx-auto">
                Can't find the answer you're looking for? Our dedicated support team is ready to assist you with any inquiries.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href="/contact" className="px-8 py-3 bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl transition-all flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Contact Support
                </Link>
                <a href="mailto:support@luxecart.com" className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-xl transition-all flex items-center gap-2 backdrop-blur-sm">
                  <Mail className="w-5 h-5" />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
