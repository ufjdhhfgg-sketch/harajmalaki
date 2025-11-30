import { Link } from "wouter";
import { Crown, Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, Shield, Award, Clock, Heart, MessageCircle, Music, Linkedin, CreditCard } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-8 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center shadow-lg">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-2xl bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
                    الحراج الملكي
                  </h3>
                  <p className="text-amber-200 text-sm mt-1">سوق المزايدات الراقي</p>
                </div>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed mb-6 max-w-md">
                منصة المزادات الرائدة في العالم العربي. نوفر تجربة تسوق فريدة وموثوقة 
                مع آلاف المنتجات الحصرية والعروض المميزة.
              </p>
              
              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg px-3 py-2">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-slate-300">آمن 100%</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg px-3 py-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-slate-300">موثوق</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg px-3 py-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-slate-300">دعم 24/7</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-amber-100 relative inline-block">
                الروابط السريعة
                <div className="absolute bottom-0 right-0 w-1/2 h-0.5 bg-amber-500 rounded-full"></div>
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "المزادات الحية", href: "/live-auctions", badge: "مباشر" },
                  { label: "المزادات القادمة", href: "/upcoming" },
                  { label: "المزادات المنتهية", href: "/ended" },
                  { label: "المتاجر", href: "/stores" },
                  { label: "البائعون المعتمدون", href: "/sellers" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <a className="flex items-center gap-2 text-slate-300 hover:text-amber-400 transition-all duration-200 group text-sm py-1">
                        <div className="w-1 h-1 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full mr-2">
                            {item.badge}
                          </span>
                        )}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help & Support */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-amber-100 relative inline-block">
                المساعدة
                <div className="absolute bottom-0 right-0 w-1/2 h-0.5 bg-amber-500 rounded-full"></div>
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "الأسئلة الشائعة", href: "/faq" },
                  { label: "كيفية الشراء", href: "/how-to-buy" },
                  { label: "كيفية البيع", href: "/how-to-sell" },
                  { label: "الشروط والأحكام", href: "/terms" },
                  { label: "سياسة الخصوصية", href: "/privacy" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <a className="flex items-center gap-2 text-slate-300 hover:text-amber-400 transition-all duration-200 group text-sm py-1">
                        <div className="w-1 h-1 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span>{item.label}</span>
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-amber-100 relative inline-block">
                تواصل معنا
                <div className="absolute bottom-0 right-0 w-1/2 h-0.5 bg-amber-500 rounded-full"></div>
              </h4>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-slate-300 group">
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <Phone className="w-3 h-3" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">الهاتف</p>
                    <a href="tel:+966500000000" className="text-sm hover:text-amber-400 transition-colors">
                      +966 50 000 0000
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-slate-300 group">
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <Mail className="w-3 h-3" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">البريد الإلكتروني</p>
                    <a href="mailto:info@alharaj.com" className="text-sm hover:text-amber-400 transition-colors">
                      info@alharaj.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-slate-300 group">
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <MapPin className="w-3 h-3" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">الموقع</p>
                    <p className="text-sm">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <p className="text-sm text-slate-400 mb-3">تابعنا على</p>
                <div className="flex gap-2 flex-wrap">
                  {[
                    { 
                      icon: <MessageCircle className="w-4 h-4" />, 
                      href: "#", 
                      color: "hover:bg-green-500",
                      title: "واتساب"
                    },
                    { 
                      icon: <Music className="w-4 h-4" />, 
                      href: "#", 
                      color: "hover:bg-black",
                      title: "تيك توك"
                    },
                    { 
                      icon: <Linkedin className="w-4 h-4" />, 
                      href: "#", 
                      color: "hover:bg-blue-600",
                      title: "لينكد إن"
                    },
                    { 
                      icon: <Facebook className="w-4 h-4" />, 
                      href: "#", 
                      color: "hover:bg-blue-600"
                    },
                    { 
                      icon: <Twitter className="w-4 h-4" />, 
                      href: "#", 
                      color: "hover:bg-sky-500"
                    },
                    { 
                      icon: <Instagram className="w-4 h-4" />, 
                      href: "#", 
                      color: "hover:bg-pink-600"
                    },
                    { 
                      icon: <Youtube className="w-4 h-4" />, 
                      href: "#", 
                      color: "hover:bg-red-600"
                    },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className={`w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${social.color} group`}
                      title={social.title}
                    >
                      <div className="group-hover:scale-110 transition-transform">
                        {social.icon}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex-1">
                <h4 className="font-bold text-xl mb-2 text-amber-100">اشترك في النشرة البريدية</h4>
                <p className="text-slate-300">كن أول من يعرف عن المزادات الحصرية والعروض الخاصة</p>
              </div>
              <div className="flex gap-3 w-full lg:w-auto">
                <input
                  type="email"
                  placeholder="بريدك الإلكتروني"
                  className="flex-1 lg:w-80 px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <button className="px-6 py-3 bg-gradient-to-l from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/25">
                  اشتراك
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 pb-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="text-center lg:text-right">
              <p className="text-slate-400 text-sm">
                &copy; {currentYear} الحراج الملكي. جميع الحقوق محفوظة.
              </p>
              <p className="text-slate-500 text-xs mt-1">
                تم التطوير بواسطة فريق الحراج الملكي بكل <Heart className="w-3 h-3 inline text-red-400" />
              </p>
            </div>
            
            {/* Payment Methods */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <span className="text-slate-400 text-sm">الدفع الآمن عبر:</span>
              <div className="flex items-center gap-3">
                {/* كريمي باي */}
                <div className="flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2 border border-amber-500/20">
                  <CreditCard className="w-4 h-4 text-amber-400" />
                  <span className="text-amber-300 text-sm font-medium">كريمي</span>
                </div>
                
                {/* طرق الدفع الأخرى */}
                <div className="flex gap-2">
                  {["Visa", "MasterCard", "Mada", "Apple Pay"].map((method) => (
                    <div key={method} className="w-10 h-6 bg-slate-800 rounded flex items-center justify-center border border-slate-700">
                      <span className="text-xs text-slate-400">{method}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* واتساب فلوتر */}
      <a
        href="https://wa.me/966500000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-green-500/25 transition-all duration-300 hover:scale-110 group"
        title="تواصل معنا على واتساب"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">!</span>
        </div>
      </a>
    </footer>
  );
}