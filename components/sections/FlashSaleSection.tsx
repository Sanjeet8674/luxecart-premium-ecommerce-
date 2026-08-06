"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Heart, ArrowRight, Star } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import type { ProductCard } from "@/types";

// Mock flash sale products with real high-quality images
const flashSaleProducts: ProductCard[] = [
  { id: "1", name: "Sony WH-1000XM5 Headphones", slug: "sony-wh1000xm5", price: 34990, discountPrice: 19999, discountPct: 43, thumbnail: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop", brand: "Sony", stock: 12, avgRating: 4.8, reviewCount: 2341 },
  { id: "2", name: "Apple Watch Series 9", slug: "apple-watch-9", price: 42900, discountPrice: 29999, discountPct: 30, thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop", brand: "Apple", stock: 5, avgRating: 4.9, reviewCount: 891 },
  { id: "3", name: "Samsung Galaxy Buds Pro", slug: "samsung-galaxy-buds-pro", price: 14999, discountPrice: 8999, discountPct: 40, thumbnail: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop", brand: "Samsung", stock: 28, avgRating: 4.6, reviewCount: 542 },
  { id: "4", name: "Nike Air Jordan 1 Retro", slug: "nike-air-jordan-1", price: 9999, discountPrice: 5999, discountPct: 40, thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop", brand: "Nike", stock: 3, avgRating: 4.7, reviewCount: 1120 },
];

function useCountdown(targetHours = 24) {
  const [timeLeft, setTimeLeft] = useState({ h: targetHours, m: 0, s: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const end = new Date();
    end.setHours(end.getHours() + targetHours);

    const tick = () => {
      const diff = Math.max(0, end.getTime() - Date.now());
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ h, m, s });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetHours]);

  if (!mounted) return { h: targetHours, m: 0, s: 0 };
  return timeLeft;
}

export function FlashSaleSection() {
  const { h, m, s } = useCountdown(23);
  const addItem = useCartStore((st) => st.addItem);
  const openCart = useCartStore((st) => st.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();

  const handleAddToCart = (product: ProductCard) => {
    addItem(product);
    toast.success(`${product.name} added to cart!`, { icon: "🛒" });
    openCart();
  };

  return (
    <section className="pt-4 pb-10 bg-background" id="flash-sale">
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="section-heading flex items-center gap-2">
                <span className="w-2 h-6 bg-red-600 rounded-sm inline-block"></span>
                Flash Sale
              </h2>
              <p className="text-muted-foreground text-sm mt-1">Don't miss out on these limited time offers.</p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-3 bg-secondary/30 p-3 rounded-xl border border-white/5">
            <span className="text-sm font-medium text-muted-foreground mr-2">Ends in:</span>
            <div className="flex items-center gap-2">
              <CountdownDigit value={h} label="Hours" />
              <span className="text-lg font-bold text-primary mb-4">:</span>
              <CountdownDigit value={m} label="Mins" />
              <span className="text-lg font-bold text-primary mb-4">:</span>
              <CountdownDigit value={s} label="Secs" />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashSaleProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="product-card group relative shadow-md bg-card"
            >
              {/* Badge */}
              <div className="absolute top-3 left-3 z-10">
                <span className="px-2 py-1 bg-red-600 text-white text-[10px] font-bold tracking-wider uppercase rounded-sm shadow-sm">
                  -{product.discountPct}% OFF
                </span>
              </div>

              {/* Wishlist */}
              <button
                onClick={() => toggleItem(product)}
                className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md
                  ${isWishlisted(product.id) ? "bg-red-500 text-white" : "bg-black/20 text-white hover:bg-black/50"} 
                  transition-all`}
                id={`wishlist-${product.id}`}
                aria-label="Add to wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted(product.id) ? "fill-white" : ""}`} />
              </button>

              {/* Image */}
              <Link href={`/product/${product.slug}`}>
                <div className="relative aspect-square bg-secondary/50 overflow-hidden">
                  {product.thumbnail ? (
                    <Image
                      src={product.thumbnail}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">No Image</div>
                  )}
                </div>
              </Link>

              {/* Info */}
              <div className="p-5 space-y-3">
                {product.brand && (
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{product.brand}</p>
                )}
                <Link href={`/product/${product.slug}`}>
                  <h3 className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors leading-tight">
                    {product.name}
                  </h3>
                </Link>

                {/* Rating */}
                {product.avgRating && (
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[1,2,3,4,5].map((n) => (
                        <Star key={n} className={`w-3.5 h-3.5 ${n <= Math.round(product.avgRating!) ? "fill-accent-400 text-accent-400" : "text-muted-foreground/30"}`} />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">({product.reviewCount?.toLocaleString()})</span>
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-lg font-bold text-foreground">
                    {formatPrice(product.discountPrice!)}
                  </span>
                  <span className="text-sm font-medium text-muted-foreground line-through">
                    {formatPrice(product.price)}
                  </span>
                </div>

                {/* Stock bar */}
                {product.stock < 15 && (
                  <div className="pt-2">
                    <div className="flex justify-between text-[11px] font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
                      <span className="text-red-400">Only {product.stock} left!</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-500 rounded-full"
                        style={{ width: `${Math.round((1 - product.stock / 30) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Add to Cart */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full mt-4 bg-white text-black hover:bg-gray-200 transition-colors py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2"
                  id={`add-cart-${product.id}`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/shop?filter=sale" className="btn-secondary gap-2 inline-flex" id="flash-sale-view-all">
            View All Flash Deals <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CountdownDigit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center bg-background border border-border rounded-lg min-w-[50px] py-1.5 shadow-sm">
      <span className="text-lg font-bold text-foreground leading-none">{String(value).padStart(2, "0")}</span>
      <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mt-0.5">{label}</span>
    </div>
  );
}
