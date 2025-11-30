import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  User, Users, UserCircle, ShoppingBag, Filter, Search, Star, Heart, Share2, 
  Zap, Truck, Shield, Clock, MapPin, Eye,
  SlidersHorizontal, X, ChevronDown, Check,
  Smartphone, Shirt, Home, Dumbbell, Sparkle, Book, Gamepad,
  Monitor, Watch, Headphones, Brain, Sparkles, AlertTriangle,
  TrendingUp, Calculator, Target, BarChart3, Lightbulb,
  Crown, Gem, Palette, Sofa, Trophy, Factory, TreePine,
  Coins, Music, BrainCircuit, ShieldCheck
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";

// نظام الألوان الأصلي (سماوي)
export const colorSystem = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e'
  },
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a'
  },
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6'
};

// هوك الذكاء الاصطناعي للمنتجات
const useProductAI = (products: any[], userPreferences: any) => {
  const [aiRecommendations, setAiRecommendations] = useState<any[]>([]);
  const [priceInsights, setPriceInsights] = useState<{[key: number]: number}>({});
  const [dealAlerts, setDealAlerts] = useState<any[]>([]);

  useEffect(() => {
    // تحليل الأسعار والتوصيات
    const insights: {[key: number]: number} = {};
    const recommendations = [];
    const alerts = [];

    products.forEach(product => {
      // حساب نسبة التوفير الحقيقية
      const savings = ((product.originalPrice - product.price) / product.originalPrice) * 100;
      
      // تقييم الجودة بناءً على التقييمات والمبيعات
      const qualityScore = (product.rating * 20) + (product.sales / 10);
      
      // تحديد إذا كانت صفقة جيدة
      const isGoodDeal = savings > 20 && qualityScore > 80 && product.inStock;
      
      if (isGoodDeal) {
        alerts.push(product);
      }

      // توقع إذا كان السعر سينخفض أكثر
      insights[product.id] = savings;

      // التوصيات المبنية على تفضيلات المستخدم
      if (userPreferences.favoriteCategories.includes(product.category)) {
        recommendations.push({
          ...product,
          matchScore: 90 + (savings / 2)
        });
      }
    });

    // ترتيب التوصيات حسب النقاط
    const sortedRecommendations = recommendations
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 3);

    setAiRecommendations(sortedRecommendations);
    setPriceInsights(insights);
    setDealAlerts(alerts.slice(0, 2));
  }, [products, userPreferences]);

  return {
    aiRecommendations,
    priceInsights,
    dealAlerts
  };
};

// مكون التوصيات الذكية
const AIRecommendations = ({ recommendations }: { recommendations: any[] }) => {
  if (recommendations.length === 0) return null;

  return (
    <Card className="border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50 to-white shadow-lg mb-6">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <Brain className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-blue-800 text-lg">توصيات ذكية لك</h3>
            <p className="text-sm text-blue-600">منتجات تناسب ذوقك بناءً على اهتماماتك</p>
          </div>
          <Sparkles className="w-5 h-5 text-blue-500" />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {recommendations.map((product, index) => (
            <div key={product.id} className="bg-white p-3 rounded-lg border border-blue-200 hover:border-blue-300 transition-colors">
              <div className="flex gap-3">
                <img 
                  src={product.images[0]} 
                  alt={product.title}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-slate-800 line-clamp-2 leading-tight">
                    {product.title}
                  </h4>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-blue-700 text-sm">
                      {product.price.toLocaleString()} ر.س
                    </span>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <TrendingUp className="w-3 h-3" />
                      <span>مناسب لك</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

// مكون تنبيهات الصفقات
const DealAlerts = ({ alerts }: { alerts: any[] }) => {
  if (alerts.length === 0) return null;

  return (
    <Card className="mb-6 border-l-4 border-l-green-500 bg-gradient-to-r from-green-50 to-white">
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <Zap className="w-5 h-5 text-green-600" />
          <span className="font-bold text-green-800">صفقات لا تُعوّض!</span>
        </div>
        <div className="space-y-2">
          {alerts.map(product => (
            <div key={product.id} className="flex items-center justify-between p-2 bg-white rounded border border-green-200">
              <span className="text-sm text-slate-700 font-medium">{product.title}</span>
              <Badge variant="default" className="bg-green-500 text-white text-xs">
                وفر {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

// مكون تحليل السعر
const PriceAnalysis = ({ product, savings }: { product: any, savings: number }) => {
  const getSavingsLevel = (savings: number) => {
    if (savings >= 40) return { color: 'text-green-600', label: 'صفقة رائعة' };
    if (savings >= 20) return { color: 'text-blue-600', label: 'توفير جيد' };
    return { color: 'text-slate-600', label: 'سعر معقول' };
  };

  const savingsInfo = getSavingsLevel(savings);

  return (
    <div className="mt-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
      <div className="flex items-center justify-between text-xs">
        <span className={`font-medium ${savingsInfo.color}`}>
          {savingsInfo.label}
        </span>
        <span className="text-slate-600">
          وفر {Math.round(savings)}%
        </span>
      </div>
    </div>
  );
};

// Badge component (مطلوب للتكامل)
const Badge = ({ variant = "default", className = "", children }: any) => {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
  const variants = {
    default: "bg-blue-100 text-blue-800",
    secondary: "bg-slate-100 text-slate-800",
    destructive: "bg-red-100 text-red-800"
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default function Products() {
  const { addItem } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [selectedColor, setSelectedColor] = useState("all");
  const [selectedGender, setSelectedGender] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [sortBy, setSortBy] = useState("newest");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);

  // تفضيلات المستخدم (في التطبيق الحقيقي تأتي من backend)
  const userPreferences = {
    favoriteCategories: ["electronics", "fashion"],
    budgetRange: [0, 5000],
    preferredBrands: ["apple", "samsung", "nike"],
    recentlyViewed: [1, 2]
  };

  const categories = [
    { id: "all", name: "جميع التصنيفات", count: 156, icon: ShoppingBag },
    { id: "electronics", name: "إلكترونيات", count: 42, icon: Smartphone },
    { id: "fashion", name: "موضة وأزياء", count: 35, icon: Shirt },
    { id: "home", name: "منزلية", count: 28, icon: Home },
    { id: "sports", name: "رياضة", count: 22, icon: Dumbbell },
    { id: "beauty", name: "جمال وعناية", count: 18, icon: Sparkle },
    { id: "books", name: "كتب ووسائل تعليمية", count: 15, icon: Book },
    { id: "toys", name: "ألعاب", count: 12, icon: Gamepad },
    { id: "antiques", name: "التحف والنوادر", count: 7, icon: Gem },
    { id: "art", name: "فنون وتحف", count: 12, icon: Palette },
    { id: "furniture", name: "أثاث منزلي", count: 15, icon: Sofa },
    { id: "collectibles", name: "مقتنيات", count: 14, icon: Trophy },
    { id: "industrial", name: "المعدات الصناعية", count: 8, icon: Factory },
    { id: "agriculture", name: "الزراعة والمعدات", count: 13, icon: TreePine },
    { id: "coins", name: "العملات والطوابع", count: 9, icon: Coins },
    { id: "musical", name: "الآلات الموسيقية", count: 11, icon: Music },
  ];

  const brands = [
    { id: "all", name: "جميع الماركات" },
    { id: "apple", name: "Apple" },
    { id: "samsung", name: "Samsung" },
    { id: "nike", name: "Nike" },
    { id: "adidas", name: "Adidas" },
    { id: "sony", name: "Sony" },
    { id: "lg", name: "LG" },
    { id: "huawei", name: "Huawei" },
    { id: "xiaomi", name: "Xiaomi" },
    { id: "rolex", name: "Rolex" },
    { id: "gucci", name: "Gucci" },
    { id: "mercedes", name: "Mercedes" },
    { id: "toyota", name: "Toyota" },
  ];

  const colors = [
    { id: "all", name: "جميع الألوان", value: "#6B7280" },
    { id: "black", name: "أسود", value: "#000000" },
    { id: "white", name: "أبيض", value: "#FFFFFF" },
    { id: "red", name: "أحمر", value: "#EF4444" },
    { id: "blue", name: "أزرق", value: "#3B82F6" },
    { id: "green", name: "أخضر", value: "#10B981" },
    { id: "gray", name: "رمادي", value: "#6B7280" },
    { id: "brown", name: "بني", value: "#92400E" },
    { id: "pink", name: "وردي", value: "#EC4899" },
    { id: "purple", name: "بنفسجي", value: "#8B5CF6" },
  ];

  const genders = [
    { id: "all", name: "الجميع" },
    { id: "men", name: "رجال" },
    { id: "women", name: "نساء" },
    { id: "kids", name: "أطفال" },
    { id: "unisex", name: "Unisex" },
  ];

  const products = [
    { 
      id: 1, 
      title: "آيفون 15 برو ماكس - 512GB", 
      price: 5499, 
      originalPrice: 6299,
      category: "electronics", 
      brand: "apple",
      color: "black",
      gender: "unisex",
      inStock: true,
      rating: 4.8,
      reviews: 124,
      sales: 450,
      images: [
        "/api/placeholder/400/300?text=iPhone+Black",
        "/api/placeholder/400/300?text=iPhone+Side",
        "/api/placeholder/400/300?text=iPhone+Back"
      ],
      colors: ["black", "white", "blue"],
      sizes: ["128GB", "256GB", "512GB", "1TB"],
      features: ["شريحة A17 برو", "كاميرا 48 ميجابكسل", "بطارية 4441 مللي أمبير"],
      seller: "التقنية المتطورة",
      location: "الرياض",
      delivery: "مجاني",
      warranty: "2 سنة",
      isFeatured: true,
      isTrending: true,
      aiScore: 95
    },
    { 
      id: 2, 
      title: "ساعة أبل واتش سيريس 9", 
      price: 1899, 
      originalPrice: 2199,
      category: "electronics", 
      brand: "apple",
      color: "blue",
      gender: "unisex",
      inStock: true,
      rating: 4.6,
      reviews: 89,
      sales: 230,
      images: [
        "/api/placeholder/400/300?text=Watch+Blue",
        "/api/placeholder/400/300?text=Watch+Black",
        "/api/placeholder/400/300?text=Watch+Silver"
      ],
      colors: ["blue", "black", "white"],
      sizes: ["41mm", "45mm"],
      features: ["شاشة أوليد", "مقاومة الماء", "تتبع اللياقة"],
      seller: "التقنية المتطورة",
      location: "جدة",
      delivery: "مجاني",
      warranty: "1 سنة",
      isFeatured: false,
      isTrending: true,
      aiScore: 88
    },
    { 
      id: 3, 
      title: "حذاء نيكي اير ماكس 2024", 
      price: 699, 
      originalPrice: 899,
      category: "fashion", 
      brand: "nike",
      color: "white",
      gender: "men",
      inStock: true,
      rating: 4.4,
      reviews: 67,
      sales: 180,
      images: [
        "/api/placeholder/400/300?text=Nike+White",
        "/api/placeholder/400/300?text=Nike+Side",
        "/api/placeholder/400/300?text=Nike+Back"
      ],
      colors: ["white", "black", "red"],
      sizes: ["40", "41", "42", "43", "44", "45"],
      features: ["مريح للمشي", "مقاوم للتعرق", "تصميم عصري"],
      seller: "متجر الرياض",
      location: "الرياض",
      delivery: "25 ر.س",
      warranty: "6 أشهر",
      isFeatured: true,
      isTrending: false,
      aiScore: 82
    },
    { 
      id: 4, 
      title: "سماعات سوني WH-1000XM5", 
      price: 1299, 
      originalPrice: 1599,
      category: "electronics", 
      brand: "sony",
      color: "black",
      gender: "unisex",
      inStock: false,
      rating: 4.7,
      reviews: 203,
      sales: 420,
      images: [
        "/api/placeholder/400/300?text=Sony+Black",
        "/api/placeholder/400/300?text=Sony+Folded",
        "/api/placeholder/400/300?text=Sony+Case"
      ],
      colors: ["black", "gray", "white"],
      sizes: ["Standard"],
      features: ["إلغاء ضوضاء", "بطارية 30 ساعة", "شحن سريع"],
      seller: "الصوتيات المتميزة",
      location: "الدمام",
      delivery: "مجاني",
      warranty: "2 سنة",
      isFeatured: false,
      isTrending: true,
      aiScore: 91
    },
    { 
      id: 5, 
      title: "طاولة طعام خشبية - 6 كراسي", 
      price: 3200, 
      originalPrice: 4200,
      category: "home", 
      brand: "all",
      color: "brown",
      gender: "unisex",
      inStock: true,
      rating: 4.3,
      reviews: 34,
      sales: 78,
      images: [
        "/api/placeholder/400/300?text=Table+Brown",
        "/api/placeholder/400/300?text=Table+Set",
        "/api/placeholder/400/300?text=Table+Close"
      ],
      colors: ["brown", "black", "white"],
      sizes: ["6 كراسي", "8 كراسي"],
      features: ["خشب زان طبيعي", "مقاوم للخدش", "تصميم عصري"],
      seller: "الأثاث المتميز",
      location: "الرياض",
      delivery: "150 ر.س",
      warranty: "3 سنوات",
      isFeatured: true,
      isTrending: false,
      aiScore: 76
    },
    { 
      id: 6, 
      title: "مجموعة العناية بالبشرة كاملة", 
      price: 450, 
      originalPrice: 650,
      category: "beauty", 
      brand: "all",
      color: "pink",
      gender: "women",
      inStock: true,
      rating: 4.5,
      reviews: 156,
      sales: 320,
      images: [
        "/api/placeholder/400/300?text=Beauty+Set",
        "/api/placeholder/400/300?text=Beauty+Products",
        "/api/placeholder/400/300?text=Beauty+Box"
      ],
      colors: ["pink", "white", "gold"],
      sizes: ["مجموعة أساسية", "مجموعة شاملة", "مجموعة فاخرة"],
      features: ["مكونات طبيعية", "مناسبة لكل أنواع البشرة", "نتائج سريعة"],
      seller: "جمالك",
      location: "جدة",
      delivery: "مجاني",
      warranty: "1 سنة",
      isFeatured: false,
      isTrending: true,
      aiScore: 85
    },
  ];

  // استخدام الذكاء الاصطناعي
  const { aiRecommendations, priceInsights, dealAlerts } = useProductAI(products, userPreferences);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesBrand = selectedBrand === "all" || product.brand === selectedBrand;
    const matchesColor = selectedColor === "all" || product.color === selectedColor;
    const matchesGender = selectedGender === "all" || product.gender === selectedGender;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesStock = !inStockOnly || product.inStock;
    
    return matchesSearch && matchesCategory && matchesBrand && matchesColor && matchesGender && matchesPrice && matchesStock;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "sales":
        return b.sales - a.sales;
      case "name":
        return a.title.localeCompare(b.title);
      case "ai-recommended":
        return (b.aiScore || 0) - (a.aiScore || 0);
      default:
        return 0;
    }
  });

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: `product-${product.id}`,
      type: "product",
      title: product.title,
      price: product.price,
      quantity: 1,
    });
  };

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const ProductCard = ({ product }: { product: typeof products[0] }) => {
    const [currentImage, setCurrentImage] = useState(0);
    const isInWishlist = wishlist.includes(product.id);
    const savings = priceInsights[product.id] || ((product.originalPrice - product.price) / product.originalPrice * 100);

    return (
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border border-blue-100 group h-full flex flex-col hover:border-blue-200">
        {/* Image Section */}
        <div className="relative">
          <Link href={`/product/${product.id}`} className="block">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 h-48 relative overflow-hidden">
              <img 
                src={product.images[currentImage]} 
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Image Navigation */}
              {product.images.length > 1 && (
                <div className="absolute bottom-2 left-2 flex gap-1">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentImage(index);
                      }}
                      className={`w-2 h-2 rounded-full transition-all ${
                        currentImage === index ? 'bg-white scale-110' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {product.isFeatured && (
                  <Badge className="bg-red-500 hover:bg-red-600 text-white border-0 shadow-lg">
                    <Zap className="w-3 h-3 ml-1" />
                    مميز
                  </Badge>
                )}
                {product.isTrending && (
                  <Badge className="bg-green-500 hover:bg-green-600 text-white border-0 shadow-lg">
                    <TrendingUp className="w-3 h-3 ml-1" />
                    الأكثر مبيعاً
                  </Badge>
                )}
                {!product.inStock && (
                  <Badge className="bg-slate-500 hover:bg-slate-600 text-white border-0 shadow-lg">
                    نفذت الكمية
                  </Badge>
                )}
                {savings > 30 && (
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-lg">
                    <Crown className="w-3 h-3 ml-1" />
                    صفقة خاصة
                  </Badge>
                )}
              </div>

              {/* Discount Badge */}
              {product.originalPrice > product.price && (
                <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs px-2 py-1 rounded-full shadow-lg">
                  خصم {Math.round((1 - product.price / product.originalPrice) * 100)}%
                </div>
              )}

              {/* AI Score Badge */}
              {product.aiScore > 85 && (
                <div className="absolute bottom-3 right-3 bg-purple-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <BrainCircuit className="w-3 h-3" />
                  <span>مميز</span>
                </div>
              )}
            </div>
          </Link>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
                isInWishlist 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/90 text-slate-700 hover:bg-red-500 hover:text-white'
              }`}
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
          <Link href={`/product/${product.id}`} className="flex-1 flex flex-col">
            {/* Brand & Category */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                {brands.find(b => b.id === product.brand)?.name || product.brand}
              </span>
              <span className="text-xs text-slate-500">{categories.find(c => c.id === product.category)?.name}</span>
            </div>

            {/* Title */}
            <h3 className="font-bold text-lg mb-2 line-clamp-2 text-slate-800 group-hover:text-blue-700 transition-colors">
              {product.title}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(product.rating)
                        ? 'text-amber-400 fill-current'
                        : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-slate-500">({product.reviews})</span>
              <span className="text-xs text-slate-500">• {product.sales} مبيع</span>
            </div>

            {/* Seller & Location */}
            <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{product.seller}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>{product.location}</span>
              </div>
            </div>

            {/* Features */}
            <div className="mb-4">
              <div className="text-xs text-slate-600 space-y-1">
                {product.features.slice(0, 2).map((feature, index) => (
                  <div key={index} className="flex items-center gap-1">
                    <Check className="w-3 h-3 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Analysis */}
            <PriceAnalysis product={product} savings={savings} />

            {/* Price & Delivery */}
            <div className="mt-auto space-y-2 pt-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-700">
                    {product.price.toLocaleString()} ر.س
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-slate-400 line-through">
                      {product.originalPrice.toLocaleString()} ر.س
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <Truck className="w-3 h-3" />
                  <span>{product.delivery}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  <span>{product.warranty}</span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-blue-100 bg-blue-50/50 flex gap-2">
          <button
            onClick={() => handleAddToCart(product)}
            disabled={!product.inStock}
            className={`flex-1 p-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              product.inStock
                ? 'bg-white text-blue-700 hover:bg-blue-100 border border-blue-200 hover:border-blue-300'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-sm font-medium">
              {product.inStock ? 'إضافة للسلة' : 'غير متوفر'}
            </span>
          </button>
          <Link href={`/product/${product.id}`}>
            <Button 
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200/50"
              disabled={!product.inStock}
            >
              <Eye className="w-4 h-4 ml-2" />
              <span>التفاصيل</span>
            </Button>
          </Link>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 py-8">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-l from-blue-600 to-blue-800 bg-clip-text text-transparent">
                المتجر
              </h1>
              <p className="text-slate-600 mt-1">اكتشف أفضل المنتجات والعروض الحصرية</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-blue-100">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-700">{products.length}</div>
              <div className="text-xs text-slate-500">منتج</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-700">
                {products.filter(p => p.inStock).length}
              </div>
              <div className="text-xs text-slate-500">متوفر</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-700">
                {products.reduce((sum, product) => sum + product.sales, 0)}
              </div>
              <div className="text-xs text-slate-500">مبيع</div>
            </div>
          </div>
        </div>

        {/* الذكاء الاصطناعي */}
        <AIRecommendations recommendations={aiRecommendations} />
        <DealAlerts alerts={dealAlerts} />

        {/* Mobile Filters Toggle */}
        <div className="lg:hidden mb-4">
          <Button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="w-full bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>فلاتر البحث</span>
            {filtersOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 rotate-180" />}
          </Button>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className={`lg:col-span-1 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <Card className="p-6 sticky top-24 border border-blue-100 shadow-sm max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-xl flex items-center gap-3 text-blue-800">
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
                <label className="block text-sm font-semibold mb-3 text-slate-700">البحث في المنتجات</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ابحث عن منتج..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 pr-10 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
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
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="newest">الأحدث أولاً</option>
                  <option value="price-low">السعر: من الأقل</option>
                  <option value="price-high">السعر: من الأعلى</option>
                  <option value="rating">الأعلى تقييماً</option>
                  <option value="sales">الأكثر مبيعاً</option>
                  <option value="ai-recommended">موصى به (ذكاء اصطناعي)</option>
                  <option value="name">الاسم (أ-ي)</option>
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
                    max="10000"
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
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4" />
                          <span className="text-sm font-medium text-right">{cat.name}</span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          selectedCategory === cat.id 
                            ? "bg-white text-blue-600" 
                            : "bg-slate-200 text-slate-600"
                        }`}>
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Brands */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">الماركات</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Colors */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">الألوان</label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color.id)}
                      className={`flex flex-col items-center gap-1 p-2 rounded-lg border-2 transition-all ${
                        selectedColor === color.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div
                        className="w-6 h-6 rounded-full border border-slate-300"
                        style={{ backgroundColor: color.value }}
                      />
                      <span className="text-xs text-slate-600">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Gender */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">الفئة</label>
                <div className="grid grid-cols-2 gap-2">
                  {genders.map((gender) => {
                    const getIcon = (id: string) => {
                      switch (id) {
                        case "men":
                          return <User className="w-4 h-4" />;
                        case "women":
                          return <Users className="w-4 h-4" />;
                        case "kids":
                          return <UserCircle className="w-4 h-4" />;
                        default:
                          return <Users className="w-4 h-4" />;
                      }
                    };

                    return (
                      <button
                        key={gender.id}
                        onClick={() => setSelectedGender(gender.id)}
                        className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border transition-all ${
                          selectedGender === gender.id
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-slate-700 border-slate-300 hover:border-blue-300"
                        }`}
                      >
                        {getIcon(gender.id)}
                        <span className="text-sm">{gender.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stock Filter */}
              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-700">المنتجات المتوفرة فقط</span>
                </label>
              </div>

              {/* Reset Filters */}
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setSelectedBrand("all");
                  setSelectedColor("all");
                  setSelectedGender("all");
                  setPriceRange([0, 10000]);
                  setInStockOnly(false);
                }}
                variant="outline"
                className="w-full border-blue-300 text-blue-700 hover:bg-blue-50"
              >
                إعادة التعيين
              </Button>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {sortedProducts.length} منتج متاح
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  {selectedCategory !== "all" && `في ${categories.find(c => c.id === selectedCategory)?.name}`}
                  {selectedGender !== "all" && ` • ${genders.find(g => g.id === selectedGender)?.name}`}
                  {sortBy === "ai-recommended" && " • مرتبة بالذكاء الاصطناعي"}
                </p>
              </div>
              
              {/* Active Filters */}
              <div className="flex flex-wrap gap-2">
                {selectedCategory !== "all" && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    {categories.find(c => c.id === selectedCategory)?.name}
                  </Badge>
                )}
                {selectedBrand !== "all" && (
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    {brands.find(b => b.id === selectedBrand)?.name}
                  </Badge>
                )}
                {selectedColor !== "all" && (
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    {colors.find(c => c.id === selectedColor)?.name}
                  </Badge>
                )}
                {selectedGender !== "all" && (
                  <Badge variant="secondary" className="bg-amber-100 text-amber-700">
                    {genders.find(g => g.id === selectedGender)?.name}
                  </Badge>
                )}
                {inStockOnly && (
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                    متوفر فقط
                  </Badge>
                )}
                {sortBy === "ai-recommended" && (
                  <Badge variant="default" className="bg-purple-100 text-purple-700">
                    <BrainCircuit className="w-3 h-3 ml-1" />
                    ذكاء اصطناعي
                  </Badge>
                )}
              </div>
            </div>

            {sortedProducts.length === 0 ? (
              <Card className="text-center py-16 bg-white/50 backdrop-blur-sm border-blue-100">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-700 mb-2">لا توجد منتجات</h3>
                <p className="text-slate-500 mb-6">لم نعثر على أي منتجات تطابق معايير البحث الخاصة بك</p>
                <Button 
                  onClick={() => { 
                    setSearchTerm(""); 
                    setSelectedCategory("all");
                    setSelectedBrand("all");
                    setSelectedColor("all");
                    setSelectedGender("all");
                    setPriceRange([0, 10000]);
                    setInStockOnly(false);
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  عرض جميع المنتجات
                </Button>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}