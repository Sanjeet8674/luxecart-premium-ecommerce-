"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Search, MapPin, Package, CheckCircle2, ArrowRight } from "lucide-react";

export default function TrackOrderPage() {
  const [tracking, setTracking] = useState("");
  const [isTracking, setIsTracking] = useState(false);
  const [trackingResult, setTrackingResult] = useState<any>(null);
  
  const handleTrack = () => {
    if(!tracking) return;
    setIsTracking(true);
    setTrackingResult(null);
    
    // Simulate API call
    setTimeout(() => {
      // Create a mock result based on tracking ID length to show different states
      const len = tracking.length;
      let step = 2; // Shipped by default
      let location = "In transit to destination facility";
      
      if (len % 3 === 0) {
        step = 3;
        location = "Delivered at Front Desk";
      } else if (len % 3 === 1) {
        step = 1;
        location = "Processing at Origin Facility";
      }

      setTrackingResult({
        step,
        status: step === 3 ? "Delivered" : step === 2 ? "Shipped" : "Confirmed",
        estimatedDelivery: "Aug 12, 2026",
        carrier: "FedEx VIP Priority",
        location,
      });
      setIsTracking(false);
    }, 1500);
  };
  
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-purple-500/30 pb-20">
        <section className="relative pt-6 pb-20 md:pt-10 md:pb-24 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-slate-900/70 to-slate-950"></div>
          
          <div className="container-xl relative z-10 text-center max-w-4xl mx-auto px-4">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
              Track Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Order</span>
            </h1>
            <p className="text-purple-100/80 text-lg leading-relaxed max-w-2xl mx-auto font-light">
              Enter your LuxeCart Order ID to get real-time updates on your premium delivery.
            </p>
          </div>
        </section>

        <section className="container-xl px-4 max-w-3xl mx-auto relative z-20 -mt-24">
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 shadow-2xl shadow-purple-900/10 dark:shadow-black/50 border border-slate-100 dark:border-slate-800">
            <div className="flex flex-col items-center mb-8">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-4 transform rotate-3">
                <Package className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-serif">Where is my package?</h2>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  value={tracking}
                  onChange={(e) => setTracking(e.target.value)}
                  placeholder="e.g. LUX-123456789" 
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none dark:text-white transition-all font-medium"
                />
              </div>
              <button 
                onClick={handleTrack}
                disabled={isTracking || !tracking}
                className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-600/20 hover:shadow-purple-600/40 disabled:opacity-70"
              >
                {isTracking ? "Locating..." : "Track Now"}
                {!isTracking && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>

            {/* Tracking Result */}
            {trackingResult && (
              <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-slate-50 dark:bg-slate-950/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 mb-8">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Order ID</p>
                      <p className="font-bold text-lg dark:text-white">{tracking}</p>
                    </div>
                    <div className="md:text-right">
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Estimated Delivery</p>
                      <p className="font-bold text-lg text-purple-600 dark:text-purple-400">{trackingResult.estimatedDelivery}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Current Status</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{trackingResult.location}</p>
                    <p className="text-xs text-slate-400 mt-1">Carrier: {trackingResult.carrier}</p>
                  </div>
                </div>

                {/* Timeline */}
                <div className="relative">
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 rounded-full hidden md:block z-0"></div>
                  <div 
                    className="absolute top-1/2 left-0 h-1 bg-purple-500 -translate-y-1/2 rounded-full hidden md:block z-0 transition-all duration-1000" 
                    style={{ width: trackingResult.step >= 3 ? '100%' : trackingResult.step === 2 ? '50%' : '0%' }}
                  ></div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center relative z-10">
                    <div className={`bg-white dark:bg-slate-900 p-4 rounded-xl border-2 ${trackingResult.step >= 1 ? 'border-purple-500 shadow-md' : 'border-transparent'} transition-all`}>
                      <CheckCircle2 className={`w-8 h-8 mx-auto mb-3 ${trackingResult.step >= 1 ? 'text-purple-500' : 'text-slate-400'}`} />
                      <h4 className={`font-semibold text-sm ${trackingResult.step >= 1 ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Order Confirmed</h4>
                    </div>
                    
                    <div className={`bg-white dark:bg-slate-900 p-4 rounded-xl border-2 ${trackingResult.step >= 2 ? 'border-purple-500 shadow-md' : 'border-transparent'} transition-all`}>
                      <Package className={`w-8 h-8 mx-auto mb-3 ${trackingResult.step >= 2 ? 'text-purple-500' : 'text-slate-400'}`} />
                      <h4 className={`font-semibold text-sm ${trackingResult.step >= 2 ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Shipped</h4>
                    </div>
                    
                    <div className={`bg-white dark:bg-slate-900 p-4 rounded-xl border-2 ${trackingResult.step >= 3 ? 'border-purple-500 shadow-md' : 'border-transparent'} transition-all`}>
                      <MapPin className={`w-8 h-8 mx-auto mb-3 ${trackingResult.step >= 3 ? 'text-emerald-500' : 'text-slate-400'}`} />
                      <h4 className={`font-semibold text-sm ${trackingResult.step >= 3 ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Delivered</h4>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {!trackingResult && (
              <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="opacity-40">
                  <CheckCircle2 className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Order Confirmed</h4>
                </div>
                <div className="opacity-40">
                  <Package className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Shipped</h4>
                </div>
                <div className="opacity-40">
                  <MapPin className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Delivered</h4>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
