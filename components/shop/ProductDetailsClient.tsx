"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { Heart, Star, Plus, Minus, ArrowLeft, Truck, RotateCcw, Check } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";

export function ProductDetailsClient({ product }: { product: any }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggleItem, isWishlisted } = useWishlistStore();

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    toast.success(`${quantity}x ${product.name} added to cart!`, { icon: "🛍️" });
    openCart();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground font-sans pb-24">
      <div className="border-b border-border pt-6 pb-4 bg-white dark:bg-slate-900">
        <div className="container-xl max-w-7xl mx-auto px-4">
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Catalog
          </Link>
        </div>
      </div>

      <div className="container-xl max-w-7xl mx-auto px-4 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left: Image Container */}
          <div className="border border-border rounded-[2.5rem] p-3 bg-white dark:bg-slate-900 shadow-sm flex flex-col">
            <div className="relative rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-800 w-full flex-1 min-h-[400px]">
                <img 
                  src={product.thumbnail} 
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover" 
                />
                {product.discountPct && (
                  <span className="absolute top-6 left-6 z-10 bg-foreground text-background font-bold text-sm px-4 py-1.5 rounded-full shadow-md">
                    {product.discountPct}% OFF
                  </span>
                )}
                <button 
                  onClick={() => toggleItem(product)}
                  className={`absolute top-6 right-6 z-10 p-3 rounded-full bg-white dark:bg-slate-900 shadow-md transition-colors border
                    ${isWishlisted(product.id) ? "border-red-200 text-red-500" : "border-border text-muted-foreground hover:text-red-500"}`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted(product.id) ? "fill-current" : ""}`} />
                </button>
              </div>
          </div>

          {/* Right: Details Container */}
          <div className="border border-border rounded-[2.5rem] p-6 md:p-8 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between">
            <div>
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 border border-border bg-slate-50 dark:bg-slate-800 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground">
                  <Star className="w-3.5 h-3.5 text-foreground fill-foreground" /> {product.category}
                </span>
                <span className="inline-flex items-center gap-1.5 border border-border bg-slate-50 dark:bg-slate-800 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground">
                  ✨ Premium Quality
                </span>
              </div>

              {/* Title & Price */}
              <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-[1.1] mb-3">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
                <span className="text-2xl font-bold text-foreground">
                  {formatPrice(product.discountPrice ?? product.price)}
                </span>
                {product.discountPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
                {product.discountPct && (
                  <span className="bg-foreground text-background text-[10px] font-bold tracking-widest px-2 py-1 rounded">
                    {product.discountPct}% OFF
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch gap-4 mb-4">
                <div className="flex items-center justify-between border-2 border-border bg-slate-50 dark:bg-slate-800 rounded-full px-2 py-1 w-full sm:w-32 h-12 shrink-0">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 text-foreground rounded-full transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="font-bold text-lg text-foreground">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 text-foreground rounded-full transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-foreground hover:bg-foreground/90 text-background h-12 rounded-full font-bold tracking-[0.15em] text-xs transition-all shadow-lg shadow-foreground/10 hover:shadow-foreground/20 flex items-center justify-center"
                >
                  ADD TO CART
                </button>
              </div>

              <button className="w-full bg-[#1FAF38] hover:bg-[#19942e] text-white h-12 rounded-full font-bold tracking-[0.15em] text-xs transition-all shadow-lg shadow-green-500/20 flex items-center justify-center gap-2 mb-8">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                WHATSAPP FOR BULK ORDER
              </button>

              <div className="text-muted-foreground leading-relaxed text-[15px] mb-12">
                <p>{product.description}</p>
                <p className="mt-4">
                  Hand-poured with refined artistry, this premium product reimagines heritage elegance into a tranquil, modern sanctuary. Draped in our signature aesthetic colors, this artisanal piece fills your space with an opulent glow.
                </p>
              </div>
            </div>

            {/* Bottom Mini Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-auto">
              <div className="border border-border bg-slate-50 dark:bg-slate-800 rounded-[1rem] p-3 flex flex-col items-center text-center gap-1.5 shadow-sm transition-all hover:border-foreground/30 hover:-translate-y-1">
                <RotateCcw className="w-5 h-5 text-blue-500" strokeWidth={1.5} />
                <div>
                  <h5 className="font-bold text-[9px] uppercase text-foreground tracking-wider">Returns</h5>
                  <p className="text-[10px] text-muted-foreground font-medium mt-0.5">30-Day Easy</p>
                </div>
              </div>
              <div className="border border-border bg-slate-50 dark:bg-slate-800 rounded-[1rem] p-3 flex flex-col items-center text-center gap-1.5 shadow-sm transition-all hover:border-foreground/30 hover:-translate-y-1">
                <Star className="w-5 h-5 text-amber-500" strokeWidth={1.5} />
                <div>
                  <h5 className="font-bold text-[9px] uppercase text-foreground tracking-wider">Quality</h5>
                  <p className="text-[10px] text-muted-foreground font-medium mt-0.5">Premium Craft</p>
                </div>
              </div>
              <div className="border border-border bg-slate-50 dark:bg-slate-800 rounded-[1rem] p-3 flex flex-col items-center text-center gap-1.5 shadow-sm transition-all hover:border-foreground/30 hover:-translate-y-1">
                <Check className="w-5 h-5 text-emerald-500" strokeWidth={1.5} />
                <div>
                  <h5 className="font-bold text-[9px] uppercase text-foreground tracking-wider">Signature</h5>
                  <p className="text-[10px] text-muted-foreground font-medium mt-0.5">100% Authentic</p>
                </div>
              </div>
              <div className="border border-border bg-slate-50 dark:bg-slate-800 rounded-[1rem] p-3 flex flex-col items-center text-center gap-1.5 shadow-sm transition-all hover:border-foreground/30 hover:-translate-y-1">
                <Truck className="w-5 h-5 text-purple-500" strokeWidth={1.5} />
                <div>
                  <h5 className="font-bold text-[9px] uppercase text-foreground tracking-wider">Logistics</h5>
                  <p className="text-[10px] text-muted-foreground font-medium mt-0.5">Free Express</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
