import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Search, 
  Filter,
  Gavel,
  Clock,
  Users,
  MapPin,
  Image,
  Video,
  Brain,
  Sparkles,
  ArrowLeft,
  Settings,
  Play,
  Pause,
  Save,
  X,
  Upload,
  DollarSign,
  Tag,
  User,
  Calendar
} from "lucide-react";
import { Link } from "wouter";

interface Auction {
  id: number;
  title: string;
  description: string;
  currentBid: number;
  startPrice: number;
  originalPrice: number;
  timeLeft: string;
  endTime: string;
  category: string;
  condition: string;
  location: string;
  bids: number;
  viewers: number;
  participants: number;
  watchers: number;
  media: {
    type: "video" | "images" | "both";
    url?: string;
    thumbnail?: string;
    images: string[];
  };
  featured: boolean;
  premium: boolean;
  active: boolean;
  seller: string;
  highestBidder?: string;
  lowestBidder?: string;
  likes: number;
  brand?: string;
  riskScore?: number;
  predictedPrice?: number;
  aiEnabled: boolean;
  searchFilters: string[];
  createdAt: string;
  updatedAt: string;
}

// بيانات تجريبية أولية
const initialAuctions: Auction[] = [
  {
    id: 1,
    title: "آيفون 15 برو ماكس - شاشة داينميك آيلاند",
    description: "هاتف آيفون 15 برو ماكس جديد بالكامل، بسعة 512 جيجابايت",
    currentBid: 5200,
    startPrice: 4500,
    originalPrice: 6000,
    timeLeft: "02:45:30",
    endTime: "2024-12-18T23:59:59",
    category: "electronics",
    condition: "new",
    location: "صنعاء",
    bids: 24,
    viewers: 156,
    participants: 18,
    watchers: 45,
    media: {
      type: "video",
      url: "/api/placeholder/video",
      thumbnail: "/api/placeholder/400/300",
      images: ["/api/placeholder/400/300", "/api/placeholder/400/300"]
    },
    featured: true,
    premium: true,
    active: true,
    seller: "التقنية المتطورة",
    highestBidder: "أحمد محمد",
    lowestBidder: "فاطمة علي",
    likes: 45,
    brand: "apple",
    riskScore: 10,
    predictedPrice: 5800,
    aiEnabled: true,
    searchFilters: ["جديد", "آيفون", "تكنولوجيا"],
    createdAt: "2024-12-15T10:00:00",
    updatedAt: "2024-12-15T10:00:00"
  },
  {
    id: 2,
    title: "ساعة رولكس ديتجاست - أصلية",
    description: "ساعة رولكس أصلية بحالة جيدة جداً",
    currentBid: 32000,
    startPrice: 25000,
    originalPrice: 45000,
    timeLeft: "1 يوم",
    endTime: "2024-12-19T23:59:59",
    category: "jewelry",
    condition: "used",
    location: "عدن",
    bids: 12,
    viewers: 89,
    participants: 8,
    watchers: 23,
    media: {
      type: "images",
      images: ["/api/placeholder/400/300", "/api/placeholder/400/300"]
    },
    featured: false,
    premium: true,
    active: true,
    seller: "مجوهرات النخبة",
    highestBidder: "خالد السعدي",
    likes: 23,
    brand: "rolex",
    riskScore: 15,
    aiEnabled: true,
    searchFilters: ["ساعات", "فاخرة", "رولكس"],
    createdAt: "2024-12-14T15:30:00",
    updatedAt: "2024-12-15T09:15:00"
  },
  {
    id: 3,
    title: "لابتوب ديل اكس بي اس - 16 جيجا رام",
    description: "لابتوب ديل اكس بي اس بحالة ممتازة",
    currentBid: 2800,
    startPrice: 3200,
    originalPrice: 4500,
    timeLeft: "4 ساعات",
    endTime: "2024-12-16T20:00:00",
    category: "electronics",
    condition: "refurbished",
    location: "صنعاء",
    bids: 15,
    viewers: 67,
    participants: 12,
    watchers: 28,
    media: {
      type: "both",
      url: "/api/placeholder/video",
      thumbnail: "/api/placeholder/400/300",
      images: ["/api/placeholder/400/300", "/api/placeholder/400/300"]
    },
    featured: true,
    premium: false,
    active: false,
    seller: "كمبيوتر تك",
    highestBidder: "ناصر الكبسي",
    likes: 28,
    brand: "dell",
    predictedPrice: 3200,
    aiEnabled: false,
    searchFilters: ["لابتوب", "ديل", "تكنولوجيا"],
    createdAt: "2024-12-13T14:20:00",
    updatedAt: "2024-12-15T11:30:00"
  }
];

export default function AdminAuctions() {
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingAuction, setEditingAuction] = useState<Auction | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newAuction, setNewAuction] = useState<Partial<Auction>>({
    title: "",
    description: "",
    currentBid: 0,
    startPrice: 0,
    originalPrice: 0,
    timeLeft: "",
    endTime: "",
    category: "electronics",
    condition: "new",
    location: "صنعاء",
    bids: 0,
    viewers: 0,
    participants: 0,
    watchers: 0,
    media: {
      type: "images",
      images: []
    },
    featured: false,
    premium: false,
    active: true,
    seller: "",
    likes: 0,
    aiEnabled: false,
    searchFilters: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  // تحميل البيانات من localStorage
  useEffect(() => {
    const savedAuctions = localStorage.getItem('auctions');
    if (savedAuctions) {
      setAuctions(JSON.parse(savedAuctions));
    } else {
      setAuctions(initialAuctions);
      localStorage.setItem('auctions', JSON.stringify(initialAuctions));
    }
  }, []);

  // دالة مساعدة لحفظ التغييرات في localStorage
  const saveAuctions = (updatedAuctions: Auction[]) => {
    setAuctions(updatedAuctions);
    localStorage.setItem('auctions', JSON.stringify(updatedAuctions));
  };

  const filteredAuctions = auctions.filter(auction =>
    auction.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    auction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    auction.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggleAuction = (id: number) => {
    const updatedAuctions = auctions.map(auction =>
      auction.id === id ? { ...auction, active: !auction.active, updatedAt: new Date().toISOString() } : auction
    );
    saveAuctions(updatedAuctions);
  };

  const handleToggleAI = (id: number) => {
    const updatedAuctions = auctions.map(auction =>
      auction.id === id ? { ...auction, aiEnabled: !auction.aiEnabled, updatedAt: new Date().toISOString() } : auction
    );
    saveAuctions(updatedAuctions);
  };

  const handleDeleteAuction = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا المزاد؟")) {
      const updatedAuctions = auctions.filter(auction => auction.id !== id);
      saveAuctions(updatedAuctions);
    }
  };

  const handleEditAuction = (auction: Auction) => {
    setEditingAuction(auction);
    setIsAddingNew(false);
  };

  const handleSaveEdit = () => {
    if (editingAuction) {
      const updatedAuctions = auctions.map(auction =>
        auction.id === editingAuction.id ? { ...editingAuction, updatedAt: new Date().toISOString() } as Auction : auction
      );
      saveAuctions(updatedAuctions);
      setEditingAuction(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingAuction(null);
  };

  const handleAddNewAuction = () => {
    const newId = Math.max(...auctions.map(a => a.id), 0) + 1;
    const auctionToAdd: Auction = {
      id: newId,
      title: newAuction.title || "مزاد جديد",
      description: newAuction.description || "وصف المزاد",
      currentBid: newAuction.currentBid || 0,
      startPrice: newAuction.startPrice || 0,
      originalPrice: newAuction.originalPrice || 0,
      timeLeft: newAuction.timeLeft || "1 يوم",
      endTime: newAuction.endTime || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      category: newAuction.category || "electronics",
      condition: newAuction.condition || "new",
      location: newAuction.location || "صنعاء",
      bids: newAuction.bids || 0,
      viewers: newAuction.viewers || 0,
      participants: newAuction.participants || 0,
      watchers: newAuction.watchers || 0,
      media: newAuction.media || { type: "images", images: [] },
      featured: newAuction.featured || false,
      premium: newAuction.premium || false,
      active: newAuction.active !== undefined ? newAuction.active : true,
      seller: newAuction.seller || "بائع جديد",
      likes: newAuction.likes || 0,
      brand: newAuction.brand,
      riskScore: newAuction.riskScore,
      predictedPrice: newAuction.predictedPrice,
      aiEnabled: newAuction.aiEnabled || false,
      searchFilters: newAuction.searchFilters || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedAuctions = [...auctions, auctionToAdd];
    saveAuctions(updatedAuctions);
    setIsAddingNew(false);
    setNewAuction({
      title: "",
      description: "",
      currentBid: 0,
      startPrice: 0,
      originalPrice: 0,
      timeLeft: "",
      endTime: "",
      category: "electronics",
      condition: "new",
      location: "صنعاء",
      bids: 0,
      viewers: 0,
      participants: 0,
      watchers: 0,
      media: { type: "images", images: [] },
      featured: false,
      premium: false,
      active: true,
      seller: "",
      likes: 0,
      aiEnabled: false,
      searchFilters: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  const handleCancelAdd = () => {
    setIsAddingNew(false);
    setNewAuction({
      title: "",
      description: "",
      currentBid: 0,
      startPrice: 0,
      originalPrice: 0,
      timeLeft: "",
      endTime: "",
      category: "electronics",
      condition: "new",
      location: "صنعاء",
      bids: 0,
      viewers: 0,
      participants: 0,
      watchers: 0,
      media: { type: "images", images: [] },
      featured: false,
      premium: false,
      active: true,
      seller: "",
      likes: 0,
      aiEnabled: false,
      searchFilters: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  // نموذج إضافة/تعديل المزاد
  const AuctionForm = ({ auction, isNew = false }: { auction: Partial<Auction>, isNew?: boolean }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{isNew ? "إضافة مزاد جديد" : "تعديل المزاد"}</span>
            <Button variant="outline" size="sm" onClick={isNew ? handleCancelAdd : handleCancelEdit}>
              <X className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">عنوان المزاد</Label>
              <Input
                id="title"
                value={auction.title || ""}
                onChange={(e) => isNew 
                  ? setNewAuction({...newAuction, title: e.target.value})
                  : setEditingAuction({...editingAuction!, title: e.target.value})
                }
                placeholder="أدخل عنوان المزاد"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">التصنيف</Label>
              <select
                id="category"
                className="w-full p-2 border rounded"
                value={auction.category || "electronics"}
                onChange={(e) => isNew
                  ? setNewAuction({...newAuction, category: e.target.value})
                  : setEditingAuction({...editingAuction!, category: e.target.value})
                }
              >
                <option value="electronics">إلكترونيات</option>
                <option value="jewelry">مجوهرات</option>
                <option value="cars">سيارات</option>
                <option value="realestate">عقارات</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="startPrice">سعر البدء (ر.ي)</Label>
              <Input
                id="startPrice"
                type="number"
                value={auction.startPrice || 0}
                onChange={(e) => isNew
                  ? setNewAuction({...newAuction, startPrice: Number(e.target.value)})
                  : setEditingAuction({...editingAuction!, startPrice: Number(e.target.value)})
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentBid">السعر الحالي (ر.ي)</Label>
              <Input
                id="currentBid"
                type="number"
                value={auction.currentBid || 0}
                onChange={(e) => isNew
                  ? setNewAuction({...newAuction, currentBid: Number(e.target.value)})
                  : setEditingAuction({...editingAuction!, currentBid: Number(e.target.value)})
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="condition">الحالة</Label>
              <select
                id="condition"
                className="w-full p-2 border rounded"
                value={auction.condition || "new"}
                onChange={(e) => isNew
                  ? setNewAuction({...newAuction, condition: e.target.value})
                  : setEditingAuction({...editingAuction!, condition: e.target.value})
                }
              >
                <option value="new">جديد</option>
                <option value="used">مستعمل</option>
                <option value="refurbished">مجدّد</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">المحافظة</Label>
              <select
                id="location"
                className="w-full p-2 border rounded"
                value={auction.location || "صنعاء"}
                onChange={(e) => isNew
                  ? setNewAuction({...newAuction, location: e.target.value})
                  : setEditingAuction({...editingAuction!, location: e.target.value})
                }
              >
                <option value="صنعاء">صنعاء</option>
                <option value="عدن">عدن</option>
                <option value="تعز">تعز</option>
                <option value="الحديدة">الحديدة</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">وصف المزاد</Label>
            <Textarea
              id="description"
              value={auction.description || ""}
              onChange={(e) => isNew
                ? setNewAuction({...newAuction, description: e.target.value})
                : setEditingAuction({...editingAuction!, description: e.target.value})
              }
              placeholder="أدخل وصف المزاد"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="featured"
                checked={auction.featured || false}
                onChange={(e) => isNew
                  ? setNewAuction({...newAuction, featured: e.target.checked})
                  : setEditingAuction({...editingAuction!, featured: e.target.checked})
                }
              />
              <Label htmlFor="featured">مميز</Label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="premium"
                checked={auction.premium || false}
                onChange={(e) => isNew
                  ? setNewAuction({...newAuction, premium: e.target.checked})
                  : setEditingAuction({...editingAuction!, premium: e.target.checked})
                }
              />
              <Label htmlFor="premium">بريميوم</Label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="aiEnabled"
                checked={auction.aiEnabled || false}
                onChange={(e) => isNew
                  ? setNewAuction({...newAuction, aiEnabled: e.target.checked})
                  : setEditingAuction({...editingAuction!, aiEnabled: e.target.checked})
                }
              />
              <Label htmlFor="aiEnabled">تفعيل الذكاء الاصطناعي</Label>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button 
              onClick={isNew ? handleAddNewAuction : handleSaveEdit}
              className="flex-1 bg-amber-600 hover:bg-amber-700"
            >
              <Save className="w-4 h-4 ml-2" />
              {isNew ? "إضافة المزاد" : "حفظ التعديلات"}
            </Button>
            <Button variant="outline" onClick={isNew ? handleCancelAdd : handleCancelEdit} className="flex-1">
              <X className="w-4 h-4 ml-2" />
              إلغاء
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* رأس الصفحة */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                العودة للوحة التحكم
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">إدارة المزادات المتقدمة</h1>
              <p className="text-slate-600 mt-2">إدارة كاملة لجميع المزادات والتحكم في الذكاء الاصطناعي</p>
            </div>
          </div>
          <Button 
            className="bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-2"
            onClick={() => setIsAddingNew(true)}
          >
            <Plus className="w-4 h-4" />
            إضافة مزاد جديد
          </Button>
        </div>

        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <Gavel className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">إجمالي المزادات</p>
            <p className="text-3xl font-bold">{auctions.length}</p>
          </Card>
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">المزادات النشطة</p>
            <p className="text-3xl font-bold">{auctions.filter(a => a.active).length}</p>
          </Card>
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <Brain className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">الذكاء الاصطناعي</p>
            <p className="text-3xl font-bold">{auctions.filter(a => a.aiEnabled).length}</p>
          </Card>
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <Sparkles className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">المميزة</p>
            <p className="text-3xl font-bold">{auctions.filter(a => a.featured).length}</p>
          </Card>
        </div>

        {/* شريط البحث والتحكم */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-col md:flex-row gap-4 flex-1 w-full">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="ابحث في المزادات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  تصفية
                </Button>
              </div>
              
              {/* إعدادات الذكاء الاصطناعي */}
              <Button variant="outline" className="flex items-center gap-2">
                <Brain className="w-4 h-4" />
                إعدادات الذكاء الاصطناعي
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* جدول المزادات */}
        <Card>
          <CardHeader>
            <CardTitle>قائمة المزادات ({filteredAuctions.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-right font-semibold">المزاد</th>
                    <th className="p-3 text-right font-semibold">السعر</th>
                    <th className="p-3 text-right font-semibold">المزايدات</th>
                    <th className="p-3 text-right font-semibold">الحالة</th>
                    <th className="p-3 text-right font-semibold">الذكاء الاصطناعي</th>
                    <th className="p-3 text-right font-semibold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAuctions.map((auction) => (
                    <tr key={auction.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <img 
                            src={auction.media.images[0] || auction.media.thumbnail || "/api/placeholder/48/48"} 
                            alt={auction.title}
                            className="w-12 h-12 rounded-lg object-cover bg-slate-200"
                          />
                          <div>
                            <p className="font-medium text-slate-900">{auction.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {auction.category}
                              </Badge>
                              {auction.featured && (
                                <Badge className="bg-red-500 text-white text-xs">
                                  مميز
                                </Badge>
                              )}
                              {auction.premium && (
                                <Badge className="bg-amber-500 text-white text-xs">
                                  بريميوم
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div>
                          <p className="font-bold text-amber-700">
                            {auction.currentBid.toLocaleString()} ر.ي
                          </p>
                          <p className="text-sm text-slate-500">
                            بداية: {auction.startPrice.toLocaleString()} ر.ي
                          </p>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-slate-400" />
                            <span>{auction.bids}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4 text-slate-400" />
                            <span>{auction.viewers}</span>
                          </div>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {auction.participants} مشارك
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-col gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            className={auction.active ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"}
                            onClick={() => handleToggleAuction(auction.id)}
                          >
                            {auction.active ? 
                              <><Play className="w-3 h-3 ml-1" /> نشط</> : 
                              <><Pause className="w-3 h-3 ml-1" /> متوقف</>
                            }
                          </Button>
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <Clock className="w-3 h-3" />
                            {auction.timeLeft}
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <Button
                          variant="outline"
                          size="sm"
                          className={auction.aiEnabled ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"}
                          onClick={() => handleToggleAI(auction.id)}
                        >
                          <Brain className="w-3 h-3 ml-1" />
                          {auction.aiEnabled ? "مفعل" : "معطل"}
                        </Button>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="h-8">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8"
                            onClick={() => handleEditAuction(auction)}
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 text-red-600"
                            onClick={() => handleDeleteAuction(auction.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredAuctions.length === 0 && (
              <div className="text-center py-8 text-slate-500">
                لا توجد مزادات تطابق معايير البحث
              </div>
            )}
          </CardContent>
        </Card>

        {/* إدارة التصنيفات والمحافظات */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                إدارة التصنيفات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { name: "إلكترونيات", count: 67 },
                  { name: "سيارات", count: 42 },
                  { name: "عقارات", count: 31 },
                  { name: "موضة وأزياء", count: 53 }
                ].map((category, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <span>{category.name}</span>
                    <Badge variant="outline">{category.count}</Badge>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                <Plus className="w-4 h-4 ml-2" />
                إضافة تصنيف جديد
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                إدارة المحافظات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {["صنعاء", "عدن", "تعز", "الحديدة", "إب", "ذمار"].map((gov, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <span>{gov}</span>
                    <MapPin className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                <Plus className="w-4 h-4 ml-2" />
                إضافة محافظة جديدة
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* نموذج الإضافة */}
        {isAddingNew && (
          <AuctionForm auction={newAuction} isNew={true} />
        )}

        {/* نموذج التعديل */}
        {editingAuction && (
          <AuctionForm auction={editingAuction} isNew={false} />
        )}
      </div>
    </div>
  );
}