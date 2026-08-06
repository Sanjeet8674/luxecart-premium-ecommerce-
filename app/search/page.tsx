import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchClient } from "@/components/shop/SearchClient";

export const metadata: Metadata = {
  title: "Search Results | LuxeCart",
  description: "Search for premium products across all categories.",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container-xl py-24 text-center">Loading search results...</div>}>
      <SearchClient />
    </Suspense>
  );
}
