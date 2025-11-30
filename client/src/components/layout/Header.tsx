import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Search, ShoppingBag, Menu, X, MessageSquare, User, Crown, Gavel, TrendingUp, Tag, Newspaper, Sparkles, Phone, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import Notifications from "@/components/Notifications";
import Chat from "@/components/Chat";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [, setLocation] = useLocation();
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "المزادات", href: "/auctions", icon: <Gavel className="w-4 h-4" />, badge: "جديد" },
    { label: "المنتجات", href: "/products", icon: <Tag className="w-4 h-4" /> },
    { label: "العروض", href: "/offers", icon: <TrendingUp className="w-4 h-4" />, badge: "حصري" },
    { label: "الأخبار", href: "/news", icon: <Newspaper className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Top Bar - للجوال فقط */}
 

      <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled ? "shadow-lg border-amber-100" : "shadow-sm border-amber-50"
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <Link href="/">
              <a className="flex items-center gap-3 group flex-shrink-0">
                <div className="relative">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-amber-200/50 transition-all duration-300 group-hover:scale-105">
                    <Crown className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                    <Sparkles className="w-2 h-2 lg:w-3 lg:h-3 text-amber-200 absolute -top-0.5 -right-0.5 lg:-top-1 lg:-right-1" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg lg:text-xl bg-gradient-to-l from-amber-600 to-amber-800 bg-clip-text text-transparent">
                    الحراج الملكي
                  </span>
                  <span className="hidden sm:block text-xs text-slate-500 -mt-1">سوق المزايدات الراقي</span>
                </div>
              </a>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-1">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:text-amber-700 transition-all duration-200 font-medium rounded-lg hover:bg-amber-50 relative group/nav">
                    {item.icon}
                    <span className="text-sm">{item.label}</span>
                    {item.badge && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-amber-600 transition-all duration-200 group-hover/nav:w-4/5 group-hover/nav:left-[10%]" />
                  </a>
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1 lg:gap-2">
              {/* Search - مخفي في الجوال الصغير */}
              <Link href="/search">
                <a className="hidden sm:flex p-2 lg:p-2.5 hover:bg-amber-50 rounded-xl transition-all duration-200 group/search" title="بحث">
                  <Search className="w-4 h-4 lg:w-5 lg:h-5 text-slate-600 group-hover/search:text-amber-700 transition-colors" />
                </a>
              </Link>

              {/* Notifications */}
              <div className="relative">
                <Notifications />
              </div>

              {/* Chat */}
              <button
                onClick={() => setChatOpen(!chatOpen)}
                className="p-2 lg:p-2.5 hover:bg-amber-50 rounded-xl transition-all duration-200 group/chat relative"
                title="الدردشة المباشرة"
              >
                <MessageSquare className="w-4 h-4 lg:w-5 lg:h-5 text-slate-600 group-hover/chat:text-amber-700 transition-colors" />
                <div className="absolute top-1.5 right-1.5 lg:top-2 lg:right-2 w-1.5 h-1.5 lg:w-2 lg:h-2 bg-green-500 rounded-full animate-pulse" />
              </button>

              {/* Cart */}
              <Link href="/cart">
                <a className="p-2 lg:p-2.5 hover:bg-amber-50 rounded-xl transition-all duration-200 group/cart relative" title="عربة التسوق">
                  <ShoppingBag className="w-4 h-4 lg:w-5 lg:h-5 text-slate-600 group-hover/cart:text-amber-700 transition-colors" />
                  {totalItems > 0 && (
                    <span className="absolute top-1 right-1 lg:top-1.5 lg:right-1.5 bg-red-500 text-white text-[10px] lg:text-xs rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center font-bold shadow-sm">
                      {totalItems > 9 ? "9+" : totalItems}
                    </span>
                  )}
                </a>
              </Link>

              {/* Login Button - مخفي في الجوال الصغير */}
              <Link href="/login">
                <Button className="bg-gradient-to-l from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 hidden md:flex items-center gap-2 px-3 lg:px-4 rounded-xl shadow-sm hover:shadow-amber-200 transition-all duration-200 text-sm lg:text-base">
                  <User className="w-3 h-3 lg:w-4 lg:h-4" />
                  <span>دخول</span>
                </Button>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                className="xl:hidden p-2 lg:p-2.5 hover:bg-amber-50 rounded-xl transition-all duration-200"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                title="القائمة"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-slate-600" />
                ) : (
                  <Menu className="w-5 h-5 text-slate-600" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="xl:hidden">
              {/* Search Bar في الموبايل */}
              <div className="pb-3 px-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="ابحث في المنتجات والمزادات..."
                    className="w-full pr-10 pl-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>

              <nav className="bg-white border border-amber-100 rounded-2xl shadow-lg mb-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <a
                      className="flex items-center gap-3 py-3 px-4 text-slate-700 hover:text-amber-700 hover:bg-amber-50 rounded-xl transition-all duration-200 font-medium border-b border-amber-50 last:border-b-0"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="text-amber-600">{item.icon}</div>
                      <span className="flex-1 text-sm">{item.label}</span>
                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </a>
                  </Link>
                ))}
                
                {/* Quick Actions في الموبايل */}
                <div className="grid grid-cols-2 gap-2 p-3 border-t border-amber-100">
                  <Link href="/search">
                    <a 
                      className="flex items-center justify-center gap-2 py-2 px-3 bg-slate-50 hover:bg-amber-50 rounded-lg transition-colors text-sm"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Search className="w-4 h-4" />
                      <span>بحث متقدم</span>
                    </a>
                  </Link>
                  <Link href="/login">
                    <a 
                      className="flex items-center justify-center gap-2 py-2 px-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors text-sm"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <User className="w-4 h-4" />
                      <span>دخول</span>
                    </a>
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Chat Component */}
      <Chat isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}