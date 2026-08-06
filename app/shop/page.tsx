import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop — Premium Products",
  description: "Browse our complete collection of premium products with filters, sorting, and search.",
};

import { ShopPageClient } from "@/components/shop/ShopPageClient";

export default function ShopPage() {
  return <ShopPageClient />;
}
