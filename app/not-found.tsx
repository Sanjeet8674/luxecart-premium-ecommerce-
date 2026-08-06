import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="container-xl py-32 min-h-screen flex flex-col items-center justify-center text-center">
        <div className="text-8xl mb-6">🛍️</div>
        <h1 className="text-6xl font-black gradient-text mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          Oops! The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back to shopping.
        </p>
        <a href="/" className="btn-primary text-base px-8 py-4">
          Back to Home
        </a>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
