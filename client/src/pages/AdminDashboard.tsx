import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  BarChart3, 
  Users, 
  ShoppingBag, 
  Gavel, 
  Plus, 
  LogOut, 
  Settings,
  Tag,
  Newspaper,
  UserCog,
  ClipboardList,
  Search,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  Upload,
  MoreHorizontal,
  ArrowLeft,
  Brain,
  Sparkles,
  MapPin,
  Package,
  Timer
} from "lucide-react";
import { useState } from "react";

// استيراد مكون إدارة المزادات
import AdminAuctions from "@/components/admin/AdminAuctions";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showAuctionsManagement, setShowAuctionsManagement] = useState(false);

  // بيانات تجريبية
  const mockProducts = [
    { id: 1, name: "ساعة رولكس", category: "ساعات", price: "5,000 ر.س", status: "نشط", stock: 15 },
    { id: 2, name: "هاتف آيفون", category: "إلكترونيات", price: "3,200 ر.س", status: "نشط", stock: 8 },
    { id: 3, name: "خاتم ذهب", category: "مجوهرات", price: "1,800 ر.س", status: "غير نشط", stock: 0 },
  ];

  const mockOffers = [
    { id: 1, title: "عرض نهاية الأسبوع", discount: "20%", status: "نشط", startDate: "2023-10-01", endDate: "2023-10-07" },
    { id: 2, title: "تخفيضات الصيف", discount: "15%", status: "منتهي", startDate: "2023-08-01", endDate: "2023-08-31" },
    { id: 3, title: "عرض العيد", discount: "25%", status: "مخطط", startDate: "2023-12-20", endDate: "2023-12-25" },
  ];

  const mockNews = [
    { id: 1, title: "إطلاق الموقع الجديد", status: "منشور", date: "2023-09-15", views: 1245 },
    { id: 2, title: "عروض خاصة للعملاء", status: "مسودة", date: "2023-09-20", views: 0 },
    { id: 3, title: "شراكة مع علامة تجارية جديدة", status: "منشور", date: "2023-09-10", views: 892 },
  ];

  const mockUsers = [
    { id: 1, name: "أحمد محمد", email: "ahmed@example.com", role: "مستخدم", status: "نشط", joinDate: "2023-01-15" },
    { id: 2, name: "فاطمة علي", email: "fatima@example.com", role: "مشرف", status: "نشط", joinDate: "2023-03-22" },
    { id: 3, name: "خالد سعد", email: "khaled@example.com", role: "مستخدم", status: "موقوف", joinDate: "2023-02-10" },
  ];

  const mockAdmins = [
    { id: 1, name: "محمد أحمد", email: "admin@example.com", role: "مدير عام", permissions: "كاملة", lastLogin: "2023-09-25" },
    { id: 2, name: "سارة خالد", email: "sara@example.com", role: "مشرف محتوى", permissions: "محدودة", lastLogin: "2023-09-24" },
  ];

  const mockOrders = [
    { id: 1, customer: "علي محمد", amount: "1,500 ر.س", status: "مكتمل", date: "2023-09-25" },
    { id: 2, customer: "نورة أحمد", amount: "2,300 ر.س", status: "قيد المعالجة", date: "2023-09-24" },
    { id: 3, customer: "ياسر خالد", amount: "800 ر.س", status: "ملغي", date: "2023-09-23" },
  ];

  // بيانات المزادات للإحصائيات
  const mockAuctions = [
    { id: 1, title: "آيفون 15 برو ماكس", bids: 24, price: "5,200 ر.ي", time: "02:45:30", status: "نشط", participants: 18 },
    { id: 2, title: "ساعة رولكس ديتجاست", bids: 12, price: "32,000 ر.ي", time: "1 يوم", status: "نشط", participants: 8 },
    { id: 3, title: "لابتوب ديل اكس بي اس", bids: 15, price: "2,800 ر.ي", time: "4 ساعات", status: "متوقف", participants: 12 },
  ];

  // إذا كان عرض إدارة المزادات مفعل، اعرض واجهة الإدارة الكاملة
  if (showAuctionsManagement) {
    return (
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white shadow-sm border-b border-slate-200 py-4">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setShowAuctionsManagement(false)}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                العودة للوحة التحكم
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">إدارة المزادات المتقدمة</h1>
                <p className="text-slate-600 mt-1">إدارة كاملة لجميع المزادات والتحكم في الذكاء الاصطناعي</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold">مدير النظام</p>
                <p className="text-sm text-slate-600">آخر دخول: اليوم 10:30 ص</p>
              </div>
              <Button variant="outline" size="sm" className="text-red-600">
                <LogOut className="w-4 h-4 ml-2" />
                خروج
              </Button>
            </div>
          </div>
        </header>
        <AdminAuctions />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm border-b border-slate-200 py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">لوحة تحكم الإدارة</h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold">مدير النظام</p>
              <p className="text-sm text-slate-600">آخر دخول: اليوم 10:30 ص</p>
            </div>
            <Button variant="outline" size="sm" className="text-red-600">
              <LogOut className="w-4 h-4 ml-2" />
              خروج
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* بطاقات الإحصائيات */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">المستخدمين</p>
            <p className="text-3xl font-bold">1,234</p>
            <p className="text-xs text-green-600 mt-1">↑ 12% عن الشهر الماضي</p>
          </Card>
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <ShoppingBag className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">المنتجات</p>
            <p className="text-3xl font-bold">567</p>
            <p className="text-xs text-green-600 mt-1">↑ 8% عن الشهر الماضي</p>
          </Card>
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <Gavel className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">المزادات النشطة</p>
            <p className="text-3xl font-bold">89</p>
            <p className="text-xs text-green-600 mt-1">↑ 15% عن الشهر الماضي</p>
          </Card>
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">الإيرادات</p>
            <p className="text-3xl font-bold">50K</p>
            <p className="text-xs text-green-600 mt-1">↑ 22% عن الشهر الماضي</p>
          </Card>
        </div>

        {/* التبويبات */}
        <div className="flex gap-4 mb-8 border-b border-slate-200 overflow-x-auto">
          {[
            { id: "overview", label: "نظرة عامة", icon: BarChart3 },
            { id: "products", label: "المنتجات", icon: ShoppingBag },
            { id: "offers", label: "العروض", icon: Tag },
            { id: "news", label: "الأخبار", icon: Newspaper },
            { id: "auctions", label: "المزادات", icon: Gavel },
            { id: "users", label: "المستخدمين", icon: Users },
            { id: "admins", label: "المشرفين", icon: UserCog },
            { id: "orders", label: "الطلبات", icon: ClipboardList },
            { id: "settings", label: "الإعدادات", icon: Settings },
          ].map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-amber-700 text-amber-700 bg-amber-50 rounded-t-lg"
                    : "border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-t-lg"
                }`}
              >
                <IconComponent className="w-4 h-4 ml-2" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* محتوى التبويبات */}
        
        {/* نظرة عامة */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">آخر الطلبات</h2>
                <div className="space-y-3">
                  {mockOrders.slice(0, 5).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">
                      <div>
                        <p className="font-semibold">الطلب #{order.id}</p>
                        <p className="text-sm text-slate-600">{order.customer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{order.amount}</p>
                        <p className={`text-xs ${
                          order.status === "مكتمل" ? "text-green-600" : 
                          order.status === "قيد المعالجة" ? "text-amber-600" : 
                          "text-red-600"
                        }`}>
                          {order.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  عرض جميع الطلبات
                </Button>
              </Card>
              
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">النشاط الحديث</h2>
                <div className="space-y-4">
                  {[
                    { action: "تم إضافة منتج جديد", user: "مدير النظام", time: "منذ 5 دقائق", type: "product" },
                    { action: "تم تعديل مستخدم", user: "مشرف المحتوى", time: "منذ ساعة", type: "user" },
                    { action: "تم نشر خبر جديد", user: "مدير النظام", time: "منذ 3 ساعات", type: "news" },
                    { action: "تم إكمال طلب", user: "النظام", time: "منذ 5 ساعات", type: "order" },
                    { action: "تم إضافة مزاد جديد", user: "مدير النظام", time: "منذ 6 ساعات", type: "auction" },
                  ].map((activity, i) => (
                    <div key={i} className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === 'product' ? 'bg-green-500' :
                        activity.type === 'user' ? 'bg-blue-500' :
                        activity.type === 'news' ? 'bg-purple-500' :
                        activity.type === 'order' ? 'bg-amber-500' :
                        'bg-red-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-slate-600">{activity.user} • {activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">إحصائيات المبيعات</h2>
              <div className="h-64 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-500 text-lg">رسم بياني للإحصائيات سيظهر هنا</p>
                  <p className="text-slate-400 text-sm mt-2">بيانات المبيعات والإيرادات خلال الشهر</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* إدارة المنتجات */}
        {activeTab === "products" && (
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold">إدارة المنتجات</h2>
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="بحث في المنتجات..." 
                    className="pl-4 pr-10 py-2 border border-slate-300 rounded-lg w-full md:w-64 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
                <Button variant="outline" className="flex items-center gap-2 border-slate-300 hover:border-amber-300">
                  <Filter className="w-4 h-4" />
                  تصفية
                </Button>
                <Button className="bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-2 shadow-lg shadow-amber-200">
                  <Plus className="w-4 h-4" />
                  إضافة منتج
                </Button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-right font-semibold">#</th>
                    <th className="p-3 text-right font-semibold">اسم المنتج</th>
                    <th className="p-3 text-right font-semibold">الفئة</th>
                    <th className="p-3 text-right font-semibold">السعر</th>
                    <th className="p-3 text-right font-semibold">المخزون</th>
                    <th className="p-3 text-right font-semibold">الحالة</th>
                    <th className="p-3 text-right font-semibold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {mockProducts.map((product) => (
                    <tr key={product.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <td className="p-3">{product.id}</td>
                      <td className="p-3 font-medium">{product.name}</td>
                      <td className="p-3">
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {product.category}
                        </Badge>
                      </td>
                      <td className="p-3 font-bold text-green-600">{product.price}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          product.stock > 10 ? "bg-green-100 text-green-800" : 
                          product.stock > 0 ? "bg-amber-100 text-amber-800" : 
                          "bg-red-100 text-red-800"
                        }`}>
                          {product.stock} قطعة
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          product.status === "نشط" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}>
                          {product.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="h-8 border-slate-300 hover:border-blue-300">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="h-8 border-slate-300 hover:border-amber-300">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="h-8 text-red-600 border-slate-300 hover:border-red-300">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="flex items-center justify-between mt-6">
              <p className="text-slate-600">عرض 1-3 من 3 منتجات</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="border-slate-300">السابق</Button>
                <Button variant="outline" size="sm" className="border-slate-300">التالي</Button>
              </div>
            </div>
          </Card>
        )}

        {/* إدارة العروض */}
        {activeTab === "offers" && (
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold">إدارة العروض</h2>
              <div className="flex flex-col md:flex-row gap-3">
                <Button variant="outline" className="flex items-center gap-2 border-slate-300 hover:border-amber-300">
                  <Download className="w-4 h-4" />
                  تصدير
                </Button>
                <Button className="bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-2 shadow-lg shadow-amber-200">
                  <Plus className="w-4 h-4" />
                  إضافة عرض
                </Button>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockOffers.map((offer) => (
                <Card key={offer.id} className="p-4 border-2 border-slate-100 hover:border-amber-200 transition-all hover:shadow-lg">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg">{offer.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      offer.status === "نشط" ? "bg-green-100 text-green-800" : 
                      offer.status === "منتهي" ? "bg-red-100 text-red-800" : 
                      "bg-blue-100 text-blue-800"
                    }`}>
                      {offer.status}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-600">الخصم:</span>
                      <span className="font-bold text-green-600">{offer.discount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">يبدأ:</span>
                      <span>{offer.startDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">ينتهي:</span>
                      <span>{offer.endDate}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 border-slate-300 hover:border-amber-300">
                      <Edit className="w-3 h-3 ml-1" />
                      تعديل
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-600 border-slate-300 hover:border-red-300">
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        )}

        {/* إدارة الأخبار */}
        {activeTab === "news" && (
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold">إدارة الأخبار</h2>
              <div className="flex flex-col md:flex-row gap-3">
                <Button variant="outline" className="flex items-center gap-2 border-slate-300 hover:border-amber-300">
                  <Filter className="w-4 h-4" />
                  تصفية
                </Button>
                <Button className="bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-2 shadow-lg shadow-amber-200">
                  <Plus className="w-4 h-4" />
                  إضافة خبر
                </Button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-right font-semibold">#</th>
                    <th className="p-3 text-right font-semibold">عنوان الخبر</th>
                    <th className="p-3 text-right font-semibold">الحالة</th>
                    <th className="p-3 text-right font-semibold">تاريخ النشر</th>
                    <th className="p-3 text-right font-semibold">المشاهدات</th>
                    <th className="p-3 text-right font-semibold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {mockNews.map((news) => (
                    <tr key={news.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <td className="p-3">{news.id}</td>
                      <td className="p-3 font-medium">{news.title}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          news.status === "منشور" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"
                        }`}>
                          {news.status}
                        </span>
                      </td>
                      <td className="p-3">{news.date}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3 text-slate-400" />
                          <span>{news.views.toLocaleString()}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="h-8 border-slate-300 hover:border-blue-300">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="h-8 border-slate-300 hover:border-amber-300">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="h-8 text-red-600 border-slate-300 hover:border-red-300">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* إدارة المزادات - النسخة المعدلة */}
        {activeTab === "auctions" && (
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold">إدارة المزادات</h2>
              <div className="flex flex-col md:flex-row gap-3">
                <Button variant="outline" className="flex items-center gap-2 border-slate-300 hover:border-amber-300">
                  <Filter className="w-4 h-4" />
                  تصفية
                </Button>
                <Button 
                  className="bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-2 shadow-lg shadow-amber-200"
                  onClick={() => setShowAuctionsManagement(true)}
                >
                  <Settings className="w-4 h-4" />
                  الإدارة المتقدمة للمزادات
                </Button>
              </div>
            </div>

            {/* نظرة سريعة على المزادات */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <Card className="p-4 bg-gradient-to-br from-amber-50 to-orange-100 border-amber-200 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-amber-700">المزادات النشطة</p>
                    <p className="text-2xl font-bold text-amber-800">24</p>
                  </div>
                  <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                    <Gavel className="w-6 h-6 text-white" />
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-700">المزايدات اليوم</p>
                    <p className="text-2xl font-bold text-green-800">156</p>
                  </div>
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-blue-50 to-cyan-100 border-blue-200 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-700">إجمالي الإيرادات</p>
                    <p className="text-2xl font-bold text-blue-800">125K</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-purple-50 to-violet-100 border-purple-200 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-purple-700">المشاركون النشطون</p>
                    <p className="text-2xl font-bold text-purple-800">89</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                </div>
              </Card>
            </div>

            {/* قائمة المزادات الحديثة */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">أحدث المزادات</h3>
              <div className="space-y-3">
                {mockAuctions.map((auction) => (
                  <div key={auction.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        auction.status === "نشط" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                      }`}>
                        <Gavel className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{auction.title}</p>
                        <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {auction.bids} مزايدة
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {auction.participants} مشارك
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-amber-700">{auction.price}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          auction.status === "نشط" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}>
                          {auction.status}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Timer className="w-3 h-3" />
                          {auction.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* بطاقة الإدارة المتقدمة */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-100 p-6 rounded-lg border border-amber-200 hover:shadow-lg transition-all">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-amber-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-amber-800 mb-2">نظام الإدارة المتقدمة للمزادات</h3>
                  <p className="text-amber-700 mb-4">
                    نظام متكامل يشمل إدارة المزادات، التحكم في الذكاء الاصطناعي، إضافة التصنيفات والمحافظات، 
                    وإدارة الفلاتر والوسائط المتعددة مع تحليل الربحية المتقدم.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-4">
                    <Badge className="bg-amber-500 text-white">الذكاء الاصطناعي</Badge>
                    <Badge className="bg-blue-500 text-white">فلاتر متقدمة</Badge>
                    <Badge className="bg-green-500 text-white">تحليل الربحية</Badge>
                    <Badge className="bg-purple-500 text-white">وسائط متعددة</Badge>
                  </div>
                  <Button 
                    onClick={() => setShowAuctionsManagement(true)}
                    className="bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-200"
                  >
                    <Settings className="w-4 h-4 ml-2" />
                    الدخول إلى الإدارة المتقدمة
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* إدارة المستخدمين */}
        {activeTab === "users" && (
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold">إدارة المستخدمين</h2>
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="بحث في المستخدمين..." 
                    className="pl-4 pr-10 py-2 border border-slate-300 rounded-lg w-full md:w-64 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
                <Button variant="outline" className="flex items-center gap-2 border-slate-300 hover:border-amber-300">
                  <Filter className="w-4 h-4" />
                  تصفية
                </Button>
                <Button className="bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-2 shadow-lg shadow-amber-200">
                  <Plus className="w-4 h-4" />
                  إضافة مستخدم
                </Button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-right font-semibold">#</th>
                    <th className="p-3 text-right font-semibold">الاسم</th>
                    <th className="p-3 text-right font-semibold">البريد الإلكتروني</th>
                    <th className="p-3 text-right font-semibold">الدور</th>
                    <th className="p-3 text-right font-semibold">الحالة</th>
                    <th className="p-3 text-right font-semibold">تاريخ الانضمام</th>
                    <th className="p-3 text-right font-semibold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((user) => (
                    <tr key={user.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <td className="p-3">{user.id}</td>
                      <td className="p-3 font-medium">{user.name}</td>
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">
                        <Badge variant="outline" className={
                          user.role === "مشرف" ? "bg-purple-50 text-purple-700 border-purple-200" :
                          "bg-blue-50 text-blue-700 border-blue-200"
                        }>
                          {user.role}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          user.status === "نشط" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="p-3">{user.joinDate}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="h-8 border-slate-300 hover:border-blue-300">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="h-8 border-slate-300 hover:border-amber-300">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="h-8 text-red-600 border-slate-300 hover:border-red-300">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* إدارة المشرفين */}
        {activeTab === "admins" && (
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold">إدارة المشرفين</h2>
              <div className="flex flex-col md:flex-row gap-3">
                <Button className="bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-2 shadow-lg shadow-amber-200">
                  <Plus className="w-4 h-4" />
                  إضافة مشرف
                </Button>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {mockAdmins.map((admin) => (
                <Card key={admin.id} className="p-5 border-2 border-slate-100 hover:border-amber-200 transition-all hover:shadow-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{admin.name}</h3>
                      <p className="text-slate-600">{admin.email}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      admin.role === "مدير عام" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                    }`}>
                      {admin.role}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-600">الصلاحيات:</span>
                      <span className="font-medium">{admin.permissions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">آخر دخول:</span>
                      <span className="font-medium">{admin.lastLogin}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 border-slate-300 hover:border-amber-300">
                      <Edit className="w-3 h-3 ml-1" />
                      تعديل
                    </Button>
                    {admin.role !== "مدير عام" && (
                      <Button variant="outline" size="sm" className="text-red-600 border-slate-300 hover:border-red-300">
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        )}

        {/* إدارة الطلبات */}
        {activeTab === "orders" && (
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold">إدارة الطلبات</h2>
              <div className="flex flex-col md:flex-row gap-3">
                <Button variant="outline" className="flex items-center gap-2 border-slate-300 hover:border-amber-300">
                  <Download className="w-4 h-4" />
                  تصدير
                </Button>
                <Button variant="outline" className="flex items-center gap-2 border-slate-300 hover:border-amber-300">
                  <Filter className="w-4 h-4" />
                  تصفية
                </Button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="p-3 text-right font-semibold">#</th>
                    <th className="p-3 text-right font-semibold">العميل</th>
                    <th className="p-3 text-right font-semibold">المبلغ</th>
                    <th className="p-3 text-right font-semibold">الحالة</th>
                    <th className="p-3 text-right font-semibold">التاريخ</th>
                    <th className="p-3 text-right font-semibold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {mockOrders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                      <td className="p-3">{order.id}</td>
                      <td className="p-3 font-medium">{order.customer}</td>
                      <td className="p-3 font-bold text-green-600">{order.amount}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          order.status === "مكتمل" ? "bg-green-100 text-green-800" : 
                          order.status === "قيد المعالجة" ? "bg-amber-100 text-amber-800" : 
                          "bg-red-100 text-red-800"
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-3">{order.date}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="h-8 border-slate-300 hover:border-blue-300">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="h-8 border-slate-300 hover:border-amber-300">
                            <Edit className="w-3 h-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* الإعدادات */}
        {activeTab === "settings" && (
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">إعدادات الموقع</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold border-b pb-2">الإعدادات العامة</h3>
                <div>
                  <label className="block text-sm font-semibold mb-2">اسم الموقع</label>
                  <input
                    type="text"
                    defaultValue="الحراج الملكي"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">وصف الموقع</label>
                  <textarea
                    rows={3}
                    defaultValue="أفضل منصة للمزادات والمنتجات الفاخرة"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">البريد الإلكتروني للتواصل</label>
                  <input
                    type="email"
                    defaultValue="info@example.com"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-xl font-semibold border-b pb-2">إعدادات إضافية</h3>
                <div>
                  <label className="block text-sm font-semibold mb-2">العملة الافتراضية</label>
                  <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
                    <option>ريال سعودي (ر.س)</option>
                    <option>دولار أمريكي ($)</option>
                    <option>يورو (€)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">اللغة الافتراضية</label>
                  <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
                    <option>العربية</option>
                    <option>English</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <input type="checkbox" id="maintenance" className="w-4 h-4 text-amber-600 focus:ring-amber-500" />
                  <label htmlFor="maintenance" className="text-sm font-semibold">وضع الصيانة</label>
                </div>
                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <input type="checkbox" id="notifications" className="w-4 h-4 text-amber-600 focus:ring-amber-500" defaultChecked />
                  <label htmlFor="notifications" className="text-sm font-semibold">تفعيل الإشعارات</label>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-200">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-200">
                حفظ الإعدادات
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}