"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Shield, ChevronRight } from "lucide-react";

const sections = [
  { id: "data-collection", title: "Information We Collect" },
  { id: "data-usage", title: "How We Use Your Data" },
  { id: "data-sharing", title: "Information Sharing" },
  { id: "data-security", title: "Data Security" },
  { id: "your-rights", title: "Your Privacy Rights" },
];

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 200; // Offset for header

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 120, // offset for fixed header
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30 pb-20">
        <section className="bg-slate-900 pt-20 pb-16 border-b border-white/10">
          <div className="container-xl px-4 max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-purple-200 text-xs font-bold mb-4">
                <Shield className="w-3.5 h-3.5" />
                <span>Last Updated: August 2026</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">Privacy Policy</h1>
              <p className="text-slate-400">We respect your privacy and are committed to protecting your personal data.</p>
            </div>
          </div>
        </section>

        <section className="container-xl px-4 max-w-6xl mx-auto py-12 flex flex-col md:flex-row gap-12">
          
          {/* Sidebar Nav */}
          <div className="w-full md:w-64 shrink-0">
            <div className="sticky top-28 bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm hidden md:block">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Table of Contents</h3>
              <nav className="space-y-1">
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between group ${
                      activeSection === section.id 
                        ? "bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400" 
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    {section.title}
                    {activeSection === section.id && <ChevronRight className="w-4 h-4" />}
                  </button>
                ))}
              </nav>
            </div>
            
            {/* Mobile Nav Select */}
            <div className="md:hidden">
              <select 
                value={activeSection}
                onChange={(e) => scrollToSection(e.target.value)}
                className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-medium"
              >
                {sections.map(s => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 max-w-3xl prose prose-slate dark:prose-invert prose-purple prose-headings:font-serif">
            
            <div id="data-collection" className="scroll-mt-32">
              <h2>1. Information We Collect</h2>
              <p>When you visit LuxeCart, we collect certain information about your device, your interaction with the Site, and information necessary to process your purchases.</p>
              <ul>
                <li><strong>Device Information:</strong> Version of web browser, IP address, time zone, cookie information, what sites or products you view, search terms, and how you interact with the Site.</li>
                <li><strong>Order Information:</strong> Name, billing address, shipping address, payment information (including credit card numbers), email address, and phone number.</li>
              </ul>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="data-usage" className="scroll-mt-32">
              <h2>2. How We Use Your Data</h2>
              <p>We use the Order Information that we collect generally to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations).</p>
              <p>Additionally, we use this Order Information to:</p>
              <ul>
                <li>Communicate with you;</li>
                <li>Screen our orders for potential risk or fraud; and</li>
                <li>When in line with the preferences you have shared with us, provide you with information or advertising relating to our products or services.</li>
              </ul>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="data-sharing" className="scroll-mt-32">
              <h2>3. Information Sharing</h2>
              <p>We share your Personal Information with third parties to help us use your Personal Information, as described above. For example, we use Stripe for secure payment processing. We also use Google Analytics to help us understand how our customers use the Site.</p>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="data-security" className="scroll-mt-32">
              <h2>4. Data Security</h2>
              <p>We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information. We offer the use of a secure server. All supplied sensitive/credit information is transmitted via Secure Socket Layer (SSL) technology and then encrypted into our Payment gateway providers database only to be accessible by those authorized with special access rights to such systems.</p>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="your-rights" className="scroll-mt-32">
              <h2>5. Your Privacy Rights</h2>
              <p>If you are a European resident, you have the right to access personal information we hold about you and to ask that your personal information be corrected, updated, or deleted. If you would like to exercise this right, please contact us through the contact information below.</p>
            </div>

          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
