"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle, Gift, Zap, Truck } from "lucide-react";
import { toast } from "sonner";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
    toast.success("You're subscribed! Welcome to LuxeCart.", { icon: "🎉" });
  };

  return (
    <section className="pt-0 pb-16" id="newsletter">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-6 md:p-10 text-center hero-gradient-animate noise text-white shadow-2xl border border-white/10"
        >
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

          {/* Grid lines */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />

          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-white border border-white/20 flex items-center justify-center mb-5 shadow-lg">
              {/* Real color Gmail-like icon */}
              <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 6.516V18C2 19.1046 2.89543 20 4 20H8V11L12 14L16 11V20H20C21.1046 20 22 19.1046 22 18V6.516L12 1L2 6.516Z" fill="#EA4335"/>
                <path d="M2 6.516L12 12L22 6.516L12 1L2 6.516Z" fill="#D93025"/>
                <path d="M16 11L12 14L8 11V20H16V11Z" fill="#B31412"/>
                <path d="M22 6.516V18C22 19.1046 21.1046 20 20 20H16V11L22 6.516Z" fill="#F4B400"/>
                <path d="M2 6.516V18C2 19.1046 2.89543 20 4 20H8V11L2 6.516Z" fill="#4285F4"/>
              </svg>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-black mb-2 tracking-tight text-white drop-shadow-lg">
              Join The Club
            </h2>
            <p className="text-white/80 mb-6 text-sm md:text-base leading-relaxed max-w-md mx-auto font-medium">
              Subscribe for exclusive deals, early access to new arrivals, and private flash sales.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 px-5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 flex-1 backdrop-blur-md"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="h-12 px-8 rounded-lg bg-white text-black font-bold hover:bg-white/90 transition-colors flex items-center justify-center shrink-0 gap-2 shadow-xl"
                  id="newsletter-submit"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center justify-center gap-3 text-green-400 text-lg font-bold bg-green-400/10 py-3 px-6 rounded-lg border border-green-400/20 backdrop-blur-md"
              >
                <CheckCircle className="w-6 h-6" />
                You&apos;re subscribed!
              </motion.div>
            )}

            <p className="text-[10px] text-white/50 mt-4 font-medium uppercase tracking-widest">
              No spam, ever. Unsubscribe anytime.
            </p>

            {/* Perks */}
            <div className="flex flex-wrap justify-center gap-6 mt-6 pt-5 border-t border-white/10 w-full">
              {[
                { text: "Exclusive Discounts", icon: Gift },
                { text: "Early Access", icon: Zap },
                { text: "Free Shipping", icon: Truck }
              ].map((perk, i) => (
                <div key={i} className="flex items-center gap-2 text-white/90">
                  <perk.icon className="w-3.5 h-3.5 opacity-80 text-accent-400" />
                  <span className="text-xs font-bold tracking-wide">{perk.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
