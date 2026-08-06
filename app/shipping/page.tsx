"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Truck, MapPin, Globe, Clock, Package, Check, Calculator, ArrowRight, Loader2 } from "lucide-react";

const shippingMethods = [
  {
    title: "Standard Delivery",
    time: "3-5 Business Days",
    price: "Free",
    icon: Truck,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Express Shipping",
    time: "1-2 Business Days",
    price: "$15.00",
    icon: Clock,
    color: "from-purple-500 to-indigo-400"
  },
  {
    title: "International",
    time: "7-14 Business Days",
    price: "Calculated at checkout",
    icon: Globe,
    color: "from-emerald-500 to-teal-400"
  }
];

export default function ShippingPage() {
  const [country, setCountry] = useState("United States");
  const [zip, setZip] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculatedRate, setCalculatedRate] = useState<{method: string, price: string, time: string} | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if(!country || !zip) return;
    setIsCalculating(true);
    setCalculatedRate(null);
    
    // Simulate calculation
    setTimeout(() => {
      let price = "Free";
      let time = "3-5 Business Days";
      let method = "Standard Delivery";

      if(country !== "United States") {
        price = "$25.00";
        time = "7-14 Business Days";
        method = "International Standard";
      } else if (zip.startsWith("9")) {
        price = "$15.00";
        time = "1-2 Business Days";
        method = "Priority Express";
      }

      setCalculatedRate({ method, price, time });
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30 pb-20">
        {/* Hero Section */}
        <section className="relative pt-6 pb-20 md:pt-10 md:pb-32 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-slate-900/80 to-slate-950"></div>
          
          <div className="container-xl relative z-10 text-center max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-sm font-medium mb-6">
              <Truck className="w-4 h-4" />
              <span>Worldwide Delivery</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              Shipping & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-300">Delivery</span>
            </h1>
            <p className="text-purple-100/80 text-lg leading-relaxed max-w-2xl mx-auto font-light">
              Fast, reliable, and transparent shipping options tailored for a premium shopping experience.
            </p>
          </div>
        </section>

        {/* Shipping Methods Cards */}
        <section className="container-xl px-4 max-w-5xl mx-auto relative z-20 -mt-24 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shippingMethods.map((method, i) => (
              <div key={i} className="group bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-purple-900/10 dark:shadow-black/50 border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${method.color} opacity-10 group-hover:opacity-20 rounded-bl-full transition-opacity pointer-events-none`}></div>
                
                <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <method.icon className="w-7 h-7 text-slate-700 dark:text-slate-300 group-hover:text-purple-500 transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 font-serif">{method.title}</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{method.time}</span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 font-bold border border-purple-100 dark:border-purple-800/50">
                  {method.price}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shipping Calculator */}
        <section className="container-xl px-4 max-w-4xl mx-auto mb-16">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 shadow-lg shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-slate-800">
            <div className="flex flex-col md:flex-row items-center gap-10">
              
              <div className="flex-1 space-y-6 w-full">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <Calculator className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif">Estimate Shipping</h2>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Enter your destination to get a real-time estimate of shipping costs and delivery timeframes.
                </p>

                <form onSubmit={handleCalculate} className="space-y-4 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Country</label>
                      <div className="relative">
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <select 
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950/50 focus:ring-2 focus:ring-purple-500 outline-none dark:text-white appearance-none cursor-pointer"
                        >
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Australia">Australia</option>
                          <option value="Germany">Germany</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Zip / Postal Code</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="text" 
                          required
                          value={zip}
                          onChange={(e) => setZip(e.target.value)}
                          placeholder="e.g. 90210" 
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950/50 focus:ring-2 focus:ring-purple-500 outline-none dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                  <button 
                    type="submit"
                    disabled={isCalculating || !zip}
                    className="w-full py-3.5 bg-slate-900 dark:bg-purple-600 hover:bg-slate-800 dark:hover:bg-purple-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-70 mt-2"
                  >
                    {isCalculating ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Calculate Rates <ArrowRight className="w-4 h-4" /></>}
                  </button>
                </form>
              </div>

              <div className="flex-1 w-full relative">
                {/* Result Card */}
                {calculatedRate ? (
                  <div className="bg-purple-50 dark:bg-purple-900/10 border-2 border-purple-200 dark:border-purple-800/50 rounded-2xl p-6 h-full flex flex-col justify-center animate-in fade-in zoom-in duration-300">
                    <div className="flex items-center gap-3 text-purple-600 dark:text-purple-400 font-bold mb-4">
                      <Check className="w-5 h-5" />
                      <span>Rate Found</span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-1">{calculatedRate.method}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 flex items-center gap-2"><MapPin className="w-4 h-4"/> {country} - {zip}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mt-auto">
                      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm">
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Cost</p>
                        <p className="text-xl font-bold text-purple-600 dark:text-purple-400">{calculatedRate.price}</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm">
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Estimated Time</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{calculatedRate.time}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 dark:bg-slate-950/50 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-full min-h-[250px] flex flex-col items-center justify-center text-center">
                    <Package className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4" />
                    <p className="text-slate-400 font-medium max-w-[200px]">Enter your destination details to see estimated rates.</p>
                  </div>
                )}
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
