"use client";

import { motion } from "framer-motion";

const brands = [
  "Apple", "Samsung", "Sony", "Nike", "Adidas", "LG", "Dyson", "Bose", "OnePlus"
];

export function BrandsSection() {
  return (
    <section className="relative -mt-16 z-20 pb-10 flex justify-center" id="brands">
      <div className="container-xl px-4 flex justify-center">
        <div className="w-full max-w-5xl bg-[#110524] border border-white/10 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-6 shadow-2xl backdrop-blur-xl">
          {brands.map((brand, i) => (
            <div key={`${brand}-${i}`} className="flex items-center justify-center shrink-0">
              <span className="text-xl font-bold text-white/80 tracking-widest uppercase hover:text-white transition-colors cursor-pointer">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
