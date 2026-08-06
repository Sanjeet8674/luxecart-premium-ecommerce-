"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, Heart } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, Maharashtra",
    avatar: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    title: "Absolutely love shopping here!",
    review: "LuxeCart has completely changed how I shop online. The product quality is top-notch, delivery is super fast, and the customer support is amazing. I've recommended it to all my friends!",
    product: "iPhone 16 Pro Max",
    verified: true,
  },
  {
    id: 2,
    name: "Rahul Verma",
    location: "Delhi, NCR",
    avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    title: "Best deals and genuine products",
    review: "I was skeptical at first, but after my first order, I'm completely hooked. The Sony headphones I bought are 100% genuine and the price was unbeatable. Will definitely shop again!",
    product: "Sony WH-1000XM5",
    verified: true,
  },
  {
    id: 3,
    name: "Ananya Patel",
    location: "Bangalore, Karnataka",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    title: "Premium experience at every step",
    review: "From the beautiful website to the premium packaging, everything about LuxeCart screams quality. The MacBook I ordered arrived in perfect condition within 2 days. Highly recommended!",
    product: "MacBook Air M3",
    verified: true,
  },
  {
    id: 4,
    name: "Karan Mehta",
    location: "Pune, Maharashtra",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop",
    rating: 4,
    title: "Great value for money",
    review: "Found amazing deals that I couldn't find anywhere else. The flash sale saved me over ₹15,000 on my purchase. The app is smooth and checkout was seamless with Razorpay.",
    product: "Samsung 4K OLED TV",
    verified: true,
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrollLeft = scrollRef.current.scrollLeft;
        const cardWidth = 320 + 24; // width + gap
        const newIndex = Math.round(scrollLeft / cardWidth);
        setActiveIndex(Math.min(newIndex, testimonials.length - 1));
      }
    };
    
    const el = scrollRef.current;
    el?.addEventListener('scroll', handleScroll);
    return () => el?.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollRef.current.scrollBy({ left: 344, behavior: "smooth" }); // 320px width + 24px gap
        }
      }
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (index: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: index * 344, behavior: "smooth" });
    }
  };

  return (
    <section className="pt-2 pb-8 bg-background relative" id="testimonials">
      {/* Background decoration for glassmorphism */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="container-xl">
        <div className="text-center mb-12">
          <p className="text-foreground text-sm font-bold mb-2 uppercase tracking-widest flex items-center justify-center gap-2">
            <Star className="w-4 h-4 fill-foreground" /> Customer Love
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">What Our Customers Say</h2>
          <p className="text-muted-foreground text-lg">50,000+ happy customers and counting</p>
        </div>
      </div>
      
      {/* Premium Full Width Dark Strip for Stats (Patti) */}
      <div className="w-full bg-foreground text-background py-12 mb-16 shadow-xl">
        <div className="container-xl flex flex-wrap items-center justify-center gap-12 md:gap-32">
          {[
            { label: "Overall Rating", value: "4.9" },
            { label: "Verified Reviews", value: "50K+" },
            { label: "Would Recommend", value: "98%" },
          ].map((s) => (
            <div key={s.label} className="text-center px-4">
              <p className="text-5xl md:text-6xl font-black text-background mb-2 tracking-tighter">{s.value}</p>
              <p className="text-xs md:text-sm text-background/70 font-bold uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="container-xl">
        {/* Swipeable Testimonials */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-6 snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0"
        >
          {testimonials.map((t) => (
            <div 
              key={t.id}
              className="min-w-[85vw] sm:min-w-[320px] md:min-w-[320px] snap-start glass border-white/20 rounded-2xl p-6 md:p-8 flex flex-col relative group hover:shadow-lg transition-all duration-300 backdrop-blur-xl bg-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)]"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-foreground/5 group-hover:text-foreground/10 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/50 shadow-sm">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-sm text-foreground">{t.name}</p>
                    {t.verified && (
                      <span className="bg-foreground text-background text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider shadow-sm">Verified</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map((n) => (
                  <Star key={n} className={`w-3.5 h-3.5 ${n <= t.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
                ))}
              </div>
              
              <h3 className="font-bold text-sm mb-2 text-foreground">&ldquo;{t.title}&rdquo;</h3>
              <p className="text-muted-foreground text-xs leading-relaxed mb-6 flex-grow">{t.review}</p>
              
              <div className="mt-auto pt-4 border-t border-black/5">
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Purchased: <span className="text-foreground font-bold">{t.product}</span></p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className={`transition-all duration-300 rounded-full ${i === activeIndex ? "w-6 h-2 bg-foreground" : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
