import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { 
  Gavel, Filter, Search, ShoppingBag, Clock, Eye, Users, Crown, 
  TrendingUp, Star, MapPin, Calendar, DollarSign, Zap, Heart,
  Video, Image, SlidersHorizontal, X, ChevronDown, Play,
  Building2, Car, Shirt, Palette, Gem, Sofa, Trophy, Smartphone,
  Book, Music, Factory, TreePine, Coins, Brain, Sparkles,
  AlertTriangle, TrendingDown, Shield, Target, BrainCircuit,
  BarChart3, Lightbulb, Calculator,
  Plus, Edit, Trash2, Pause
} from "lucide-react";
import { useState, useRef, useMemo, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";

// Types
interface Auction {
  id: number;
  title: string;
  price: number;
  currentBid: number;
  originalPrice: number;
  timeLeft: string;
  category: string;
  bids: number;
  viewers: number;
  media: {
    type: "video" | "images" | "both";
    url?: string;
    thumbnail?: string;
    images: string[];
  };
  featured: boolean;
  premium: boolean;
  seller: string;
  location: string;
  condition: string;
  auctionType: string;
  likes: number;
  brand?: string;
  riskScore?: number;
  predictedPrice?: number;
  participants: number;
  watchers: number;
  highestBidder?: string;
  lowestBidder?: string;
  active: boolean;
  aiEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Category {
  id: string;
  name: string;
  count: number;
  icon: JSX.Element;
}

interface FilterOption {
  id: string;
  name: string;
}

interface UserBehavior {
  browsingHistory: { category: string; timeSpent: number }[];
  maxBidPrice: number;
  preferredLocations: string[];
  favoriteCategories: string[];
  biddingHistory: { auctionId: number; amount: number; won: boolean }[];
}

// نظام الألوان المتكامل
export const colorSystem = {
  primary: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f'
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

// Constants - المحافظات اليمنية
const YEMENI_GOVERNORATES = [
  "صنعاء", "عدن", "تعز", "الحديدة", "إب", "ذمار", "المكلا", "سيئون",
  "شبوة", "حجة", "المهرة", "عمران", "الضالع", "لحج", "أبين", "مأرب",
  "الجوف", "المحويت", "ريمة", "صعدة", "حضرموت", "سقطرى"
];

const CATEGORIES: Category[] = [
  { id: "all", name: "جميع التصنيفات", count: 248, icon: <Building2 className="w-4 h-4" /> },
  { id: "electronics", name: "إلكترونيات", count: 67, icon: <Smartphone className="w-4 h-4" /> },
  { id: "cars", name: "سيارات", count: 42, icon: <Car className="w-4 h-4" /> },
  { id: "realestate", name: "عقارات", count: 31, icon: <Building2 className="w-4 h-4" /> },
  { id: "fashion", name: "موضة وأزياء", count: 53, icon: <Shirt className="w-4 h-4" /> },
  { id: "art", name: "فنون وتحف", count: 28, icon: <Palette className="w-4 h-4" /> },
  { id: "jewelry", name: "مجوهرات", count: 19, icon: <Gem className="w-4 h-4" /> },
  { id: "furniture", name: "أثاث منزلي", count: 37, icon: <Sofa className="w-4 h-4" /> },
  { id: "sports", name: "رياضة", count: 45, icon: <Trophy className="w-4 h-4" /> },
  { id: "collectibles", name: "مقتنيات", count: 32, icon: <Star className="w-4 h-4" /> },
  { id: "antiques", name: "التحف والنوادر", count: 16, icon: <Gem className="w-4 h-4" /> },
  { id: "books", name: "الكتب والمخطوطات", count: 28, icon: <Book className="w-4 h-4" /> },
  { id: "coins", name: "العملات والطوابع", count: 21, icon: <Coins className="w-4 h-4" /> },
  { id: "musical", name: "الآلات الموسيقية", count: 17, icon: <Music className="w-4 h-4" /> },
  { id: "agriculture", name: "الزراعة والمعدات", count: 24, icon: <TreePine className="w-4 h-4" /> },
  { id: "industrial", name: "المعدات الصناعية", count: 15, icon: <Factory className="w-4 h-4" /> }
];

const CONDITIONS: FilterOption[] = [
  { id: "all", name: "جميع الحالات" },
  { id: "new", name: "جديد" },
  { id: "used", name: "مستعمل" },
  { id: "refurbished", name: "مجدّد" },
];

const LOCATIONS: FilterOption[] = [
  { id: "all", name: "جميع المحافظات" },
  ...YEMENI_GOVERNORATES.map(gov => ({ id: gov.toLowerCase(), name: gov }))
];

const AUCTION_TYPES: FilterOption[] = [
  { id: "all", name: "جميع الأنواع" },
  { id: "live", name: "مباشر" },
  { id: "automatic", name: "تلقائي" },
  { id: "blind", name: "مغلق" },
  { id: "dutch", name: "هولندي تنازلي" },
  { id: "english", name: "إنجليزي تصاعدي" },
  { id: "sealed", name: "مغلق العطاءات" },
  { id: "vickrey", name: "فيكري" }
];

const MEDIA_TYPES: FilterOption[] = [
  { id: "all", name: "جميع الوسائط" },
  { id: "images", name: "صور فقط" },
  { id: "videos", name: "فيديو فقط" },
  { id: "both", name: "صور وفيديو" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "الأحدث أولاً" },
  { value: "ending", label: "ينتهي قريباً" },
  { value: "price-low", label: "السعر: من الأقل" },
  { value: "price-high", label: "السعر: من الأعلى" },
  { value: "bids", label: "الأكثر مزايدة" },
  { value: "popular", label: "الأكثر مشاهدة" },
  { value: "likes", label: "الأكثر إعجاباً" },
  { value: "ai-recommended", label: "موصى به (ذكاء اصطناعي)" },
  { value: "profit-potential", label: "أعلى ربحية متوقعة" }
];

// الماركات العالمية
const BRANDS = {
  electronics: [
    { id: "apple", name: "Apple", count: 23 },
    { id: "samsung", name: "Samsung", count: 18 },
    { id: "sony", name: "Sony", count: 12 },
    { id: "huawei", name: "Huawei", count: 9 },
    { id: "xiaomi", name: "Xiaomi", count: 11 },
    { id: "lg", name: "LG", count: 7 },
    { id: "dell", name: "Dell", count: 8 }
  ],
  fashion: [
    { id: "nike", name: "Nike", count: 27 },
    { id: "adidas", name: "Adidas", count: 22 },
    { id: "zara", name: "Zara", count: 15 },
    { id: "hugo", name: "Hugo Boss", count: 11 },
    { id: "rolex", name: "Rolex", count: 6 },
    { id: "gucci", name: "Gucci", count: 8 }
  ],
  cars: [
    { id: "toyota", name: "Toyota", count: 38 },
    { id: "mercedes", name: "Mercedes", count: 25 },
    { id: "bmw", name: "BMW", count: 22 },
    { id: "audi", name: "Audi", count: 18 },
    { id: "hyundai", name: "Hyundai", count: 21 }
  ]
};

// الهوك الخاص بالذكاء الاصطناعي المتقدم
const useAIIntelligence = (auctions: Auction[], userBehavior: UserBehavior) => {
  const [smartSorting, setSmartSorting] = useState<Auction[]>([]);
  const [pricePredictions, setPricePredictions] = useState<{[key: number]: number}>({});
  const [fraudAlerts, setFraudAlerts] = useState<Auction[]>([]);
  const [userPreferences, setUserPreferences] = useState({
    favoriteCategory: '',
    maxPrice: 0,
    preferredLocations: [] as string[],
    biddingPattern: 'conservative' as 'conservative' | 'moderate' | 'aggressive'
  });

  // تحليل سلوك المستخدم المتقدم
  const analyzedPreferences = useMemo(() => {
    // تحليل التصنيفات المفضلة
    const preferredCategories = userBehavior.browsingHistory
      .reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + item.timeSpent;
        return acc;
      }, {} as {[key: string]: number});

    const favoriteCategory = Object.keys(preferredCategories)
      .sort((a, b) => preferredCategories[b] - preferredCategories[a])[0] || '';

    // تحليل نمط المزايدة
    const totalBids = userBehavior.biddingHistory.length;
    const winningBids = userBehavior.biddingHistory.filter(bid => bid.won).length;
    const winRate = totalBids > 0 ? winningBids / totalBids : 0;
    
    let biddingPattern: 'conservative' | 'moderate' | 'aggressive' = 'moderate';
    if (winRate > 0.7) biddingPattern = 'aggressive';
    else if (winRate < 0.3) biddingPattern = 'conservative';

    return {
      favoriteCategory,
      maxPrice: userBehavior.maxBidPrice,
      preferredLocations: userBehavior.preferredLocations,
      biddingPattern
    };
  }, [userBehavior]);

  // توقع الأسعار المتقدم باستخدام خوارزميات أكثر تعقيداً
  useEffect(() => {
    const predictions: {[key: number]: number} = {};
    
    auctions.forEach(auction => {
      const similarAuctions = auctions.filter(a => 
        a.category === auction.category && 
        a.condition === auction.condition &&
        a.location === auction.location &&
        a.id !== auction.id
      );
      
      if (similarAuctions.length >= 3) {
        // تحليل متقدم باستخدام متوسط مرجح
        const avgFinalPrice = similarAuctions.reduce((sum, a) => {
          const weight = a.bids > 10 ? 1.2 : 0.8; // وزن أعلى للمزادات النشطة
          return sum + (a.currentBid * weight);
        }, 0) / similarAuctions.reduce((sum, a) => sum + (a.bids > 10 ? 1.2 : 0.8), 0);
        
        // حساب الزيادة المتوقعة بناءً على الوقت المتبقي والنشاط
        const timePressure = auction.timeLeft.includes('ساعة') ? 1.3 : 
                           auction.timeLeft.includes('دقيقة') ? 1.5 : 1.1;
        
        const activityFactor = Math.min(auction.bids / 10, 2); // عامل النشاط
        
        const predictedIncrease = avgFinalPrice * 0.12 * timePressure * activityFactor;
        predictions[auction.id] = Math.round(auction.currentBid + predictedIncrease);
      } else {
        // نموذج احتياطي مع عوامل متعددة
        const baseIncrease = auction.currentBid * 0.08;
        const timeFactor = auction.timeLeft.includes('ساعة') ? 1.4 : 1.1;
        const popularityFactor = Math.min(auction.viewers / 50, 1.5);
        
        predictions[auction.id] = Math.round(auction.currentBid + (baseIncrease * timeFactor * popularityFactor));
      }
    });
    
    setPricePredictions(predictions);
  }, [auctions]);

  // كشف المشبوهات المتقدم
  useEffect(() => {
    const alerts = auctions.filter(auction => {
      // تحليل متقدم للكشف عن المشبوهات
      const priceDifference = ((auction.originalPrice - auction.currentBid) / auction.originalPrice) * 100;
      const bidsPerViewer = auction.viewers > 0 ? auction.bids / auction.viewers : 0;
      const isSuspiciousTime = auction.timeLeft.includes('ساعة') && auction.bids < 3;
      const participantRatio = auction.participants > 0 ? auction.bids / auction.participants : 0;
      
      // نقاط المخاطرة
      let riskScore = 0;
      if (priceDifference > 80) riskScore += 30;
      if (bidsPerViewer > 0.5) riskScore += 25;
      if (isSuspiciousTime) riskScore += 20;
      if (participantRatio > 2) riskScore += 25; // معدل مزايدات عالي للمشارك الواحد
      
      return riskScore >= 50;
    }).slice(0, 3);
    
    setFraudAlerts(alerts);
  }, [auctions]);

  // ترتيب ذكي متقدم للمزادات
  useEffect(() => {
    const sorted = [...auctions].sort((a, b) => {
      let scoreA = 0, scoreB = 0;
      
      // مطابقة التصنيف المفضل (25 نقطة)
      if (a.category === analyzedPreferences.favoriteCategory) scoreA += 25;
      if (b.category === analyzedPreferences.favoriteCategory) scoreB += 25;
      
      // مطابقة الموقع (20 نقطة)
      if (analyzedPreferences.preferredLocations.includes(a.location)) scoreA += 20;
      if (analyzedPreferences.preferredLocations.includes(b.location)) scoreB += 20;
      
      // توقع الربحية (40 نقطة كحد أقصى)
      const profitA = pricePredictions[a.id] - a.currentBid;
      const profitB = pricePredictions[b.id] - b.currentBid;
      scoreA += Math.min((profitA / a.currentBid) * 100, 40);
      scoreB += Math.min((profitB / b.currentBid) * 100, 40);
      
      // نمط المزايدة الشخصي (15 نقطة)
      if (analyzedPreferences.biddingPattern === 'aggressive' && a.bids > 15) scoreA += 15;
      if (analyzedPreferences.biddingPattern === 'aggressive' && b.bids > 15) scoreB += 15;
      if (analyzedPreferences.biddingPattern === 'conservative' && a.riskScore && a.riskScore < 20) scoreA += 15;
      if (analyzedPreferences.biddingPattern === 'conservative' && b.riskScore && b.riskScore < 20) scoreB += 15;
      
      // تقليل النقاط للمزادات المشبوهة
      if (fraudAlerts.find(alert => alert.id === a.id)) scoreA -= 30;
      if (fraudAlerts.find(alert => alert.id === b.id)) scoreB -= 30;
      
      return scoreB - scoreA;
    });
    
    setSmartSorting(sorted);
    setUserPreferences(analyzedPreferences);
  }, [auctions, analyzedPreferences, pricePredictions, fraudAlerts]);

  return {
    smartSorting,
    pricePredictions,
    fraudAlerts,
    userPreferences
  };
};

// مكون الذكاء الاصطناعي الظاهر
const AIRecommendations = ({ userPreferences, auctions }: { userPreferences: any, auctions: Auction[] }) => {
  const recommendations = useMemo(() => {
    return auctions
      .filter(auction => 
        (auction.category === userPreferences.favoriteCategory ||
        userPreferences.preferredLocations.includes(auction.location)) &&
        auction.currentBid <= userPreferences.maxPrice
      )
      .slice(0, 3);
  }, [auctions, userPreferences]);

  if (recommendations.length === 0) return null;

  return (
    <Card className="border-l-4 border-l-amber-500 bg-gradient-to-r from-amber-50 to-white shadow-lg mb-6">
      <CardHeader className="flex flex-row items-center gap-3 pb-3">
        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
          <Brain className="w-6 h-6 text-amber-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-amber-800 text-lg">توصيات الذكاء الاصطناعي المتقدم</h3>
          <p className="text-sm text-amber-600">مزادات مخصصة بناءً على تحليل متعمق لسلوكك وتفضيلاتك</p>
        </div>
        <Sparkles className="w-5 h-5 text-amber-500" />
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid md:grid-cols-3 gap-4">
          {recommendations.map(auction => (
            <div key={auction.id} className="flex gap-3 p-3 bg-white rounded-lg border border-amber-200 hover:border-amber-300 transition-colors">
              <img src={auction.media.images[0]} className="w-16 h-16 rounded-lg object-cover" alt={auction.title} />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm text-slate-800 line-clamp-2 leading-tight">{auction.title}</h4>
                <div className="flex items-center gap-4 text-xs text-slate-500 mt-2">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {auction.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {auction.timeLeft}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-bold text-amber-700 text-sm">
                    {auction.currentBid.toLocaleString()} ر.ي
                  </span>
                  <Badge variant="secondary" className="bg-amber-100 text-amber-700 text-xs">
                    {auction.bids} مزايدة
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// مكون تحذيرات الذكاء الاصطناعي
const AIAlerts = ({ fraudAlerts }: { fraudAlerts: Auction[] }) => {
  if (fraudAlerts.length === 0) return null;

  return (
    <Card className="mb-6 border-l-4 border-l-red-500 bg-red-50 shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-red-800 mb-1">تنبيهات الذكاء الاصطناعي المتقدم</h4>
            <p className="text-sm text-red-600 mb-3">
              وجدنا {fraudAlerts.length} مزاد يحتاج مراجعة دقيقة قبل المزايدة
            </p>
            <div className="space-y-2">
              {fraudAlerts.map(alert => (
                <div key={alert.id} className="flex items-center justify-between p-2 bg-white rounded border border-red-200">
                  <div className="flex items-center gap-3">
                    <img src={alert.media.images[0]} className="w-8 h-8 rounded object-cover" alt={alert.title} />
                    <span className="text-sm text-slate-700 font-medium">{alert.title}</span>
                  </div>
                  <Badge variant="destructive" className="text-xs">
                    مخاطر متوسطة
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// مكون تحليلات الربحية
const ProfitAnalysis = ({ auction, predictedPrice }: { auction: Auction, predictedPrice?: number }) => {
  if (!predictedPrice) return null;

  const potentialProfit = predictedPrice - auction.currentBid;
  const profitPercentage = (potentialProfit / auction.currentBid) * 100;
  
  const getProfitColor = (percent: number) => {
    if (percent >= 25) return 'text-green-600 bg-green-50 border-green-200';
    if (percent >= 15) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-slate-600 bg-slate-50 border-slate-200';
  };

  return (
    <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
      <div className="flex items-center gap-2 mb-2">
        <Calculator className="w-4 h-4 text-slate-600" />
        <span className="text-sm font-medium text-slate-700">تحليل الربحية المتقدم</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="text-slate-600">السعر المتوقع:</div>
        <div className="font-medium text-slate-800">{predictedPrice.toLocaleString()} ر.ي</div>
        
        <div className="text-slate-600">الربح المتوقع:</div>
        <div className={`font-medium px-2 py-1 rounded border ${getProfitColor(profitPercentage)}`}>
          +{potentialProfit.toLocaleString()} ر.ي ({profitPercentage.toFixed(1)}%)
        </div>

        <div className="text-slate-600">المشاركون:</div>
        <div className="font-medium text-slate-800">{auction.participants} مستخدم</div>

        <div className="text-slate-600">المشاهدون:</div>
        <div className="font-medium text-slate-800">{auction.watchers} متابع</div>
      </div>
    </div>
  );
};

// Components الأساسية
const MediaDisplay = ({ media, title }: { media: Auction['media']; title: string }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="relative h-48 bg-gradient-to-br from-amber-50 to-orange-100 overflow-hidden rounded-t-lg">
      {media.type === "video" && !showVideo ? (
        <>
          <img 
            src={media.thumbnail} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <button
            onClick={() => setShowVideo(true)}
            className="absolute inset-0 bg-black/20 flex items-center justify-center group hover:bg-black/30 transition-colors"
          >
            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
              <Play className="w-6 h-6 text-amber-700 ml-1" />
            </div>
          </button>
        </>
      ) : media.type === "video" && showVideo ? (
        <video 
          src={media.url}
          className="w-full h-full object-cover"
          autoPlay
          controls
          muted
        />
      ) : (
        <>
          <img 
            src={media.images[currentImage]} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          {media.images.length > 1 && (
            <div className="absolute bottom-2 left-2 flex gap-1">
              {media.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentImage === index ? 'bg-white scale-110' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Media Type Badge */}
      <div className="absolute top-2 left-2">
        {media.type === "video" && (
          <Badge variant="secondary" className="bg-black/80 text-white">
            <Video className="w-3 h-3 ml-1" />
            فيديو
          </Badge>
        )}
        {media.type === "images" && media.images.length > 1 && (
          <Badge variant="secondary" className="bg-black/80 text-white">
            <Image className="w-3 h-3 ml-1" />
            {media.images.length} صور
          </Badge>
        )}
        {media.type === "both" && (
          <Badge variant="secondary" className="bg-black/80 text-white">
            <Video className="w-3 h-3 ml-1" />
            <Image className="w-3 h-3 ml-1" />
            وسائط متعددة
          </Badge>
        )}
      </div>
    </div>
  );
};

const TimeLeftBadge = ({ timeLeft }: { timeLeft: string }) => {
  const isUrgent = timeLeft.includes("ساعة") || timeLeft.includes("دقيقة");
  
  return (
    <Badge 
      variant={isUrgent ? "destructive" : "secondary"} 
      className="flex items-center gap-1 font-bold"
    >
      <Clock className="w-3 h-3" />
      {timeLeft}
    </Badge>
  );
};

const AuctionCard = ({ 
  auction, 
  onAddToCart,
  pricePredictions,
  onToggleAuction,
  onToggleAI,
  onDeleteAuction,
  isAdmin = false
}: { 
  auction: Auction; 
  onAddToCart: (auction: Auction) => void;
  pricePredictions: {[key: number]: number};
  onToggleAuction?: (id: number) => void;
  onToggleAI?: (id: number) => void;
  onDeleteAuction?: (id: number) => void;
  isAdmin?: boolean;
}) => {
  const savings = ((auction.originalPrice - auction.currentBid) / auction.originalPrice * 100).toFixed(0);
  const predictedPrice = pricePredictions[auction.id];

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border border-amber-100 group h-full flex flex-col hover:border-amber-200">
      <CardHeader className="p-0">
        <Link href={`/auction/${auction.id}`}>
          <a className="block">
            <MediaDisplay media={auction.media} title={auction.title} />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              {auction.featured && (
                <Badge variant="default" className="bg-red-500 hover:bg-red-600">
                  <Star className="w-3 h-3 ml-1" />
                  مميز
                </Badge>
              )}
              {auction.premium && (
                <Badge variant="default" className="bg-amber-600 hover:bg-amber-700">
                  <Crown className="w-3 h-3 ml-1" />
                  بريميوم
                </Badge>
              )}
              {predictedPrice && predictedPrice > auction.currentBid * 1.15 && (
                <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                  <TrendingUp className="w-3 h-3 ml-1" />
                  مربح
                </Badge>
              )}
              {!auction.active && (
                <Badge variant="destructive" className="bg-red-400 hover:bg-red-500">
                  <Pause className="w-3 h-3 ml-1" />
                  متوقف
                </Badge>
              )}
            </div>

            {/* Time Left */}
            <div className="absolute top-3 right-3">
              <TimeLeftBadge timeLeft={auction.timeLeft} />
            </div>

            {/* Likes */}
            <div className="absolute bottom-3 right-3">
              <Badge variant="secondary" className="bg-black/80 text-white">
                <Heart className="w-3 h-3 ml-1" />
                {auction.likes}
              </Badge>
            </div>
          </a>
        </Link>
      </CardHeader>

      <CardContent className="p-4 flex-1 flex flex-col">
        <Link href={`/auction/${auction.id}`}>
          <a className="flex-1 flex flex-col">
            <h3 className="font-bold text-lg mb-2 line-clamp-2 text-slate-800 group-hover:text-amber-700 transition-colors leading-tight">
              {auction.title}
            </h3>
            
            {/* Seller & Location */}
            <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
              <div className="flex items-center gap-1">
                <span className="text-slate-400">👤</span>
                <span>{auction.seller}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" />
                <span>{auction.location}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 mb-4 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3 text-slate-400" />
                <span>{auction.bids} مزايدة</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3 text-slate-400" />
                <span>{auction.viewers} مشاهد</span>
              </div>
            </div>

            {/* المشاركون والمشاهدون */}
            <div className="flex items-center gap-4 mb-3 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3 text-slate-400" />
                <span>{auction.participants} مشارك</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3 text-slate-400" />
                <span>{auction.watchers} مشاهد مباشر</span>
              </div>
            </div>

            {/* أعلى وأقل مزايدة */}
            {(auction.highestBidder || auction.lowestBidder) && (
              <div className="flex items-center gap-4 mb-3 text-xs">
                {auction.highestBidder && (
                  <div className="flex items-center gap-1 text-green-600">
                    <Crown className="w-3 h-3" />
                    <span>أعلى: {auction.highestBidder}</span>
                  </div>
                )}
                {auction.lowestBidder && (
                  <div className="flex items-center gap-1 text-amber-600">
                    <TrendingDown className="w-3 h-3" />
                    <span>أقل: {auction.lowestBidder}</span>
                  </div>
                )}
              </div>
            )}

            {/* Prices */}
            <div className="mt-auto space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-amber-700">
                  {auction.currentBid.toLocaleString()} ر.ي
                </span>
                <span className="text-sm text-slate-400 line-through">
                  {auction.originalPrice.toLocaleString()} ر.ي
                </span>
              </div>
              <div className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded">
                وفر {savings}%
              </div>
            </div>

            {/* Profit Analysis */}
            <ProfitAnalysis auction={auction} predictedPrice={predictedPrice} />
          </a>
        </Link>
      </CardContent>

      <CardFooter className="p-4 border-t border-amber-100 bg-amber-50/50 flex gap-2">
        {isAdmin ? (
          // أزرار الإدارة للمسؤول
          <>
            <Button
              variant="outline"
              size="sm"
              className={`flex-1 ${
                auction.active 
                  ? "bg-green-50 text-green-700 border-green-200" 
                  : "bg-red-50 text-red-700 border-red-200"
              }`}
              onClick={() => onToggleAuction?.(auction.id)}
            >
              {auction.active ? 
                <><Play className="w-3 h-3 ml-1" /> نشط</> : 
                <><Pause className="w-3 h-3 ml-1" /> متوقف</>
              }
            </Button>
            <Button
              variant="outline"
              size="sm"
              className={`flex-1 ${
                auction.aiEnabled 
                  ? "bg-green-50 text-green-700 border-green-200" 
                  : "bg-red-50 text-red-700 border-red-200"
              }`}
              onClick={() => onToggleAI?.(auction.id)}
            >
              <Brain className="w-3 h-3 ml-1" />
              {auction.aiEnabled ? "مفعل" : "معطل"}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="text-red-600"
              onClick={() => onDeleteAuction?.(auction.id)}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </>
        ) : (
          // أزرار المستخدم العادي
          <>
            <button
              onClick={() => onAddToCart(auction)}
              className="flex-1 p-2 bg-white text-amber-700 rounded-lg hover:bg-amber-100 transition-all duration-200 border border-amber-200 flex items-center justify-center gap-2 group/cart hover:border-amber-300"
              title="إضافة إلى السلة"
            >
              <ShoppingBag className="w-4 h-4 group-hover/cart:scale-110 transition-transform" />
              <span className="text-sm font-medium">سلة</span>
            </button>
            <Link href={`/auction/${auction.id}`}>
              <Button className="flex-1 bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-200/50">
                <TrendingUp className="w-4 h-4 ml-2" />
                <span>مزايدة</span>
              </Button>
            </Link>
          </>
        )}
      </CardFooter>
    </Card>
  );
};

const FilterSection = ({ 
  title, 
  children 
}: { 
  title: string; 
  children: React.ReactNode;
}) => (
  <div className="mb-6">
    <h4 className="font-semibold text-sm mb-3 text-slate-700 flex items-center gap-2">
      {title}
    </h4>
    {children}
  </div>
);

// المكون الرئيسي
export default function Auctions() {
  const { addItem } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCondition, setSelectedCondition] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedAuctionType, setSelectedAuctionType] = useState("all");
  const [selectedMediaType, setSelectedMediaType] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  // تحميل البيانات من localStorage
  useEffect(() => {
    const savedAuctions = localStorage.getItem('auctions');
    if (savedAuctions) {
      setAuctions(JSON.parse(savedAuctions));
    }

    // محاكاة التحقق من صلاحيات المسؤول
    const userRole = localStorage.getItem('userRole') || 'user';
    setIsAdmin(userRole === 'admin');
  }, []);

  // محاكاة سلوك المستخدم المتقدم
  const userBehavior: UserBehavior = {
    browsingHistory: [
      { category: "electronics", timeSpent: 1200 },
      { category: "cars", timeSpent: 800 },
      { category: "electronics", timeSpent: 1500 },
      { category: "jewelry", timeSpent: 300 }
    ],
    maxBidPrice: 50000,
    preferredLocations: ["صنعاء", "عدن", "تعز"],
    favoriteCategories: ["electronics", "cars"],
    biddingHistory: [
      { auctionId: 1, amount: 4800, won: false },
      { auctionId: 3, amount: 72000, won: true },
      { auctionId: 6, amount: 2600, won: false }
    ]
  };

  // استخدام الذكاء الاصطناعي المتقدم
  const { smartSorting, pricePredictions, fraudAlerts, userPreferences } = useAIIntelligence(auctions, userBehavior);

  // وظائف الإدارة
  const handleToggleAuction = (id: number) => {
    const updatedAuctions = auctions.map(auction =>
      auction.id === id ? { ...auction, active: !auction.active, updatedAt: new Date().toISOString() } : auction
    );
    setAuctions(updatedAuctions);
    localStorage.setItem('auctions', JSON.stringify(updatedAuctions));
  };

  const handleToggleAI = (id: number) => {
    const updatedAuctions = auctions.map(auction =>
      auction.id === id ? { ...auction, aiEnabled: !auction.aiEnabled, updatedAt: new Date().toISOString() } : auction
    );
    setAuctions(updatedAuctions);
    localStorage.setItem('auctions', JSON.stringify(updatedAuctions));
  };

  const handleDeleteAuction = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا المزاد؟")) {
      const updatedAuctions = auctions.filter(auction => auction.id !== id);
      setAuctions(updatedAuctions);
      localStorage.setItem('auctions', JSON.stringify(updatedAuctions));
    }
  };

  // Filter and sort auctions
  const { filteredAuctions, activeFilters } = useMemo(() => {
    let filtered = auctions.filter((auction) => {
      const matchesSearch = auction.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || auction.category === selectedCategory;
      const matchesCondition = selectedCondition === "all" || auction.condition === selectedCondition;
      const matchesLocation = selectedLocation === "all" || auction.location === selectedLocation;
      const matchesAuctionType = selectedAuctionType === "all" || auction.auctionType === selectedAuctionType;
      const matchesPrice = auction.currentBid >= priceRange[0] && auction.currentBid <= priceRange[1];
      
      let matchesMedia = true;
      if (selectedMediaType !== "all") {
        if (selectedMediaType === "images") matchesMedia = auction.media.type === "images";
        else if (selectedMediaType === "videos") matchesMedia = auction.media.type === "video";
        else if (selectedMediaType === "both") matchesMedia = auction.media.type === "both";
      }

      // فلترة الماركات
      let matchesBrand = true;
      if (selectedBrand !== "all" && auction.brand) {
        matchesBrand = auction.brand === selectedBrand;
      }

      return matchesSearch && matchesCategory && matchesCondition && matchesLocation && 
             matchesAuctionType && matchesPrice && matchesMedia && matchesBrand;
    });

    // التصنيف الذكي المتقدم
    if (sortBy === "ai-recommended") {
      filtered = smartSorting.filter(auction => filtered.includes(auction));
    } else if (sortBy === "profit-potential") {
      filtered = [...filtered].sort((a, b) => {
        const profitA = (pricePredictions[a.id] || a.currentBid) - a.currentBid;
        const profitB = (pricePredictions[b.id] || b.currentBid) - b.currentBid;
        return profitB - profitA;
      });
    } else {
      // التصنيف العادي
      filtered = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case "price-low":
            return a.currentBid - b.currentBid;
          case "price-high":
            return b.currentBid - a.currentBid;
          case "bids":
            return b.bids - a.bids;
          case "ending":
            return a.timeLeft.localeCompare(b.timeLeft);
          case "popular":
            return b.viewers - a.viewers;
          case "likes":
            return b.likes - a.likes;
          default:
            return 0;
        }
      });
    }

    const activeFilters = [];
    if (selectedCategory !== "all") activeFilters.push(`التصنيف: ${CATEGORIES.find(c => c.id === selectedCategory)?.name}`);
    if (selectedCondition !== "all") activeFilters.push(`الحالة: ${CONDITIONS.find(c => c.id === selectedCondition)?.name}`);
    if (priceRange[0] > 0 || priceRange[1] < 1000000) activeFilters.push(`السعر: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()} ر.ي`);
    if (selectedBrand !== "all") activeFilters.push(`الماركة: ${BRANDS.electronics.concat(BRANDS.fashion, BRANDS.cars).find(b => b.id === selectedBrand)?.name}`);

    return { filteredAuctions: filtered, activeFilters };
  }, [auctions, searchTerm, selectedCategory, selectedCondition, selectedLocation, selectedAuctionType, selectedMediaType, selectedBrand, priceRange, sortBy, smartSorting, pricePredictions]);

  const handleAddToCart = (auction: Auction) => {
    addItem({
      id: `auction-${auction.id}`,
      type: "auction",
      title: auction.title,
      price: auction.currentBid,
      quantity: 1,
    });
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedCondition("all");
    setSelectedLocation("all");
    setSelectedAuctionType("all");
    setSelectedMediaType("all");
    setSelectedBrand("all");
    setPriceRange([0, 1000000]);
  };

  // الحصول على الماركات المتاحة للتصنيف المختار
  const getAvailableBrands = () => {
    if (selectedCategory === "electronics") return BRANDS.electronics;
    if (selectedCategory === "fashion") return BRANDS.fashion;
    if (selectedCategory === "cars") return BRANDS.cars;
    return [];
  };

  const availableBrands = getAvailableBrands();

  // إحصائيات حقيقية
  const totalAuctions = auctions.length;
  const totalBids = auctions.reduce((sum, auction) => sum + auction.bids, 0);
  const totalViewers = auctions.reduce((sum, auction) => sum + auction.viewers, 0);
  const totalParticipants = auctions.reduce((sum, auction) => sum + auction.participants, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50/30 py-8">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center shadow-lg">
              <Gavel className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-l from-amber-600 to-amber-800 bg-clip-text text-transparent">
                المزادات الحية
              </h1>
              <p className="text-slate-600 mt-2 text-sm lg:text-base">
                اكتشف أفضل الصفقات والعروض الحصرية في منصة المزادات الرائدة
              </p>
            </div>
          </div>

          {/* Stats - إحصائيات حقيقية */}
          <div className="flex gap-6 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-amber-100 shadow-sm">
            {[
              { value: totalAuctions, label: "مزاد نشط" },
              { value: totalBids, label: "مزايدة" },
              { value: totalViewers, label: "مشاهد" },
              { value: totalParticipants, label: "مشارك" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-amber-700">{stat.value.toLocaleString()}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* الذكاء الاصطناعي الظاهر */}
        <AIRecommendations userPreferences={userPreferences} auctions={filteredAuctions} />
        
        {/* تحذيرات الذكاء الاصطناعي */}
        <AIAlerts fraudAlerts={fraudAlerts} />

        {/* Mobile Filters Toggle */}
        <div className="lg:hidden mb-6">
          <Button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="w-full bg-amber-600 hover:bg-amber-700 flex items-center gap-3 py-3 h-auto"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span className="text-base">فلاتر البحث</span>
            <ChevronDown className={`w-5 h-5 transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
          </Button>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:col-span-1 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <Card className="p-6 sticky top-24 border border-amber-100 shadow-sm max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-xl flex items-center gap-3 text-amber-800">
                  <Filter className="w-5 h-5" />
                  فلاتر البحث
                </h3>
                <button 
                  onClick={() => setFiltersOpen(false)}
                  className="lg:hidden text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search */}
              <FilterSection title="البحث في المزادات">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="ابحث عن مزاد..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 pr-10 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 bg-white"
                  />
                  <Search className="absolute right-3 top-3 w-4 h-4 text-slate-400" />
                </div>
              </FilterSection>

              {/* Sort */}
              <FilterSection title="ترتيب حسب">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full bg-white">
                    <SelectValue placeholder="اختر طريقة الترتيب" />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FilterSection>

              {/* Price Range */}
              <FilterSection title={`نطاق السعر: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()} ر.ي`}>
                <div className="space-y-4">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={1000000}
                    step={1000}
                    className="w-full"
                  />
                  <div className="flex gap-3">
                    <Input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      placeholder="الحد الأدنى"
                      className="text-center"
                    />
                    <Input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      placeholder="الحد الأقصى"
                      className="text-center"
                    />
                  </div>
                </div>
              </FilterSection>

              {/* Categories */}
              <FilterSection title="التصنيفات">
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 ${
                        selectedCategory === category.id
                          ? "bg-amber-600 text-white shadow-lg shadow-amber-200"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {category.icon}
                        <span className="text-sm font-medium">{category.name}</span>
                      </div>
                      <Badge 
                        variant={selectedCategory === category.id ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {category.count}
                      </Badge>
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Brands */}
              {availableBrands.length > 0 && (
                <FilterSection title="الماركات">
                  <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="اختر الماركة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الماركات</SelectItem>
                      {availableBrands.map((brand) => (
                        <SelectItem key={brand.id} value={brand.id}>
                          {brand.name} ({brand.count})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FilterSection>
              )}

              {/* Condition */}
              <FilterSection title="حالة المنتج">
                <div className="grid grid-cols-2 gap-2">
                  {CONDITIONS.map((condition) => (
                    <button
                      key={condition.id}
                      onClick={() => setSelectedCondition(condition.id)}
                      className={`px-3 py-2 rounded-lg text-sm transition-all ${
                        selectedCondition === condition.id
                          ? "bg-amber-600 text-white shadow-md"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {condition.name}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Location - المحافظات اليمنية */}
              <FilterSection title="المحافظة">
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger className="w-full bg-white">
                    <SelectValue placeholder="اختر المحافظة" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {LOCATIONS.map((location) => (
                      <SelectItem key={location.id} value={location.id}>
                        {location.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FilterSection>

              {/* Auction Type */}
              <FilterSection title="نوع المزاد">
                <Select value={selectedAuctionType} onValueChange={setSelectedAuctionType}>
                  <SelectTrigger className="w-full bg-white">
                    <SelectValue placeholder="اختر نوع المزاد" />
                  </SelectTrigger>
                  <SelectContent>
                    {AUCTION_TYPES.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FilterSection>

              {/* Media Type */}
              <FilterSection title="نوع الوسائط">
                <Select value={selectedMediaType} onValueChange={setSelectedMediaType}>
                  <SelectTrigger className="w-full bg-white">
                    <SelectValue placeholder="اختر نوع الوسائط" />
                  </SelectTrigger>
                  <SelectContent>
                    {MEDIA_TYPES.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FilterSection>

              {/* Reset Filters */}
              <Button
                onClick={resetFilters}
                variant="outline"
                className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 hover:border-amber-400 mt-4"
              >
                إعادة التعيين
              </Button>
            </Card>
          </div>

          {/* Auctions Grid */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  {filteredAuctions.length} مزاد متاح
                </h2>
                <p className="text-slate-600 text-sm mt-2">
                  {selectedCategory !== "all" && `في ${CATEGORIES.find(c => c.id === selectedCategory)?.name}`}
                  {searchTerm && ` - نتائج البحث عن: "${searchTerm}"`}
                  {sortBy === "ai-recommended" && " - مرتبة بالذكاء الاصطناعي المتقدم"}
                  {sortBy === "profit-potential" && " - أعلى ربحية متوقعة"}
                </p>
              </div>
              
              {/* Active Filters */}
              <div className="flex flex-wrap gap-2">
                {activeFilters.map((filter, index) => (
                  <Badge key={index} variant="secondary" className="bg-amber-100 text-amber-700">
                    {filter}
                  </Badge>
                ))}
                {sortBy === "ai-recommended" && (
                  <Badge variant="default" className="bg-purple-100 text-purple-700">
                    <BrainCircuit className="w-3 h-3 ml-1" />
                    ذكاء اصطناعي متقدم
                  </Badge>
                )}
                {isAdmin && (
                  <Badge variant="default" className="bg-blue-100 text-blue-700">
                    <Edit className="w-3 h-3 ml-1" />
                    وضع المسؤول
                  </Badge>
                )}
              </div>
            </div>

            {filteredAuctions.length === 0 ? (
              <Card className="text-center py-16 bg-white/50 backdrop-blur-sm border-amber-100">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-700 mb-3">لا توجد مزادات</h3>
                <p className="text-slate-500 mb-8 max-w-md mx-auto leading-relaxed">
                  لم نعثر على أي مزادات تطابق معايير البحث الخاصة بك. حاول تعديل الفلاتر أو البحث عن شيء آخر.
                </p>
                <Button 
                  onClick={resetFilters}
                  className="bg-amber-600 hover:bg-amber-700 px-8 py-3"
                >
                  عرض جميع المزادات
                </Button>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAuctions.map((auction) => (
                  <AuctionCard
                    key={auction.id}
                    auction={auction}
                    onAddToCart={handleAddToCart}
                    pricePredictions={pricePredictions}
                    onToggleAuction={isAdmin ? handleToggleAuction : undefined}
                    onToggleAI={isAdmin ? handleToggleAI : undefined}
                    onDeleteAuction={isAdmin ? handleDeleteAuction : undefined}
                    isAdmin={isAdmin}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}