import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";

export const metadata: Metadata = { title: "Cart", description: "Review your cart and proceed to checkout" };

export default function CartPage() {
  return (
    <>
      <Navbar />
      <main className="container-xl py-12 min-h-screen">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <p className="text-muted-foreground">Your cart items will appear here. Use the cart drawer (top-right icon) to manage items.</p>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
