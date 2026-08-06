"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { FileText, ChevronRight } from "lucide-react";

const sections = [
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "user-accounts", title: "User Accounts" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "limitation", title: "Limitation of Liability" },
  { id: "changes", title: "Changes to Terms" },
];

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 200;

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
        top: el.offsetTop - 120,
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
                <FileText className="w-3.5 h-3.5" />
                <span>Last Updated: August 2026</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">Terms of Service</h1>
              <p className="text-slate-400">Please read these terms carefully before using our platform.</p>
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
            
            <div id="acceptance" className="scroll-mt-32">
              <h2>1. Acceptance of Terms</h2>
              <p>By accessing or using the LuxeCart website ("Site") or any services provided by LuxeCart ("Services"), you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, then you may not access the website or use any services.</p>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="user-accounts" className="scroll-mt-32">
              <h2>2. User Accounts</h2>
              <p>To access certain features of the Site, you may be required to register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete. You are responsible for safeguarding your password and for all activities that occur under your account.</p>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="intellectual-property" className="scroll-mt-32">
              <h2>3. Intellectual Property</h2>
              <p>The Site and its original content, features, and functionality are owned by LuxeCart and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws. You may not modify, reproduce, or distribute the content without express written permission.</p>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="limitation" className="scroll-mt-32">
              <h2>4. Limitation of Liability</h2>
              <p>In no event shall LuxeCart, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="changes" className="scroll-mt-32">
              <h2>5. Changes to Terms</h2>
              <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.</p>
            </div>

          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
