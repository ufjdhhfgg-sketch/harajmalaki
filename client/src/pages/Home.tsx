import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Gavel, ShoppingBag, TrendingUp, Newspaper, ArrowRight, 
  Crown, Shield, Zap, Users, Star, Award, Clock,
  MapPin, Heart, Eye, Calendar, CheckCircle, Sparkles,
  Gem, Trophy, BadgeCheck, ArrowLeft, ShoppingCart,
  Target, Rocket, Globe, Mail, Phone, MessageCircle
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const featuredAuctions = [
    {
      id: 1,
      title: "آيفون 15 برو ماكس - 512GB - الجيل الجديد",
      price: 4500,
      currentBid: 5200,
      timeLeft: "02:45:30",
      bids: 24,
      viewers: 156,
      image: "/api/placeholder/400/300",
      featured: true,
      premium: true,
      seller: "التقنية المتطورة",
      rating: 4.9,
      category: "إلكترونيات"
    },
    {
      id: 2,
      title: "ساعة رولكس ديتجاست أصلية - ذهب أصفر 2024",
      price: 85000,
      currentBid: 92000,
      timeLeft: "05:20:15",
      bids: 12,
      viewers: 89,
      image: "/api/placeholder/400/300",
      featured: true,
      premium: false,
      seller: "مجوهرات النخبة",
      rating: 4.8,
      category: "مجوهرات"
    },
    {
      id: 3,
      title: "سيارة مرسيدس 2023 - فئة S كاملة المواصفات",
      price: 350000,
      currentBid: 385000,
      timeLeft: "1 يوم 04:30",
      bids: 8,
      viewers: 234,
      image: "/api/placeholder/400/300",
      featured: false,
      premium: true,
      seller: "معارض النخبة",
      rating: 4.7,
      category: "سيارات"
    },
    {
      id: 4,
      title: "لوحة فنية نادرة - الفنان العالمي أحمد شوقي",
      price: 75000,
      currentBid: 89000,
      timeLeft: "12:30:45",
      bids: 15,
      viewers: 67,
      image: "/api/placeholder/400/300",
      featured: false,
      premium: true,
      seller: "معرض الفنون",
      rating: 4.9,
      category: "فنون"
    }
  ];

  const featuredProducts = [
    {
      id: 1,
      title: "سماعات ايربودز ماكس - إصدار محدود",
      price: 2500,
      originalPrice: 3200,
      rating: 4.8,
      reviews: 124,
      image: "/api/placeholder/400/300",
      discount: 22,
      category: "إلكترونيات",
      tags: ["جديد", "حصري", "شحن مجاني"]
    },
    {
      id: 2,
      title: "ساعة أبل سيريس 8 - إصدار الفضاء الأسود",
      price: 1800,
      originalPrice: 2200,
      rating: 4.6,
      reviews: 89,
      image: "/api/placeholder/400/300",
      discount: 18,
      category: "إلكترونيات",
      tags: ["الأكثر مبيعاً", "شحن سريع"]
    },
    {
      id: 3,
      title: "كاميرا كانون EOS R5 - كيت محترف",
      price: 12500,
      originalPrice: 15000,
      rating: 4.9,
      reviews: 67,
      image: "/api/placeholder/400/300",
      discount: 17,
      category: "كاميرات",
      tags: ["محترف", "ضمان 3 سنوات"]
    },
    {
      id: 4,
      title: "مجموعة عطور فاخرة - إصدار النخبة 2024",
      price: 1200,
      originalPrice: 1800,
      rating: 4.7,
      reviews: 203,
      image: "/api/placeholder/400/300",
      discount: 33,
      category: "عطور",
      tags: ["حصري", "هدية مجانية"]
    }
  ];

  const stats = [
    { number: "50,000+", label: "مزاد نشط", icon: Gavel },
    { number: "120,000+", label: "منتج متاح", icon: ShoppingBag },
    { number: "25,000+", label: "بائع موثوق", icon: BadgeCheck },
    { number: "98%", label: "عملاء راضون", icon: Star }
  ];

  const features = [
    {
      icon: Shield,
      title: "أمان مضمون",
      description: "نظام دفع آمن مع حماية كاملة للمشتري والبائع",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Zap,
      title: "معاملات سريعة",
      description: "إتمام الصفقات في أسرع وقت مع شحن فوري",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Crown,
      title: "جودة فائقة",
      description: "منتجات أصلية مع ضمان الجودة والموثوقية",
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      icon: Globe,
      title: "توصيل عالمي",
      description: "خدمة توصيل لجميع أنحاء المملكة والعالم",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50"
    }
  ];

  const heroSlides = [
    {
      title: "منصة المزادات الرائدة",
      subtitle: "اكتشف عالماً من الفرص الاستثنائية",
      description: "انضم إلى آلاف المستخدمين في تجربة تسوق ومزادات فريدة من نوعها",
      image: "/api/placeholder/600/400",
      buttonText: "استكشف المزادات",
      gradient: "from-blue-600 to-purple-700"
    },
    {
      title: "عروض حصرية كل يوم",
      subtitle: "لا تفوت فرصة الحصول على أفضل الصفقات",
      description: "تشكيلة متنوعة من المنتجات بأسعار تنافسية وعروض مميزة",
      image: "/api/placeholder/600/400",
      buttonText: "تسوق الآن",
      gradient: "from-amber-600 to-orange-700"
    },
    {
      title: "بيع بثقة وأمان",
      subtitle: "حوّل منتجاتك إلى أرباح مع منصتنا الموثوقة",
      description: "منصة متكاملة تمكنك من البيع بسهولة وأمان مع دعم متواصل",
      image: "/api/placeholder/600/400",
      buttonText: "ابدأ البيع",
      gradient: "from-emerald-600 to-teal-700"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Enhanced Hero Section with Slider */}
      <section className="relative h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} />
            <div className="absolute inset-0 bg-black/20" />
            <div className="container mx-auto px-4 h-full flex items-center relative">
              <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
                <div className={`text-white transition-transform duration-1000 ${
                  currentSlide === index ? 'translate-x-0' : '-translate-x-20'
                }`}>
                  <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30 mobile:px-3 mobile:py-1 mobile:mb-4">
                    <Sparkles className="w-5 h-5 text-amber-300 mobile:w-4 mobile:h-4" />
                    <span className="font-semibold text-sm mobile:text-xs">المنصة الأكثر تطوراً</span>
                  </div>
                  
                  <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight mobile:text-3xl mobile:mb-4">
                    {slide.title}
                    <br />
                    <span className="text-amber-300">{slide.subtitle}</span>
                  </h1>
                  
                  <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mobile:text-base mobile:mb-6">
                    {slide.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 mobile:gap-3">
                    <Link href="/auctions">
                      <Button className="bg-amber-400 text-slate-900 hover:bg-amber-300 text-lg px-8 py-4 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 mobile:text-base mobile:px-6 mobile:py-3">
                        <Gavel className="w-6 h-6 ml-3 mobile:w-5 mobile:h-5" />
                        {slide.buttonText}
                      </Button>
                    </Link>
                    <Link href="/about">
                      <Button variant="outline" className="border-white text-white hover:bg-white/20 text-lg px-8 py-4 rounded-2xl font-bold backdrop-blur-sm mobile:text-base mobile:px-6 mobile:py-3">
                        <Sparkles className="w-6 h-6 ml-3 mobile:w-5 mobile:h-5" />
                        اكتشف المزيد
                      </Button>
                    </Link>
                  </div>
                </div>
                
                <div className={`relative transition-transform duration-1000 mobile:hidden ${
                  currentSlide === index ? 'translate-x-0' : 'translate-x-20'
                }`}>
                  <div className="relative">
                    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                      <div className="grid grid-cols-2 gap-6">
                        {[1, 2, 3, 4].map((item) => (
                          <div key={item} className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/30 transition-all duration-500 transform hover:-translate-y-2 border border-white/30">
                            <div className="w-16 h-16 bg-amber-400/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                              <ShoppingBag className="w-8 h-8 text-amber-300" />
                            </div>
                            <div className="text-amber-300 font-bold text-lg mb-2">1,500 ر.س</div>
                            <div className="text-white text-sm">منتج {item}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Floating Elements */}
                    <div className="absolute -top-6 -right-6">
                      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-2xl font-bold flex items-center gap-2 shadow-2xl">
                        <Zap className="w-5 h-5" />
                        <span>عرض حصري</span>
                      </div>
                    </div>
                    
                    <div className="absolute -bottom-6 -left-6">
                      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-2xl font-bold flex items-center gap-2 shadow-2xl">
                        <Clock className="w-5 h-5" />
                        <span>ينتهي قريباً</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-amber-400 w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section className="py-20 bg-white relative overflow-hidden mobile:py-12">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mobile:gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-500 mobile:w-16 mobile:h-16 mobile:mb-4">
                  <stat.icon className="w-10 h-10 text-white mobile:w-8 mobile:h-8" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2 mobile:text-2xl">
                  {stat.number}
                </div>
                <div className="text-slate-600 font-semibold mobile:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden mobile:py-12">
        <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl mobile:w-48 mobile:h-48"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl mobile:w-48 mobile:h-48"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16 mobile:mb-12">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-2xl mb-6 border border-white/20 mobile:px-4 mobile:py-2 mobile:mb-4">
              <Crown className="w-6 h-6 text-amber-400 mobile:w-5 mobile:h-5" />
              <span className="font-semibold mobile:text-sm">مزايا فريدة</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 mobile:text-3xl">
              لماذا <span className="text-amber-400">الحراج الملكي</span>؟
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mobile:text-base mobile:leading-normal">
              نقدم لك تجربة متكاملة تجمع بين التكنولوجيا المتطورة والخدمات المميزة 
              لضمان رحلتك في عالم المزادات والتسوق
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mobile:grid-cols-1 mobile:gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group relative"
              >
                <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 h-full transform group-hover:-translate-y-2 transition-all duration-500 group-hover:shadow-2xl mobile:p-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-r ${feature.color} mobile:w-14 mobile:h-14 mobile:mb-4`}>
                    <feature.icon className="w-8 h-8 text-white mobile:w-7 mobile:h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white mobile:text-xl">
                    {feature.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed mobile:text-sm">
                    {feature.description}
                  </p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Auctions Section */}
      <section className="py-20 bg-white relative overflow-hidden mobile:py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-16 mobile:flex-col mobile:items-start mobile:gap-6 mobile:mb-12">
            <div>
              <div className="inline-flex items-center gap-3 bg-amber-50 text-amber-700 px-4 py-2 rounded-2xl mb-4 mobile:px-3 mobile:py-1 mobile:mb-3">
                <Gavel className="w-5 h-5 mobile:w-4 mobile:h-4" />
                <span className="font-semibold mobile:text-sm">المزادات الحية</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 mobile:text-3xl mobile:mb-3">
                اكتشف <span className="text-amber-600">المزادات</span> الحالية
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mobile:text-base">
                انضم إلى منافسة المزادات الحية واغتنم فرصة الحصول على منتجات فريدة بأسعار استثنائية
              </p>
            </div>
            <Link href="/auctions">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white group px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 mobile:px-6 mobile:py-3 mobile:text-sm">
                عرض جميع المزادات
                <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform mobile:w-4 mobile:h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mobile:grid-cols-1 mobile:gap-6">
            {featuredAuctions.map((auction, index) => (
              <div 
                key={auction.id}
                className="group relative"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 border border-slate-200 bg-white relative z-10 group-hover:scale-105 mobile:group-hover:scale-100">
                  <div className="relative overflow-hidden">
                    <div className="bg-gradient-to-br from-slate-100 to-slate-200 h-48 flex items-center justify-center mobile:h-40">
                      <img 
                        src={auction.image} 
                        alt={auction.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    
                    {/* Overlay Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 mobile:top-3 mobile:left-3">
                      {auction.featured && (
                        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white text-sm px-3 py-2 rounded-2xl flex items-center gap-2 shadow-2xl mobile:text-xs mobile:px-2 mobile:py-1">
                          <Star className="w-4 h-4 mobile:w-3 mobile:h-3" fill="currentColor" />
                          <span className="font-bold">مميز</span>
                        </div>
                      )}
                      {auction.premium && (
                        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm px-3 py-2 rounded-2xl flex items-center gap-2 shadow-2xl mobile:text-xs mobile:px-2 mobile:py-1">
                          <Crown className="w-4 h-4 mobile:w-3 mobile:h-3" fill="currentColor" />
                          <span className="font-bold">بريميوم</span>
                        </div>
                      )}
                    </div>

                    {/* Time Left */}
                    <div className="absolute top-4 right-4 bg-slate-900/90 text-white text-sm px-4 py-2 rounded-2xl flex items-center gap-2 backdrop-blur-sm shadow-2xl mobile:text-xs mobile:px-3 mobile:py-1 mobile:top-3 mobile:right-3">
                      <Clock className="w-4 h-4 mobile:w-3 mobile:h-3" />
                      <span className="font-bold">{auction.timeLeft}</span>
                    </div>

                    {/* Seller Info */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center mobile:bottom-3">
                      <div className="bg-white/90 backdrop-blur-sm text-slate-700 text-xs px-3 py-2 rounded-2xl flex items-center gap-2 mobile:text-xxs mobile:px-2 mobile:py-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-500 mobile:w-2 mobile:h-2" fill="currentColor" />
                          <span className="font-bold">{auction.rating}</span>
                        </div>
                        <span className="mobile:text-xxs">{auction.seller}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 mobile:p-4">
                    <div className="flex items-center gap-2 mb-3 mobile:mb-2">
                      <div className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-lg font-medium mobile:text-xxs">
                        {auction.category}
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-xl mb-3 text-slate-900 group-hover:text-amber-700 transition-colors line-clamp-2 leading-relaxed mobile:text-lg mobile:mb-2">
                      {auction.title}
                    </h3>
                    
                    <div className="flex items-center justify-between mb-4 mobile:mb-3">
                      <div className="text-slate-500 text-sm line-through mobile:text-xs">
                        {auction.price.toLocaleString()} ر.س
                      </div>
                      <div className="text-amber-700 font-bold text-2xl mobile:text-xl">
                        {auction.currentBid.toLocaleString()} ر.س
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-slate-500 mb-4 mobile:mb-3 mobile:text-xs">
                      <div className="flex items-center gap-4 mobile:gap-3">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4 mobile:w-3 mobile:h-3" />
                          <span>{auction.bids} مزايدة</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4 mobile:w-3 mobile:h-3" />
                          <span>{auction.viewers} مشاهد</span>
                        </div>
                      </div>
                    </div>

                    <Link href={`/auction/${auction.id}`}>
                      <Button className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white py-3 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 group/btn mobile:py-2 mobile:text-sm">
                        <TrendingUp className="w-5 h-5 ml-3 group-hover/btn:scale-110 transition-transform mobile:w-4 mobile:h-4" />
                        انضم للمزايدة
                      </Button>
                    </Link>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Products Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-amber-50/30 relative overflow-hidden mobile:py-12">
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl mobile:w-64 mobile:h-64"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl mobile:w-64 mobile:h-64"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-between mb-16 mobile:flex-col mobile:items-start mobile:gap-6 mobile:mb-12">
            <div>
              <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-700 px-4 py-2 rounded-2xl mb-4 mobile:px-3 mobile:py-1 mobile:mb-3">
                <ShoppingBag className="w-5 h-5 mobile:w-4 mobile:h-4" />
                <span className="font-semibold mobile:text-sm">أحدث المنتجات</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 mobile:text-3xl mobile:mb-3">
                تشكيلة <span className="text-blue-600">مميزة</span> منتقاة
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mobile:text-base">
                اكتشف أحدث المنتجات والعروض الحصرية بأسعار تنافسية وجودة مضمونة
              </p>
            </div>
            <Link href="/products">
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white group px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 mobile:px-6 mobile:py-3 mobile:text-sm">
                عرض الكل
                <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform mobile:w-4 mobile:h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mobile:grid-cols-1 mobile:gap-6">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="group relative"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 border border-slate-200 bg-white relative z-10 group-hover:scale-105 mobile:group-hover:scale-100">
                  <div className="relative overflow-hidden">
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-48 flex items-center justify-center mobile:h-40">
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    
                    {/* Discount Badge */}
                    {product.discount && (
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm px-4 py-2 rounded-2xl font-bold shadow-2xl mobile:text-xs mobile:px-3 mobile:py-1 mobile:top-3 mobile:left-3">
                        خصم {product.discount}%
                      </div>
                    )}

                    {/* Rating */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-amber-600 text-sm px-3 py-2 rounded-2xl flex items-center gap-2 shadow-lg mobile:text-xs mobile:px-2 mobile:py-1 mobile:top-3 mobile:right-3">
                      <Star className="w-4 h-4 mobile:w-3 mobile:h-3" fill="currentColor" />
                      <span className="font-bold">{product.rating}</span>
                      <span className="text-slate-500 text-xs mobile:text-xxs">({product.reviews})</span>
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mobile:opacity-100 mobile:bottom-3 mobile:right-3">
                      <Button size="sm" className="bg-white/90 backdrop-blur-sm text-slate-700 hover:bg-white shadow-lg mobile:w-8 mobile:h-8">
                        <Heart className="w-4 h-4 mobile:w-3 mobile:h-3" />
                      </Button>
                      <Button size="sm" className="bg-white/90 backdrop-blur-sm text-slate-700 hover:bg-white shadow-lg mobile:w-8 mobile:h-8">
                        <Eye className="w-4 h-4 mobile:w-3 mobile:h-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="p-6 mobile:p-4">
                    <div className="flex items-center gap-2 mb-3 mobile:mb-2">
                      <div className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-lg font-medium mobile:text-xxs">
                        {product.category}
                      </div>
                      {product.tags?.slice(0, 1).map((tag, tagIndex) => (
                        <div key={tagIndex} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-lg font-medium mobile:text-xxs">
                          {tag}
                        </div>
                      ))}
                    </div>
                    
                    <h3 className="font-bold text-xl mb-3 text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2 leading-relaxed mobile:text-lg mobile:mb-2">
                      {product.title}
                    </h3>
                    
                    <div className="flex items-center gap-3 mb-4 mobile:mb-3">
                      <div className="text-slate-500 text-sm line-through mobile:text-xs">
                        {product.originalPrice.toLocaleString()} ر.س
                      </div>
                      <div className="text-blue-700 font-bold text-2xl mobile:text-xl">
                        {product.price.toLocaleString()} ر.س
                      </div>
                    </div>

                    <div className="flex gap-3 mobile:flex-col mobile:gap-2">
                      <Link href={`/product/${product.id}`} className="flex-1">
                        <Button variant="outline" className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 py-3 rounded-2xl font-semibold mobile:py-2 mobile:text-sm">
                          التفاصيل
                        </Button>
                      </Link>
                      <Button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 mobile:py-2 mobile:text-sm">
                        <ShoppingCart className="w-5 h-5 ml-3 mobile:w-4 mobile:h-4" />
                        أضف للسلة
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultimate CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden mobile:py-12">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl mobile:w-64 mobile:h-64"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl mobile:w-64 mobile:h-64"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl mobile:w-48 mobile:h-48"></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl mobile:w-20 mobile:h-20 mobile:mb-6">
              <Crown className="w-12 h-12 text-white mobile:w-10 mobile:h-10" />
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 mobile:text-3xl mobile:mb-4">
              انضم إلى <span className="text-amber-400">النخبة</span>
            </h2>
            
            <p className="text-xl lg:text-2xl text-slate-300 mb-8 leading-relaxed mobile:text-base mobile:mb-6">
              سواء كنت بائعاً تبحث عن منصة موثوقة أو مشترياً تبحث عن صفقات استثنائية، 
              نحن هنا لنقدم لك أفضل تجربة في عالم المزادات والتسوق
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 mobile:mb-8">
              <Link href="/signup?seller=true">
                <Button className="bg-amber-400 text-slate-900 hover:bg-amber-300 text-lg px-8 py-4 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 mobile:text-base mobile:px-6 mobile:py-3">
                  <Rocket className="w-6 h-6 ml-3 mobile:w-5 mobile:h-5" />
                  ابدأ البيع الآن
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 text-lg px-8 py-4 rounded-2xl font-bold backdrop-blur-sm mobile:text-base mobile:px-6 mobile:py-3">
                  <ShoppingBag className="w-6 h-6 ml-3 mobile:w-5 mobile:h-5" />
                  انضم كمشتري
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-slate-700 mobile:grid-cols-2 mobile:gap-6 mobile:pt-8">
              {[
                { icon: Shield, text: "ضمان الأمان", subtext: "حماية كاملة" },
                { icon: CheckCircle, text: "جودة مضمونة", subtext: "منتجات أصلية" },
                { icon: Users, text: "مجتمع موثوق", subtext: "+50 ألف عضو" },
                { icon: Award, text: "أفضل الأسعار", subtext: "عروض تنافسية" }
              ].map((item, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500 transition-colors duration-300 mobile:w-14 mobile:h-14 mobile:mb-3">
                    <item.icon className="w-8 h-8 text-amber-400 group-hover:text-white transition-colors duration-300 mobile:w-7 mobile:h-7" />
                  </div>
                  <div className="font-bold text-lg mb-1 mobile:text-base">{item.text}</div>
                  <div className="text-slate-400 text-sm mobile:text-xs">{item.subtext}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* إضافة CSS للجوال */}
      <style jsx>{`
        @media (max-width: 768px) {
          .mobile\\:hidden {
            display: none;
          }
          
          .mobile\\:text-3xl {
            font-size: 1.875rem;
            line-height: 2.25rem;
          }
          
          .mobile\\:text-2xl {
            font-size: 1.5rem;
            line-height: 2rem;
          }
          
          .mobile\\:text-xl {
            font-size: 1.25rem;
            line-height: 1.75rem;
          }
          
          .mobile\\:text-lg {
            font-size: 1.125rem;
            line-height: 1.75rem;
          }
          
          .mobile\\:text-base {
            font-size: 1rem;
            line-height: 1.5rem;
          }
          
          .mobile\\:text-sm {
            font-size: 0.875rem;
            line-height: 1.25rem;
          }
          
          .mobile\\:text-xs {
            font-size: 0.75rem;
            line-height: 1rem;
          }
          
          .mobile\\:text-xxs {
            font-size: 0.625rem;
            line-height: 0.875rem;
          }
          
          .mobile\\:px-6 {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
          
          .mobile\\:px-4 {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          
          .mobile\\:px-3 {
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }
          
          .mobile\\:px-2 {
            padding-left: 0.5rem;
            padding-right: 0.5rem;
          }
          
          .mobile\\:py-3 {
            padding-top: 0.75rem;
            padding-bottom: 0.75rem;
          }
          
          .mobile\\:py-2 {
            padding-top: 0.5rem;
            padding-bottom: 0.5rem;
          }
          
          .mobile\\:py-1 {
            padding-top: 0.25rem;
            padding-bottom: 0.25rem;
          }
          
          .mobile\\:mb-6 {
            margin-bottom: 1.5rem;
          }
          
          .mobile\\:mb-4 {
            margin-bottom: 1rem;
          }
          
          .mobile\\:mb-3 {
            margin-bottom: 0.75rem;
          }
          
          .mobile\\:mb-2 {
            margin-bottom: 0.5rem;
          }
          
          .mobile\\:gap-6 {
            gap: 1.5rem;
          }
          
          .mobile\\:gap-3 {
            gap: 0.75rem;
          }
          
          .mobile\\:gap-2 {
            gap: 0.5rem;
          }
          
          .mobile\\:w-5 {
            width: 1.25rem;
          }
          
          .mobile\\:h-5 {
            height: 1.25rem;
          }
          
          .mobile\\:w-4 {
            width: 1rem;
          }
          
          .mobile\\:h-4 {
            height: 1rem;
          }
          
          .mobile\\:w-3 {
            width: 0.75rem;
          }
          
          .mobile\\:h-3 {
            height: 0.75rem;
          }
          
          .mobile\\:w-2 {
            width: 0.5rem;
          }
          
          .mobile\\:h-2 {
            height: 0.5rem;
          }
          
          .mobile\\:w-20 {
            width: 5rem;
          }
          
          .mobile\\:h-20 {
            height: 5rem;
          }
          
          .mobile\\:w-16 {
            width: 4rem;
          }
          
          .mobile\\:h-16 {
            height: 4rem;
          }
          
          .mobile\\:w-14 {
            width: 3.5rem;
          }
          
          .mobile\\:h-14 {
            height: 3.5rem;
          }
          
          .mobile\\:h-40 {
            height: 10rem;
          }
        }
      `}</style>
    </div>
  );
}