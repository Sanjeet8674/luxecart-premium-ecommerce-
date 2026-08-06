"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Heart,
  Search,
  User,
  Menu,
  X,
  ChevronDown,
  Bell,
  LogOut,
  Package,
  Settings,
  LayoutDashboard,
  Sun,
  Moon,
  Zap,
  Laptop,
  Shirt,
  Home,
  Sparkles,
  Trophy,
  BookOpen,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/shop", label: "Shop" },
  {
    href: "/categories",
    label: "Categories",
    mega: true,
    children: [
      { href: "/categories/electronics", label: "Electronics", icon: Laptop, color: "text-blue-500", bg: "bg-blue-500/10" },
      { href: "/categories/fashion", label: "Fashion", icon: Shirt, color: "text-pink-500", bg: "bg-pink-500/10" },
      { href: "/categories/home-living", label: "Home & Living", icon: Home, color: "text-amber-500", bg: "bg-amber-500/10" },
      { href: "/categories/beauty", label: "Beauty", icon: Sparkles, color: "text-purple-500", bg: "bg-purple-500/10" },
      { href: "/categories/sports", label: "Sports", icon: Trophy, color: "text-emerald-500", bg: "bg-emerald-500/10" },
      { href: "/categories/books", label: "Books", icon: BookOpen, color: "text-indigo-500", bg: "bg-indigo-500/10" },
    ],
  },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const cartCount = useCartStore((s) => s.itemCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  
  const displayCartCount = mounted ? cartCount : 0;
  const displayWishlistCount = mounted ? wishlistCount : 0;
  const openCart = useCartStore((s) => s.openCart);

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    logout();
    document.cookie = "auth_token=; Max-Age=0; path=/;";
    router.push("/");
    router.refresh();
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    setIsMobileOpen(false);
    setMegaOpen(null);
  }, [pathname]);

  return (
    <>
      {/* Promo Bar */}
      <div className="bg-[#f5efff] dark:bg-purple-950/30 border-b border-purple-100 dark:border-purple-900/50 text-center py-2 text-xs text-gray-600 dark:text-gray-300 font-medium">
        <span className="flex items-center justify-center gap-1.5">
          <span className="text-[#eab308] text-sm">⚡</span>
          Free shipping on orders above ₹999 &nbsp;·&nbsp; Use code{" "}
          <span className="text-[#7c3aed] dark:text-purple-400 font-bold">LUXE10</span> for 10% off
        </span>
      </div>

      {/* Main Navbar */}
      <nav
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800"
            : "bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-gray-800"
        )}
      >
        <div className="container-xl">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 shrink-0"
            >
              <img src="/logo.png" alt="LuxeCart Logo" className="h-16 w-auto object-contain drop-shadow-md origin-left scale-125 md:scale-150" />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.mega && setMegaOpen(link.href)}
                  onMouseLeave={() => setMegaOpen(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200",
                      pathname === link.href || pathname.startsWith(link.href + "/")
                        ? "text-primary bg-primary/10"
                        : "text-slate-900 dark:text-gray-100 hover:text-primary hover:bg-slate-100 dark:hover:bg-white/5"
                    )}
                  >
                    {link.label}
                    {link.mega && (
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200",
                          megaOpen === link.href && "rotate-180"
                        )}
                      />
                    )}
                  </Link>

                  {/* Mega Menu */}
                  <AnimatePresence>
                    {link.mega && megaOpen === link.href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[480px] bg-white dark:bg-[#130b2b]/95 backdrop-blur-xl border border-gray-100 dark:border-purple-500/20 rounded-2xl p-3 grid grid-cols-2 gap-2 shadow-xl"
                      >
                        {link.children?.map((child) => {
                          const Icon = child.icon as any;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group border border-transparent hover:border-gray-100 dark:hover:border-purple-500/30"
                            >
                              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", child.bg)}>
                                <Icon className={cn("w-5 h-5", child.color)} />
                              </div>
                              <span className="text-sm font-bold text-slate-700 dark:text-purple-100 group-hover:text-primary transition-colors">
                                {child.label}
                              </span>
                            </Link>
                          );
                        })}
                        <div className="col-span-2 mt-2 pt-3 border-t border-gray-100 dark:border-purple-500/20 flex justify-center">
                          <Link
                            href="/categories"
                            className="text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-400 transition-colors flex items-center gap-1"
                          >
                            View all categories <ChevronDown className="w-3 h-3 -rotate-90" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 text-slate-900 dark:text-gray-100">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Search"
                id="navbar-search-btn"
              >
                <Search className="w-[22px] h-[22px] stroke-[2.5]" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-lg hidden md:flex hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Toggle theme"
                id="theme-toggle"
              >
                {mounted ? (
                  theme === "dark" ? (
                    <Sun className="w-[22px] h-[22px] stroke-[2.5]" />
                  ) : (
                    <Moon className="w-[22px] h-[22px] stroke-[2.5]" />
                  )
                ) : (
                  <div className="w-[22px] h-[22px]" />
                )}
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="p-2 rounded-lg relative hidden md:flex hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Wishlist"
                id="navbar-wishlist"
              >
                <Heart className="w-[22px] h-[22px] stroke-[2.5]" />
                {displayWishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-primary rounded-full text-[10px] font-bold text-white flex items-center justify-center border-2 border-white dark:border-slate-900">
                    {displayWishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="p-2 rounded-lg relative hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Cart"
                id="navbar-cart"
              >
                <ShoppingCart className="w-[22px] h-[22px] stroke-[2.5]" />
                {displayCartCount > 0 && (
                  <motion.span
                    key={displayCartCount}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-primary rounded-full text-[10px] font-bold text-white flex items-center justify-center border-2 border-white dark:border-slate-900"
                  >
                    {displayCartCount}
                  </motion.span>
                )}
              </button>

              {/* User Menu */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                  aria-label="User menu"
                  id="navbar-user"
                >
                  <User className="w-[22px] h-[22px] stroke-[2.5]" />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-3 w-64 bg-white dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl p-2.5 shadow-2xl border border-slate-200 dark:border-slate-800 z-50 pointer-events-auto"
                      >
                      {user ? (
                        <>
                          <div className="px-3 py-3 border-b border-slate-200 dark:border-slate-800 mb-2 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-amber-500 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-inner">
                              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                            </div>
                            <div className="overflow-hidden">
                              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                {user.email}
                              </p>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <UserMenuItem href="/profile" icon={<User className="w-4 h-4" />} label="Profile" onClick={() => setUserMenuOpen(false)} />
                            <UserMenuItem href="/orders" icon={<Package className="w-4 h-4" />} label="My Orders" onClick={() => setUserMenuOpen(false)} />
                            <UserMenuItem href="/notifications" icon={<Bell className="w-4 h-4" />} label="Notifications" onClick={() => setUserMenuOpen(false)} />
                            {user.role === "ADMIN" && (
                              <UserMenuItem href="/admin/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Admin Panel" onClick={() => setUserMenuOpen(false)} />
                            )}
                          </div>
                          <div className="h-px w-full bg-slate-200 dark:bg-slate-800 my-2" />
                          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-200 group">
                            <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Logout
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href="/login?clear=true"
                            onClick={() => setUserMenuOpen(false)}
                            className="block px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-slate-700 dark:text-white"
                          >
                            Sign In
                          </Link>
                          <Link
                            href="/register"
                            onClick={() => setUserMenuOpen(false)}
                            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-500/10 transition-colors mt-1"
                          >
                            Create Account
                          </Link>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="btn-ghost p-2 rounded-lg lg:hidden"
                aria-label="Menu"
                id="mobile-menu-toggle"
              >
                {isMobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-border lg:hidden"
            >
              <div className="container-xl py-4 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "block px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                        pathname === link.href
                          ? "text-primary bg-primary/10"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                      )}
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="pl-4 mt-1 space-y-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                          >
                            <span className="w-4 h-4 flex items-center justify-center">
                              {child.icon && <child.icon className="w-4 h-4" />}
                            </span>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-2 border-t border-border flex gap-2">
                  <Link href="/login" className="btn-secondary flex-1 text-center text-sm py-2.5">
                    Sign In
                  </Link>
                  <Link href="/register" className="btn-primary flex-1 text-center text-sm py-2.5">
                    Register
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4"
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSearchOpen(false)}
            />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="relative w-full max-w-2xl glass rounded-2xl p-4 shadow-glass-lg"
            >
              <div className="flex items-center gap-3">
                <Search className="w-5 h-5 text-muted-foreground shrink-0" />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search products, brands, categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery) {
                      setSearchOpen(false);
                      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
                    }
                    if (e.key === "Escape") setSearchOpen(false);
                  }}
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-lg"
                  id="search-input"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {/* Quick suggestions */}
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-3">Trending searches</p>
                <div className="flex flex-wrap gap-2">
                  {["iPhone", "Headphones", "Running Shoes", "Perfume", "Watch"].map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setSearchOpen(false);
                        router.push(`/search?q=${encodeURIComponent(term)}`);
                      }}
                      className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-primary/20 text-sm text-muted-foreground hover:text-primary transition-colors border border-border"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function UserMenuItem({
  href,
  icon,
  label,
  onClick,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200 group"
    >
      <span className="text-slate-400 dark:text-slate-500 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{icon}</span>
      {label}
    </Link>
  );
}
