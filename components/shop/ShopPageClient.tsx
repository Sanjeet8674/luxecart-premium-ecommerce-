"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Grid3X3, List, Search, X, ChevronDown, Check, Star, ShoppingCart, Heart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";
import { allProducts } from "@/lib/mockData";

const sortOptions = [
  { value: "newest", label: "Newest Arrivals" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "popular", label: "Top Rated" },
];

export function ShopPageClient() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory, priceRange, sort]);

  // Window resize handler for filter open state on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setFilterOpen(false);
      } else {
        setFilterOpen(true);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize(); // init
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();

  const categories = ["All", ...Array.from(new Set(allProducts.map((p) => p.category)))];

  const filtered = allProducts
    .filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
      const matchPrice = (p.discountPrice ?? p.price) >= priceRange[0] && (p.discountPrice ?? p.price) <= priceRange[1];
      return matchSearch && matchCategory && matchPrice;
    })
    .sort((a, b) => {
      if (sort === "price_asc") return (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price);
      if (sort === "price_desc") return (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price);
      if (sort === "popular") return b.reviewCount - a.reviewCount;
      return 0;
    });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedProducts = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen pb-20">
      
      {/* Premium Hero */}
      <div className="relative bg-slate-900 overflow-hidden py-10 lg:py-14 border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-amber-500/10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 container-xl px-4 mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-xs font-bold mb-4">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>Premium Selection</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight text-white mb-4">
              Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-300">Luxury</span>
            </h1>
            <p className="text-purple-100/80 text-base md:text-lg max-w-xl font-light leading-relaxed">
              Curated pieces for those who appreciate the finer things. Explore our complete collection of high-end electronics, fashion, and lifestyle products.
            </p>
          </div>
          <div className="relative flex justify-center lg:justify-end mt-6 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-amber-500/20 rounded-full blur-[80px]"></div>
            <img src="/hero-podium.png" alt="Premium Luxury Collection" className="relative z-10 w-full max-w-[320px] lg:max-w-[380px] max-h-[250px] lg:max-h-[320px] object-contain drop-shadow-2xl" />
          </div>
        </div>
      </div>

      <div className="container-xl px-4 mx-auto py-12">
        {/* Top Toolbar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-10 p-4 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/20">
          
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium px-4">
            <Link href="/" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-900 dark:text-white">Shop Collection</span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 w-full lg:w-auto">
            {/* Search */}
            <div className="relative w-full md:w-72 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
              <input
                type="text"
                placeholder="Search catalog..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 focus:border-purple-500 outline-none text-slate-900 dark:text-white placeholder:text-slate-500 transition-all font-medium"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-white p-1">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            
            {/* Sort */}
            <div className="relative shrink-0">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="pl-4 pr-10 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 focus:border-purple-500 outline-none text-slate-900 dark:text-white appearance-none cursor-pointer transition-all font-medium"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-slate-400" />
            </div>

            {/* View Toggles */}
            <div className="hidden md:flex bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1 shrink-0">
              <button onClick={() => setView("grid")} className={`p-2 rounded-lg transition-all ${view === "grid" ? "bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 shadow-sm" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setView("list")} className={`p-2 rounded-lg transition-all ${view === "list" ? "bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 shadow-sm" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}>
                <List className="w-4 h-4" />
              </button>
            </div>
            
            <button 
              onClick={() => setFilterOpen(!filterOpen)} 
              className={`md:hidden px-4 py-3 rounded-xl border font-bold text-sm flex items-center gap-2 transition-all ${filterOpen ? "bg-purple-600 border-purple-600 text-white shadow-lg" : "bg-slate-50 border-slate-200 text-slate-900"}`}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Sidebar */}
          <AnimatePresence>
            {filterOpen && (
              <motion.div
                initial={{ opacity: 0, width: 0, scale: 0.95 }}
                animate={{ opacity: 1, width: "auto", scale: 1 }}
                exit={{ opacity: 0, width: 0, scale: 0.95 }}
                className="md:w-72 shrink-0 sticky top-24 h-fit max-h-[calc(100vh-8rem)] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] rounded-[2rem]"
              >
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/20 w-72 flex flex-col gap-6">
                  
                  {/* Category Filter */}
                  <div>
                    <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-4">
                      Categories
                    </h3>
                    <div className="space-y-1 max-h-48 overflow-y-auto pr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                          className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                            ${selectedCategory === cat 
                              ? "bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400" 
                              : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                            }`}
                        >
                          {cat}
                          {selectedCategory === cat && <Check className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter */}
                  <div>
                    <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-4">Price Range</h3>
                    <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white mb-4 bg-slate-50 dark:bg-slate-950 py-2 px-4 rounded-xl border border-slate-100 dark:border-slate-800">
                      <span>{formatPrice(0)}</span>
                      <span>{formatPrice(priceRange[1])}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={200000}
                      step={1000}
                      value={priceRange[1]}
                      onChange={(e) => { setPriceRange([0, parseInt(e.target.value)]); setCurrentPage(1); }}
                      className="w-full accent-purple-600 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  <button 
                    onClick={() => { setSelectedCategory("All"); setPriceRange([0, 200000]); setSearch(""); }} 
                    className="w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-colors text-sm"
                  >
                    Clear All Filters
                  </button>

                  {/* Promotional Banner to fill gap */}
                  <div className="relative mt-2 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-900 p-5 text-white">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                    <Star className="w-6 h-6 text-amber-300 mb-3" />
                    <h4 className="font-serif font-bold text-lg leading-tight mb-2">LuxeCart Premium</h4>
                    <p className="text-purple-100 text-xs mb-4">Get free expedited shipping and exclusive access to limited drops.</p>
                    <button className="px-4 py-2 bg-white text-purple-900 text-xs font-bold rounded-lg hover:bg-slate-50 transition-colors">
                      Join Now
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Grid */}
          <div className="flex-1 w-full min-w-0">
            {filtered.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-16 text-center flex flex-col items-center justify-center">
                <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <Search className="w-10 h-10 text-slate-300 dark:text-slate-600" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-3">No matching products</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  We couldn't find any items matching your current filters. Try adjusting the category or price range.
                </p>
                <button 
                  onClick={() => { setSelectedCategory("All"); setPriceRange([0, 200000]); setSearch(""); }}
                  className="mt-8 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-600/20"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <motion.div
                  layout
                  className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"}
                >
                  {paginatedProducts.map((product, i) => (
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
                          {product.stock < 5 && (
                            <span className="px-2 py-1 bg-orange-500 text-white font-bold text-[10px] rounded-lg shadow-sm">
                              Only {product.stock} left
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

                        {/* Add to Cart Overlay (Grid view only) */}
                        {view === "grid" && (
                          <div className={`absolute bottom-0 left-0 right-0 p-4 pb-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 flex justify-center`}>
                            <button
                              onClick={() => { addItem(product); toast.success("Added to cart!", { icon: "🛒" }); openCart(); }}
                              className="w-3/4 max-w-[200px] py-2.5 bg-slate-900/95 dark:bg-white/95 backdrop-blur-md text-white dark:text-slate-900 text-sm font-bold rounded-full flex items-center justify-center gap-1.5 hover:scale-105 transition-all shadow-xl shadow-black/20"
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
                              className="px-4 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity"
                            >
                              <ShoppingCart className="w-4 h-4" /> Add to Cart
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center items-center gap-2">
                    <button 
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 rounded-xl text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 transition-colors"
                    >
                      Previous
                    </button>
                    
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <button 
                          key={i} 
                          onClick={() => setCurrentPage(i + 1)}
                          className={`w-10 h-10 rounded-xl text-sm font-bold flex items-center justify-center transition-all ${
                            currentPage === i + 1 
                              ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" 
                              : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                    
                    <button 
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 rounded-xl text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
