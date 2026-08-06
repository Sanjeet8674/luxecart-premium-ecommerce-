import { allProducts } from "@/lib/mockData";
import { notFound } from "next/navigation";
import { ProductDetailsClient } from "@/components/shop/ProductDetailsClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  
  return {
    title: `${product.name} | LuxeCart`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container-xl py-10">
      <ProductDetailsClient product={product} />
    </div>
  );
}
