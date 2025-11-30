import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Newspaper, Calendar, User, Share2, ArrowLeft, Clock, 
  Eye, ThumbsUp, MessageCircle, Bookmark, Tag, 
  Facebook, Twitter, Instagram, Linkedin, Heart,
  TrendingUp, Crown, Sparkles
} from "lucide-react";
import { useState } from "react";

export default function NewsDetails() {
  const [route, params] = useRoute("/news/:id");
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Mock data - في التطبيق الحقيقي سيأتي من API
  const newsData = {
    id: params?.id || "1",
    title: "إطلاق المزادات الحية المباشرة على المنصة - ثورة جديدة في عالم التسوق",
    excerpt: "بعد أشهر من التطوير، نطلق رسمياً ميزة المزادات الحية المباشرة التي تتيح للمستخدمين المشاركة في المزادات بشكل تفاعلي وفوري",
    content: `
      <p class="mb-6 text-slate-700 leading-relaxed text-lg">
        نفخر بإطلاق المزادات الحية المباشرة التي ستغير مفهوم التسوق الإلكتروني. هذه الميزة تتيح تجربة تفاعلية حقيقية مع البائعين والمشترين في وقت واحد، مع خاصية الفيديو المباشر والدردشة التفاعلية.
      </p>

      <div class="bg-gradient-to-r from-amber-50 to-orange-50 border-r-4 border-amber-500 p-6 rounded-lg mb-8">
        <h3 class="text-xl font-bold text-amber-800 mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          لماذا تعتبر المزادات الحية نقلة نوعية؟
        </h3>
        <p class="text-amber-700 leading-relaxed">
          المزادات الحية تخلق تجربة تسوق ديناميكية تشبه المزادات التقليدية ولكن مع مزايا الرقمية. يمكنك التفاعل مع البائعين مباشرة ومشاهدة المنتجات بشكل حي.
        </p>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-6 text-slate-800 border-r-4 border-amber-500 pr-4">الميزات الجديدة</h2>
      
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-amber-700" />
          </div>
          <h3 class="font-bold text-slate-800 mb-2">بث مباشر عالي الجودة</h3>
          <p class="text-slate-600 text-sm">بث فيديو مباشر عالي الدقة مع إمكانية التفاعل الفوري</p>
        </div>
        
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <MessageCircle className="w-6 h-6 text-blue-700" />
          </div>
          <h3 class="font-bold text-slate-800 mb-2">دردشة تفاعلية</h3>
          <p class="text-slate-600 text-sm">تواصل مباشر مع البائعين والمشترين الآخرين</p>
        </div>
        
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-green-700" />
          </div>
          <h3 class="font-bold text-slate-800 mb-2">عدّاد تنازلي مباشر</h3>
          <p class="text-slate-600 text-sm">متابعة الوقت المتبقي للمزايدة بشكل مباشر</p>
        </div>
        
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <Crown className="w-6 h-6 text-purple-700" />
          </div>
          <h3 class="font-bold text-slate-800 mb-2">مزايدات فورية</h3>
          <p class="text-slate-600 text-sm">تقديم مزايدات فورية مع تحديث مباشر للأسعار</p>
        </div>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-6 text-slate-800 border-r-4 border-amber-500 pr-4">كيف تعمل المزادات الحية؟</h2>
      
      <div class="space-y-4 mb-8">
        <div class="flex gap-4 items-start">
          <div class="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">1</div>
          <div>
            <h3 class="font-bold text-slate-800 mb-2">انضم إلى البث المباشر</h3>
            <p class="text-slate-600">ادخل إلى غرفة المزاد في الوقت المحدد وشاهد البث المباشر للبائع</p>
          </div>
        </div>
        
        <div class="flex gap-4 items-start">
          <div class="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">2</div>
          <div>
            <h3 class="font-bold text-slate-800 mb-2">شارك في الدردشة</h3>
            <p class="text-slate-600">اطرح أسئلتك واستفساراتك مباشرة على البائع</p>
          </div>
        </div>
        
        <div class="flex gap-4 items-start">
          <div class="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">3</div>
          <div>
            <h3 class="font-bold text-slate-800 mb-2">قدّم مزايداتك</h3>
            <p class="text-slate-600">استخدم زر المزايدة لتقديم عرضك ومشاهدة المنافسة بشكل مباشر</p>
          </div>
        </div>
        
        <div class="flex gap-4 items-start">
          <div class="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">4</div>
          <div>
            <h3 class="font-bold text-slate-800 mb-2">احصل على المنتج</h3>
            <p class="text-slate-600">إذا كنت الفائز، سيتم التواصل معك لإتمام عملية الشراء</p>
          </div>
        </div>
      </div>

      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 mt-8">
        <h3 class="font-bold text-slate-800 mb-3">💡 نصيحة مهمة</h3>
        <p class="text-slate-600">
          ننصحك بتحديث الصفحة قبل بدء المزاد مباشرة، والتأكد من اتصال إنترنت مستقر لمشاهدة البث المباشر بدون انقطاع.
        </p>
      </div>
    `,
    date: "منذ 2 ساعة",
    publishDate: "2024-01-15",
    author: "فريق التطوير",
    authorAvatar: "/api/placeholder/40/40",
    views: 1245,
    likes: 89,
    comments: 23,
    readTime: "3 دقائق",
    category: "platform",
    tags: ["مزادات", "تطوير", "ميزات جديدة", "تفاعل"],
    featured: true,
    trending: true,
    exclusive: true,
    image: "/api/placeholder/800/400"
  };

  const relatedNews = [
    {
      id: 2,
      title: "10 نصائح ذهبية لزيادة مبيعاتك على المنصة بنسبة 300%",
      excerpt: "اكتشف الأسرار التي ستساعدك في مضاعفة مبيعاتك وتحقيق أرباح غير مسبوقة",
      date: "منذ يوم",
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      title: "قصة نجاح: بائع حقق مليون ريال خلال 6 أشهر على المنصة",
      excerpt: "تعرف على قصة البائع أحمد الذي استطاع تحويل متجره الصغير إلى عمل تجاري ناجح",
      date: "منذ يومين",
      image: "/api/placeholder/300/200"
    }
  ];

  const handleShare = (platform: string) => {
    // Implementation for sharing
    console.log('Share on:', platform);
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
          <span className="text-slate-400">/</span>
          <Link href="/news">
            <a className="hover:text-amber-700 transition-colors bg-white px-3 py-1.5 rounded-lg border border-slate-200">
              الأخبار
            </a>
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-900 font-medium bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200 max-w-64 truncate">
            {newsData.title}
          </span>
        </nav>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="overflow-hidden border border-amber-100 shadow-lg bg-white">
              {/* Header */}
              <div className="bg-gradient-to-br from-amber-500 to-amber-700 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    {newsData.featured && (
                      <Badge className="bg-red-500 hover:bg-red-600 text-white border-0">
                        مميز
                      </Badge>
                    )}
                    {newsData.trending && (
                      <Badge className="bg-green-500 hover:bg-green-600 text-white border-0">
                        رائج
                      </Badge>
                    )}
                    {newsData.exclusive && (
                      <Badge className="bg-purple-500 hover:bg-purple-600 text-white border-0">
                        حصري
                      </Badge>
                    )}
                  </div>

                  <h1 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                    {newsData.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-6 text-amber-100">
                    <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">{newsData.date}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
                      <User className="w-4 h-4" />
                      <span className="text-sm font-medium">{newsData.author}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">{newsData.readTime}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
                      <Eye className="w-4 h-4" />
                      <span className="text-sm font-medium">{newsData.views.toLocaleString()} مشاهدة</span>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-0">
                {/* Featured Image */}
                <div className="p-8 pb-0">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 h-96 rounded-2xl overflow-hidden flex items-center justify-center">
                    <img 
                      src={newsData.image} 
                      alt={newsData.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div 
                    className="prose prose-lg max-w-none mb-8"
                    dangerouslySetInnerHTML={{ __html: newsData.content }}
                  />

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {newsData.tags.map((tag, index) => (
                      <Badge 
                        key={index}
                        variant="outline" 
                        className="bg-slate-100 text-slate-700 hover:bg-amber-100 hover:text-amber-700 transition-colors"
                      >
                        <Tag className="w-3 h-3 ml-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-200">
                    <div className="flex gap-3 flex-1">
                      <button
                        onClick={() => setIsLiked(!isLiked)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          isLiked 
                            ? 'bg-red-50 text-red-700 border border-red-200' 
                            : 'bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-700'
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                        <span>{newsData.likes + (isLiked ? 1 : 0)}</span>
                      </button>
                      
                      <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-all">
                        <MessageCircle className="w-5 h-5" />
                        <span>{newsData.comments}</span>
                      </button>
                      
                      <button
                        onClick={() => setIsBookmarked(!isBookmarked)}
                        className={`p-2 rounded-lg transition-all ${
                          isBookmarked 
                            ? 'bg-amber-100 text-amber-700' 
                            : 'bg-slate-100 text-slate-600 hover:bg-amber-100 hover:text-amber-700'
                        }`}
                      >
                        <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        variant="outline" 
                        className="border-slate-300 hover:border-blue-300 hover:bg-blue-50"
                        onClick={() => handleShare('facebook')}
                      >
                        <Facebook className="w-4 h-4 ml-2" />
                        فيسبوك
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-slate-300 hover:border-sky-300 hover:bg-sky-50"
                        onClick={() => handleShare('twitter')}
                      >
                        <Twitter className="w-4 h-4 ml-2" />
                        تويتر
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-slate-300 hover:border-pink-300 hover:bg-pink-50"
                        onClick={() => handleShare('instagram')}
                      >
                        <Instagram className="w-4 h-4 ml-2" />
                        انستغرام
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related News */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">أخبار ذات صلة</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {relatedNews.map((news) => (
                  <Card key={news.id} className="overflow-hidden border border-slate-200 hover:shadow-lg transition-all group">
                    <CardContent className="p-0">
                      <div className="flex">
                        <div className="w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 flex-shrink-0">
                          <img 
                            src={news.image} 
                            alt={news.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4 flex-1">
                          <h3 className="font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-amber-700 transition-colors text-sm leading-tight">
                            {news.title}
                          </h3>
                          <p className="text-slate-600 text-xs mb-2 line-clamp-2">
                            {news.excerpt}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Calendar className="w-3 h-3" />
                            <span>{news.date}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Author Info */}
            <Card className="border border-amber-100 shadow-sm bg-white">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 text-slate-800">عن الكاتب</h3>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="w-12 h-12 border-2 border-amber-200">
                    <AvatarFallback className="bg-amber-100 text-amber-700 font-semibold">
                      {newsData.author.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-800">{newsData.author}</p>
                    <p className="text-sm text-slate-500">فريق التطوير</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  فريق التطوير المسؤول عن إضافة الميزات الجديدة وتحسين تجربة المستخدم على المنصة.
                </p>
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card className="border border-amber-100 shadow-sm bg-white">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-3 text-slate-800">النشرة الإخبارية</h3>
                <p className="text-slate-600 text-sm mb-4">
                  اشترك في نشرتنا الإخبارية لتكون أول من يعلم بأحدث الأخبار والتحديثات.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="بريدك الإلكتروني"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  />
                  <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                    اشترك الآن
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Back to News */}
            <Link href="/news">
              <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3">
                <ArrowLeft className="w-5 h-5 ml-2" />
                العودة إلى الأخبار
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}