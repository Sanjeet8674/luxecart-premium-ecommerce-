import type { Metadata } from "next";

import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your LuxeCart account",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden flex-col items-center justify-center p-12 bg-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f]/90 via-[#13131a]/70 to-[#1a0a2e]/90"></div>
        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-accent/10 rounded-full blur-[60px]" />

        <div className="relative z-10 text-center space-y-8 max-w-md">
          <Link href="/" className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-glow">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="font-serif font-bold text-3xl gradient-text">LuxeCart</span>
          </Link>
          <h2 className="font-serif text-4xl font-bold leading-snug">
            Your Premium<br />
            <span className="gradient-text">Shopping Hub</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Access 10,000+ premium products, exclusive deals, and a seamless shopping experience.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { value: "50K+", label: "Customers" },
              { value: "10K+", label: "Products" },
              { value: "4.9★", label: "Ratings" },
            ].map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <p className="text-2xl font-bold gradient-text">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50 dark:bg-[#0a0a0f] relative overflow-hidden">
        {/* Subtle background glow on right side */}
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-10 w-48 h-48 bg-amber-500/5 rounded-full blur-[60px] pointer-events-none" />

        <div className="w-full max-w-md bg-white dark:bg-slate-900/60 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] shadow-2xl shadow-purple-900/5 dark:shadow-black/50 border border-slate-100 dark:border-slate-800/60 relative z-10">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(147,51,234,0.5)]">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="font-serif font-bold text-3xl text-slate-900 dark:text-white">Luxe<span className="text-amber-500">Cart</span></span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
