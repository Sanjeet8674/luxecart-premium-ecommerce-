"use client";

import Link from "next/link";
import {
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Zap,
  Shield,
  RotateCcw,
  Headphones,
} from "lucide-react";

const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/careers", label: "Careers" },
    { href: "/press", label: "Press" },
    { href: "/contact", label: "Contact" },
  ],
  shop: [
    { href: "/shop", label: "All Products" },
    { href: "/categories", label: "Categories" },
    { href: "/shop?filter=sale", label: "Sale" },
    { href: "/shop?filter=new", label: "New Arrivals" },
  ],
  support: [
    { href: "/faq", label: "FAQ" },
    { href: "/orders", label: "Track Order" },
    { href: "/returns", label: "Returns & Refunds" },
    { href: "/shipping", label: "Shipping Info" },
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/cookies", label: "Cookie Policy" },
  ],
};

const socials = [
  { href: "https://www.instagram.com/sanjeet5539kumar?igsh=MW02dDVybmJ3YTI5cQ==", icon: Instagram, label: "Instagram" },
  { href: "https://x.com/Sanjeet20391549", icon: Twitter, label: "Twitter" },
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://www.linkedin.com/in/sanjeet-kumar-b102072bb?utm_source=share_via&utm_content=profile&utm_medium=member_android", icon: Linkedin, label: "LinkedIn" },
];

const trustBadges = [
  { icon: Shield, text: "Secure Payments", sub: "SSL encrypted", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", hover: "hover:border-emerald-500/40 hover:bg-emerald-500/5" },
  { icon: RotateCcw, text: "Easy Returns", sub: "30-day policy", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", hover: "hover:border-blue-500/40 hover:bg-blue-500/5" },
  { icon: Zap, text: "Fast Delivery", sub: "2-3 business days", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", hover: "hover:border-amber-500/40 hover:bg-amber-500/5" },
  { icon: Headphones, text: "24/7 Support", sub: "Always available", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20", hover: "hover:border-purple-500/40 hover:bg-purple-500/5" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#1c0d38] text-white pt-10 pb-6 overflow-hidden border-t border-purple-900/50">
      {/* High-fi Background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1c0d38]/50 to-black/80 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />

      {/* Trust Badges */}
      <div className="container-xl relative z-10 mb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trustBadges.map((badge) => (
            <div
              key={badge.text}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 group ${badge.bg} ${badge.border} ${badge.hover}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 ${badge.bg}`}>
                <badge.icon className={`w-5 h-5 ${badge.color}`} />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">{badge.text}</p>
                <p className="text-[10px] text-purple-200/60 font-medium mt-0.5">{badge.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-xl relative z-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/20 to-transparent mb-10" />
      </div>

      {/* Main Footer */}
      <div className="container-xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand & Contact (Wider Column) */}
          <div className="md:col-span-5 pr-0 md:pr-12">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <img src="/logo.png" alt="LuxeCart Logo" className="h-20 md:h-24 w-auto object-contain drop-shadow-md origin-left scale-125 mb-2" />
            </Link>
            <p className="text-sm text-purple-100/70 leading-relaxed mb-6 max-w-sm font-medium">
              Your ultimate destination for premium products. Experience unmatched quality, sophisticated style, and exclusive deals.
            </p>
            
            {/* Contact */}
            <div className="space-y-3 mb-6">
              <a
                href="tel:+918674964274"
                className="flex items-center gap-3 text-sm font-medium text-purple-200/70 hover:text-white transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-purple-300/50" />
                +91 8674964274
              </a>
              <a
                href="mailto:sanjeetkumar867496@gmail.com"
                className="flex items-center gap-3 text-sm font-medium text-purple-200/70 hover:text-white transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-purple-300/50" />
                sanjeetkumar867496@gmail.com
              </a>
              <a 
                href="https://maps.google.com/?q=Mumbai,Maharashtra,India" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-purple-200/70 hover:text-white transition-colors w-fit"
              >
                <MapPin className="w-4 h-4 shrink-0 text-purple-300/50" />
                Mumbai, Maharashtra, India
              </a>
            </div>
            
            {/* Socials */}
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-[#8b5cf6] hover:text-white hover:border-[#8b5cf6] flex items-center justify-center text-purple-200 transition-all duration-300 hover:scale-105"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links (Spread across remaining space) */}
          <div className="md:col-span-2">
            <FooterLinkGroup title="Company" links={footerLinks.company} />
          </div>
          <div className="md:col-span-2">
            <FooterLinkGroup title="Shop" links={footerLinks.shop} />
          </div>
          <div className="md:col-span-3">
            <FooterLinkGroup title="Support" links={footerLinks.support} />
          </div>
        </div>
      </div>

      <div className="container-xl relative z-10 mt-10">
        <div className="h-px w-full bg-purple-500/20 mb-6" />
      </div>

      {/* Bottom Bar */}
      <div className="container-xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-purple-200/50 text-center md:text-left tracking-wide">
            © {new Date().getFullYear()} LuxeCart. All rights reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-purple-200/50 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          {/* Payment Methods */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold tracking-widest uppercase text-purple-300/40 mr-1">We accept</span>
            <div className="flex items-center gap-2">
              {/* Visa */}
              <div className="w-12 h-7 bg-[#1A1F71] rounded flex items-center justify-center shadow-sm">
                <span className="font-black italic text-white text-[11px] tracking-wider">VISA</span>
              </div>
              {/* Mastercard */}
              <div className="w-12 h-7 bg-white rounded flex items-center justify-center shadow-sm overflow-hidden relative">
                <svg viewBox="0 0 36 24" className="h-5 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="14" cy="12" r="7" fill="#EB001B"/>
                  <circle cx="22" cy="12" r="7" fill="#F79E1B" fillOpacity="0.9"/>
                </svg>
              </div>
              {/* UPI */}
              <div className="w-12 h-7 bg-gradient-to-r from-[#6B46C1] to-[#0EA5E9] rounded flex items-center justify-center shadow-sm">
                <span className="font-black text-white text-[11px] tracking-wide">UPI</span>
              </div>
              {/* PayPal */}
              <div className="w-14 h-7 bg-white rounded flex items-center justify-center shadow-sm">
                <span className="font-black text-[11px] tracking-tight">
                  <span className="text-[#003087]">Pay</span><span className="text-[#0079C1]">Pal</span>
                </span>
              </div>
              {/* Razorpay */}
              <div className="w-16 h-7 bg-[#3B82F6] rounded flex items-center justify-center shadow-sm">
                <span className="font-bold text-white text-[10px] tracking-wide">Razorpay</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-black mb-6 tracking-wide text-white uppercase">{title}</h4>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm font-medium text-purple-200/60 hover:text-white hover:pl-1 transition-all duration-200 block"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
