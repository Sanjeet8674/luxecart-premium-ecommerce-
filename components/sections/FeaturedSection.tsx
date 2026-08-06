"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight, ShoppingCart, Heart, Star, BadgeCheck } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import type { ProductCard } from "@/types";

const featured: ProductCard[] = [
  { id: "30", name: "Sony A7 IV Full Frame Camera", slug: "sony-a7-iv", price: 229990, discountPrice: 199990, thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop", brand: "Sony", stock: 4, avgRating: 4.9, reviewCount: 312, discountPct: 13 },
  { id: "31", name: "Bose QuietComfort Ultra", slug: "bose-qc-ultra", price: 35900, discountPrice: 27999, thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop", brand: "Bose", stock: 9, avgRating: 4.8, reviewCount: 891, discountPct: 22 },
  { id: "32", name: "LG OLED 65\" 4K TV", slug: "lg-oled-65", price: 199990, discountPrice: 159990, thumbnail: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800&auto=format&fit=crop", brand: "LG", stock: 3, avgRating: 4.9, reviewCount: 204, discountPct: 20 },
  { id: "33", name: "MacBook Pro 16\"", slug: "macbook-pro-16", price: 249900, discountPrice: 229900, thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop", brand: "Apple", stock: 5, avgRating: 4.9, reviewCount: 1420, discountPct: 8 },
  { id: "34", name: "DJI Mini 3 Pro Drone", slug: "dji-mini-3-pro", price: 89990, discountPrice: 75990, thumbnail: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=800&auto=format&fit=crop", brand: "DJI", stock: 15, avgRating: 4.7, reviewCount: 540, discountPct: 15 },
];

export function FeaturedSection() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        // If we reached the end, scroll back to start, else scroll right
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // approx width of card + gap (300px + 24px)
          scrollRef.current.scrollBy({ left: 324, behavior: 'smooth' }); 
        }
      }
    }, 3500); // Autoscroll every 3.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="pt-2 pb-16 overflow-hidden" id="featured">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-accent-500 text-sm font-bold mb-1 uppercase tracking-widest flex items-center gap-1.5">
              <BadgeCheck className="w-4 h-4" /> Editor&apos;s Choice
            </p>
            <h2 className="section-heading">Featured Products</h2>
            <p className="section-subheading">Handpicked premium products just for you</p>
          </div>
          <Link href="/shop?filter=featured" className="btn-secondary gap-2 hidden md:flex">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Swipeable container */}
        <div ref={scrollRef} className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 -mx-4 px-4 md:mx-0 md:px-0 hide-scrollbar scroll-smooth">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="shrink-0 w-[85vw] sm:w-[320px] lg:w-[calc(25%-1.125rem)] snap-start product-card group shadow-sm hover:shadow-md bg-card border border-border/50 relative overflow-hidden rounded-2xl"
            >
              {/* Badges */}
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                <span className="px-2 py-1 bg-foreground text-background text-[10px] font-bold uppercase tracking-wider rounded-sm">Featured</span>
                {product.discountPct && (
                  <span className="px-2 py-1 bg-red-600 text-white text-[10px] font-bold tracking-wider uppercase rounded-sm">-{product.discountPct}%</span>
                )}
              </div>
              <button
                onClick={() => toggleItem(product)}
                className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all backdrop-blur-md
                  ${isWishlisted(product.id) ? "bg-red-500 text-white scale-110 shadow-md" : "bg-black/20 text-white hover:bg-black/50"}`}
                id={`featured-wishlist-${product.id}`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted(product.id) ? "fill-white" : ""}`} />
              </button>

              {/* Image */}
              <Link href={`/product/${product.slug}`}>
                <div className="aspect-square relative bg-secondary/30 flex items-center justify-center overflow-hidden">
                  <Image
                    src={product.thumbnail}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
              </Link>

              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{product.brand}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
                    <span className="text-xs font-medium">{product.avgRating}</span>
                    <span className="text-[10px] text-muted-foreground">({product.reviewCount})</span>
                  </div>
                </div>
                <Link href={`/product/${product.slug}`}>
                  <h3 className="font-semibold text-sm leading-snug hover:text-primary transition-colors line-clamp-2">{product.name}</h3>
                </Link>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-foreground">{formatPrice(product.discountPrice ?? product.price)}</span>
                  {product.discountPrice && (
                    <span className="text-xs text-muted-foreground line-through font-medium">{formatPrice(product.price)}</span>
                  )}
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => { addItem(product); toast.success("Added to cart!", { icon: "🛒" }); openCart(); }}
                    className="bg-foreground text-background hover:bg-foreground/90 transition-colors flex-1 text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2"
                    id={`featured-cart-${product.id}`}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
