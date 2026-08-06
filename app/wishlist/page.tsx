"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingCart, Trash2, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  
  // Hydration fix for Zustand persist
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
        
        {/* Premium Hero */}
        <section className="bg-slate-900 pt-16 pb-12 border-b border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-80 contrast-125 saturate-150 brightness-110 mix-blend-luminosity dark:mix-blend-normal"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/10 via-slate-900/40 to-slate-50 dark:to-slate-950"></div>
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-500/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="container-xl px-4 mx-auto relative z-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 shadow-xl shadow-red-500/10">
              <Heart className="w-8 h-8 text-red-400 fill-red-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-black text-white mb-4">
              Your Wishlist
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              {items.length === 0 
                ? "You haven't saved any items yet." 
                : `You have ${items.length} item${items.length === 1 ? '' : 's'} saved for later.`}
            </p>
          </div>
        </section>

        <div className="container-xl px-4 mx-auto py-12">
          {items.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-16 text-center flex flex-col items-center justify-center max-w-3xl mx-auto shadow-xl shadow-slate-200/50 dark:shadow-black/20">
              <div className="w-32 h-32 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-8 relative">
                <Heart className="w-12 h-12 text-slate-300 dark:text-slate-600" />
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center border-4 border-slate-50 dark:border-slate-800">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                </div>
              </div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-4">Your wishlist is empty</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md">
                Looks like you haven't found your favorite items yet. Explore our premium collection and click the heart icon to save them here.
              </p>
              <Link 
                href="/shop"
                className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-600/20 flex items-center gap-2 group"
              >
                Start Exploring <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-serif font-bold text-2xl text-slate-900 dark:text-white">Saved Items</h2>
                <button 
                  onClick={clearWishlist}
                  className="px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Clear All
                </button>
              </div>

              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {items.map(({ product, productId }, i) => (
                    <motion.div
                      key={productId}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-xl hover:shadow-purple-900/5 transition-all duration-300 flex flex-col"
                    >
                      {/* Image Area */}
                      <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-800/50 w-full pt-[75%]">
                        <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
                          {product.discountPct && (
                            <span className="px-2 py-1 bg-red-500 text-white font-bold text-[10px] rounded-lg shadow-sm">
                              -{product.discountPct}% OFF
                            </span>
                          )}
                        </div>
                        
                        <button
                          onClick={() => removeItem(productId)}
                          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        
                        <Link href={`/product/${product.slug}`}>
                          <img
                            src={product.thumbnail}
                            alt={product.name}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 mix-blend-multiply dark:mix-blend-normal"
                          />
                        </Link>
                      </div>

                      {/* Content Area */}
                      <div className="p-5 flex flex-col justify-between flex-1 gap-3">
                        <div>
                          <p className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-1.5">{product.brand}</p>
                          <Link href={`/product/${product.slug}`}>
                            <h3 className="font-bold text-slate-900 dark:text-white line-clamp-2 hover:text-purple-600 dark:hover:text-purple-400 transition-colors leading-tight mb-2">
                              {product.name}
                            </h3>
                          </Link>
                          
                          <div className="flex items-center gap-1.5 mb-2">
                            <div className="flex items-center text-amber-400">
                              <Star className="w-3.5 h-3.5 fill-current" />
                            </div>
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{product.avgRating}</span>
                            <span className="text-xs text-slate-500">({product.reviewCount?.toLocaleString() || '0'} reviews)</span>
                          </div>
                        </div>
                        
                        <div className="flex items-end justify-between mt-auto pt-2">
                          <div className="flex flex-col">
                            {product.discountPrice && (
                              <span className="text-xs font-semibold text-slate-400 line-through mb-0.5">
                                {formatPrice(product.price)}
                              </span>
                            )}
                            <span className="text-lg font-black text-slate-900 dark:text-white leading-none">
                              {formatPrice(product.discountPrice ?? product.price)}
                            </span>
                          </div>
                          
                          <button
                            onClick={() => { addItem(product); toast.success("Added to cart!"); openCart(); }}
                            className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl flex items-center gap-2 hover:bg-purple-600 hover:text-white transition-colors"
                          >
                            <ShoppingCart className="w-4 h-4" /> Add
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
