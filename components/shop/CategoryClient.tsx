"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Grid3X3, List, ChevronDown, Search, Heart, ShoppingCart, Star } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";
import { allProducts } from "@/lib/mockData";

export function CategoryClient({ category }: { category: any }) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("newest");
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();

  const filtered = allProducts
    .filter((p) => p.category === category.name || (category.slug === 'home-living' && p.category === 'Home & Living'))
    .sort((a, b) => {
      if (sort === "price_asc") return (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price);
      if (sort === "price_desc") return (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price);
      if (sort === "popular") return b.reviewCount - a.reviewCount;
      return 0;
    });

  // Dynamic hero background based on category
  const getHeroGradient = (slug: string) => {
    const gradients: Record<string, string> = {
      'electronics': 'from-blue-900/40 to-cyan-500/10',
      'fashion': 'from-pink-900/40 to-rose-500/10',
      'home-living': 'from-amber-900/40 to-orange-500/10',
      'beauty': 'from-purple-900/40 to-fuchsia-500/10',
      'sports': 'from-emerald-900/40 to-teal-500/10',
      'books': 'from-indigo-900/40 to-blue-500/10',
    };
    return gradients[slug] || 'from-slate-900/40 to-purple-500/10';
  };

  const getHeroImage = (slug: string) => {
    const images: Record<string, string> = {
      'electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2070&auto=format&fit=crop',
      'fashion': 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop',
      'home-living': 'https://images.unsplash.com/photo-1618220179428-22790b46a0eb?q=80&w=2070&auto=format&fit=crop',
      'beauty': 'https://images.unsplash.com/photo-1596462502278-27bf85033e5a?q=80&w=2071&auto=format&fit=crop',
      'sports': 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop',
      'books': 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop',
    };
    return images[slug] || 'https://images.unsplash.com/photo-1618220179428-22790b46a0eb?q=80&w=2070&auto=format&fit=crop';
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen pb-20">
      
      {/* Category Hero */}
      <div className="relative bg-slate-900 overflow-hidden py-12 lg:py-16 border-b border-white/5 flex items-center justify-center text-center">
        {/* Full Hero Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-80 contrast-125 saturate-150 brightness-110 transform hover:scale-105 transition-transform duration-1000"
          style={{ backgroundImage: `url('/hero-podium.png')` }}
        ></div>
        <div className={`absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent`}></div>
        <div className={`absolute inset-0 bg-gradient-to-r ${getHeroGradient(category.slug)} opacity-60 mix-blend-overlay`}></div>
        
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 container-xl px-4 mx-auto flex flex-col items-center">
          <div className="flex items-center gap-2 text-sm text-slate-300 mb-6 font-medium bg-black/40 px-5 py-2 rounded-full backdrop-blur-md border border-white/10">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-slate-500">/</span>
            <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
            <span className="text-slate-500">/</span>
            <span className="text-white">{category.name}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-black tracking-tight text-white mb-6 drop-shadow-2xl">
            {category.name}
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
            {category.description || `Explore our premium collection of ${category.name.toLowerCase()} selected for quality and style.`}
          </p>
        </div>
      </div>

      <div className="container-xl px-4 mx-auto pb-12">
        {/* Top Toolbar */}
        <div className="relative z-20 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 -mt-8 mb-10 p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/20">
          
          <div className="flex items-center gap-2 text-sm font-medium px-4 text-slate-500">
            Showing <span className="text-purple-600 dark:text-purple-400 font-bold">{filtered.length}</span> products
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 w-full md:w-auto">
            {/* Sort */}
            <div className="relative shrink-0">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="pl-4 pr-10 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 focus:border-purple-500 outline-none text-slate-900 dark:text-white appearance-none cursor-pointer transition-all font-medium"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-slate-400" />
            </div>

            {/* View Toggles */}
            <div className="flex bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1 shrink-0">
              <button onClick={() => setView("grid")} className={`p-2 rounded-lg transition-all ${view === "grid" ? "bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 shadow-sm" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setView("list")} className={`p-2 rounded-lg transition-all ${view === "list" ? "bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 shadow-sm" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}>
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="w-full">
          {filtered.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-16 text-center flex flex-col items-center justify-center">
              <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10 text-slate-300 dark:text-slate-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-3">No products in this category yet</h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
                We're currently restocking our {category.name} collection. Check back soon for new arrivals!
              </p>
              <Link 
                href="/shop"
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-600/20"
              >
                Browse All Products
              </Link>
            </div>
          ) : (
            <motion.div
              layout
              className={view === "grid" ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6" : "flex flex-col gap-4"}
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                  className={`group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-xl hover:shadow-purple-900/5 transition-all duration-300 ${view === "list" ? "flex flex-row" : "flex flex-col"}`}
                >
                  {/* Image Area */}
                  <div className={`relative overflow-hidden bg-slate-50 dark:bg-slate-800/50 ${view === "list" ? "w-48 shrink-0 border-r border-slate-200 dark:border-slate-800" : "w-full pt-[75%]"}`}>
                    <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
                      {product.discountPct && (
                        <span className="px-2 py-1 bg-red-500 text-white font-bold text-[10px] rounded-lg shadow-sm">
                          -{product.discountPct}% OFF
                        </span>
                      )}
                    </div>
                    
                    <button
                      onClick={(e) => { e.preventDefault(); toggleItem(product); }}
                      className={`absolute top-3 right-3 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm
                        ${isWishlisted(product.id) ? "bg-red-500 text-white scale-110" : "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-400 hover:text-red-500 hover:scale-110"}`}
                    >
                      <Heart className={`w-5 h-5 ${isWishlisted(product.id) ? "fill-white" : ""}`} />
                    </button>
                    
                    <Link href={`/product/${product.slug}`}>
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 mix-blend-multiply dark:mix-blend-normal"
                      />
                    </Link>

                    {/* Add to Cart Overlay */}
                    {view === "grid" && (
                      <div className={`absolute bottom-0 left-0 right-0 pb-4 flex justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20`}>
                        <button
                          onClick={() => { addItem(product); toast.success("Added to cart!", { icon: "🛒" }); openCart(); }}
                          className="w-[80%] py-2.5 bg-slate-900/90 dark:bg-white/95 backdrop-blur-md text-white dark:text-slate-900 text-sm font-bold rounded-full flex items-center justify-center gap-2 hover:bg-slate-900 dark:hover:bg-white transition-colors shadow-lg shadow-black/20"
                        >
                          <ShoppingCart className="w-4 h-4" /> Add to Cart
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Content Area */}
                  <div className={`p-5 flex flex-col justify-between flex-1 ${view === "list" ? "justify-center gap-2" : "gap-3"}`}>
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
                        <span className="text-xs text-slate-500">({product.reviewCount.toLocaleString()} reviews)</span>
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
                      
                      {view === "list" && (
                        <button
                          onClick={() => { addItem(product); toast.success("Added to cart!", { icon: "🛒" }); openCart(); }}
                          className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity"
                        >
                          <ShoppingCart className="w-4 h-4" /> Add
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
