"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { RotateCcw, Clock, CreditCard, ArrowRight, CheckCircle2, ShieldCheck, Mail, Search } from "lucide-react";

const policies = [
  {
    title: "30-Day Returns",
    desc: "We accept returns within 30 days of the delivery date for most items in their original condition.",
    icon: Clock,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Easy Process",
    desc: "Simply initiate a return from your account, and our courier partner will pick it up from your doorstep.",
    icon: RotateCcw,
    color: "from-purple-500 to-indigo-400"
  },
  {
    title: "Fast Refunds",
    desc: "Refunds are processed to your original payment method within 5-7 business days after inspection.",
    icon: CreditCard,
    color: "from-emerald-500 to-teal-400"
  }
];

export default function ReturnsPage() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId || !email) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30 pb-20">
        {/* Hero Section */}
        <section className="relative pt-6 pb-20 md:pt-10 md:pb-32 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-slate-900/80 to-slate-950"></div>
          
          <div className="container-xl relative z-10 text-center max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-sm font-medium mb-6">
              <RotateCcw className="w-4 h-4" />
              <span>Hassle-Free Returns</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              Returns & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-300">Refunds</span>
            </h1>
            <p className="text-purple-100/80 text-lg leading-relaxed max-w-2xl mx-auto font-light">
              Your satisfaction is our priority. Experience our seamless, customer-first return process designed for your convenience.
            </p>
          </div>
        </section>

        {/* Interactive Return Form */}
        <section className="container-xl px-4 max-w-4xl mx-auto relative z-20 -mt-24 mb-16">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 shadow-2xl shadow-purple-900/10 dark:shadow-black/50 border border-slate-100 dark:border-slate-800 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-[80px] pointer-events-none"></div>
            
            <div className="text-center mb-10 relative z-10">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif mb-3">Start a Return</h2>
              <p className="text-slate-500 dark:text-slate-400">Enter your order details below to initiate the return process instantly.</p>
            </div>

            {success ? (
              <div className="text-center py-8 animate-in fade-in zoom-in duration-500 relative z-10">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 font-serif">Return Request Received!</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
                  We've sent an email to <strong>{email}</strong> with your return shipping label and further instructions.
                </p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="text-purple-600 dark:text-purple-400 font-medium hover:underline"
                >
                  Start another return
                </button>
              </div>
            ) : (
              <form onSubmit={handleReturn} className="max-w-2xl mx-auto space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Order ID</label>
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input 
                        type="text" 
                        required
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        placeholder="e.g. LUX-123456" 
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none dark:text-white transition-all font-medium"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com" 
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none dark:text-white transition-all font-medium"
                      />
                    </div>
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting || !orderId || !email}
                  className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-600/20 hover:shadow-purple-600/40 disabled:opacity-70 mt-4"
                >
                  {isSubmitting ? "Processing..." : "Initiate Return"}
                  {!isSubmitting && <ArrowRight className="w-5 h-5" />}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Feature Cards */}
        <section className="container-xl px-4 max-w-5xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {policies.map((p, i) => (
              <div key={i} className="group bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-lg shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-slate-800 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-purple-200 dark:hover:border-purple-900/50 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${p.color} opacity-5 group-hover:opacity-10 rounded-bl-full transition-opacity pointer-events-none`}></div>
                
                <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <p.icon className="w-8 h-8 text-slate-700 dark:text-slate-300 group-hover:text-purple-500 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-serif">{p.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Policy Details */}
        <section className="container-xl px-4 max-w-4xl mx-auto mb-10">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-lg shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100 dark:border-slate-800">
              <ShieldCheck className="w-8 h-8 text-purple-600" />
              <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">Policy Guidelines</h2>
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center text-sm">1</span>
                  Return Eligibility
                </h3>
                <ul className="space-y-3 text-slate-600 dark:text-slate-400 ml-8 list-disc pl-2 marker:text-purple-400">
                  <li>Items must be unused and in the exact condition you received them.</li>
                  <li>Original packaging and all tags must remain completely intact.</li>
                  <li>Valid receipt or proof of purchase is required.</li>
                  <li>Customized products, intimates, and clearance items are final sale.</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center text-sm">2</span>
                  How to Package
                </h3>
                <ul className="space-y-3 text-slate-600 dark:text-slate-400 ml-8 list-disc pl-2 marker:text-purple-400">
                  <li>Securely pack the items in the original LuxeCart delivery box.</li>
                  <li>Print the return label we sent to your email.</li>
                  <li>Stick the label visibly on the outside of the box, covering any old labels.</li>
                  <li>Ensure the box is properly sealed with packing tape.</li>
                </ul>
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
