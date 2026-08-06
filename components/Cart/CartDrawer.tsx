"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight, Tag } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, calculateGST, calculateShipping } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, clearCart } = useCartStore();
  const sub = subtotal();
  const shipping = calculateShipping(sub);
  const gst = calculateGST(sub);
  const total = sub + shipping + gst;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-[100] flex flex-col bg-card border-l border-border shadow-glass-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-lg">Shopping Cart</h2>
                {items.length > 0 && (
                  <span className="badge-primary">{items.length}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                    id="cart-clear"
                  >
                    Clear all
                  </button>
                )}
                <button
                  onClick={closeCart}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition-colors"
                  id="cart-close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-4 px-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="text-6xl mb-4">🛒</div>
                  <h3 className="font-semibold text-lg mb-2">Your cart is empty</h3>
                  <p className="text-muted-foreground text-sm mb-6">Add some amazing products to get started!</p>
                  <button onClick={closeCart}>
                    <Link href="/shop" className="btn-primary" id="cart-shop-now">
                      Shop Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </button>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.productId}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      layout
                      className="flex gap-4 p-3 glass rounded-2xl"
                    >
                      {/* Thumbnail */}
                      <div className="w-18 h-18 rounded-xl bg-gradient-to-br from-primary/10 to-card flex items-center justify-center text-3xl shrink-0 w-[72px] h-[72px]">
                        🛍️
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">{item.product.brand}</p>
                        <h3 className="text-sm font-medium line-clamp-2">{item.product.name}</h3>
                        <p className="text-primary font-bold text-sm mt-1">
                          {formatPrice((item.product.discountPrice ?? item.product.price) * item.quantity)}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity */}
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              className="w-7 h-7 rounded-lg bg-white/5 hover:bg-primary/20 flex items-center justify-center transition-colors"
                              id={`cart-decrease-${item.productId}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="w-7 h-7 rounded-lg bg-white/5 hover:bg-primary/20 flex items-center justify-center transition-colors"
                              id={`cart-increase-${item.productId}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          {/* Remove */}
                          <button
                            onClick={() => removeItem(item.productId)}
                            className="text-muted-foreground hover:text-destructive transition-colors p-1"
                            id={`cart-remove-${item.productId}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Summary */}
            {items.length > 0 && (
              <div className="border-t border-border p-5 space-y-4">
                {/* Coupon */}
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center gap-2 input-field py-2">
                    <Tag className="w-4 h-4 text-muted-foreground shrink-0" />
                    <input
                      type="text"
                      placeholder="Coupon code"
                      className="flex-1 bg-transparent outline-none text-sm"
                      id="cart-coupon-input"
                    />
                  </div>
                  <button className="btn-secondary px-4 py-2 text-sm" id="cart-apply-coupon">Apply</button>
                </div>

                {/* Price breakdown */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{formatPrice(sub)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-green-400" : ""}>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>GST (18%)</span>
                    <span>{formatPrice(gst)}</span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(total)}</span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-xs text-green-400">🎉 You&apos;ve qualified for free shipping!</p>
                  )}
                </div>

                {/* CTA */}
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn-primary w-full justify-center text-base py-3.5"
                  id="cart-checkout-btn"
                >
                  Proceed to Checkout <ArrowRight className="w-5 h-5" />
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                  id="cart-continue-shopping"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
