"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Cookie, ChevronRight, Settings2, Check } from "lucide-react";

const sections = [
  { id: "what-are-cookies", title: "What Are Cookies?" },
  { id: "how-we-use", title: "How We Use Cookies" },
  { id: "third-party", title: "Third-Party Cookies" },
  { id: "preferences", title: "Manage Your Preferences" },
];

export default function CookiesPage() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  
  // Cookie Preferences State
  const [marketingCookies, setMarketingCookies] = useState(true);
  const [analyticsCookies, setAnalyticsCookies] = useState(true);
  const [saved, setSaved] = useState(false);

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

  const handleSavePreferences = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30 pb-20">
        <section className="bg-slate-900 pt-20 pb-16 border-b border-white/10">
          <div className="container-xl px-4 max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-purple-200 text-xs font-bold mb-4">
                <Cookie className="w-3.5 h-3.5" />
                <span>Last Updated: August 2026</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">Cookie Policy</h1>
              <p className="text-slate-400">Understand how and why we use cookies on the LuxeCart platform.</p>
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
          </div>

          {/* Content */}
          <div className="flex-1 max-w-3xl prose prose-slate dark:prose-invert prose-purple prose-headings:font-serif">
            
            <div id="what-are-cookies" className="scroll-mt-32">
              <h2>1. What Are Cookies?</h2>
              <p>Cookies are small text files that are placed on your computer or mobile device by websites that you visit. They are widely used in order to make websites work, or work more efficiently, as well as to provide information to the owners of the site.</p>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="how-we-use" className="scroll-mt-32">
              <h2>2. How We Use Cookies</h2>
              <p>We use cookies to understand how you use our site and to improve your experience. This includes personalizing content and advertising. By continuing to use our site, you accept our use of cookies, revised Privacy Policy and Terms of Service.</p>
              <ul>
                <li><strong>Essential Cookies:</strong> Required for the basic operation of the site, such as keeping you logged in.</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website.</li>
                <li><strong>Marketing Cookies:</strong> Used to deliver advertisements more relevant to you and your interests.</li>
              </ul>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="third-party" className="scroll-mt-32">
              <h2>3. Third-Party Cookies</h2>
              <p>In addition to our own cookies, we may also use various third-parties cookies to report usage statistics of the Service, deliver advertisements on and through the Service, and so on. We do not control the operation of any of them.</p>
            </div>

            <hr className="my-10 border-slate-200 dark:border-slate-800" />

            <div id="preferences" className="scroll-mt-32">
              <h2>4. Manage Your Preferences</h2>
              <p>You can manage your cookie preferences below at any time. Note that strictly necessary cookies cannot be disabled as they are required for the site to function properly.</p>
              
              {/* Interactive Cookie Manager */}
              <div className="not-prose mt-8 bg-white dark:bg-slate-900 rounded-[2rem] p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-xl shadow-purple-900/5 dark:shadow-black/20">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                  <Settings2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white m-0">Cookie Preferences</h3>
                </div>

                <div className="space-y-6">
                  {/* Essential (Disabled) */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">Essential Cookies</h4>
                      <p className="text-xs text-slate-500 mt-1">Required for basic site functionality.</p>
                    </div>
                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-purple-600 opacity-50 cursor-not-allowed">
                      <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white transition"></span>
                    </div>
                  </div>

                  {/* Analytics */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">Analytics Cookies</h4>
                      <p className="text-xs text-slate-500 mt-1">Help us improve by tracking site usage.</p>
                    </div>
                    <button 
                      onClick={() => setAnalyticsCookies(!analyticsCookies)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${analyticsCookies ? 'bg-purple-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${analyticsCookies ? 'translate-x-6' : 'translate-x-1'}`}></span>
                    </button>
                  </div>

                  {/* Marketing */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">Marketing Cookies</h4>
                      <p className="text-xs text-slate-500 mt-1">Used to deliver personalized advertisements.</p>
                    </div>
                    <button 
                      onClick={() => setMarketingCookies(!marketingCookies)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${marketingCookies ? 'bg-purple-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${marketingCookies ? 'translate-x-6' : 'translate-x-1'}`}></span>
                    </button>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  {saved ? (
                    <span className="text-sm font-bold text-emerald-600 flex items-center gap-1 animate-in fade-in">
                      <Check className="w-4 h-4" /> Preferences Saved
                    </span>
                  ) : <span></span>}
                  
                  <button 
                    onClick={handleSavePreferences}
                    className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl text-sm hover:opacity-90 transition-opacity"
                  >
                    Save Preferences
                  </button>
                </div>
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
