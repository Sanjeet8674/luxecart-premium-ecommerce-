import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import { redirect } from "next/navigation";
import { User, Mail, Package, MapPin, Settings, Heart, Star, CreditCard, ChevronRight, LogOut, Clock } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar/Navbar";
import { TopBar } from "@/components/Navbar/TopBar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  
  if (!token) {
    redirect("/login?redirect=/profile");
  }

  const user = verifyToken(token);
  if (!user) {
    redirect("/login?redirect=/profile");
  }

  const stats = [
    { label: "Total Orders", value: "0", icon: Package, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Wishlist", value: "0", icon: Heart, color: "text-pink-500", bg: "bg-pink-500/10" },
    { label: "Reward Points", value: "0", icon: Star, color: "text-amber-500", bg: "bg-amber-500/10" },
  ];

  return (
    <>
      <TopBar />
      <Navbar />
      <div className="bg-slate-50 dark:bg-[#0a0a0f] min-h-screen pb-20">
      {/* Profile Header Banner */}
      <div className="h-48 md:h-64 bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070')] opacity-20 mix-blend-overlay bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-[#0a0a0f] to-transparent" />
      </div>

      <div className="container-xl relative -mt-28 md:-mt-44">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24 h-fit">
            {/* User Info Card */}
            <div className="glass rounded-3xl p-6 text-center relative overflow-hidden border border-white/20 dark:border-white/5 shadow-xl">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-purple-500/20 to-transparent" />
              <div className="relative">
                <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-tr from-purple-600 to-amber-500 flex items-center justify-center text-5xl text-white font-bold shadow-lg shadow-purple-500/30 mb-4 border-4 border-white dark:border-slate-900">
                  {user.email.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white font-serif">{user.email.split("@")[0]}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{user.email}</p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-200 dark:border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Verified Member
                </div>
              </div>
            </div>

            {/* Navigation Card */}
            <div className="glass rounded-3xl p-3 border border-white/20 dark:border-white/5 shadow-xl">
              <div className="space-y-1">
                <button className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 font-semibold text-sm transition-colors group border border-purple-100 dark:border-purple-500/20">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5" /> Account Overview
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </button>
                <button className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-medium text-sm transition-colors group">
                  <div className="flex items-center gap-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    <Package className="w-5 h-5" /> My Orders
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity" />
                </button>
                <Link href="/wishlist" className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-medium text-sm transition-colors group">
                  <div className="flex items-center gap-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    <Heart className="w-5 h-5" /> Wishlist
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity" />
                </Link>
                <button className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-medium text-sm transition-colors group">
                  <div className="flex items-center gap-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    <MapPin className="w-5 h-5" /> Addresses
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity" />
                </button>
                <button className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-medium text-sm transition-colors group">
                  <div className="flex items-center gap-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    <CreditCard className="w-5 h-5" /> Payment Methods
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity" />
                </button>
                <button className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-medium text-sm transition-colors group">
                  <div className="flex items-center gap-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    <Settings className="w-5 h-5" /> Settings
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8 mt-8 lg:mt-0">
            
            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="glass rounded-3xl p-6 border border-white/20 dark:border-white/5 shadow-lg flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${stat.bg}`}>
                    <stat.icon className={`w-7 h-7 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Details Section */}
            <div className="glass rounded-3xl p-8 border border-white/20 dark:border-white/5 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
              
              <div className="flex items-center justify-between mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
                <h3 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">Profile Details</h3>
                <button className="text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline">Edit</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Full Name</label>
                  <p className="text-lg font-medium text-slate-900 dark:text-white">{(user as any).name || (user.email as string).split("@")[0]}</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Email Address</label>
                  <p className="text-lg font-medium text-slate-900 dark:text-white flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    {user.email}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Phone Number</label>
                  <p className="text-lg font-medium text-slate-900 dark:text-white">+91 ••••• •••••</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Account Role</label>
                  <p className="text-lg font-medium text-slate-900 dark:text-white capitalize flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" />
                    {user.role.toLowerCase()}
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Orders Placeholder */}
            <div className="glass rounded-3xl p-8 border border-white/20 dark:border-white/5 shadow-xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">Recent Orders</h3>
                <button className="text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                    <Package className="w-8 h-8 text-slate-400" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No orders yet</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6">
                    You haven't placed any orders yet. Start exploring our premium collection and find something you love!
                  </p>
                  <Link href="/shop" className="px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm transition-colors shadow-lg shadow-purple-500/30">
                    Start Shopping
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      </div>
      <Footer />
      <CartDrawer />
    </>
  );
}
