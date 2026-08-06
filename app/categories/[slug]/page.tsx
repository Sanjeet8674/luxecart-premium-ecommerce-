import { allCategories } from "@/lib/mockData";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CategoryClient } from "@/components/shop/CategoryClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = allCategories.find((c) => c.slug === slug);
  if (!category) return { title: "Category Not Found" };
  
  return {
    title: `${category.name} | LuxeCart`,
    description: `Shop the latest ${category.name} at LuxeCart.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = allCategories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  return <CategoryClient category={category} />;
}
