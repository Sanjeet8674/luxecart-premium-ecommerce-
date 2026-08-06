"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, ShieldCheck, Headphones, RefreshCw, Tag, Star } from "lucide-react";

export function HeroSection() {
  return (
    <>
    <section
      className="relative min-h-[75vh] flex items-center overflow-hidden bg-[#0f001a]"
      id="hero"
    >
      {/* Deep Purple Space/Mist Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-[50vw] h-[30vw] bg-[#6c2bd9]/30 rounded-full blur-[150px] mix-blend-screen" />
        
        {/* Subtle Stars/Noise */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
        />
      </div>

      <div className="container-xl relative z-10 py-12 md:py-16 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Content - Left Side */}
        <div className="space-y-8">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-[#2d1b4e] border border-purple-500/20 px-4 py-2 rounded-lg text-sm text-purple-200 font-medium"
          >
            <span>🔥</span> Ends in 24hrs
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-2"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
              Flash Sale
            </h1>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-400 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent pb-2">
              Up To 70% Off
            </h2>
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-white/60 text-lg md:text-xl leading-relaxed max-w-lg font-light"
          >
            Limited time offers on top brands. Don't miss out on these exclusive deals handpicked just for you.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Link 
              href="/shop?filter=sale" 
              className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-xl flex items-center gap-2 font-semibold transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)]"
            >
              <Tag className="w-5 h-5" /> Grab Deals
            </Link>
            <Link 
              href="/shop?sort=discount" 
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl flex items-center gap-2 font-semibold transition-all backdrop-blur-sm"
            >
              View All Sales <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Trust Badges - Bottom Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2d1b4e] flex items-center justify-center text-purple-400 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">50K+</p>
                <p className="text-white/50 text-[10px] uppercase">Happy Customers</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2d1b4e] flex items-center justify-center text-purple-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">100%</p>
                <p className="text-white/50 text-[10px] uppercase">Authentic Products</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2d1b4e] flex items-center justify-center text-purple-400 shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">24/7</p>
                <p className="text-white/50 text-[10px] uppercase">Support Service</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2d1b4e] flex items-center justify-center text-purple-400 shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">7 Days</p>
                <p className="text-white/50 text-[10px] uppercase">Easy Returns</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Visual - Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="relative hidden lg:flex items-center justify-center min-h-[500px]"
        >
          {/* Main Composite Image */}
          <div className="relative w-full h-[600px] z-10 drop-shadow-2xl">
            <Image
              src="/hero-podium.png"
              alt="Premium Electronics Flash Sale"
              fill
              className="object-contain object-center drop-shadow-2xl"
              priority
            />
            
            {/* Starburst floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-10 z-20"
            >
              {/* Custom SVG Starburst for exactly matching the "UP TO 70% OFF" badge */}
              <div className="relative flex items-center justify-center w-32 h-32 text-purple-950">
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-[#7e22ce] drop-shadow-[0_0_15px_rgba(126,34,206,0.6)]" fill="currentColor">
                  <path d="M50 0L55 12L68 6L70 20L84 18L81 31L94 34L86 46L98 52L86 60L94 72L81 74L84 87L70 85L68 99L55 92L50 104L45 92L32 99L30 85L16 87L19 74L6 72L14 60L2 52L14 46L6 34L19 31L16 18L30 20L32 6L45 12Z" />
                </svg>
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full scale-[0.95] text-[#4c1d95]" fill="currentColor">
                  <path d="M50 0L55 12L68 6L70 20L84 18L81 31L94 34L86 46L98 52L86 60L94 72L81 74L84 87L70 85L68 99L55 92L50 104L45 92L32 99L30 85L16 87L19 74L6 72L14 60L2 52L14 46L6 34L19 31L16 18L30 20L32 6L45 12Z" />
                </svg>
                <div className="relative z-10 text-center text-amber-300 font-black leading-none drop-shadow-md">
                  <span className="text-sm tracking-wider">UP TO</span><br />
                  <span className="text-4xl text-amber-200">70%</span><br />
                  <span className="text-sm tracking-wider">OFF</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>

    {/* Overlapping Infinite Marquee Strip */}
    <div className="relative z-30 -mt-7 w-full overflow-hidden shadow-2xl">
      <div className="bg-[#110524] border-y border-amber-500/30 py-4 backdrop-blur-xl">
        <div className="flex whitespace-nowrap animate-marquee items-center">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center pr-12 gap-12 text-sm font-bold tracking-[0.2em] uppercase text-amber-400 shrink-0">
              <span className="flex items-center gap-3"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> Premium Quality</span>
              <span className="flex items-center gap-3"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> Worldwide Shipping</span>
              <span className="flex items-center gap-3"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> Secure Payments</span>
              <span className="flex items-center gap-3"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 30-Day Returns</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
