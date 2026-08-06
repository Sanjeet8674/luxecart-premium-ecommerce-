"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShoppingCart, Heart } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import type { ProductCard } from "@/types";

const bestSellers: ProductCard[] = [
  { id: "10", name: "iPhone 16 Pro Max", slug: "iphone-16-pro-max", price: 134900, discountPrice: 119900, thumbnail: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=800&auto=format&fit=crop", brand: "Apple", stock: 8, avgRating: 4.9, reviewCount: 5420 },
  { id: "11", name: "Samsung 4K OLED TV 55\"", slug: "samsung-oled-55", price: 89999, discountPrice: 69999, thumbnail: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800&auto=format&fit=crop", brand: "Samsung", stock: 15, avgRating: 4.8, reviewCount: 982 },
  { id: "12", name: "MacBook Air M3", slug: "macbook-air-m3", price: 119900, discountPrice: 104900, thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop", brand: "Apple", stock: 6, avgRating: 4.9, reviewCount: 2103 },
  { id: "13", name: "Dyson V15 Detect", slug: "dyson-v15", price: 65900, discountPrice: 49900, thumbnail: "https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=800&auto=format&fit=crop", brand: "Dyson", stock: 20, avgRating: 4.7, reviewCount: 891 },
  { id: "14", name: "Sony Airdopes 141", slug: "sony-airdopes", price: 1499, discountPrice: 899, thumbnail: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=800&auto=format&fit=crop", brand: "Sony", stock: 50, avgRating: 4.2, reviewCount: 12400 },
];

export function BestSellersSection() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();

  return (
    <section className="pt-4 pb-16 container-xl" id="best-sellers">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
        <div>
          <h2 className="section-heading flex items-center gap-2">
            <span className="w-2 h-6 bg-primary rounded-sm inline-block"></span>
            Best Sellers
          </h2>
          <p className="text-muted-foreground text-sm mt-1">Most loved products by our customers</p>
        </div>
        <Link href="/shop?filter=bestseller" className="btn-secondary gap-2 hidden md:flex">
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="relative">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={16}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 24 },
            768: { slidesPerView: 3, spaceBetween: 24 },
            1024: { slidesPerView: 4, spaceBetween: 24 },
            1280: { slidesPerView: 5, spaceBetween: 24 },
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          className="pb-12 pt-2 px-2"
        >
          {bestSellers.map((product, i) => (
            <SwiperSlide key={product.id} className="h-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="product-card shadow-sm bg-card group relative h-full flex flex-col"
              >
                {product.discountPrice && (
                  <div className="absolute top-2 left-2 z-10">
                    <span className="px-1.5 py-0.5 bg-red-600 text-white text-[9px] font-bold tracking-wider uppercase rounded-sm shadow-sm">
                      -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
                    </span>
                  </div>
                )}
                <button
                  onClick={() => toggleItem(product)}
                  className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md transition-all
                    ${isWishlisted(product.id) ? "bg-red-500 text-white" : "bg-black/20 text-white hover:bg-black/50"}`}
                  id={`bestseller-wishlist-${product.id}`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isWishlisted(product.id) ? "fill-white" : ""}`} />
                </button>
                <Link href={`/product/${product.slug}`} className="shrink-0">
                  <div className="relative pt-[75%] bg-secondary/50 overflow-hidden">
                    <Image
                      src={product.thumbnail}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 16vw"
                    />
                  </div>
                </Link>
                <div className="p-4 flex flex-col flex-1">
                  {product.brand && <p className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wider">{product.brand}</p>}
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="text-xs font-medium line-clamp-2 hover:text-primary transition-colors leading-tight mt-1">{product.name}</h3>
                  </Link>
                  {product.avgRating && (
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 fill-accent-400 text-accent-400" />
                      <span className="text-[10px] font-medium text-muted-foreground">{product.avgRating} ({product.reviewCount?.toLocaleString()})</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 pt-2 mt-auto">
                    <span className="text-sm font-bold text-foreground">{formatPrice(product.discountPrice ?? product.price)}</span>
                    {product.discountPrice && (
                      <span className="text-[10px] font-medium text-muted-foreground line-through">{formatPrice(product.price)}</span>
                    )}
                  </div>
                  <button
                    onClick={() => { addItem(product); toast.success("Added to cart!", { icon: "🛒" }); openCart(); }}
                    className="w-full mt-3 bg-foreground text-background hover:bg-foreground/90 transition-colors text-[11px] font-bold py-2 rounded-md flex items-center justify-center gap-1.5 shrink-0"
                    id={`bestseller-cart-${product.id}`}
                  >
                    <ShoppingCart className="w-3 h-3" /> Add
                  </button>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      
      <div className="mt-8 text-center md:hidden">
        <Link href="/shop?filter=bestseller" className="btn-secondary w-full gap-2 inline-flex justify-center text-sm">
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
