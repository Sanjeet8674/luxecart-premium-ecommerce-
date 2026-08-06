"use client";

import { useCartStore } from "@/store/cartStore";
import { formatPrice, calculateGST, calculateShipping } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, CreditCard, ShoppingBag, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import Image from "next/image";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCartStore();
  const [step, setStep] = useState<"details" | "payment" | "success">("details");
  
  const sub = subtotal();
  const shipping = calculateShipping(sub);
  const gst = calculateGST(sub);
  const total = sub + shipping + gst;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "details") {
      setStep("payment");
    } else {
      clearCart();
      setStep("success");
      toast.success("Order placed successfully!");
    }
  };

  if (step === "success") {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen pt-24 pb-12 flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-black tracking-tight mb-4 text-foreground">Order Confirmed!</h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
          Thank you for shopping with LuxeCart. Your order has been placed successfully and will be delivered soon.
        </p>
        <Link href="/shop" className="btn-primary px-10 py-4 text-lg rounded-xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all hover:-translate-y-1">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0 && step !== "success") {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-bold mb-3 text-foreground">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8 text-lg">You need items in your cart to proceed to checkout.</p>
        <Link href="/shop" className="btn-primary px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
      {/* Checkout Header Banner */}
      <div className="bg-primary/5 border-b border-primary/10 pt-8 pb-10">
        <div className="container-xl max-w-6xl mx-auto px-4">
          <Link href="/shop" className="text-primary hover:text-primary/80 font-medium flex items-center gap-2 text-sm mb-6 w-fit transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Shop
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-black tracking-tight text-foreground">Secure Checkout</h1>
              <p className="text-muted-foreground mt-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-500" /> 
                256-bit SSL encrypted & secure
              </p>
            </div>
            <div className="flex gap-2 text-sm font-medium">
              <div className={`px-4 py-1.5 rounded-full ${step === 'details' ? 'bg-primary text-white' : 'bg-primary/20 text-primary'}`}>
                1. Shipping
              </div>
              <div className={`px-4 py-1.5 rounded-full ${step === 'payment' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-800 text-muted-foreground'}`}>
                2. Payment
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container-xl max-w-6xl mx-auto py-10 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Form Area */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-border shadow-sm">
              {step === "details" ? (
                <form onSubmit={handlePlaceOrder} className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm">1</span>
                      Shipping Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">First Name</label>
                        <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Last Name</label>
                        <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Doe" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                        <input type="email" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="john@example.com" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Street Address</label>
                        <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="123 Main St" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">City</label>
                        <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Mumbai" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Postal Code</label>
                        <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="400001" />
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-foreground text-background hover:bg-foreground/90 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-foreground/10">
                    Continue to Payment
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePlaceOrder} className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm">2</span>
                      Payment Details
                    </h2>
                    
                    <div className="p-4 border-2 border-primary/30 rounded-2xl bg-primary/5 flex items-start gap-4 mb-8">
                      <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shrink-0 shadow-sm">
                        <CreditCard className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">Demo Payment Gateway</p>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">This is a mock checkout. No real money will be deducted. You can safely click pay.</p>
                      </div>
                    </div>
                    
                    <div className="space-y-5 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-border">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Card Number</label>
                        <input type="text" required className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono" placeholder="4111 1111 1111 1111" defaultValue="4111 1111 1111 1111" />
                      </div>
                      <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Expiry Date</label>
                          <input type="text" required className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono" placeholder="MM/YY" defaultValue="12/26" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 dark:text-slate-300">CVV</label>
                          <input type="password" required className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono" placeholder="123" defaultValue="123" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 pt-4 border-t border-border mt-8">
                    <button type="button" onClick={() => setStep("details")} className="px-6 py-4 rounded-xl font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors">
                      Back
                    </button>
                    <button type="submit" className="flex-1 btn-primary py-4 text-lg font-bold shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                      Pay Securely {formatPrice(total)}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
  
          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-border shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-6 pb-4 border-b border-border">Order Summary</h2>
              
              {/* Product Images and Details */}
              <div className="space-y-5 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-4 items-center group">
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden shrink-0 relative border border-border">
                      <img 
                        src={item.product.thumbnail} 
                        alt={item.product.name} 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-foreground text-background rounded-full text-xs font-bold flex items-center justify-center border-2 border-white dark:border-slate-900 z-10">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0 py-1">
                      <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-1">{item.product.brand}</p>
                      <h4 className="text-sm font-bold text-foreground leading-tight line-clamp-2 mb-1">{item.product.name}</h4>
                      <p className="font-bold text-sm text-slate-700 dark:text-slate-300">{formatPrice((item.product.discountPrice ?? item.product.price) * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-foreground">{formatPrice(sub)}</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-400">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-500 font-bold" : "text-foreground"}>
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-400">
                  <span>GST (18%)</span>
                  <span className="text-foreground">{formatPrice(gst)}</span>
                </div>
                
                <div className="h-px bg-border my-2" />
                
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="text-2xl font-black text-primary">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
  
        </div>
      </div>
    </div>
  );
}
