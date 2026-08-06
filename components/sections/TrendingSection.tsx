"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, TrendingUp, Star, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import type { ProductCard } from "@/types";

const trending: ProductCard[] = [
  { id: "20", name: "Levi's 511 Slim Jeans", slug: "levis-511-slim", price: 3999, discountPrice: 2499, thumbnail: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop", brand: "Levi's", stock: 40, avgRating: 4.5, reviewCount: 3201, discountPct: 37 },
  { id: "21", name: "OnePlus 13 5G", slug: "oneplus-13", price: 69999, discountPrice: 59999, thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop", brand: "OnePlus", stock: 12, avgRating: 4.6, reviewCount: 2140, discountPct: 14 },
  { id: "22", name: "Titan Edge Watch", slug: "titan-edge", price: 8995, discountPrice: 6499, thumbnail: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop", brand: "Titan", stock: 25, avgRating: 4.4, reviewCount: 890, discountPct: 27 },
  { id: "23", name: "IKEA ALEX Desk", slug: "ikea-alex-desk", price: 14999, discountPrice: 11499, thumbnail: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=800&auto=format&fit=crop", brand: "IKEA", stock: 8, avgRating: 4.3, reviewCount: 567, discountPct: 23 },
  { id: "24", name: "L'Oréal Serum", slug: "loreal-serum", price: 1299, discountPrice: 899, thumbnail: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop", brand: "L'Oréal", stock: 60, avgRating: 4.7, reviewCount: 4520, discountPct: 30 },
  { id: "25", name: "Puma Running Shoes", slug: "puma-shoes", price: 5999, discountPrice: 3999, thumbnail: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format&fit=crop", brand: "Puma", stock: 18, avgRating: 4.5, reviewCount: 1230, discountPct: 33 },
];

export function TrendingSection() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  return (
    <section className="pt-8 pb-16 bg-background" id="trending">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-foreground text-background shadow-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h2 className="section-heading tracking-tight">Trending Now</h2>
              <p className="text-muted-foreground text-sm mt-1">What everyone is buying</p>
            </div>
          </div>
          <Link href="/shop?filter=trending" className="btn-secondary gap-2 hidden md:flex">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trending.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-5 p-5 bg-card border border-border/60 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] rounded-2xl hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 group relative"
            >
              {/* Rank Badge */}
              <div className="absolute -top-3 -left-3 w-9 h-9 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-sm shadow-md z-10 border-[3px] border-background">
                #{i + 1}
              </div>

              {/* Image */}
              <Link href={`/product/${product.slug}`} className="shrink-0 relative w-[120px] h-[120px] rounded-xl overflow-hidden bg-secondary/20">
                <Image
                  src={product.thumbnail}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 33vw, 25vw"
                />
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                {product.brand && (
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">{product.brand}</p>
                )}
                <Link href={`/product/${product.slug}`}>
                  <h3 className="text-base font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors leading-tight">{product.name}</h3>
                </Link>
                <div className="flex items-center gap-1.5 mt-2">
                  <Star className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
                  <span className="text-[12px] font-medium text-muted-foreground">{product.avgRating} ({product.reviewCount?.toLocaleString()})</span>
                </div>
                <div className="flex items-center justify-between mt-auto pt-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground text-base">{formatPrice(product.discountPrice ?? product.price)}</span>
                    {product.discountPrice && (
                      <span className="text-[11px] text-muted-foreground line-through font-medium">{formatPrice(product.price)}</span>
                    )}
                  </div>
                  <button
                    onClick={() => { addItem(product); toast.success("Added to cart!", { icon: "✅" }); openCart(); }}
                    className="w-9 h-9 rounded-full bg-foreground text-background hover:bg-foreground/80 flex items-center justify-center transition-colors shadow-sm"
                    aria-label="Add to cart"
                  >
                    <ShoppingCart className="w-4 h-4" />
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
