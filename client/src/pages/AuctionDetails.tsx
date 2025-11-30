import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Gavel, Clock, User, Share2, Heart, ShoppingBag, MapPin, 
  Calendar, Star, Users, Eye, Crown, TrendingUp, Shield,
  Phone, MessageCircle, ArrowLeft, ChevronRight, Zap,
  CheckCircle, Award, Timer, Brain, Sparkles, AlertTriangle,
  TrendingDown, Calculator, Target, BarChart3, Lightbulb,
  ShieldCheck, CrownIcon, Trophy, Coins, UserCheck
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { useCart } from "@/contexts/CartContext";
import Reviews from "@/components/Reviews";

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

interface Bid {
  id: number;
  user: string;
  amount: number;
  time: string;
  isOwnBid?: boolean;
  avatar?: string;
  isHighest?: boolean;
  isLowest?: boolean;
}

interface Participant {
  id: number;
  name: string;
  avatar: string;
  bidCount: number;
  totalBidAmount: number;
  isWatching: boolean;
  lastActivity: string;
}

interface AuctionData {
  id: string;
  title: string;
  description: string;
  currentBid: number;
  originalPrice: number;
  location: string;
  timeLeft: string;
  seller: string;
  sellerRating: number;
  sellerSales: number;
  category: string;
  condition: string;
  views: number;
  bidsCount: number;
  featured: boolean;
  premium: boolean;
  images: string[];
  sellerJoinDate: string;
  sellerResponseRate: number;
  riskScore?: number;
  predictedPrice?: number;
  aiInsights?: AIInsights;
  participants: Participant[];
  watchers: number;
  totalParticipants: number;
  highestBidder: string;
  lowestBidder: string;
}

interface AIInsights {
  profitPotential: number;
  competitionLevel: string;
  recommendedBid: number;
  riskFactors: string[];
  smartSuggestions: string[];
  biddingStrategy: string;
  winProbability: number;
}

// هوك الذكاء الاصطناعي المتقدم لتحليل المزاد
const useAuctionAI = (auctionData: AuctionData, bids: Bid[], userBehavior: any) => {
  const [aiInsights, setAiInsights] = useState<AIInsights>({
    profitPotential: 0,
    competitionLevel: "منخفض",
    recommendedBid: 0,
    riskFactors: [],
    smartSuggestions: [],
    biddingStrategy: "متوازن",
    winProbability: 0
  });

  useEffect(() => {
    // تحليل الربحية المتقدم
    const profitPotential = auctionData.predictedPrice 
      ? ((auctionData.predictedPrice - auctionData.currentBid) / auctionData.currentBid) * 100
      : 15;

    // تحليل المنافسة المتقدم
    const activeParticipants = auctionData.participants.filter(p => p.isWatching).length;
    const bidsPerParticipant = auctionData.bidsCount / Math.max(auctionData.participants.length, 1);
    
    let competitionLevel = "منخفض";
    if (bidsPerParticipant > 3 || activeParticipants > 8) competitionLevel = "مرتفع جداً";
    else if (bidsPerParticipant > 2 || activeParticipants > 5) competitionLevel = "مرتفع";
    else if (bidsPerParticipant > 1 || activeParticipants > 3) competitionLevel = "متوسط";

    // المزايدة الموصى بها المتقدمة
    const baseIncrease = auctionData.currentBid * 0.02;
    const competitionFactor = competitionLevel === "مرتفع جداً" ? 1.4 : 
                             competitionLevel === "مرتفع" ? 1.2 : 1.0;
    const timePressure = auctionData.timeLeft.includes('ساعة') ? 1.3 : 1.0;
    
    const recommendedBid = Math.round(auctionData.currentBid + (baseIncrease * competitionFactor * timePressure));

    // عوامل المخاطرة المتقدمة
    const riskFactors: string[] = [];
    if (auctionData.sellerRating < 4.0) riskFactors.push("تقييم البائع منخفض جداً");
    else if (auctionData.sellerRating < 4.5) riskFactors.push("تقييم البائع منخفض");
    
    if (auctionData.participants.length < 2) riskFactors.push("قلة المنافسة قد تشير إلى مشكلة");
    if (profitPotential < 5) riskFactors.push("ربحية منخفضة جداً");
    if (auctionData.riskScore && auctionData.riskScore > 50) riskFactors.push("مخاطر متوسطة إلى عالية");

    // استراتيجية المزايدة
    let biddingStrategy = "متوازن";
    let winProbability = 50;

    if (competitionLevel === "منخفض" && profitPotential > 20) {
      biddingStrategy = "هجومي - فرصة ممتازة";
      winProbability = 80;
    } else if (competitionLevel === "مرتفع جداً") {
      biddingStrategy = "دفاعي - انتظر اللحظات الأخيرة";
      winProbability = 30;
    } else if (profitPotential > 15) {
      biddingStrategy = "استباقي - مزايدة مبكرة";
      winProbability = 60;
    }

    // اقتراحات ذكية متقدمة
    const smartSuggestions: string[] = [];
    
    if (competitionLevel === "مرتفع") {
      smartSuggestions.push("المزايدة في اللحظات الأخيرة قد تكون أفضل استراتيجية");
      smartSuggestions.push("راقب المنافسين الرئيسيين وحاول توقع تحركاتهم");
    }
    
    if (profitPotential > 25) {
      smartSuggestions.push("فرصة ربح عالية جداً - يستحق الاستثمار");
      smartSuggestions.push("ضع حدوداً واضحة للمزايدة لتجنب الاندفاع");
    }
    
    if (riskFactors.length === 0) {
      smartSuggestions.push("المزاد آمن ومربح - فرصة جيدة للفوز");
    }
    
    if (auctionData.timeLeft.includes('ساعة')) {
      smartSuggestions.push("الوقت يداهم - استعد للمزايدة النهائية");
    }

    // تحليل سلوك المستخدم الشخصي
    if (userBehavior.biddingPattern === 'conservative') {
      smartSuggestions.push("نمطك التحفظي يناسب هذا المزاد - تقدم بحذر");
    } else if (userBehavior.biddingPattern === 'aggressive') {
      smartSuggestions.push("نمطك الهجومي قد يحتاج إلى ضبط في هذا المزاد");
    }

    setAiInsights({
      profitPotential,
      competitionLevel,
      recommendedBid,
      riskFactors,
      smartSuggestions,
      biddingStrategy,
      winProbability
    });
  }, [auctionData, bids, userBehavior]);

  return aiInsights;
};

// مكون تحليلات الذكاء الاصطناعي المتقدم
const AIAnalysis = ({ insights, currentBid }: { insights: AIInsights, currentBid: number }) => {
  const getProfitColor = (profit: number) => {
    if (profit >= 25) return 'text-green-600 bg-green-50 border-green-200';
    if (profit >= 15) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-slate-600 bg-slate-50 border-slate-200';
  };

  const getCompetitionColor = (level: string) => {
    switch (level) {
      case "منخفض": return 'text-green-600 bg-green-50 border-green-200';
      case "متوسط": return 'text-amber-600 bg-amber-50 border-amber-200';
      case "مرتفع": return 'text-orange-600 bg-orange-50 border-orange-200';
      case "مرتفع جداً": return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getWinProbabilityColor = (probability: number) => {
    if (probability >= 70) return 'text-green-600 bg-green-50 border-green-200';
    if (probability >= 50) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  return (
    <Card className="border-l-4 border-l-amber-500 bg-gradient-to-r from-amber-50 to-white shadow-lg">
      <CardHeader className="flex flex-row items-center gap-3 pb-4">
        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
          <Brain className="w-6 h-6 text-amber-600" />
        </div>
        <div className="flex-1">
          <CardTitle className="text-amber-800 text-lg flex items-center gap-2">
            تحليلات الذكاء الاصطناعي المتقدم
            <Sparkles className="w-5 h-5 text-amber-500" />
          </CardTitle>
          <p className="text-sm text-amber-600 mt-1">تحليلات ذكية متقدمة لمساعدتك في اتخاذ القرار الأمثل</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* مؤشرات سريعة متقدمة */}
        <div className="grid grid-cols-3 gap-3">
          <div className={`p-3 rounded-xl border ${getProfitColor(insights.profitPotential)}`}>
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">الربحية</span>
            </div>
            <div className="text-lg font-bold">{insights.profitPotential.toFixed(1)}%</div>
          </div>
          <div className={`p-3 rounded-xl border ${getCompetitionColor(insights.competitionLevel)}`}>
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">المنافسة</span>
            </div>
            <div className="text-lg font-bold">{insights.competitionLevel}</div>
          </div>
          <div className={`p-3 rounded-xl border ${getWinProbabilityColor(insights.winProbability)}`}>
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4" />
              <span className="text-sm font-medium">احتمال الفوز</span>
            </div>
            <div className="text-lg font-bold">{insights.winProbability}%</div>
          </div>
        </div>

        {/* استراتيجية المزايدة */}
        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-blue-600" />
            <span className="font-medium text-blue-800 text-sm">استراتيجية الذكاء الاصطناعي</span>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-700 mb-1">{insights.biddingStrategy}</div>
            <p className="text-xs text-blue-600">
              {insights.biddingStrategy === "هجومي - فرصة ممتازة" && "هذه فرصة ممتازة - يمكنك المزايدة بقوة"}
              {insights.biddingStrategy === "دفاعي - انتظر اللحظات الأخيرة" && "انتظر اللحظات الأخيرة لتجنب ارتفاع السعر"}
              {insights.biddingStrategy === "استباقي - مزايدة مبكرة" && "المزايدة المبكرة قد تخيف المنافسين"}
              {insights.biddingStrategy === "متوازن" && "حافظ على توازن بين المخاطرة والربحية"}
            </p>
          </div>
        </div>

        {/* المزايدة الموصى بها */}
        <div className="bg-white p-3 rounded-lg border border-amber-200">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-amber-600" />
            <span className="font-medium text-slate-800 text-sm">المزايدة الموصى بها</span>
          </div>
          <div className="text-2xl font-bold text-amber-700 text-center">
            {insights.recommendedBid.toLocaleString()} ر.ي
          </div>
          <p className="text-xs text-slate-500 text-center mt-1">
            زيادة {((insights.recommendedBid - currentBid) / currentBid * 100).toFixed(1)}% عن السعر الحالي
          </p>
        </div>

        {/* الاقتراحات الذكية */}
        {insights.smartSuggestions.length > 0 && (
          <div className="bg-green-50 p-3 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-green-600" />
              <span className="font-medium text-green-800 text-sm">نصائح ذكية متقدمة</span>
            </div>
            <div className="space-y-2">
              {insights.smartSuggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start gap-2 text-sm text-green-700">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <span>{suggestion}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* تحذيرات المخاطرة */}
        {insights.riskFactors.length > 0 && (
          <div className="bg-red-50 p-3 rounded-lg border border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span className="font-medium text-red-800 text-sm">انتبه - تحذيرات أمنية</span>
            </div>
            <div className="space-y-2">
              {insights.riskFactors.map((risk, index) => (
                <div key={index} className="flex items-start gap-2 text-sm text-red-700">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                  <span>{risk}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// مكون توقع السعر المتقدم
const PricePrediction = ({ currentBid, predictedPrice }: { currentBid: number, predictedPrice?: number }) => {
  if (!predictedPrice) return null;

  const potentialProfit = predictedPrice - currentBid;
  const profitPercentage = (potentialProfit / currentBid) * 100;

  return (
    <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border border-green-200">
      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <BarChart3 className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-green-800">توقع السعر النهائي المتقدم</span>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-700 mb-2">
            {predictedPrice.toLocaleString()} ر.ي
          </div>
          <div className="text-sm text-green-600">
            ربح متوقع: <span className="font-bold">+{potentialProfit.toLocaleString()} ر.ي</span>
            <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full mr-2">
              {profitPercentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// مكون المشاركين والمشاهدين
const ParticipantsSection = ({ participants, watchers }: { participants: Participant[], watchers: number }) => {
  const [showAll, setShowAll] = useState(false);
  
  const displayedParticipants = showAll ? participants : participants.slice(0, 6);
  const topBidders = [...participants].sort((a, b) => b.totalBidAmount - a.totalBidAmount).slice(0, 3);

  return (
    <Card className="border border-amber-100 shadow-sm bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-slate-800">
          <Users className="w-5 h-5 text-amber-700" />
          المشاركون والمشاهدون
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            {participants.length} مشارك
          </Badge>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            {watchers} مشاهد
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* أعلى المزايدين */}
        {topBidders.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-600" />
              أعلى المزايدين
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {topBidders.map((participant, index) => (
                <div key={participant.id} className={`p-3 rounded-lg border ${
                  index === 0 ? 'bg-amber-50 border-amber-200' : 
                  index === 1 ? 'bg-slate-50 border-slate-200' : 
                  'bg-orange-50 border-orange-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="text-xs bg-white text-slate-700">
                          {participant.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      {index === 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center border-2 border-white">
                          <Crown className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-800 text-sm">{participant.name}</p>
                      <p className="text-xs text-slate-500">{participant.bidCount} مزايدة</p>
                      <p className="text-xs font-bold text-amber-700">
                        {participant.totalBidAmount.toLocaleString()} ر.ي
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* جميع المشاركين */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-slate-700 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-slate-600" />
              جميع المشاركين
            </h4>
            {participants.length > 6 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAll(!showAll)}
                className="text-amber-600 hover:text-amber-700 hover:bg-amber-50"
              >
                {showAll ? 'عرض أقل' : `عرض الكل (${participants.length})`}
              </Button>
            )}
          </div>
          
          <div className="space-y-2">
            {displayedParticipants.map((participant) => (
              <div key={participant.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs bg-white text-slate-700">
                      {participant.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-slate-800 text-sm">{participant.name}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {participant.lastActivity}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs bg-white">
                      {participant.bidCount} مزايدة
                    </Badge>
                    {participant.isWatching && (
                      <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                        <Eye className="w-3 h-3 ml-1" />
                        يشاهد
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// مكون الفوز في المزاد
const WinningMessage = ({ show, winnerName, winningBid }: { show: boolean, winnerName: string, winningBid: number }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-3xl p-8 max-w-md w-full text-center text-white shadow-2xl">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy className="w-10 h-10 text-white" />
        </div>
        
        <h2 className="text-3xl font-bold mb-4">🎉 مبروك الفوز! 🎉</h2>
        
        <div className="bg-white/20 rounded-2xl p-6 mb-6">
          <p className="text-amber-100 text-lg mb-2">عزيزي {winnerName}</p>
          <p className="text-2xl font-bold mb-3">لقد فزت بالمزاد!</p>
          <div className="text-3xl font-bold text-white">
            {winningBid.toLocaleString()} ر.ي
          </div>
          <p className="text-amber-100 text-sm mt-2">سنتواصل معك قريباً لإتمام العملية</p>
        </div>

        <div className="space-y-3">
          <Button className="w-full bg-white text-amber-700 hover:bg-amber-50 text-lg py-3 rounded-xl font-bold">
            <CheckCircle className="w-5 h-5 ml-2" />
            تأكيد الفوز
          </Button>
          <Button variant="outline" className="w-full border-white text-white hover:bg-white/20 text-lg py-3 rounded-xl">
            <Share2 className="w-5 h-5 ml-2" />
            مشاركة الإنجاز
          </Button>
        </div>

        <div className="mt-6 pt-4 border-t border-white/20">
          <p className="text-amber-100 text-sm">
            🏆 أنت الآن من كبار المزايدين في منصتنا
          </p>
        </div>
      </div>
    </div>
  );
};

export default function AuctionDetails() {
  const [route, params] = useRoute("/auction/:id");
  const { addItem } = useCart();
  const [bidAmount, setBidAmount] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [timeLeft, setTimeLeft] = useState("");
  const [showWinningMessage, setShowWinningMessage] = useState(false);
  
  const [bids, setBids] = useState<Bid[]>([
    { 
      id: 1, 
      user: "أحمد محمد", 
      amount: 5200, 
      time: "منذ 5 دقائق",
      avatar: "/api/placeholder/32/32",
      isHighest: true
    },
    { 
      id: 2, 
      user: "فاطمة علي", 
      amount: 5100, 
      time: "منذ 15 دقيقة",
      avatar: "/api/placeholder/32/32"
    },
    { 
      id: 3, 
      user: "خالد السعدي", 
      amount: 5000, 
      time: "منذ 30 دقيقة",
      avatar: "/api/placeholder/32/32"
    },
    { 
      id: 4, 
      user: "سالم عبدالله", 
      amount: 4800, 
      time: "منذ 45 دقيقة",
      avatar: "/api/placeholder/32/32",
      isLowest: true
    },
  ]);

  const participants: Participant[] = [
    { id: 1, name: "أحمد محمد", avatar: "/api/placeholder/32/32", bidCount: 8, totalBidAmount: 5200, isWatching: true, lastActivity: "الآن" },
    { id: 2, name: "فاطمة علي", avatar: "/api/placeholder/32/32", bidCount: 5, totalBidAmount: 5100, isWatching: true, lastActivity: "منذ 2 دقيقة" },
    { id: 3, name: "خالد السعدي", avatar: "/api/placeholder/32/32", bidCount: 3, totalBidAmount: 5000, isWatching: false, lastActivity: "منذ 10 دقائق" },
    { id: 4, name: "سالم عبدالله", avatar: "/api/placeholder/32/32", bidCount: 2, totalBidAmount: 4800, isWatching: true, lastActivity: "منذ 5 دقائق" },
    { id: 5, name: "ناصر الكبسي", avatar: "/api/placeholder/32/32", bidCount: 1, totalBidAmount: 4500, isWatching: false, lastActivity: "منذ ساعة" },
    { id: 6, name: "محمد العليمي", avatar: "/api/placeholder/32/32", bidCount: 4, totalBidAmount: 4700, isWatching: true, lastActivity: "الآن" },
  ];

  const auctionData: AuctionData = {
    id: params?.id || "1",
    title: "آيفون 15 برو ماكس - شاشة داينميك آيلاند",
    description: "هاتف آيفون 15 برو ماكس جديد بالكامل، بسعة 512 جيجابايت، بشريحة A17 برو. لم يستخدم إلا قليلاً ويتضمن جميع الملحقات الأصلية والضمان. الشاشة بحالة ممتازة والبطارية تعمل بكفاءة 100%.",
    currentBid: 5200,
    originalPrice: 6000,
    location: "صنعاء، اليمن",
    timeLeft: "02:45:30",
    seller: "التقنية المتطورة",
    sellerRating: 4.8,
    sellerSales: 127,
    category: "electronics",
    condition: "new",
    views: 156,
    bidsCount: 24,
    featured: true,
    premium: true,
    images: [
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
      "/api/placeholder/800/600",
      "/api/placeholder/800/600"
    ],
    sellerJoinDate: "2022",
    sellerResponseRate: 95,
    predictedPrice: 5800,
    riskScore: 15,
    participants: participants,
    watchers: 23,
    totalParticipants: participants.length,
    highestBidder: "أحمد محمد",
    lowestBidder: "سالم عبدالله"
  };

  // محاكاة سلوك المستخدم
  const userBehavior = {
    biddingPattern: 'moderate' as 'conservative' | 'moderate' | 'aggressive',
    maxBid: 10000,
    preferredCategories: ['electronics']
  };

  // استخدام الذكاء الاصطناعي المتقدم
  const aiInsights = useAuctionAI(auctionData, bids, userBehavior);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      // محاكاة العد التنازلي - في التطبيق الحقيقي سيأتي من الخلفية
      setTimeLeft(auctionData.timeLeft);
      
      // محاكاة انتهاء المزاد وعرض رسالة الفوز
      if (auctionData.timeLeft === "00:00:01") {
        setShowWinningMessage(true);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [auctionData.timeLeft]);

  const handleBid = () => {
    if (bidAmount && parseInt(bidAmount) > auctionData.currentBid) {
      const newBid: Bid = {
        id: bids.length + 1,
        user: "أنت",
        amount: parseInt(bidAmount),
        time: "الآن",
        isOwnBid: true,
        avatar: "/api/placeholder/32/32",
        isHighest: true
      };
      
      setBids([newBid, ...bids]);
      setBidAmount("");
      
      // محاكاة الفوز إذا كانت المزايدة عالية بما يكفي
      if (parseInt(bidAmount) > 5500) {
        setTimeout(() => setShowWinningMessage(true), 2000);
      }
    }
  };

  const handleAddToCart = () => {
    addItem({
      id: `auction-${auctionData.id}`,
      type: "auction",
      title: auctionData.title,
      price: auctionData.currentBid,
      quantity: 1,
    });
  };

  const savings = ((auctionData.originalPrice - auctionData.currentBid) / auctionData.originalPrice * 100).toFixed(0);
  const minBid = auctionData.currentBid + 50;

  const formatTime = (time: string) => {
    return (
      <div className="flex items-center gap-1 text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-200">
        <Timer className="w-4 h-4" />
        <span className="font-mono font-bold text-sm">{time}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50/30 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 text-sm text-slate-600">
          <Link href="/">
            <a className="hover:text-amber-700 transition-colors flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
              <ArrowLeft className="w-4 h-4" />
              الرئيسية
            </a>
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <Link href="/auctions">
            <a className="hover:text-amber-700 transition-colors bg-white px-3 py-1.5 rounded-lg border border-slate-200">
              المزادات
            </a>
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <span className="text-slate-900 font-medium bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200 max-w-40 truncate">
            {auctionData.title}
          </span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden border border-amber-100 shadow-sm bg-white">
              <CardContent className="p-0">
                <div className="relative">
                  <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-amber-100 to-orange-100 h-96 flex items-center justify-center relative overflow-hidden">
                    <img 
                      src={auctionData.images[currentImage]} 
                      alt={auctionData.title}
                      className="w-full h-full object-cover transition-transform duration-500"
                    />
                    
                    {/* Navigation Arrows */}
                    {auctionData.images.length > 1 && (
                      <>
                        <button 
                          onClick={() => setCurrentImage((prev) => prev > 0 ? prev - 1 : auctionData.images.length - 1)}
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-all"
                        >
                          <ArrowLeft className="w-5 h-5 text-white" />
                        </button>
                        <button 
                          onClick={() => setCurrentImage((prev) => prev < auctionData.images.length - 1 ? prev + 1 : 0)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-all"
                        >
                          <ArrowLeft className="w-5 h-5 text-white rotate-180" />
                        </button>
                      </>
                    )}
                  </div>
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {auctionData.featured && (
                      <Badge className="bg-red-500 hover:bg-red-600 text-white border-0 shadow-lg">
                        <Star className="w-3 h-3 ml-1" />
                        مميز
                      </Badge>
                    )}
                    {auctionData.premium && (
                      <Badge className="bg-amber-600 hover:bg-amber-700 text-white border-0 shadow-lg">
                        <Crown className="w-3 h-3 ml-1" />
                        بريميوم
                      </Badge>
                    )}
                    {auctionData.predictedPrice && auctionData.predictedPrice > auctionData.currentBid * 1.15 && (
                      <Badge className="bg-green-500 hover:bg-green-600 text-white border-0 shadow-lg">
                        <TrendingUp className="w-3 h-3 ml-1" />
                        مربح
                      </Badge>
                    )}
                  </div>

                  {/* Time Left */}
                  <div className="absolute top-4 right-4">
                    {formatTime(auctionData.timeLeft)}
                  </div>

                  {/* Image Indicators */}
                  {auctionData.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/50 rounded-full px-3 py-2">
                      {auctionData.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImage(index)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            currentImage === index 
                              ? 'bg-white scale-125' 
                              : 'bg-white/50 hover:bg-white/80'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Product Details */}
            <Card className="border border-amber-100 shadow-sm bg-white">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl font-bold text-slate-800 mb-3 leading-tight">
                      {auctionData.title}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-slate-600 flex-wrap">
                      <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                        <Eye className="w-4 h-4" />
                        <span>{auctionData.views} مشاهدة</span>
                      </div>
                      <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                        <Users className="w-4 h-4" />
                        <span>{auctionData.bidsCount} مزايدة</span>
                      </div>
                      <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-lg">
                        <Zap className="w-4 h-4" />
                        <span>نشط الآن</span>
                      </div>
                      <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">
                        <UserCheck className="w-4 h-4" />
                        <span>{auctionData.totalParticipants} مشارك</span>
                      </div>
                      {auctionData.riskScore && auctionData.riskScore < 20 && (
                        <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">
                          <ShieldCheck className="w-4 h-4" />
                          <span>منخفض المخاطر</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3 text-slate-800 flex items-center gap-2">
                    <span>📝</span>
                    الوصف التفصيلي
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">{auctionData.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-200">
                  <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl">
                    <MapPin className="w-5 h-5 text-amber-700" />
                    <div>
                      <p className="text-sm text-slate-600">الموقع</p>
                      <p className="font-medium text-slate-800">{auctionData.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl">
                    <Shield className="w-5 h-5 text-amber-700" />
                    <div>
                      <p className="text-sm text-slate-600">حالة المنتج</p>
                      <p className="font-medium text-slate-800">جديد - لم يستخدم</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* تحليلات الذكاء الاصطناعي المتقدم */}
            <AIAnalysis insights={aiInsights} currentBid={auctionData.currentBid} />

            {/* المشاركون والمشاهدون */}
            <ParticipantsSection participants={auctionData.participants} watchers={auctionData.watchers} />

            {/* Bids History */}
            <Card className="border border-amber-100 shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-800">
                  <TrendingUp className="w-5 h-5 text-amber-700" />
                  سجل المزايدات
                  <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                    {bids.length} مزايدة
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {bids.map((bid, index) => (
                    <div 
                      key={bid.id}
                      className={`flex items-center justify-between p-4 rounded-xl transition-all border ${
                        bid.isOwnBid 
                          ? 'bg-amber-50 border-amber-200 shadow-sm' 
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      } ${index === 0 ? 'ring-2 ring-amber-200' : ''} ${
                        bid.isLowest ? 'bg-red-50 border-red-200' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                            <AvatarFallback className={`text-xs ${
                              bid.isOwnBid ? 'bg-amber-100 text-amber-700' : 
                              bid.isHighest ? 'bg-green-100 text-green-700' :
                              bid.isLowest ? 'bg-red-100 text-red-700' :
                              'bg-slate-200 text-slate-600'
                            }`}>
                              {bid.user.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          {bid.isHighest && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                              <Crown className="w-3 h-3 text-white" />
                            </div>
                          )}
                          {bid.isLowest && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
                              <TrendingDown className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className={`font-semibold flex items-center gap-2 ${
                            bid.isOwnBid ? 'text-amber-700' : 
                            bid.isHighest ? 'text-green-700' :
                            bid.isLowest ? 'text-red-700' :
                            'text-slate-800'
                          }`}>
                            {bid.user}
                            {bid.isOwnBid && (
                              <Badge variant="outline" className="text-xs bg-amber-100 text-amber-700 border-amber-200">
                                أنت
                              </Badge>
                            )}
                            {bid.isHighest && !bid.isOwnBid && (
                              <Badge variant="outline" className="text-xs bg-green-100 text-green-700 border-green-200">
                                الأعلى
                              </Badge>
                            )}
                            {bid.isLowest && !bid.isOwnBid && (
                              <Badge variant="outline" className="text-xs bg-red-100 text-red-700 border-red-200">
                                الأدنى
                              </Badge>
                            )}
                          </p>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {bid.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`font-bold text-lg ${
                          bid.isOwnBid ? 'text-amber-700' : 
                          bid.isHighest ? 'text-green-700' :
                          bid.isLowest ? 'text-red-700' :
                          'text-slate-700'
                        }`}>
                          {bid.amount.toLocaleString()} ر.ي
                        </span>
                        {bid.isHighest && (
                          <p className="text-xs text-green-600 font-medium mt-1">أعلى مزايدة</p>
                        )}
                        {bid.isLowest && (
                          <p className="text-xs text-red-600 font-medium mt-1">أقل مزايدة</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Reviews productId={auctionData.id} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Bidding Card */}
            <Card className="p-6 sticky top-24 border border-amber-100 shadow-lg bg-white">
              <CardContent className="p-0 space-y-6">
                {/* Current Price */}
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-2">السعر الحالي</p>
                  <p className="text-4xl font-bold text-amber-700 mb-2">
                    {auctionData.currentBid.toLocaleString()} ر.ي
                  </p>
                  <div className="flex items-center justify-center gap-3 text-sm">
                    <span className="text-slate-400 line-through">
                      {auctionData.originalPrice.toLocaleString()} ر.ي
                    </span>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      وفر {savings}%
                    </Badge>
                  </div>
                </div>

                {/* توقع السعر */}
                <PricePrediction 
                  currentBid={auctionData.currentBid}
                  predictedPrice={auctionData.predictedPrice}
                />

                {/* Bid Input */}
                <div>
                  <label className="block text-sm font-semibold mb-3 text-slate-700">
                    مبلغ المزايدة
                    {aiInsights.recommendedBid > 0 && (
                      <span className="text-xs text-amber-600 font-normal mr-2">
                        (الموصى: {aiInsights.recommendedBid.toLocaleString()} ر.ي)
                      </span>
                    )}
                  </label>
                  <Input
                    type="number"
                    placeholder={`أدخل مبلغ أكثر من ${minBid.toLocaleString()} ر.ي`}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="w-full text-center py-3 border-amber-200 focus:border-amber-500 focus:ring-amber-500 bg-white"
                    min={minBid}
                  />
                  <p className="text-xs text-slate-500 mt-2 text-center">
                    أقل مزايدة مسموحة: <span className="font-semibold">{minBid.toLocaleString()} ر.ي</span>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    onClick={handleBid}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 text-lg shadow-lg shadow-amber-200 transition-all duration-200"
                    disabled={!bidAmount || parseInt(bidAmount) < minBid}
                  >
                    <Gavel className="w-5 h-5 ml-2" />
                    وضع مزايدة
                  </Button>

                  <Button
                    onClick={handleAddToCart}
                    variant="outline"
                    className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 py-3 transition-all duration-200"
                  >
                    <ShoppingBag className="w-5 h-5 ml-2" />
                    إضافة إلى السلة
                  </Button>
                </div>

                {/* Social Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <Button
                    variant="outline"
                    className="flex-1 border-slate-300 hover:border-red-300 hover:bg-red-50 transition-all duration-200"
                    onClick={() => setIsLiked(!isLiked)}
                  >
                    <Heart className={`w-5 h-5 ml-2 ${isLiked ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} />
                    {isLiked ? 'معجب' : 'إعجاب'}
                  </Button>
                  <Button variant="outline" className="flex-1 border-slate-300 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200">
                    <Share2 className="w-5 h-5 ml-2 text-slate-600" />
                    مشاركة
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card className="border border-amber-100 shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
                  <User className="w-5 h-5 text-amber-700" />
                  معلومات البائع
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-14 h-14 border-2 border-amber-200 shadow-sm">
                    <AvatarFallback className="bg-amber-100 text-amber-700 text-lg font-semibold">
                      {auctionData.seller.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 text-lg">{auctionData.seller}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                        <Star className="w-4 h-4 text-amber-500 fill-current" />
                        <span className="text-sm text-slate-700 font-medium">{auctionData.sellerRating}</span>
                      </div>
                      <span className="text-sm text-slate-500">({auctionData.sellerSales} بيع)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-2 border-slate-300 hover:border-amber-300 hover:bg-amber-50 transition-all duration-200">
                    <MessageCircle className="w-4 h-4" />
                    مراسلة البائع
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2 border-slate-300 hover:border-amber-300 hover:bg-amber-50 transition-all duration-200">
                    <Phone className="w-4 h-4" />
                    الاتصال بالبائع
                  </Button>
                </div>

                <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                  <div className="flex items-center gap-2 text-sm text-amber-700 font-medium">
                    <CheckCircle className="w-4 h-4" />
                    <span>بائع موثوق</span>
                  </div>
                  <p className="text-xs text-amber-600 mt-1">
                    تم التحقق من هوية البائع ومعلومات الاتصال
                  </p>
                </div>

                {/* مؤشرات البائع */}
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <div className="text-lg font-bold text-slate-800">{auctionData.sellerResponseRate}%</div>
                    <div className="text-xs text-slate-600">سرعة الرد</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <div className="text-lg font-bold text-slate-800">{auctionData.sellerSales}</div>
                    <div className="text-xs text-slate-600">مبيعات</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Auction Info */}
            <Card className="border border-amber-100 shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
                  <Gavel className="w-5 h-5 text-amber-700" />
                  معلومات المزاد
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">رقم المزاد</span>
                  <span className="font-medium text-slate-800">#{auctionData.id}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">تاريخ البدء</span>
                  <span className="font-medium text-slate-800">15 ديسمبر 2024</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">تاريخ الانتهاء</span>
                  <span className="font-medium text-slate-800">18 ديسمبر 2024</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">نوع المزاد</span>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    مباشر
                  </Badge>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">المشاركون</span>
                  <span className="font-medium text-slate-800">{auctionData.totalParticipants}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">المشاهدون المباشرون</span>
                  <span className="font-medium text-slate-800">{auctionData.watchers}</span>
                </div>
                {auctionData.riskScore && (
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-600">مستوى المخاطرة</span>
                    <Badge variant="outline" className={
                      auctionData.riskScore < 20 
                        ? "bg-green-50 text-green-700 border-green-200"
                        : auctionData.riskScore < 40
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-red-50 text-red-700 border-red-200"
                    }>
                      {auctionData.riskScore < 20 ? "منخفض" : auctionData.riskScore < 40 ? "متوسط" : "مرتفع"}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* رسالة الفوز */}
      <WinningMessage 
        show={showWinningMessage}
        winnerName="أنت"
        winningBid={auctionData.currentBid}
      />
    </div>
  );
}