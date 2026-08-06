"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { allCategories as categories } from "@/lib/mockData";

export function CategoriesSection() {
  return (
    <section className="pt-20 pb-10 container-xl" id="categories">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="section-heading tracking-tight">Shop by Category</h2>
          <p className="section-subheading mt-1">Curated collections for your lifestyle</p>
        </div>
        <Link href="/categories" className="btn-ghost gap-2 hidden md:flex hover:text-primary transition-colors">
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Link
              href={`/categories/${cat.slug}`}
              className="group relative block h-80 w-full overflow-hidden rounded-2xl"
              id={`category-${cat.slug}`}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full flex items-end justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{cat.name}</h3>
                  <p className="text-sm text-white/70">{cat.count} Items</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex md:hidden justify-center">
        <Link href="/categories" className="btn-secondary gap-2 rounded-full w-full max-w-sm">
          View All Categories <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
