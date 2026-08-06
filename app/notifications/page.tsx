import { TopBar } from "@/components/Navbar/TopBar";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Bell, Package, Tag, Star, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      title: "Order Shipped!",
      message: "Your order #ORD-8472 has been shipped and is on its way.",
      time: "2 hours ago",
      icon: Package,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      unread: true,
    },
    {
      id: 2,
      title: "Flash Sale Alert",
      message: "Up to 70% off on premium electronics. Grab your deals before they're gone!",
      time: "5 hours ago",
      icon: Tag,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      unread: true,
    },
    {
      id: 3,
      title: "Reward Points Added",
      message: "You just earned 500 reward points from your last purchase.",
      time: "1 day ago",
      icon: Star,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      unread: false,
    },
  ];

  return (
    <>
      <TopBar />
      <Navbar />
      <div className="bg-slate-50 dark:bg-[#0a0a0f] min-h-screen pt-12 pb-24">
        <div className="container-xl max-w-3xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold font-serif text-slate-900 dark:text-white mb-2 flex items-center gap-3">
                <Bell className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                Notifications
              </h1>
              <p className="text-slate-500 dark:text-slate-400">Stay updated with your latest orders and offers</p>
            </div>
            <button className="text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline">
              Mark all as read
            </button>
          </div>

          <div className="space-y-4">
            {notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`glass p-5 rounded-2xl border ${notification.unread ? 'border-purple-200 dark:border-purple-500/30 shadow-lg shadow-purple-500/5' : 'border-white/20 dark:border-white/5 shadow-md'} flex items-start gap-4 transition-all hover:scale-[1.01] cursor-pointer group`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${notification.bg}`}>
                  <notification.icon className={`w-6 h-6 ${notification.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`text-lg font-bold ${notification.unread ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                      {notification.title}
                    </h3>
                    <span className="text-xs font-medium text-slate-400">{notification.time}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 pr-8">{notification.message}</p>
                </div>
                <div className="shrink-0 self-center">
                  {notification.unread ? (
                    <div className="w-3 h-3 rounded-full bg-purple-500" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-purple-500 transition-colors" />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-500 dark:text-slate-400 mb-6">You've reached the end of your notifications.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold transition-colors">
              Return Home
            </Link>
          </div>
        </div>
      </div>
      <Footer />
      <CartDrawer />
    </>
  );
}
