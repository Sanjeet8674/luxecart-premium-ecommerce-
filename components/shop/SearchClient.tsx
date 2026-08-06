"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Grid3X3, List, Search as SearchIcon, X, ChevronDown, Check, Star, ShoppingCart, Heart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { allProducts } from "@/lib/mockData";

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

export function SearchClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState(initialQuery);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  // Sync search state if URL changes
  useEffect(() => {
    setSearch(initialQuery);
  }, [initialQuery]);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();

  const categories = ["All", ...Array.from(new Set(allProducts.map((p) => p.category)))];

  const filtered = allProducts
    .filter((p) => {
      const searchLower = search.toLowerCase();
      const matchSearch = p.name.toLowerCase().includes(searchLower) || 
                          p.brand.toLowerCase().includes(searchLower) ||
                          p.description.toLowerCase().includes(searchLower) ||
                          p.category.toLowerCase().includes(searchLower);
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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header Section */}
      <section className="bg-slate-900 pt-8 pb-12 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-transparent"></div>
        <div className="container-xl px-4 mx-auto relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-slate-600">/</span>
            <span className="text-purple-300">Search Results for "{initialQuery}"</span>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold font-serif text-white mb-2 tracking-tight">Search Results</h1>
              <p className="text-slate-400 font-medium">
                <span className="text-white">{filtered.length}</span> products found for "{search}"
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Premium Search Box */}
              <div className="relative flex-1 md:w-80 group">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-10 py-3.5 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:border-purple-500/50 outline-none text-white placeholder:text-slate-500 transition-all font-medium backdrop-blur-md"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors p-1">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              {/* Premium Sort */}
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="pl-4 pr-10 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 focus:border-purple-500/50 outline-none text-white appearance-none cursor-pointer transition-all font-medium backdrop-blur-md"
                >
                  {sortOptions.map((o) => (
                    <option key={o.value} value={o.value} className="bg-slate-900">{o.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-slate-400" />
              </div>
              
              {/* View Toggles & Filter */}
              <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 backdrop-blur-md">
                <button 
                  onClick={() => setView("grid")} 
                  className={`p-2.5 rounded-lg transition-all ${view === "grid" ? "bg-purple-600 text-white shadow-lg shadow-purple-900/50" : "text-slate-400 hover:text-white hover:bg-white/10"}`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setView("list")} 
                  className={`p-2.5 rounded-lg transition-all ${view === "list" ? "bg-purple-600 text-white shadow-lg shadow-purple-900/50" : "text-slate-400 hover:text-white hover:bg-white/10"}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
              
              <button 
                onClick={() => setFilterOpen(!filterOpen)} 
                className={`px-4 py-3.5 rounded-xl border font-bold text-sm flex items-center gap-2 transition-all backdrop-blur-md ${filterOpen ? "bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-900/50" : "bg-white/5 border-white/10 text-white hover:bg-white/10"}`}
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container-xl px-4 py-8 mx-auto flex flex-col md:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div
              initial={{ opacity: 0, width: 0, scale: 0.95 }}
              animate={{ opacity: 1, width: "auto", scale: 1 }}
              exit={{ opacity: 0, width: 0, scale: 0.95 }}
              className="md:w-72 shrink-0 overflow-hidden"
            >
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-black/20 w-72">
                
                {/* Categories */}
                <div className="mb-8">
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    Category
                  </h3>
                  <div className="space-y-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between ${
                          selectedCategory === cat 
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
                
                {/* Price */}
                <div className="mb-8">
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-4">Price Range</h3>
                  <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white mb-4 bg-slate-50 dark:bg-slate-950 py-2 px-4 rounded-xl border border-slate-100 dark:border-slate-800">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={200000}
                    step={1000}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-purple-600 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                
                <button 
                  onClick={() => { setSelectedCategory("All"); setPriceRange([0, 200000]); setSearch(""); }} 
                  className="w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-colors text-sm"
                >
                  Clear All Filters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Grid */}
        <div className="flex-1 w-full">
          {filtered.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                <SearchIcon className="w-10 h-10 text-slate-300 dark:text-slate-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-3">No matching products</h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                We couldn't find anything matching "{search}" in {selectedCategory}. Try adjusting your filters or search for something else.
              </p>
              <button 
                onClick={() => { setSelectedCategory("All"); setPriceRange([0, 200000]); setSearch(""); }}
                className="mt-8 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-600/20"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"}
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
                  {/* Image Container */}
                  <div className={`relative overflow-hidden bg-slate-50 dark:bg-slate-800/50 ${view === "list" ? "w-48 shrink-0 border-r border-slate-200 dark:border-slate-800" : "w-full pt-[75%]"}`}>
                    {product.discountPct && (
                      <span className="absolute top-3 left-3 z-20 px-2 py-1 bg-red-500 text-white font-bold text-xs rounded-lg shadow-sm">
                        -{product.discountPct}%
                      </span>
                    )}
                    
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
                      <div className={`absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20`}>
                        <button
                          onClick={() => { addItem(product); toast.success("Added to cart!", { icon: "🛒" }); openCart(); }}
                          className="w-full py-3 bg-slate-900/90 dark:bg-white/90 backdrop-blur-md text-white dark:text-slate-900 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-slate-900 dark:hover:bg-white transition-colors shadow-lg"
                        >
                          <ShoppingCart className="w-4 h-4" /> Add to Cart
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Content Container */}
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
          )}
        </div>
      </div>
    </div>
  );
}
