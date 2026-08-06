import { ShieldCheck, Truck, RefreshCw, Headphones } from "lucide-react";

export function TopBar() {
  return (
    <div className="w-full bg-[#1c0d38] border-b border-purple-500/20 py-2.5 hidden md:block">
      <div className="container-xl flex items-center justify-center gap-12 text-[11px] font-semibold tracking-wider uppercase text-purple-200/80">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
          <span>100% Authentic Products</span>
        </div>
        <div className="w-px h-3 bg-purple-500/20" />
        <div className="flex items-center gap-2">
          <Truck className="w-3.5 h-3.5 text-purple-400" />
          <span>Fast Delivery Across India</span>
        </div>
        <div className="w-px h-3 bg-purple-500/20" />
        <div className="flex items-center gap-2">
          <RefreshCw className="w-3.5 h-3.5 text-purple-400" />
          <span>Easy Returns</span>
        </div>
        <div className="w-px h-3 bg-purple-500/20" />
        <div className="flex items-center gap-2">
          <Headphones className="w-3.5 h-3.5 text-purple-400" />
          <span>24/7 Customer Support</span>
        </div>
      </div>
    </div>
  );
}
