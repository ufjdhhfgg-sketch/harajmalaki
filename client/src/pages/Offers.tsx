import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  TrendingUp, Filter, Search, ShoppingBag, Clock, Zap, 
  Crown, Star, Heart, Share2, Calendar, Tag, Users,
  SlidersHorizontal, X, ChevronDown, Check, Flame,
  Smartphone, Shirt, Home, Sparkles, Dumbbell, Pizza,
  MapPin, User
} from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

export default function Offers() {
  const { addItem } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDiscount, setSelectedDiscount] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const categories = [
    { id: "all", name: "جميع التصنيفات", count: 89, icon: Flame },
    { id: "electronics", name: "إلكترونيات", count: 32, icon: Smartphone },
    { id: "fashion", name: "موضة وأزياء", count: 25, icon: Shirt },
    { id: "home", name: "منزلية", count: 15, icon: Home },
    { id: "beauty", name: "جمال وعناية", count: 12, icon: Sparkles },
    { id: "sports", name: "رياضة", count: 8, icon: Dumbbell },
    { id: "food", name: "مأكولات", count: 7, icon: Pizza },
  ];

  const discountRanges = [
    { id: "all", name: "جميع الخصومات" },
    { id: "50+", name: "خصم 50% فأكثر" },
    { id: "30-50", name: "خصم 30% - 50%" },
    { id: "20-30", name: "خصم 20% - 30%" },
    { id: "10-20", name: "خصم 10% - 20%" },
  ];

  const offers = [
    { 
      id: 1, 
      title: "آيفون 15 برو - خصم 40% لفترة محدودة", 
      discount: 40, 
      price: 3299, 
      originalPrice: 5499,
      category: "electronics", 
      expiresIn: "2 أيام 06:45:30",
      timeLeft: "02:06:45:30",
      images: ["/api/placeholder/400/300", "/api/placeholder/400/300"],
      sales: 156,
      rating: 4.8,
      reviews: 89,
      features: ["شريحة A17 برو", "كاميرا 48 ميجابكسل", "بطارية طويلة الأمد"],
      seller: "التقنية المتطورة",
      location: "الرياض",
      delivery: "مجاني",
      isFlash: true,
      isFeatured: true,
      isExclusive: false,
      stock: 15
    },
    { 
      id: 2, 
      title: "ساعة أبل واتش - تخفيض 35% حصري", 
      discount: 35, 
      price: 1235, 
      originalPrice: 1899,
      category: "electronics", 
      expiresIn: "1 يوم 12:30:15",
      timeLeft: "01:12:30:15",
      images: ["/api/placeholder/400/300"],
      sales: 234,
      rating: 4.6,
      reviews: 67,
      features: ["شاشة أوليد", "مقاومة الماء", "تتبع اللياقة"],
      seller: "التقنية المتطورة",
      location: "جدة",
      delivery: "مجاني",
      isFlash: true,
      isFeatured: false,
      isExclusive: true,
      stock: 8
    },
    { 
      id: 3, 
      title: "مجموعة أزياء شتوية - خصم 50% مذهل", 
      discount: 50, 
      price: 450, 
      originalPrice: 900,
      category: "fashion", 
      expiresIn: "3 أيام 18:20:45",
      timeLeft: "03:18:20:45",
      images: ["/api/placeholder/400/300", "/api/placeholder/400/300", "/api/placeholder/400/300"],
      sales: 189,
      rating: 4.4,
      reviews: 45,
      features: ["أقمشة عالية الجودة", "تصميم عصري", "مناسبة لجميع المناسبات"],
      seller: "بوتيك الأزياء",
      location: "الرياض",
      delivery: "25 ر.س",
      isFlash: false,
      isFeatured: true,
      isExclusive: false,
      stock: 25
    },
    { 
      id: 4, 
      title: "طاولة طعام خشبية - عرض 25% خاص", 
      discount: 25, 
      price: 2250, 
      originalPrice: 3000,
      category: "home", 
      expiresIn: "5 أيام 04:15:20",
      timeLeft: "05:04:15:20",
      images: ["/api/placeholder/400/300"],
      sales: 78,
      rating: 4.3,
      reviews: 23,
      features: ["خشب زان طبيعي", "مقاوم للخدش", "تصميم عصري"],
      seller: "الأثاث المتميز",
      location: "الدمام",
      delivery: "150 ر.س",
      isFlash: false,
      isFeatured: false,
      isExclusive: true,
      stock: 12
    },
    { 
      id: 5, 
      title: "مجموعة العناية بالبشرة - خصم 45%", 
      discount: 45, 
      price: 275, 
      originalPrice: 500,
      category: "beauty", 
      expiresIn: "1 يوم 08:45:30",
      timeLeft: "01:08:45:30",
      images: ["/api/placeholder/400/300", "/api/placeholder/400/300"],
      sales: 312,
      rating: 4.7,
      reviews: 134,
      features: ["مكونات طبيعية", "مناسبة لكل أنواع البشرة", "نتائج سريعة"],
      seller: "جمالك",
      location: "جدة",
      delivery: "مجاني",
      isFlash: true,
      isFeatured: true,
      isExclusive: false,
      stock: 42
    },
    { 
      id: 6, 
      title: "حذاء رياضي - تخفيض 30% حصري", 
      discount: 30, 
      price: 350, 
      originalPrice: 500,
      category: "sports", 
      expiresIn: "4 أيام 12:30:00",
      timeLeft: "04:12:30:00",
      images: ["/api/placeholder/400/300"],
      sales: 167,
      rating: 4.5,
      reviews: 89,
      features: ["مريح للمشي", "مقاوم للتعرق", "تصميم عصري"],
      seller: "متجر الرياض",
      location: "الرياض",
      delivery: "25 ر.س",
      isFlash: false,
      isFeatured: false,
      isExclusive: true,
      stock: 18
    },
  ];

  const filteredOffers = offers.filter((offer) => {
    const matchesSearch = offer.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || offer.category === selectedCategory;
    const matchesPrice = offer.price >= priceRange[0] && offer.price <= priceRange[1];
    
    let matchesDiscount = true;
    if (selectedDiscount !== "all") {
      if (selectedDiscount === "50+") matchesDiscount = offer.discount >= 50;
      else if (selectedDiscount === "30-50") matchesDiscount = offer.discount >= 30 && offer.discount <= 50;
      else if (selectedDiscount === "20-30") matchesDiscount = offer.discount >= 20 && offer.discount <= 30;
      else if (selectedDiscount === "10-20") matchesDiscount = offer.discount >= 10 && offer.discount <= 20;
    }

    return matchesSearch && matchesCategory && matchesPrice && matchesDiscount;
  });

  const sortedOffers = [...filteredOffers].sort((a, b) => {
    switch (sortBy) {
      case "discount-high":
        return b.discount - a.discount;
      case "discount-low":
        return a.discount - b.discount;
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "ending":
        return a.timeLeft.localeCompare(b.timeLeft);
      case "popular":
        return b.sales - a.sales;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const handleAddToCart = (offer: typeof offers[0]) => {
    addItem({
      id: `offer-${offer.id}`,
      type: "offer",
      title: offer.title,
      price: offer.price,
      quantity: 1,
    });
  };

  const toggleWishlist = (offerId: number) => {
    setWishlist(prev => 
      prev.includes(offerId) 
        ? prev.filter(id => id !== offerId)
        : [...prev, offerId]
    );
  };

  const formatTimeLeft = (timeLeft: string) => {
    const parts = timeLeft.split(':');
    const days = parseInt(parts[0]);
    const hours = parseInt(parts[1]);
    
    if (days > 0) {
      return (
        <div className="flex items-center gap-1 text-red-600 bg-red-50 px-3 py-2 rounded-lg">
          <Clock className="w-4 h-4" />
          <div className="text-center">
            <div className="text-sm font-bold">{days} يوم</div>
            <div className="text-xs">{hours} ساعة</div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-2 text-white bg-gradient-to-r from-red-500 to-orange-500 px-3 py-2 rounded-lg">
          <Flame className="w-4 h-4" />
          <div className="text-center">
            <div className="text-sm font-bold">ينتهي قريباً</div>
            <div className="text-xs">{hours} ساعة</div>
          </div>
        </div>
      );
    }
  };

  const OfferCard = ({ offer }: { offer: typeof offers[0] }) => {
    const [currentImage, setCurrentImage] = useState(0);
    const isInWishlist = wishlist.includes(offer.id);

    return (
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border border-red-100 group h-full flex flex-col">
        {/* Image Section */}
        <div className="relative">
          <Link href={`/offer/${offer.id}`}>
            <a className="block">
              <div className="bg-gradient-to-br from-red-100 to-orange-100 h-48 relative overflow-hidden">
                <img 
                  src={offer.images[currentImage]} 
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Image Navigation */}
                {offer.images.length > 1 && (
                  <div className="absolute bottom-2 left-2 flex gap-1">
                    {offer.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentImage(index);
                        }}
                        className={`w-2 h-2 rounded-full ${
                          currentImage === index ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Discount Badge */}
                <div className="absolute top-3 left-3 bg-gradient-to-br from-red-600 to-orange-600 text-white text-xl font-bold px-3 py-2 rounded-lg shadow-lg">
                  {offer.discount}%
                </div>

                {/* Special Badges */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  {offer.isFlash && (
                    <div className="bg-amber-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      <span>عرض فلاش</span>
                    </div>
                  )}
                  {offer.isFeatured && (
                    <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      <span>مميز</span>
                    </div>
                  )}
                  {offer.isExclusive && (
                    <div className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      <span>حصري</span>
                    </div>
                  )}
                </div>

                {/* Time Left */}
                <div className="absolute bottom-3 right-3">
                  {formatTimeLeft(offer.timeLeft)}
                </div>

                {/* Stock Progress */}
                <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  متبقي {offer.stock} فقط
                </div>
              </div>
            </a>
          </Link>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => toggleWishlist(offer.id)}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm ${
                isInWishlist 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/90 text-slate-700 hover:bg-red-500 hover:text-white'
              } transition-all`}
            >
              <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
            <button className="w-8 h-8 rounded-full bg-white/90 text-slate-700 flex items-center justify-center backdrop-blur-sm hover:bg-blue-500 hover:text-white transition-all">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 flex-1 flex flex-col">
          <Link href={`/offer/${offer.id}`}>
            <a className="flex-1 flex flex-col">
              {/* Category & Sales */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                  {categories.find(c => c.id === offer.category)?.name}
                </span>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Users className="w-3 h-3" />
                  <span>{offer.sales} مبيع</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="font-bold text-lg mb-2 line-clamp-2 text-slate-800 group-hover:text-red-700 transition-colors">
                {offer.title}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < Math.floor(offer.rating)
                          ? 'text-amber-400 fill-current'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-500">({offer.reviews})</span>
              </div>

              {/* Seller & Location */}
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  <span>{offer.seller}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{offer.location}</span>
                </div>
              </div>

              {/* Delivery */}
              <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                <Tag className="w-3 h-3" />
                <span>التوصيل: {offer.delivery}</span>
              </div>

              {/* Features */}
              <div className="mb-4">
                <div className="text-xs text-slate-600 space-y-1">
                  {offer.features.slice(0, 2).map((feature, index) => (
                    <div key={index} className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Savings */}
              <div className="mt-auto space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-amber-700">
                      {offer.price.toLocaleString()} ر.س
                    </span>
                    <span className="text-sm text-slate-400 line-through">
                      {offer.originalPrice.toLocaleString()} ر.س
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-green-600 font-bold">
                    وفر {((offer.originalPrice - offer.price) / offer.originalPrice * 100).toFixed(0)}%
                  </span>
                  <span className="text-red-600 font-bold">
                    توفير {(offer.originalPrice - offer.price).toLocaleString()} ر.س
                  </span>
                </div>
              </div>
            </a>
          </Link>
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-red-100 bg-red-50/50 flex gap-2">
          <button
            onClick={() => handleAddToCart(offer)}
            className="flex-1 p-2 bg-white text-amber-700 rounded-lg hover:bg-amber-100 transition-all duration-200 border border-amber-200 flex items-center justify-center gap-2 group/cart"
            title="إضافة إلى السلة"
          >
            <ShoppingBag className="w-4 h-4 group-hover/cart:scale-110 transition-transform" />
            <span className="text-sm font-medium">سلة</span>
          </button>
          <Link href={`/offer/${offer.id}`}>
            <Button className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white shadow-lg shadow-red-200">
              <TrendingUp className="w-4 h-4 ml-2" />
              <span>اشتري الآن</span>
            </Button>
          </Link>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50/30 py-8">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-l from-red-600 to-orange-600 bg-clip-text text-transparent">
                العروض الخاصة
              </h1>
              <p className="text-slate-600 mt-1">اكتشف أفضل العروض والتخفيضات الحصرية</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-red-100">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{offers.length}</div>
              <div className="text-xs text-slate-500">عرض نشط</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {offers.filter(o => o.isFlash).length}
              </div>
              <div className="text-xs text-slate-500">عرض فلاش</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {offers.reduce((sum, offer) => sum + offer.sales, 0)}
              </div>
              <div className="text-xs text-slate-500">مبيع</div>
            </div>
          </div>
        </div>

        {/* Mobile Filters Toggle */}
        <div className="lg:hidden mb-4">
          <Button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="w-full bg-red-600 hover:bg-red-700 flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>فلاتر البحث</span>
            {filtersOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 rotate-180" />}
          </Button>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className={`lg:col-span-1 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <Card className="p-6 sticky top-24 border border-red-100 shadow-sm max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-xl flex items-center gap-3 text-red-800">
                  <Filter className="w-5 h-5" />
                  فلاتر البحث
                </h3>
                <button 
                  onClick={() => setFiltersOpen(false)}
                  className="lg:hidden text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">البحث في العروض</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ابحث عن عرض..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 pr-10 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
                  />
                  <Search className="absolute right-3 top-3 w-4 h-4 text-slate-400" />
                </div>
              </div>

              {/* Sort */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">ترتيب حسب</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
                >
                  <option value="newest">الأحدث أولاً</option>
                  <option value="discount-high">أعلى خصم</option>
                  <option value="discount-low">أقل خصم</option>
                  <option value="price-low">السعر: من الأقل</option>
                  <option value="price-high">السعر: من الأعلى</option>
                  <option value="ending">ينتهي قريباً</option>
                  <option value="popular">الأكثر مبيعاً</option>
                  <option value="rating">الأعلى تقييماً</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">
                  نطاق السعر: {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()} ر.س
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="flex-1 px-2 py-1 border border-slate-300 rounded text-sm"
                      placeholder="الحد الأدنى"
                    />
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="flex-1 px-2 py-1 border border-slate-300 rounded text-sm"
                      placeholder="الحد الأقصى"
                    />
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">التصنيفات</label>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {categories.map((cat) => {
                    const IconComponent = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 ${
                          selectedCategory === cat.id
                            ? "bg-red-600 text-white shadow-lg shadow-red-200"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4" />
                          <span className="text-sm font-medium text-right">{cat.name}</span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          selectedCategory === cat.id 
                            ? "bg-white text-red-600" 
                            : "bg-slate-200 text-slate-600"
                        }`}>
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Discount Ranges */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">نطاق الخصم</label>
                <select
                  value={selectedDiscount}
                  onChange={(e) => setSelectedDiscount(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
                >
                  {discountRanges.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reset Filters */}
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setSelectedDiscount("all");
                  setPriceRange([0, 5000]);
                }}
                variant="outline"
                className="w-full border-red-300 text-red-700 hover:bg-red-50"
              >
                إعادة التعيين
              </Button>
            </Card>
          </div>

          {/* Offers Grid */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {sortedOffers.length} عرض متاح
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  {selectedCategory !== "all" && `في ${categories.find(c => c.id === selectedCategory)?.name}`}
                </p>
              </div>
              
              {/* Active Filters */}
              <div className="flex flex-wrap gap-2">
                {selectedCategory !== "all" && (
                  <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
                    {categories.find(c => c.id === selectedCategory)?.name}
                  </span>
                )}
                {selectedDiscount !== "all" && (
                  <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">
                    {discountRanges.find(d => d.id === selectedDiscount)?.name}
                  </span>
                )}
              </div>
            </div>

            {sortedOffers.length === 0 ? (
              <Card className="text-center py-16 bg-white/50 backdrop-blur-sm">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-700 mb-2">لا توجد عروض</h3>
                <p className="text-slate-500 mb-6">لم نعثر على أي عروض تطابق معايير البحث الخاصة بك</p>
                <Button 
                  onClick={() => { 
                    setSearchTerm(""); 
                    setSelectedCategory("all");
                    setSelectedDiscount("all");
                    setPriceRange([0, 5000]);
                  }}
                  className="bg-red-600 hover:bg-red-700"
                >
                  عرض جميع العروض
                </Button>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedOffers.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}