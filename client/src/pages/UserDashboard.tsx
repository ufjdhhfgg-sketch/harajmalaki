import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  User, 
  ShoppingBag, 
  Gavel, 
  TrendingUp, 
  LogOut, 
  Settings, 
  Bell,
  Shield,
  CreditCard,
  MapPin,
  Camera,
  Edit,
  Eye,
  EyeOff,
  CheckCircle,
  AlertTriangle,
  Loader2,
  Package,
  Clock,
  Award,
  Star,
  MessageSquare,
  Heart,
  History,
  Wallet,
  Plus,
  Image,
  Tag,
  DollarSign,
  Truck,
  Home,
  Store,
  Smartphone,
  Car,
  HomeIcon,
  Zap,
  Search,
  X,
  BarChart3,
  TrendingUp as TrendingUpIcon,
  Brain,
  Lightbulb,
  Target,
  PieChart,
  LineChart,
  Calendar,
  Users,
  ShoppingCart,
  Crown,
  Sparkles,
  Rocket,
  Filter,
  Download,
  Share2,
  RefreshCw,
  Phone,
  Mail,
  Map,
  Truck as TruckIcon,
  Headphones,
  Gift,
  Zap as ZapIcon,
  Shield as ShieldIcon,
  Clock as ClockIcon,
  Star as StarIcon,
  CreditCard as CreditCardIcon,
  Calendar as CalendarIcon,
  UserCheck,
  Navigation,
  FileText,
  HelpCircle,
  MessageCircle,
  PhoneCall,
  BadgePercent,
  Crown as CrownIcon,
  Package as PackageIcon,
  Truck as DeliveryTruck
} from "lucide-react";
import { useState, useCallback, useEffect, useRef } from "react";
import { throttle, debounce } from "lodash";

// Types
interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  governorate: string;
  district: string;
  exactLocation: string;
  profileImage: string;
  rating: number;
  joinDate: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  membership: 'basic' | 'vip';
}

interface Purchase {
  id: string;
  productName: string;
  price: number;
  status: 'completed' | 'pending' | 'cancelled' | 'shipped' | 'delivered';
  date: string;
  image: string;
  trackingNumber?: string;
  deliveryAddress: string;
  seller: string;
  quantity: number;
}

interface Auction {
  id: string;
  productName: string;
  currentBid: number;
  winningBid?: number;
  endDate: string;
  status: 'active' | 'won' | 'lost' | 'ended';
  image: string;
  bids: number;
  timeLeft: string;
}

interface Product {
  id?: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: 'new' | 'used' | 'refurbished';
  images: string[];
  location: {
    governorate: string;
    district: string;
    exactLocation?: string;
    latitude?: number;
    longitude?: number;
  };
  delivery: {
    canDeliver: boolean;
    deliveryLocations: string[];
    meetupLocation: string;
    isReady: boolean;
    homeDelivery: boolean;
  };
  tags: string[];
  status: 'draft' | 'published' | 'sold' | 'expired';
  views: number;
  likes: number;
  createdAt: string;
  saleType: 'direct' | 'auction';
  auctionEndDate?: string;
  isExclusive: boolean;
  hasDiscount: boolean;
  originalPrice?: number;
  discountPercentage?: number;
}

interface SupportTicket {
  id: string;
  subject: string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  lastUpdate: string;
  messages: number;
}

interface VIPMembership {
  level: 'basic' | 'vip';
  benefits: string[];
  price: number;
  expiryDate?: string;
  isActive: boolean;
}

interface SecurityConfig {
  sessionTimeout: number;
  maxPasswordLength: number;
  minPasswordLength: number;
}

const SECURITY_CONFIG: SecurityConfig = {
  sessionTimeout: 30 * 60 * 1000,
  maxPasswordLength: 128,
  minPasswordLength: 8
};

// Yemen Governorates and Districts
const YEMEN_GOVERNORATES = {
  "صنعاء": ["صنعاء القديمة", "التحرير", "الصافية", "السبعين", "معين", "الوحدة"],
  "عدن": ["المعلا", "التواهي", "خور مكسر", "الشيخ عثمان", "المنصورة", "دار سعد"],
  "تعز": ["المدينة", "القاهرة", "صالة", "المظفر", "المسراخ", "شرعب"],
  "الحديدة": ["الميناء", "الحالي", "الحوك", "التحيتا", "باجل", "الزهرة"],
  "إب": ["المدينة", "الظهار", "الجامعة", "السياني", "العدين", "الرضمة"],
  "مأرب": ["مدينة مأرب", "صرواح", "مجزر", "رحبة", "العبدية"],
  "الجوف": ["الحزم", "الخب", "الغيل", "برط العنان", "خراب المراشي"],
  "المهرة": ["الغيضة", "قشن", "حوف", "شحن", "منعر"],
  "حضرموت": ["المكلا", "الشحر", "الغيضة", "دوعن", "بروم ميفع", "الريدة"],
  "شبوة": ["عتق", "مرخة", "الروضة", "بيحان", "عتق", "ميفعة"],
  "لحج": ["الحوطة", "تبن", "ردفان", "المضاربة", "يافع"],
  "أبين": ["زنجبار", "خنفر", "لودر", "رصد", "سرار"],
  "الضالع": ["الضالع", "دمت", "الازارق", "الجعفري", "السلام"],
  "البيضاء": ["البيضاء", "الرضاع", "الصومعة", "الزاهر", "ناطع"],
  "ذمار": ["ذمار", "الحدا", "جبلة", "وصاب", "عتام"],
  "ريمة": ["الجبين", "الظاهر", "بلاد الطعام", "مزهر", "كسمة"],
  "صعدة": ["صعدة", "كتاف", "رازح", "شداء", "سحار"],
  "حجة": ["حجة", "كحلان", "شهارة", "أسلم", "مبين"],
  "المحويت": ["المحويت", "الطويل", "خارف", "حفاش", "ملحان"],
  "عمران": ["عمران", "السودة", "السود", "ريدة", "ثلا"]
};

// VIP Benefits
const VIP_BENEFITS = {
  basic: {
    price: 0,
    benefits: [
      "نشر منتجات عادية",
      "رسائل دعم فني",
      "تتبع الطلبات الأساسي"
    ]
  },
  vip: {
    price: 199,
    benefits: [
      "منتجات حصرية بميزة VIP",
      "تخفيضات حصرية تصل إلى 50%",
      "توصيل مجاني للمنزل",
      "دعم فني متميز 24/7",
      "تتبع الطلبات المتقدم",
      "أولوية في عرض المنتجات",
      "شهادة عضوية VIP",
      "عروض خاصة أسبوعية"
    ]
  }
};

export default function UserDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(false);
  const [securityAlert, setSecurityAlert] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const [notifications, setNotifications] = useState(3);

  // User data
  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: "1",
    name: "أحمد محمد",
    email: "ahmed@example.com",
    phone: "+966501234567",
    governorate: "صنعاء",
    district: "السبعين",
    exactLocation: "حي الجامعة، شارع الملك فهد",
    profileImage: "",
    rating: 4.8,
    joinDate: "2024-01-15",
    isEmailVerified: true,
    isPhoneVerified: true,
    membership: 'basic'
  });

  const [newProduct, setNewProduct] = useState<Product>({
    title: "",
    description: "",
    price: 0,
    category: "",
    condition: "used",
    images: [],
    location: {
      governorate: userProfile.governorate,
      district: userProfile.district,
      exactLocation: userProfile.exactLocation,
    },
    delivery: {
      canDeliver: false,
      deliveryLocations: [],
      meetupLocation: "",
      isReady: true,
      homeDelivery: false
    },
    tags: [],
    status: 'draft',
    views: 0,
    likes: 0,
    createdAt: new Date().toISOString(),
    saleType: 'direct',
    isExclusive: false,
    hasDiscount: false
  });

  const [userProducts, setUserProducts] = useState<Product[]>([
    {
      id: "1",
      title: "سيارة تويوتا كامري 2020",
      description: "سيارة بحالة جيدة جدا، موديل 2020، فل كامل",
      price: 85000,
      category: "المركبات",
      condition: "used",
      images: [],
      location: {
        governorate: "صنعاء",
        district: "السبعين",
        exactLocation: "مقابل الجامعة",
      },
      delivery: {
        canDeliver: true,
        deliveryLocations: ["صنعاء", "تعز"],
        meetupLocation: "السبعين - مقابل الجامعة",
        isReady: true,
        homeDelivery: true
      },
      tags: ["تويوتا", "كامري", "2020"],
      status: 'published',
      views: 150,
      likes: 12,
      createdAt: "2024-03-01",
      saleType: 'direct',
      isExclusive: false,
      hasDiscount: false
    }
  ]);

  const [purchases, setPurchases] = useState<Purchase[]>([
    {
      id: "1",
      productName: "آيفون 14 برو ماكس",
      price: 4800,
      status: "delivered",
      date: "2024-03-15",
      image: "",
      trackingNumber: "TRK123456789",
      deliveryAddress: "صنعاء - السبعين - حي الجامعة",
      seller: "متجر التكنولوجيا",
      quantity: 1
    },
    {
      id: "2",
      productName: "ساعة ذكية Samsung",
      price: 1200,
      status: "shipped",
      date: "2024-03-18",
      image: "",
      trackingNumber: "TRK987654321",
      deliveryAddress: "صنعاء - السبعين - حي الجامعة",
      seller: "متجر الأجهزة",
      quantity: 1
    },
    {
      id: "3",
      productName: "لابتوب ديل",
      price: 3200,
      status: "pending",
      date: "2024-03-20",
      image: "",
      deliveryAddress: "صنعاء - السبعين - حي الجامعة",
      seller: "كمبيوتر بلازا",
      quantity: 1
    }
  ]);

  const [auctions, setAuctions] = useState<Auction[]>([
    {
      id: "1",
      productName: "ساعة رولكس كلاسيك",
      currentBid: 12000,
      winningBid: 12500,
      endDate: "2024-03-20",
      status: "won",
      image: "",
      bids: 15,
      timeLeft: "منتهي"
    },
    {
      id: "2",
      productName: "مجموعة عملات نادرة",
      currentBid: 7500,
      endDate: "2024-03-25",
      status: "active",
      image: "",
      bids: 8,
      timeLeft: "2 أيام"
    }
  ]);

  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([
    {
      id: "1",
      subject: "مشكلة في توصيل الطلب",
      status: "in-progress",
      priority: "high",
      createdAt: "2024-03-18",
      lastUpdate: "2024-03-19",
      messages: 3
    },
    {
      id: "2",
      subject: "استفسار عن منتج",
      status: "open",
      priority: "medium",
      createdAt: "2024-03-20",
      lastUpdate: "2024-03-20",
      messages: 1
    }
  ]);

  const [membership, setMembership] = useState<VIPMembership>({
    level: 'basic',
    benefits: VIP_BENEFITS.basic.benefits,
    price: 0,
    isActive: true
  });

  // Refs
  const fileInputRef = useRef<HTMLInputElement>(null);
  const productImagesRef = useRef<HTMLInputElement>(null);

  // Session timeout tracking
  useEffect(() => {
    const activityHandler = throttle(() => {
      setLastActivity(Date.now());
    }, 1000);

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, activityHandler);
    });

    const checkSession = setInterval(() => {
      if (Date.now() - lastActivity > SECURITY_CONFIG.sessionTimeout) {
        handleLogout();
        setSecurityAlert("تم تسجيل الخروج تلقائياً بسبب عدم النشاط");
      }
    }, 60000);

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, activityHandler);
      });
      clearInterval(checkSession);
    };
  }, [lastActivity]);

  const handleLogout = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      localStorage.removeItem('auth_token');
      setLocation('/login');
    }, 1000);
  }, [setLocation]);

  const handleProfileUpdate = useCallback(async (updatedProfile: Partial<UserProfile>) => {
    setIsLoading(true);
    setSecurityAlert("");
    setSuccessMessage("");

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setUserProfile(prev => ({ ...prev, ...updatedProfile }));
      setSuccessMessage("تم تحديث الملف الشخصي بنجاح");
    } catch (error) {
      setSecurityAlert("فشل في تحديث الملف الشخصي");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setSecurityAlert("الملف يجب أن يكون صورة");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setSecurityAlert("حجم الصورة يجب أن يكون أقل من 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        handleProfileUpdate({ profileImage: e.target.result as string });
      }
    };
    reader.readAsDataURL(file);
  }, [handleProfileUpdate]);

  const triggerFileInput = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  // Product image upload
  const handleProductImagesUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const validFiles = files.filter(file => 
      file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024
    );

    if (validFiles.length !== files.length) {
      setSecurityAlert("بعض الملفات غير صالحة. يجب أن تكون صوراً بحجم أقل من 5MB");
    }

    const readers = validFiles.map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((images) => {
      setNewProduct(prev => ({
        ...prev,
        images: [...prev.images, ...images]
      }));
    });
  }, []);

  const removeProductImage = useCallback((index: number) => {
    setNewProduct(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  }, []);

  const triggerProductImagesInput = useCallback(() => {
    productImagesRef.current?.click();
  }, []);

  // Product form handlers
  const handleProductInputChange = useCallback((field: string, value: any) => {
    setNewProduct(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const handleLocationChange = useCallback((field: string, value: string) => {
    setNewProduct(prev => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value
      }
    }));
  }, []);

  const handleDeliveryChange = useCallback((field: string, value: any) => {
    setNewProduct(prev => ({
      ...prev,
      delivery: {
        ...prev.delivery,
        [field]: value
      }
    }));
  }, []);

  const addDeliveryLocation = useCallback((location: string) => {
    if (!newProduct.delivery.deliveryLocations.includes(location)) {
      handleDeliveryChange('deliveryLocations', [...newProduct.delivery.deliveryLocations, location]);
    }
  }, [newProduct.delivery.deliveryLocations, handleDeliveryChange]);

  const removeDeliveryLocation = useCallback((location: string) => {
    handleDeliveryChange('deliveryLocations', 
      newProduct.delivery.deliveryLocations.filter(loc => loc !== location)
    );
  }, [newProduct.delivery.deliveryLocations, handleDeliveryChange]);

  const addTag = useCallback((tag: string) => {
    if (tag && !newProduct.tags.includes(tag)) {
      setNewProduct(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  }, [newProduct.tags]);

  const removeTag = useCallback((tag: string) => {
    setNewProduct(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  }, []);

  // Get current location
  const getCurrentLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setSecurityAlert("المتصفح لا يدعم خدمة الموقع الجغرافي");
      return;
    }

    setIsLoading(true);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        });
      });

      const { latitude, longitude } = position.coords;
      setNewProduct(prev => ({
        ...prev,
        location: {
          ...prev.location,
          latitude,
          longitude
        }
      }));
      setSuccessMessage("تم تحديد موقعك الجغرافي بنجاح");
    } catch (error) {
      setSecurityAlert("فشل في تحديد الموقع الجغرافي. يرجى اختيار الموقع يدوياً");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Submit product
  const handleProductSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSecurityAlert("");
    setSuccessMessage("");

    // Validation
    if (!newProduct.title.trim()) {
      setSecurityAlert("عنوان المنتج مطلوب");
      setIsLoading(false);
      return;
    }

    if (!newProduct.description.trim()) {
      setSecurityAlert("وصف المنتج مطلوب");
      setIsLoading(false);
      return;
    }

    if (newProduct.price <= 0) {
      setSecurityAlert("السعر يجب أن يكون أكبر من الصفر");
      setIsLoading(false);
      return;
    }

    if (!newProduct.category) {
      setSecurityAlert("الفئة مطلوبة");
      setIsLoading(false);
      return;
    }

    if (newProduct.images.length === 0) {
      setSecurityAlert("يجب إضافة صورة واحدة على الأقل");
      setIsLoading(false);
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const productWithId: Product = {
        ...newProduct,
        id: Date.now().toString(),
        status: 'published',
        createdAt: new Date().toISOString()
      };

      setUserProducts(prev => [productWithId, ...prev]);
      setSuccessMessage("تم نشر المنتج بنجاح!");
      
      // Reset form
      setNewProduct({
        title: "",
        description: "",
        price: 0,
        category: "",
        condition: "used",
        images: [],
        location: {
          governorate: userProfile.governorate,
          district: userProfile.district,
          exactLocation: userProfile.exactLocation,
        },
        delivery: {
          canDeliver: false,
          deliveryLocations: [],
          meetupLocation: "",
          isReady: true,
          homeDelivery: false
        },
        tags: [],
        status: 'draft',
        views: 0,
        likes: 0,
        createdAt: new Date().toISOString(),
        saleType: 'direct',
        isExclusive: false,
        hasDiscount: false
      });
      
    } catch (error) {
      setSecurityAlert("فشل في نشر المنتج. يرجى المحاولة مرة أخرى");
    } finally {
      setIsLoading(false);
    }
  }, [newProduct, userProfile]);

  // Upgrade to VIP
  const handleUpgradeToVIP = useCallback(async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setMembership({
        level: 'vip',
        benefits: VIP_BENEFITS.vip.benefits,
        price: VIP_BENEFITS.vip.price,
        expiryDate: '2024-12-31',
        isActive: true
      });
      setUserProfile(prev => ({ ...prev, membership: 'vip' }));
      setSuccessMessage("تم الترقية إلى العضوية VIP بنجاح!");
    } catch (error) {
      setSecurityAlert("فشل في الترقية. يرجى المحاولة مرة أخرى");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Create support ticket
  const handleCreateSupportTicket = useCallback(async (subject: string, priority: 'low' | 'medium' | 'high') => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const newTicket: SupportTicket = {
        id: Date.now().toString(),
        subject,
        status: 'open',
        priority,
        createdAt: new Date().toISOString().split('T')[0],
        lastUpdate: new Date().toISOString().split('T')[0],
        messages: 1
      };
      setSupportTickets(prev => [newTicket, ...prev]);
      setSuccessMessage("تم إنشاء تذكرة الدعم بنجاح!");
    } catch (error) {
      setSecurityAlert("فشل في إنشاء تذكرة الدعم");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Stats calculations
  const stats = {
    totalPurchases: purchases.length,
    wonAuctions: auctions.filter(a => a.status === 'won').length,
    activeOffers: 8,
    totalSpent: purchases.reduce((sum, purchase) => sum + purchase.price, 0),
    publishedProducts: userProducts.length,
    soldProducts: userProducts.filter(p => p.status === 'sold').length,
    totalViews: userProducts.reduce((sum, product) => sum + product.views, 0),
    totalLikes: userProducts.reduce((sum, product) => sum + product.likes, 0),
    activeTickets: supportTickets.filter(t => t.status !== 'resolved').length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': case 'delivered': case 'won': case 'resolved': return 'text-green-600 bg-green-50';
      case 'pending': case 'active': case 'open': return 'text-amber-600 bg-amber-50';
      case 'shipped': case 'in-progress': return 'text-blue-600 bg-blue-50';
      case 'cancelled': case 'lost': case 'ended': return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'مكتمل';
      case 'pending': return 'قيد المعالجة';
      case 'shipped': return 'تم الشحن';
      case 'delivered': return 'تم التسليم';
      case 'cancelled': return 'ملغي';
      case 'won': return 'مربوح';
      case 'lost': return 'خاسر';
      case 'active': return 'نشط';
      case 'ended': return 'منتهي';
      case 'published': return 'منشور';
      case 'draft': return 'مسودة';
      case 'sold': return 'مباع';
      case 'expired': return 'منتهي';
      case 'open': return 'مفتوح';
      case 'in-progress': return 'قيد المعالجة';
      case 'resolved': return 'تم الحل';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      case 'shipped': return <TruckIcon className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'active': return <Zap className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Security Alert */}
      {securityAlert && (
        <div className="bg-red-50 border-b border-red-200 py-3">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm">{securityAlert}</span>
            </div>
            <button onClick={() => setSecurityAlert("")} className="text-red-500 hover:text-red-700">✕</button>
          </div>
        </div>
      )}

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 border-b border-green-200 py-3">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">{successMessage}</span>
            </div>
            <button onClick={() => setSuccessMessage("")} className="text-green-500 hover:text-green-700">✕</button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              {userProfile.profileImage ? (
                <img src={userProfile.profileImage} alt="Profile" className="w-12 h-12 rounded-full object-cover border-2 border-amber-200" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-amber-100 border-2 border-amber-200 flex items-center justify-center">
                  <User className="w-6 h-6 text-amber-600" />
                </div>
              )}
              {userProfile.membership === 'vip' && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-2 border-white flex items-center justify-center">
                  <Crown className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900">لوحة التحكم</h1>
                {userProfile.membership === 'vip' && (
                  <span className="px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full flex items-center gap-1">
                    <Crown className="w-3 h-3" />
                    VIP
                  </span>
                )}
              </div>
              <p className="text-slate-600 text-sm">مرحباً بعودتك، {userProfile.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </Button>

            <Button 
              variant="outline" 
              size="sm" 
              className="text-red-600 border-red-200 hover:bg-red-50"
              onClick={handleLogout}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 ml-2 animate-spin" />
              ) : (
                <LogOut className="w-4 h-4 ml-2" />
              )}
              خروج
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 text-center bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <div className="flex items-center justify-center gap-3 mb-3">
              <ShoppingBag className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-slate-600 text-sm">المنتجات المشتراة</p>
                <p className="text-3xl font-bold text-slate-900">{stats.totalPurchases}</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">إجمالي المشتريات</p>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Gavel className="w-8 h-8 text-amber-600" />
              <div>
                <p className="text-slate-600 text-sm">المزادات المربوحة</p>
                <p className="text-3xl font-bold text-slate-900">{stats.wonAuctions}</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">مزادات رابحة</p>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Package className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-slate-600 text-sm">المنتجات المنشورة</p>
                <p className="text-3xl font-bold text-slate-900">{stats.publishedProducts}</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">منتجات نشطة</p>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Headphones className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-slate-600 text-sm">تذاكر الدعم</p>
                <p className="text-3xl font-bold text-slate-900">{stats.activeTickets}</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">قيد المعالجة</p>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-white p-2 rounded-lg border border-slate-200 shadow-sm overflow-x-auto">
          {[
            { id: "overview", label: "نظرة عامة", icon: Eye },
            { id: "purchases", label: "المشتريات", icon: ShoppingBag },
            { id: "auctions", label: "المزادات", icon: Gavel },
            { id: "my-products", label: "منتجاتي", icon: Package },
            { id: "add-product", label: "نشر منتج", icon: Plus },
            { id: "support", label: "الدعم الفني", icon: Headphones },
            { id: "vip", label: "العضوية VIP", icon: Crown },
            { id: "profile", label: "الملف الشخصي", icon: User },
            { id: "security", label: "الأمان", icon: Shield },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 font-semibold rounded-md transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-amber-700 text-white shadow-md"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Welcome Card */}
              <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">مرحباً بعودتك، {userProfile.name}! 👋</h2>
                    <p className="text-slate-600 mb-4">إليك ملخص لنشاطك اليوم</p>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>انضممت في {userProfile.joinDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        <span>تقييمك: {userProfile.rating}/5</span>
                      </div>
                      {userProfile.membership === 'vip' && (
                        <div className="flex items-center gap-1 text-purple-600">
                          <Crown className="w-4 h-4" />
                          <span>عضو VIP</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-amber-700 mb-2">{stats.totalSpent.toLocaleString()} ر.س</div>
                    <p className="text-slate-600">إجمالي الإنفاق</p>
                  </div>
                </div>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Purchases */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">آخر المشتريات</h2>
                    <Link href="/purchases">
                      <Button variant="outline" size="sm">
                        عرض الكل
                      </Button>
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {purchases.slice(0, 3).map((purchase) => (
                      <div key={purchase.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-full ${getStatusColor(purchase.status)}`}>
                            {getStatusIcon(purchase.status)}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{purchase.productName}</p>
                            <p className="text-sm text-slate-600">{purchase.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-slate-900">{purchase.price.toLocaleString()} ر.س</p>
                          <p className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(purchase.status)}`}>
                            {getStatusText(purchase.status)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Active Auctions */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">المزادات النشطة</h2>
                    <Link href="/auctions">
                      <Button variant="outline" size="sm">
                        عرض الكل
                      </Button>
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {auctions.filter(a => a.status === 'active').slice(0, 2).map((auction) => (
                      <div key={auction.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center gap-4">
                          <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                            <Gavel className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{auction.productName}</p>
                            <p className="text-sm text-slate-600">ينتهي في {auction.timeLeft}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-slate-900">{auction.currentBid.toLocaleString()} ر.س</p>
                          <p className="text-xs text-slate-500">{auction.bids} مزايدة</p>
                        </div>
                      </div>
                    ))}
                    {auctions.filter(a => a.status === 'active').length === 0 && (
                      <div className="text-center py-8 text-slate-500">
                        <Gavel className="w-12 h-12 mx-auto mb-2 text-slate-300" />
                        <p>لا توجد مزادات نشطة حالياً</p>
                      </div>
                    )}
                  </div>
                </Card>

                {/* Quick Actions */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold text-slate-900 mb-6">إجراءات سريعة</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Button 
                      className="h-20 flex-col bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => setActiveTab("add-product")}
                    >
                      <Plus className="w-6 h-6 mb-1" />
                      <span className="text-sm">نشر منتج</span>
                    </Button>
                    <Button 
                      className="h-20 flex-col bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => setActiveTab("support")}
                    >
                      <Headphones className="w-6 h-6 mb-1" />
                      <span className="text-sm">الدعم الفني</span>
                    </Button>
                    <Button 
                      className="h-20 flex-col bg-purple-600 hover:bg-purple-700 text-white"
                      onClick={() => setActiveTab("vip")}
                    >
                      <Crown className="w-6 h-6 mb-1" />
                      <span className="text-sm">العضوية VIP</span>
                    </Button>
                    <Button 
                      className="h-20 flex-col bg-amber-600 hover:bg-amber-700 text-white"
                      onClick={() => setActiveTab("profile")}
                    >
                      <User className="w-6 h-6 mb-1" />
                      <span className="text-sm">الملف الشخصي</span>
                    </Button>
                  </div>
                </Card>

                {/* Support Tickets */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">تذاكر الدعم</h2>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab("support")}>
                      عرض الكل
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {supportTickets.slice(0, 3).map((ticket) => (
                      <div key={ticket.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${getStatusColor(ticket.status)}`}>
                            <MessageCircle className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{ticket.subject}</p>
                            <p className="text-xs text-slate-500">{ticket.createdAt}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(ticket.status)}`}>
                            {getStatusText(ticket.status)}
                          </span>
                          <p className="text-xs text-slate-500 mt-1">{ticket.messages} رسالة</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Purchases Tab */}
          {activeTab === "purchases" && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">سجل المشتريات</h2>
                <div className="flex items-center gap-3">
                  <Button variant="outline">
                    <Download className="w-4 h-4 ml-2" />
                    تصدير السجل
                  </Button>
                  <Button className="bg-amber-700 hover:bg-amber-800 text-white">
                    <ShoppingBag className="w-4 h-4 ml-2" />
                    متجر جديد
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {purchases.map((purchase) => (
                  <div key={purchase.id} className="p-6 bg-white rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${getStatusColor(purchase.status)}`}>
                          {getStatusIcon(purchase.status)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-slate-900 mb-1">{purchase.productName}</h3>
                          <div className="flex items-center gap-4 text-sm text-slate-600 mb-2">
                            <span>البيع: {purchase.seller}</span>
                            <span>الكمية: {purchase.quantity}</span>
                            <span>التاريخ: {purchase.date}</span>
                          </div>
                          <p className="text-slate-700">{purchase.deliveryAddress}</p>
                          {purchase.trackingNumber && (
                            <div className="flex items-center gap-2 mt-2">
                              <TruckIcon className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-blue-600">رقم التتبع: {purchase.trackingNumber}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-2xl text-slate-900 mb-2">{purchase.price.toLocaleString()} ر.س</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(purchase.status)}`}>
                          {getStatusText(purchase.status)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 ml-2" />
                        تفاصيل الطلب
                      </Button>
                      <Button variant="outline" size="sm">
                        <TruckIcon className="w-4 h-4 ml-2" />
                        تتبع الشحنة
                      </Button>
                      <Button variant="outline" size="sm">
                        <MessageCircle className="w-4 h-4 ml-2" />
                        التواصل مع البائع
                      </Button>
                      {purchase.status === 'delivered' && (
                        <Button variant="outline" size="sm">
                          <Star className="w-4 h-4 ml-2" />
                          تقييم المنتج
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Add Product Tab */}
          {activeTab === "add-product" && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">نشر منتج جديد</h2>
                <div className="flex items-center gap-2 text-amber-600">
                  <Zap className="w-5 h-5" />
                  <span className="text-sm">بيع سريع وآمن</span>
                </div>
              </div>

              <form onSubmit={handleProductSubmit} className="space-y-8">
                {/* Sale Type Selection */}
                <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-4">نوع البيع</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div 
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        newProduct.saleType === 'direct' 
                          ? 'border-amber-500 bg-amber-50' 
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                      onClick={() => handleProductInputChange('saleType', 'direct')}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                          newProduct.saleType === 'direct' ? 'bg-amber-500 text-white' : 'bg-slate-200'
                        }`}>
                          <ShoppingCart className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900">بيع مباشر</h4>
                          <p className="text-sm text-slate-600">بيع المنتج بسعر ثابت</p>
                        </div>
                      </div>
                    </div>
                    
                    <div 
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        newProduct.saleType === 'auction' 
                          ? 'border-amber-500 bg-amber-50' 
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                      onClick={() => handleProductInputChange('saleType', 'auction')}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                          newProduct.saleType === 'auction' ? 'bg-amber-500 text-white' : 'bg-slate-200'
                        }`}>
                          <Gavel className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900">بيع بالمزاد</h4>
                          <p className="text-sm text-slate-600">بيع المنتج بأعلى سعر مزايدة</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* VIP Exclusive Features */}
                {userProfile.membership === 'vip' && (
                  <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-4">
                      <Crown className="w-6 h-6 text-purple-600" />
                      <h3 className="font-semibold text-slate-900">مزايا VIP الحصرية</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id="isExclusive"
                          checked={newProduct.isExclusive}
                          onChange={(e) => handleProductInputChange('isExclusive', e.target.checked)}
                          className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                        />
                        <label htmlFor="isExclusive" className="text-sm font-medium text-slate-700">
                          منتج حصري VIP
                        </label>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id="hasDiscount"
                          checked={newProduct.hasDiscount}
                          onChange={(e) => handleProductInputChange('hasDiscount', e.target.checked)}
                          className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                        />
                        <label htmlFor="hasDiscount" className="text-sm font-medium text-slate-700">
                          خصم حصري
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Product Images */}
                <div>
                  <label className="block text-sm font-semibold mb-4 text-slate-700">
                    صور المنتج *
                  </label>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-4">
                      {newProduct.images.map((image, index) => (
                        <div key={index} className="relative">
                          <img 
                            src={image} 
                            alt={`Product ${index + 1}`}
                            className="w-32 h-32 rounded-lg object-cover border-2 border-amber-200"
                          />
                          <button
                            type="button"
                            onClick={() => removeProductImage(index)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={triggerProductImagesInput}
                        className="w-32 h-32 border-2 border-dashed border-amber-300 rounded-lg flex flex-col items-center justify-center text-amber-600 hover:bg-amber-50 transition-colors"
                      >
                        <Image className="w-8 h-8 mb-2" />
                        <span className="text-sm">إضافة صورة</span>
                      </button>
                    </div>
                    <input
                      ref={productImagesRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleProductImagesUpload}
                      className="hidden"
                    />
                    <p className="text-xs text-slate-500">
                      يمكنك رفع حتى 10 صور. المسموح: JPEG, PNG - الحد الأقصى 5MB للصورة
                    </p>
                  </div>
                </div>

                {/* Product Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      عنوان المنتج *
                    </label>
                    <input
                      type="text"
                      value={newProduct.title}
                      onChange={(e) => handleProductInputChange('title', e.target.value)}
                      placeholder="مثال: سيارة تويوتا كامري 2020"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      السعر (ريال سعودي) *
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={newProduct.price || ''}
                        onChange={(e) => handleProductInputChange('price', Number(e.target.value))}
                        placeholder="0"
                        className="w-full px-4 py-3 pl-12 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                        required
                        min="0"
                      />
                      <DollarSign className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" />
                    </div>
                  </div>

                  {newProduct.hasDiscount && (
                    <>
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-slate-700">
                          السعر الأصلي
                        </label>
                        <input
                          type="number"
                          value={newProduct.originalPrice || ''}
                          onChange={(e) => handleProductInputChange('originalPrice', Number(e.target.value))}
                          placeholder="السعر قبل الخصم"
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-slate-700">
                          نسبة الخصم %
                        </label>
                        <input
                          type="number"
                          value={newProduct.discountPercentage || ''}
                          onChange={(e) => handleProductInputChange('discountPercentage', Number(e.target.value))}
                          placeholder="20"
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                          min="0"
                          max="100"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      الفئة *
                    </label>
                    <select
                      value={newProduct.category}
                      onChange={(e) => handleProductInputChange('category', e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                      required
                    >
                      <option value="">اختر الفئة</option>
                      <option value="العقارات">العقارات</option>
                      <option value="المركبات">المركبات</option>
                      <option value="الإلكترونيات">الإلكترونيات</option>
                      <option value="الموضة">الموضة</option>
                      <option value="المنزل">المنزل</option>
                      <option value="الرياضة">الرياضة</option>
                      <option value="أخرى">أخرى</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      الحالة *
                    </label>
                    <select
                      value={newProduct.condition}
                      onChange={(e) => handleProductInputChange('condition', e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                    >
                      <option value="new">جديد</option>
                      <option value="used">مستعمل</option>
                      <option value="refurbished">مجدّد</option>
                    </select>
                  </div>
                </div>

                {/* Auction Settings */}
                {newProduct.saleType === 'auction' && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-4">إعدادات المزاد</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-slate-700">
                          تاريخ انتهاء المزاد
                        </label>
                        <input
                          type="date"
                          value={newProduct.auctionEndDate}
                          onChange={(e) => handleProductInputChange('auctionEndDate', e.target.value)}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-slate-700">
                          السعر الابتدائي
                        </label>
                        <input
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => handleProductInputChange('price', Number(e.target.value))}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                          min="0"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Product Description */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700">
                    وصف المنتج *
                  </label>
                  <textarea
                    value={newProduct.description}
                    onChange={(e) => handleProductInputChange('description', e.target.value)}
                    placeholder="صف منتجك بالتفصيل... المميزات، العيوب، مدة الاستخدام، etc."
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                    required
                  />
                </div>

                {/* Location Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      المحافظة *
                    </label>
                    <select
                      value={newProduct.location.governorate}
                      onChange={(e) => handleLocationChange('governorate', e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                      required
                    >
                      <option value="">اختر المحافظة</option>
                      {Object.keys(YEMEN_GOVERNORATES).map(gov => (
                        <option key={gov} value={gov}>{gov}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      المديرية *
                    </label>
                    <select
                      value={newProduct.location.district}
                      onChange={(e) => handleLocationChange('district', e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                      required
                      disabled={!newProduct.location.governorate}
                    >
                      <option value="">اختر المديرية</option>
                      {newProduct.location.governorate && 
                        YEMEN_GOVERNORATES[newProduct.location.governorate as keyof typeof YEMEN_GOVERNORATES]?.map(district => (
                          <option key={district} value={district}>{district}</option>
                        ))
                      }
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      الموقع الدقيق *
                    </label>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={newProduct.location.exactLocation}
                        onChange={(e) => handleLocationChange('exactLocation', e.target.value)}
                        placeholder="مثال: مقابل الجامعة، بجانب المركز التجاري"
                        className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                        required
                      />
                      <Button
                        type="button"
                        onClick={getCurrentLocation}
                        variant="outline"
                        disabled={isLoading}
                        className="whitespace-nowrap"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                        ) : (
                          <MapPin className="w-4 h-4 ml-2" />
                        )}
                        تحديد الموقع
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Delivery Options */}
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-4">خيارات التسليم</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="canDeliver"
                        checked={newProduct.delivery.canDeliver}
                        onChange={(e) => handleDeliveryChange('canDeliver', e.target.checked)}
                        className="w-4 h-4 text-amber-700 rounded focus:ring-amber-700"
                      />
                      <label htmlFor="canDeliver" className="text-sm font-semibold text-slate-700">
                        يمكنني توصيل المنتج
                      </label>
                    </div>

                    {newProduct.delivery.canDeliver && (
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-slate-700">
                          المناطق التي يمكن التوصيل إليها
                        </label>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {newProduct.delivery.deliveryLocations.map(location => (
                            <span key={location} className="flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm">
                              {location}
                              <button
                                type="button"
                                onClick={() => removeDeliveryLocation(location)}
                                className="hover:text-amber-900"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <select
                            onChange={(e) => addDeliveryLocation(e.target.value)}
                            className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                          >
                            <option value="">اختر منطقة</option>
                            {Object.keys(YEMEN_GOVERNORATES).map(gov => (
                              <option key={gov} value={gov}>{gov}</option>
                            ))}
                          </select>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => addDeliveryLocation(newProduct.location.governorate)}
                          >
                            إضافة محافظتي
                          </Button>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="homeDelivery"
                        checked={newProduct.delivery.homeDelivery}
                        onChange={(e) => handleDeliveryChange('homeDelivery', e.target.checked)}
                        className="w-4 h-4 text-amber-700 rounded focus:ring-amber-700"
                      />
                      <label htmlFor="homeDelivery" className="text-sm font-semibold text-slate-700">
                        توصيل للمنزل (خدمة VIP)
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2 text-slate-700">
                        موقع الاستلام
                      </label>
                      <input
                        type="text"
                        value={newProduct.delivery.meetupLocation}
                        onChange={(e) => handleDeliveryChange('meetupLocation', e.target.value)}
                        placeholder="أين يمكن استلام المنتج؟"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="isReady"
                        checked={newProduct.delivery.isReady}
                        onChange={(e) => handleDeliveryChange('isReady', e.target.checked)}
                        className="w-4 h-4 text-amber-700 rounded focus:ring-amber-700"
                      />
                      <label htmlFor="isReady" className="text-sm font-semibold text-slate-700">
                        المنتج جاهز للتسليم فوراً
                      </label>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700">
                    الوسوم (اختياري)
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {newProduct.tags.map(tag => (
                      <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="hover:text-slate-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="أضف وسم (اضغط Enter)"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addTag((e.target as HTMLInputElement).value);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }}
                      className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        const input = document.querySelector('input[placeholder*="وسم"]') as HTMLInputElement;
                        if (input.value) {
                          addTag(input.value);
                          input.value = '';
                        }
                      }}
                    >
                      <Tag className="w-4 h-4 ml-2" />
                      إضافة
                    </Button>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-3 pt-6 border-t border-slate-200">
                  <Button 
                    type="submit"
                    className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-3 text-lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                        جاري النشر...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 ml-2" />
                        نشر المنتج
                      </>
                    )}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => {
                      setNewProduct({
                        title: "",
                        description: "",
                        price: 0,
                        category: "",
                        condition: "used",
                        images: [],
                        location: {
                          governorate: userProfile.governorate,
                          district: userProfile.district,
                          exactLocation: userProfile.exactLocation,
                        },
                        delivery: {
                          canDeliver: false,
                          deliveryLocations: [],
                          meetupLocation: "",
                          isReady: true,
                          homeDelivery: false
                        },
                        tags: [],
                        status: 'draft',
                        views: 0,
                        likes: 0,
                        createdAt: new Date().toISOString(),
                        saleType: 'direct',
                        isExclusive: false,
                        hasDiscount: false
                      });
                    }}
                  >
                    <X className="w-5 h-5 ml-2" />
                    مسح الكل
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Support Tab */}
          {activeTab === "support" && (
            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-slate-900">الدعم الفني والاستفسارات</h2>
                  <Button 
                    className="bg-amber-700 hover:bg-amber-800 text-white"
                    onClick={() => handleCreateSupportTicket("استفسار جديد", "medium")}
                  >
                    <Plus className="w-4 h-4 ml-2" />
                    تذكرة جديدة
                  </Button>
                </div>

                {/* Quick Support Options */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <Button variant="outline" className="h-20 flex-col">
                    <PhoneCall className="w-6 h-6 mb-2" />
                    <span>اتصال فوري</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <MessageCircle className="w-6 h-6 mb-2" />
                    <span>محادثة فورية</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Mail className="w-6 h-6 mb-2" />
                    <span>البريد الإلكتروني</span>
                  </Button>
                </div>

                {/* Support Tickets */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">تذاكر الدعم الخاصة بك</h3>
                  {supportTickets.map((ticket) => (
                    <div key={ticket.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${getStatusColor(ticket.status)}`}>
                            <MessageCircle className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-slate-900">{ticket.subject}</h4>
                            <div className="flex items-center gap-4 text-sm text-slate-600">
                              <span>أنشئت في: {ticket.createdAt}</span>
                              <span>آخر تحديث: {ticket.lastUpdate}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ticket.status)}`}>
                            {getStatusText(ticket.status)}
                          </span>
                          <p className="text-sm text-slate-500 mt-1">الأولوية: {ticket.priority}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 pt-3 border-t border-slate-200">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 ml-2" />
                          عرض التفاصيل
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageCircle className="w-4 h-4 ml-2" />
                          إضافة رد
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 ml-2" />
                          تحميل المحادثة
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* VIP Support Section */}
              {userProfile.membership === 'vip' && (
                <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                  <div className="flex items-center gap-3 mb-4">
                    <Crown className="w-6 h-6 text-purple-600" />
                    <h3 className="text-xl font-bold text-slate-900">دعم VIP المميز</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-3">مزايا دعم VIP</h4>
                      <ul className="space-y-2 text-slate-700">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>دعم فني 24/7</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>أولوية في الرد</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>مدير دعم مخصص</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>حلول مخصصة</span>
                        </li>
                      </ul>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">متاح الآن</div>
                      <p className="text-slate-600 mb-4">فريق الدعم جاهز لمساعدتك</p>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        <PhoneCall className="w-4 h-4 ml-2" />
                        اتصل بمدير الدعم
                      </Button>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* VIP Membership Tab */}
          {activeTab === "vip" && (
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">العضوية VIP</h2>
                    <p className="text-slate-600">استمتع بمزايا حصرية وتجربة تسوق فاخرة</p>
                  </div>
                  {userProfile.membership === 'vip' ? (
                    <div className="text-right">
                      <div className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-semibold">
                        عضو VIP نشط
                      </div>
                      <p className="text-sm text-slate-600 mt-1">تنتهي في {membership.expiryDate}</p>
                    </div>
                  ) : (
                    <Button 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                      onClick={handleUpgradeToVIP}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                      ) : (
                        <Crown className="w-4 h-4 ml-2" />
                      )}
                      ترقية إلى VIP
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Current Plan */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">خطتك الحالية</h3>
                    <div className={`p-6 rounded-lg border-2 ${
                      userProfile.membership === 'vip' 
                        ? 'border-purple-500 bg-white' 
                        : 'border-slate-300 bg-slate-50'
                    }`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-3 rounded-full ${
                          userProfile.membership === 'vip' 
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                            : 'bg-slate-300 text-slate-600'
                        }`}>
                          {userProfile.membership === 'vip' ? (
                            <Crown className="w-6 h-6" />
                          ) : (
                            <User className="w-6 h-6" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-lg text-slate-900">
                            {userProfile.membership === 'vip' ? 'العضوية VIP' : 'العضوية الأساسية'}
                          </h4>
                          <p className="text-slate-600">
                            {userProfile.membership === 'vip' ? '199 ر.س/سنوياً' : 'مجاناً'}
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {membership.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-center gap-2 text-slate-700">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* VIP Benefits Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">مزايا VIP الحصرية</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-white rounded-lg border border-slate-200">
                        <Gift className="w-8 h-8 text-purple-600 mb-2" />
                        <h4 className="font-semibold text-slate-900 mb-1">تخفيضات حصرية</h4>
                        <p className="text-sm text-slate-600">خصومات تصل إلى 50% على المنتجات المميزة</p>
                      </div>
                      <div className="p-4 bg-white rounded-lg border border-slate-200">
                        <DeliveryTruck className="w-8 h-8 text-purple-600 mb-2" />
                        <h4 className="font-semibold text-slate-900 mb-1">توصيل مجاني</h4>
                        <p className="text-sm text-slate-600">توصيل للمنزل مجاناً لجميع الطلبات</p>
                      </div>
                      <div className="p-4 bg-white rounded-lg border border-slate-200">
                        <Headphones className="w-8 h-8 text-purple-600 mb-2" />
                        <h4 className="font-semibold text-slate-900 mb-1">دعم متميز</h4>
                        <p className="text-sm text-slate-600">فريق دعم فني مخصص 24/7</p>
                      </div>
                      <div className="p-4 bg-white rounded-lg border border-slate-200">
                        <ZapIcon className="w-8 h-8 text-purple-600 mb-2" />
                        <h4 className="font-semibold text-slate-900 mb-1">أولوية الخدمة</h4>
                        <p className="text-sm text-slate-600">معالجة طلباتك بأولوية قصوى</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* VIP Exclusive Products */}
              {userProfile.membership === 'vip' && (
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">المنتجات الحصرية لـ VIP</h2>
                    <Button variant="outline">
                      <Eye className="w-4 h-4 ml-2" />
                      عرض الكل
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {userProducts.filter(p => p.isExclusive).map((product) => (
                      <div key={product.id} className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Crown className="w-4 h-4 text-purple-600" />
                          <span className="text-xs font-semibold text-purple-600">حصري VIP</span>
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-1">{product.title}</h3>
                        <p className="text-sm text-slate-600 mb-2">{product.description.substring(0, 60)}...</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-lg text-slate-900">{product.price.toLocaleString()} ر.س</span>
                          <Button size="sm">
                            <ShoppingBag className="w-3 h-3 ml-1" />
                            شراء
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="p-6 lg:col-span-1">
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    {userProfile.profileImage ? (
                      <img 
                        src={userProfile.profileImage} 
                        alt="Profile" 
                        className="w-32 h-32 rounded-full object-cover border-4 border-amber-200 mx-auto"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-amber-100 border-4 border-amber-200 flex items-center justify-center mx-auto">
                        <User className="w-12 h-12 text-amber-600" />
                      </div>
                    )}
                    <button
                      onClick={triggerFileInput}
                      className="absolute bottom-2 right-2 w-10 h-10 bg-amber-700 text-white rounded-full flex items-center justify-center hover:bg-amber-800 transition-colors"
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                  
                  <h2 className="text-xl font-bold text-slate-900 mb-2">{userProfile.name}</h2>
                  <p className="text-slate-600 mb-4">{userProfile.email}</p>
                  
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star}
                          className={`w-4 h-4 ${
                            star <= Math.floor(userProfile.rating) 
                              ? 'text-amber-500 fill-current' 
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-slate-600">({userProfile.rating})</span>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600 mb-6">
                    <div className="flex items-center justify-between">
                      <span>رقم العضوية:</span>
                      <span className="font-mono">{userProfile.id}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>تاريخ الانضمام:</span>
                      <span>{userProfile.joinDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>الحالة:</span>
                      <span className={`font-semibold ${
                        userProfile.membership === 'vip' ? 'text-purple-600' : 'text-green-600'
                      }`}>
                        {userProfile.membership === 'vip' ? 'عضو VIP' : 'نشط'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <h4 className="font-semibold text-slate-900 mb-2">معلومات الموقع</h4>
                    <div className="space-y-1 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        <span>{userProfile.governorate} - {userProfile.district}</span>
                      </div>
                      <p className="text-xs">{userProfile.exactLocation}</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 lg:col-span-2">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">الملف الشخصي</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      value={userProfile.name}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      البريد الإلكتروني *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={userProfile.email}
                        onChange={(e) => setUserProfile(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                      />
                      {userProfile.isEmailVerified && (
                        <CheckCircle className="absolute left-3 top-3.5 w-5 h-5 text-green-500" />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      رقم الهاتف *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        value={userProfile.phone}
                        onChange={(e) => setUserProfile(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                      />
                      {userProfile.isPhoneVerified ? (
                        <CheckCircle className="absolute left-3 top-3.5 w-5 h-5 text-green-500" />
                      ) : (
                        <Button variant="outline" size="sm" className="absolute left-3 top-2">
                          تحقق
                        </Button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      المحافظة *
                    </label>
                    <select
                      value={userProfile.governorate}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, governorate: e.target.value }))}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                    >
                      {Object.keys(YEMEN_GOVERNORATES).map(gov => (
                        <option key={gov} value={gov}>{gov}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      المديرية *
                    </label>
                    <select
                      value={userProfile.district}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, district: e.target.value }))}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                    >
                      {userProfile.governorate && 
                        YEMEN_GOVERNORATES[userProfile.governorate as keyof typeof YEMEN_GOVERNORATES]?.map(district => (
                          <option key={district} value={district}>{district}</option>
                        ))
                      }
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold mb-2 text-slate-700">
                      الموقع الدقيق *
                    </label>
                    <textarea
                      value={userProfile.exactLocation}
                      onChange={(e) => setUserProfile(prev => ({ ...prev, exactLocation: e.target.value }))}
                      placeholder="أدخل عنوانك التفصيلي"
                      rows={2}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button 
                    className="bg-amber-700 hover:bg-amber-800 text-white"
                    onClick={() => handleProfileUpdate(userProfile)}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                    ) : (
                      <CheckCircle className="w-4 h-4 ml-2" />
                    )}
                    حفظ التغييرات
                  </Button>
                  <Button variant="outline">
                    <Edit className="w-4 h-4 ml-2" />
                    تعديل كلمة المرور
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">إعدادات الأمان</h2>
              
              <div className="space-y-6">
                {/* Session Management */}
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2">إدارة الجلسات</h3>
                  <p className="text-sm text-blue-700 mb-3">
                    آخر نشاط: {new Date(lastActivity).toLocaleString('ar-SA')}
                  </p>
                  <Button variant="outline" size="sm" className="border-blue-300 text-blue-700">
                    تسجيل الخروج من جميع الأجهزة
                  </Button>
                </div>

                {/* Password Change */}
                <div className="p-4 bg-white rounded-lg border border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-4">تغيير كلمة المرور</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">كلمة المرور الحالية</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute left-3 top-3.5 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">كلمة المرور الجديدة</label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                      />
                    </div>
                  </div>
                  <Button className="bg-amber-700 hover:bg-amber-800 text-white mt-4">
                    تحديث كلمة المرور
                  </Button>
                </div>

                {/* Two-Factor Authentication */}
                <div className="p-4 bg-white rounded-lg border border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-2">المصادقة الثنائية</h3>
                  <p className="text-sm text-slate-600 mb-4">
                    قم بتمكين المصادقة الثنائية لحسابك لحماية إضافية
                  </p>
                  <Button variant="outline">
                    <Shield className="w-4 h-4 ml-2" />
                    تفعيل المصادقة الثنائية
                  </Button>
                </div>

                {/* Login Activity */}
                <div className="p-4 bg-white rounded-lg border border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-4">نشاط تسجيل الدخول</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <div>
                          <p className="font-medium">صنعاء، اليمن</p>
                          <p className="text-sm text-slate-600">Chrome على Windows</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-600">اليوم 10:30 ص</p>
                        <p className="text-xs text-green-600">النشاط الحالي</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
}