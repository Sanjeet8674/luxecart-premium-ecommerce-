"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShoppingCart, Sparkles } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import type { ProductCard } from "@/types";

const latest: ProductCard[] = [
  { id: "40", name: "Realme GT 6T 5G", slug: "realme-gt-6t", price: 34999, discountPrice: 29999, thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop", brand: "Realme", stock: 22, avgRating: 4.4, reviewCount: 231, discountPct: 14 },
  { id: "41", name: "Fossil Gen 6 Smartwatch", slug: "fossil-gen6", price: 22995, discountPrice: 15999, thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop", brand: "Fossil", stock: 11, avgRating: 4.3, reviewCount: 145, discountPct: 30 },
  { id: "42", name: "Noise ColorFit Pro 4", slug: "noise-colorfit-pro4", price: 3499, discountPrice: 1999, thumbnail: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=800&auto=format&fit=crop", brand: "Noise", stock: 80, avgRating: 4.1, reviewCount: 5678, discountPct: 42 },
  { id: "43", name: "Sony WH-1000XM5", slug: "sony-xm5", price: 29990, discountPrice: 24990, thumbnail: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop", brand: "Sony", stock: 35, avgRating: 4.8, reviewCount: 1201, discountPct: 16 },
  { id: "44", name: "WildCraft Ranger Backpack", slug: "wildcraft-ranger", price: 2999, discountPrice: 1999, thumbnail: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop", brand: "WildCraft", stock: 50, avgRating: 4.2, reviewCount: 876, discountPct: 33 },
  { id: "45", name: "Dior Sauvage Parfum", slug: "dior-sauvage", price: 12500, discountPrice: 10500, thumbnail: "https://images.unsplash.com/photo-1588675646184-f5b0b0b0b2de?q=80&w=800&auto=format&fit=crop", brand: "Dior", stock: 200, avgRating: 4.9, reviewCount: 3421, discountPct: 16 },
  { id: "46", name: "Nike Air Max 270", slug: "nike-air-max-270", price: 12999, discountPrice: 9999, thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop", brand: "Nike", stock: 28, avgRating: 4.7, reviewCount: 994, discountPct: 23 },
  { id: "47", name: "Dyson Supersonic", slug: "dyson-supersonic", price: 34900, discountPrice: 32900, thumbnail: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop", brand: "Dyson", stock: 45, avgRating: 4.8, reviewCount: 2345, discountPct: 6 },
];

export function LatestSection() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  return (
    <section className="pt-8 pb-20 container-xl" id="latest">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
        <div>
          <p className="text-primary text-sm font-bold mb-1 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> Just Arrived
          </p>
          <h2 className="section-heading">Latest Products</h2>
          <p className="section-subheading">Fresh drops and exclusive arrivals</p>
        </div>
        <Link href="/shop?sort=newest" className="btn-secondary gap-2 hidden md:flex">
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {latest.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="product-card group shadow-sm hover:shadow-md bg-card border border-border/50 relative overflow-hidden rounded-2xl flex flex-col"
          >
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2 py-1 bg-foreground text-background text-[10px] font-bold tracking-wider uppercase rounded-sm shadow-sm">New</span>
            </div>
            
            <Link href={`/product/${product.slug}`} className="block relative aspect-square bg-secondary/30 overflow-hidden">
              <Image
                src={product.thumbnail}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </Link>
            
            <div className="p-4 flex flex-col flex-grow space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{product.brand}</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
                  <span className="text-xs font-medium">{product.avgRating}</span>
                </div>
              </div>
              <Link href={`/product/${product.slug}`}>
                <h3 className="font-semibold text-sm leading-snug hover:text-primary transition-colors line-clamp-2">{product.name}</h3>
              </Link>
              <div className="flex items-center gap-2 mt-auto pt-2">
                <span className="text-base font-bold text-foreground">{formatPrice(product.discountPrice ?? product.price)}</span>
                {product.discountPrice && (
                  <span className="text-xs text-muted-foreground line-through font-medium">{formatPrice(product.price)}</span>
                )}
              </div>
              <button
                onClick={() => { addItem(product); toast.success("Added to cart!", { icon: "🛒" }); openCart(); }}
                className="w-full mt-3 bg-foreground text-background hover:bg-foreground/90 transition-colors text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2"
                id={`latest-cart-${product.id}`}
              >
                <ShoppingCart className="w-3.5 h-3.5" /> Quick Add
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
