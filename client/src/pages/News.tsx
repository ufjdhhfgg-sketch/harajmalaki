import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Newspaper, Search, Calendar, User, Eye, Share2,
  Play, Image, Video, MessageCircle, ThumbsUp, Bookmark,
  TrendingUp, Clock, Tag, ArrowLeft, ArrowRight,
  Facebook, Twitter, Instagram, Youtube, Star,
  Filter, X, ChevronDown,
  Rocket, Trophy, Lightbulb, Gift, CalendarDays,
  Laptop, Briefcase, Zap, Users, MapPin
} from "lucide-react";
import { useState, useEffect } from "react";

export default function News() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [bookmarked, setBookmarked] = useState<number[]>([]);
  const [liked, setLiked] = useState<number[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const itemsPerPage = 6;

  const categories = [
    { id: "all", name: "جميع الأخبار", count: 48, icon: Newspaper },
    { id: "platform", name: "أخبار المنصة", count: 12, icon: Rocket },
    { id: "success", name: "قصص نجاح", count: 8, icon: Trophy },
    { id: "tips", name: "نصائح وإرشادات", count: 15, icon: Lightbulb },
    { id: "offers", name: "عروض حصرية", count: 7, icon: Gift },
    { id: "events", name: "فعاليات", count: 6, icon: CalendarDays },
    { id: "technology", name: "التقنية", count: 9, icon: Laptop },
    { id: "business", name: "أعمال", count: 11, icon: Briefcase },
  ];

  const tags = [
    { id: "all", name: "جميع الوسوم" },
    { id: "مزادات", name: "مزادات" },
    { id: "تطوير", name: "تطوير" },
    { id: "تسويق", name: "تسويق" },
    { id: "نجاح", name: "نجاح" },
    { id: "ربح", name: "ربح" },
    { id: "عروض", name: "عروض" },
    { id: "تدريب", name: "تدريب" },
  ];

  const sortOptions = [
    { id: "newest", name: "الأحدث أولاً" },
    { id: "oldest", name: "الأقدم أولاً" },
    { id: "popular", name: "الأكثر مشاهدة" },
    { id: "trending", name: "الأكثر تفاعلاً" },
    { id: "featured", name: "المميز أولاً" },
  ];

  const news = [
    { 
      id: 1, 
      title: "إطلاق المزادات الحية المباشرة على المنصة - ثورة جديدة في عالم التسوق", 
      excerpt: "بعد أشهر من التطوير، نطلق رسمياً ميزة المزادات الحية المباشرة التي تتيح للمستخدمين المشاركة في المزادات بشكل تفاعلي وفوري مع تجربة مستخدم محسنة.",
      content: "نفخر بإطلاق المزادات الحية المباشرة التي ستغير مفهوم التسوق الإلكتروني. هذه الميزة تتيح تجربة تفاعلية حقيقية مع البائعين والمشترين في وقت واحد، مع خاصية الفيديو المباشر والدردشة التفاعلية.",
      date: "منذ 2 ساعة", 
      publishDate: "2024-01-15",
      category: "platform",
      author: "فريق التطوير",
      authorAvatar: "/api/placeholder/40/40",
      views: 1245,
      likes: 89,
      comments: 23,
      readTime: "3 دقائق",
      media: {
        type: "video",
        url: "/api/placeholder/800/450",
        thumbnail: "/api/placeholder/800/450",
        images: ["/api/placeholder/800/450"],
        duration: "2:30"
      },
      tags: ["مزادات", "تطوير", "ميزات جديدة", "تفاعل"],
      featured: true,
      trending: true,
      exclusive: true
    },
    { 
      id: 2, 
      title: "قصة نجاح: بائع حقق مليون ريال خلال 6 أشهر على المنصة", 
      excerpt: "تعرف على قصة البائع أحمد الذي استطاع تحويل متجره الصغير إلى عمل تجاري ناجح من خلال منصتنا، بدأ برأس مال صغير وانتهى بمبيعات ضخمة.",
      content: "من متجر صغير إلى عمل تجاري يدر ملايين الريالات، هذه قصة نجاح ملهمة لشاب سعودي استثمر في المنصة بشكل صحيح واستخدم أدوات التسويق المتاحة بذكاء.",
      date: "منذ 5 ساعات", 
      publishDate: "2024-01-15",
      category: "success",
      author: "قسم التسويق",
      authorAvatar: "/api/placeholder/40/40",
      views: 892,
      likes: 67,
      comments: 15,
      readTime: "5 دقائق",
      media: {
        type: "images",
        images: [
          "/api/placeholder/800/450", 
          "/api/placeholder/800/450", 
          "/api/placeholder/800/450",
          "/api/placeholder/800/450"
        ]
      },
      tags: ["نجاح", "تجارة", "ربح", "قصص ملهمة"],
      featured: true,
      trending: false,
      exclusive: false
    },
    { 
      id: 3, 
      title: "10 نصائح ذهبية لزيادة مبيعاتك على المنصة بنسبة 300%", 
      excerpt: "اكتشف الأسرار التي ستساعدك في مضاعفة مبيعاتك وتحقيق أرباح غير مسبوقة من خلال منصتنا. نصائح عملية من خبراء التسويق.",
      content: "من تحسين الصور إلى كتابة أوصاف جذابة، هذه النصائح ستغير طريقة عملك على المنصة بشكل كامل. تعلم كيفية استخدام التحليلات وفهم سلوك العملاء.",
      date: "منذ يوم", 
      publishDate: "2024-01-14",
      category: "tips",
      author: "خبير التسويق",
      authorAvatar: "/api/placeholder/40/40",
      views: 1567,
      likes: 124,
      comments: 42,
      readTime: "7 دقائق",
      media: {
        type: "both",
        url: "/api/placeholder/800/450",
        thumbnail: "/api/placeholder/800/450",
        images: [
          "/api/placeholder/800/450", 
          "/api/placeholder/800/450"
        ],
        duration: "4:15"
      },
      tags: ["نصائح", "تسويق", "مبيعات", "استراتيجيات"],
      featured: false,
      trending: true,
      exclusive: false
    },
    { 
      id: 4, 
      title: "عروض اليوم الوطني: خصومات تصل إلى 70% على آلاف المنتجات", 
      excerpt: "احتفالاً باليوم الوطني، نقدم لكم عروضاً حصرية وتخفيضات مذهلة على مجموعة واسعة من المنتجات. عروض محدودة بكميات محدودة.",
      content: "انضم إلى احتفالاتنا باليوم الوطني واستفد من العروض الحصرية التي نقدمها لمدة محدودة فقط. تشمل العروض إلكترونيات، ملابس، أثاث وغيرها.",
      date: "منذ يومين", 
      publishDate: "2024-01-13",
      category: "offers",
      author: "فريق العروض",
      authorAvatar: "/api/placeholder/40/40",
      views: 2341,
      likes: 178,
      comments: 56,
      readTime: "2 دقائق",
      media: {
        type: "images",
        images: [
          "/api/placeholder/800/450",
          "/api/placeholder/800/450"
        ]
      },
      tags: ["عروض", "وطنية", "خصومات", "محدودة"],
      featured: false,
      trending: true,
      exclusive: true
    },
    { 
      id: 5, 
      title: "ورشة عمل مجانية: كيفية بناء متجر إلكتروني ناجح من الصفر", 
      excerpt: "انضم إلى ورشتنا العملية المجانية وتعلم أسس بناء متجر إلكتروني ناجح يدر عليك دخلاً مستمراً. شهادة معتمدة في نهاية الورشة.",
      content: "من التخطيط إلى التنفيذ، هذه الورشة ستأخذك في رحلة شاملة لبناء متجرك الإلكتروني الأول. ستتعلم كيفية اختيار المنتجات والتسعير والتسويق.",
      date: "منذ 3 أيام", 
      publishDate: "2024-01-12",
      category: "events",
      author: "قسم التدريب",
      authorAvatar: "/api/placeholder/40/40",
      views: 678,
      likes: 45,
      comments: 18,
      readTime: "4 دقائق",
      media: {
        type: "video",
        url: "/api/placeholder/800/450",
        thumbnail: "/api/placeholder/800/450",
        images: ["/api/placeholder/800/450"],
        duration: "8:30"
      },
      tags: ["تدريب", "متجر", "مجاني", "شهادة"],
      featured: true,
      trending: false,
      exclusive: false
    },
    { 
      id: 6, 
      title: "التحديث الجديد: تحسينات كبيرة في تجربة المستخدم وسرعة المنصة", 
      excerpt: "نفخر بإطلاق التحديث الأكبر هذا العام الذي يجلب عشرات التحسينات في السرعة والأداء والتجربة. شاهد الفيديو للتعرف على الميزات الجديدة.",
      content: "استمعنا لملاحظاتكم وقمنا بتنفيذ عشرات التحسينات التي تجعل تجربتكم على المنصة أفضل من أي وقت مضى. تحسينات في سرعة التحميل وتصميم أكثر سلاسة.",
      date: "منذ 4 أيام", 
      publishDate: "2024-01-11",
      category: "platform",
      author: "فريق التطوير",
      authorAvatar: "/api/placeholder/40/40",
      views: 1890,
      likes: 112,
      comments: 34,
      readTime: "6 دقائق",
      media: {
        type: "images",
        images: [
          "/api/placeholder/800/450", 
          "/api/placeholder/800/450",
          "/api/placeholder/800/450"
        ]
      },
      tags: ["تحديث", "تحسين", "أداء", "تجربة مستخدم"],
      featured: false,
      trending: false,
      exclusive: false
    },
    { 
      id: 7, 
      title: "دليل شامل: كيفية التصوير الاحترافي للمنتجات باستخدام الهاتف", 
      excerpt: "تعلم أسرار التصوير الاحترافي للمنتجات باستخدام هاتفك الذكي فقط. نصائح عملية من مصورين محترفين لتحسين جودة صور منتجاتك.",
      content: "لا تحتاج إلى كاميرات باهظة الثمن لالتقاط صور احترافية لمنتجاتك. في هذا الدليل الشامل، سنعلمك كيفية استخدام إعدادات الهاتف والإضاءة الطبيعية.",
      date: "منذ 5 أيام", 
      publishDate: "2024-01-10",
      category: "tips",
      author: "مصور محترف",
      authorAvatar: "/api/placeholder/40/40",
      views: 1456,
      likes: 98,
      comments: 29,
      readTime: "8 دقائق",
      media: {
        type: "both",
        url: "/api/placeholder/800/450",
        thumbnail: "/api/placeholder/800/450",
        images: [
          "/api/placeholder/800/450",
          "/api/placeholder/800/450"
        ],
        duration: "6:45"
      },
      tags: ["تصوير", "نصائح", "جودة", "هاتف"],
      featured: true,
      trending: true,
      exclusive: false
    },
    { 
      id: 8, 
      title: "شراكة استراتيجية مع كبرى شركات الشحن في المملكة", 
      excerpt: "نعلن عن شراكة استراتيجية مع أكبر شركات الشحن في المملكة لتقديم أسعار شحن تنافسية وخدمة توصيل أسرع لجميع عملائنا.",
      content: "بموجب هذه الشراكة، سيحصل جميع بائعي ومشتري المنصة على خصومات حصرية على خدمات الشحن مع تتبع فوري للشحنات وتوصيل أسرع.",
      date: "منذ أسبوع", 
      publishDate: "2024-01-08",
      category: "business",
      author: "إدارة الشركة",
      authorAvatar: "/api/placeholder/40/40",
      views: 1123,
      likes: 76,
      comments: 21,
      readTime: "3 دقائق",
      media: {
        type: "images",
        images: ["/api/placeholder/800/450"]
      },
      tags: ["شراكة", "شحن", "توصيل", "خدمات"],
      featured: false,
      trending: true,
      exclusive: true
    },
  ];

  const filteredNews = news.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      q === "" ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q) ||
      item.tags.some(tag => tag.toLowerCase().includes(q));
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesTag = selectedTag === "all" || item.tags.includes(selectedTag);

    return matchesSearch && matchesCategory && matchesTag;
  });

  const sortedNews = [...filteredNews].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
      case "oldest":
        return new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime();
      case "popular":
        return b.views - a.views;
      case "trending":
        return (b.likes + b.comments) - (a.likes + a.comments);
      case "featured":
        return (b.featured === a.featured) ? 0 : b.featured ? -1 : 1;
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedNews.length / itemsPerPage);
  const currentNews = sortedNews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleBookmark = (newsId: number) => {
    setBookmarked(prev => 
      prev.includes(newsId) 
        ? prev.filter(id => id !== newsId)
        : [...prev, newsId]
    );
  };

  const toggleLike = (newsId: number) => {
    setLiked(prev => 
      prev.includes(newsId) 
        ? prev.filter(id => id !== newsId)
        : [...prev, newsId]
    );
  };

  const MediaDisplay = ({ media, title }: { media: any; title: string }) => {
    const [currentImage, setCurrentImage] = useState(0);
    const [showVideo, setShowVideo] = useState(false);

    return (
      <div className="relative h-64 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl overflow-hidden group mobile:h-48">
        {media.type === "video" && !showVideo ? (
          <>
            <img 
              src={media.thumbnail} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <button
              onClick={() => setShowVideo(true)}
              className="absolute inset-0 bg-black/30 flex items-center justify-center"
            >
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center transition-transform shadow-lg mobile:w-12 mobile:h-12">
                <Play className="w-8 h-8 text-amber-700 ml-1 mobile:w-6 mobile:h-6" />
              </div>
              {media.duration && (
                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-sm px-2 py-1 rounded mobile:text-xs mobile:bottom-2 mobile:right-2">
                  {media.duration}
                </div>
              )}
            </button>
          </>
        ) : media.type === "video" && showVideo ? (
          <div className="w-full h-full bg-black">
            <video 
              src={media.url}
              className="w-full h-full object-cover"
              autoPlay
              controls
            />
          </div>
        ) : (
          <>
            <img 
              src={media.images[currentImage]} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {media.images.length > 1 && (
              <div className="absolute bottom-4 left-4 flex gap-2 mobile:bottom-2 mobile:left-2">
                {media.images.map((_: any, index: number) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentImage(index);
                    }}
                    className={`w-3 h-3 rounded-full transition-all mobile:w-2 mobile:h-2 ${
                      currentImage === index ? 'bg-white scale-110' : 'bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* Media Type Badge */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 mobile:top-2 mobile:left-2">
          {media.type === "video" && (
            <div className="bg-black/70 text-white text-xs px-3 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm mobile:text-xxs mobile:px-2 mobile:py-1">
              <Video className="w-4 h-4 mobile:w-3 mobile:h-3" />
              <span>فيديو</span>
            </div>
          )}
          {media.type === "images" && media.images.length > 1 && (
            <div className="bg-black/70 text-white text-xs px-3 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm mobile:text-xxs mobile:px-2 mobile:py-1">
              <Image className="w-4 h-4 mobile:w-3 mobile:h-3" />
              <span>{media.images.length} صورة</span>
            </div>
          )}
          {media.type === "both" && (
            <div className="bg-black/70 text-white text-xs px-3 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm mobile:text-xxs mobile:px-2 mobile:py-1">
              <Video className="w-4 h-4 mobile:w-3 mobile:h-3" />
              <Image className="w-4 h-4 mobile:w-3 mobile:h-3" />
              <span>وسائط متعددة</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const NewsCard = ({ item }: { item: typeof news[0] }) => {
    const isBookmarked = bookmarked.includes(item.id);
    const isLiked = liked.includes(item.id);

    return (
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-200 group bg-white/80 backdrop-blur-sm mobile:group-hover:shadow-lg">
        <div className="p-6 mobile:p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-4 mobile:mb-3">
            <div className="flex items-center gap-3 flex-1 mobile:gap-2">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0 mobile:w-10 mobile:h-10">
                <Newspaper className="w-6 h-6 text-white mobile:w-5 mobile:h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-amber-700 transition-colors line-clamp-2 leading-tight mobile:text-lg">
                  {item.title}
                </h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-slate-500 flex-wrap mobile:gap-2 mobile:text-xs">
                  <div className="flex items-center gap-1">
                    <img 
                      src={item.authorAvatar} 
                      alt={item.author}
                      className="w-5 h-5 rounded-full mobile:w-4 mobile:h-4"
                    />
                    <span>{item.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 mobile:w-3 mobile:h-3" />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 mobile:w-3 mobile:h-3" />
                    <span>{item.readTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 flex-shrink-0 ml-4 mobile:ml-2 mobile:gap-1">
              <button
                onClick={() => toggleBookmark(item.id)}
                className={`p-2 rounded-lg transition-all mobile:p-1.5 ${
                  isBookmarked 
                    ? 'bg-amber-100 text-amber-700 shadow-sm' 
                    : 'bg-slate-100 text-slate-600 hover:bg-amber-100 hover:text-amber-700'
                }`}
              >
                <Bookmark className={`w-5 h-5 mobile:w-4 mobile:h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
              <button className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-700 transition-all mobile:p-1.5">
                <Share2 className="w-5 h-5 mobile:w-4 mobile:h-4" />
              </button>
            </div>
          </div>

          {/* Media */}
          <div className="mb-4 mobile:mb-3">
            <MediaDisplay media={item.media} title={item.title} />
          </div>

          {/* Content */}
          <div className="mb-4 mobile:mb-3">
            <p className="text-slate-600 leading-relaxed mb-4 text-sm mobile:text-xs mobile:mb-3">{item.excerpt}</p>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4 mobile:mb-3">
              {item.tags.map((tag, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm hover:bg-amber-100 hover:text-amber-700 transition-colors cursor-pointer mobile:text-xs mobile:px-2 mobile:py-0.5"
                  onClick={() => setSelectedTag(tag)}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between text-sm text-slate-500 mobile:text-xs">
              <div className="flex items-center gap-6 mobile:gap-4">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4 mobile:w-3 mobile:h-3" />
                  <span>{item.views.toLocaleString()}</span>
                </div>
                <button 
                  onClick={() => toggleLike(item.id)}
                  className={`flex items-center gap-1 transition-all ${
                    isLiked ? 'text-red-600 font-semibold' : 'hover:text-red-600'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 mobile:w-3 mobile:h-3 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{item.likes + (isLiked ? 1 : 0)}</span>
                </button>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4 mobile:w-3 mobile:h-3" />
                  <span>{item.comments}</span>
                </div>
              </div>

              {/* Category */}
              <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold mobile:text-xs mobile:px-2 mobile:py-0.5">
                {categories.find(cat => cat.id === item.category)?.name}
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 mobile:pt-3 mobile:flex-col mobile:items-start mobile:gap-3">
            <div className="flex items-center gap-4 mobile:gap-2 mobile:flex-wrap">
              {item.featured && (
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm flex items-center gap-1 mobile:text-xs mobile:px-2 mobile:py-0.5">
                  <Star className="w-4 h-4 mobile:w-3 mobile:h-3" />
                  مميز
                </span>
              )}
              {item.trending && (
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-1 mobile:text-xs mobile:px-2 mobile:py-0.5">
                  <TrendingUp className="w-4 h-4 mobile:w-3 mobile:h-3" />
                  رائج
                </span>
              )}
              {item.exclusive && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-1 mobile:text-xs mobile:px-2 mobile:py-0.5">
                  <Star className="w-4 h-4 mobile:w-3 mobile:h-3" />
                  حصري
                </span>
              )}
            </div>
            
            <Link href={`/news/${item.id}`}>
              <Button className="bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-200/50 mobile:w-full mobile:py-2 mobile:text-sm">
                اقرأ المزيد
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    );
  };

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedTag, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-amber-50/20">
      {/* Header - شفاف مع طمس الخلفية */}
      <header className="bg-white/20 backdrop-blur-md shadow-none border-b border-white/10 py-8 mobile:py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mobile:gap-4">
            <div className="flex items-center gap-4 mobile:gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center shadow-lg mobile:w-12 mobile:h-12">
                <Newspaper className="w-8 h-8 text-white mobile:w-6 mobile:h-6" />
              </div>
              <div>
                {/* العنوان بنفس لون الأيقونة */}
                <h1 className="text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-br from-amber-500 to-amber-700 drop-shadow-md mobile:text-3xl">
                  الأخبار والتحديثات
                </h1>
                {/* النص بالأسود */}
                <p className="text-black mt-2 text-lg mobile:text-base mobile:mt-1">
                  تابع أحدث الأخبار والتطورات على منصتنا
                </p>
              </div>
            </div>

            {/* الإحصائيات */}
            <div className="flex gap-6 bg-white rounded-2xl p-6 border border-amber-500 flex-wrap justify-center mobile:gap-4 mobile:p-4 mobile:w-full">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-500 mobile:text-xl">{news.length}</div>
                <div className="text-sm text-black mobile:text-xs">خبر</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-500 mobile:text-xl">
                  {news.reduce((sum, item) => sum + item.views, 0).toLocaleString()}
                </div>
                <div className="text-sm text-black mobile:text-xs">مشاهدة</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-500 mobile:text-xl">{categories.length}</div>
                <div className="text-sm text-black mobile:text-xs">تصنيف</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 mobile:py-6">
        {/* Mobile Filters Toggle */}
        <div className="lg:hidden mb-4">
          <Button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="w-full bg-amber-600 hover:bg-amber-700 flex items-center gap-2 mobile:py-3"
          >
            <Filter className="w-4 h-4" />
            <span>فلاتر البحث</span>
            {/* تصحيح دوران السهم */}
            <ChevronDown className={`w-4 h-4 transition-transform ${filtersOpen ? "rotate-180" : ""}`} />
          </Button>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className={`lg:col-span-1 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <Card className="p-6 sticky top-24 border border-amber-100 shadow-sm max-h-[90vh] overflow-y-auto mobile:p-4 mobile:static mobile:max-h-none">
              <div className="flex items-center justify-between mb-6 mobile:mb-4">
                <h3 className="font-bold text-xl flex items-center gap-3 text-amber-800 mobile:text-lg">
                  <Filter className="w-5 h-5 mobile:w-4 mobile:h-4" />
                  فلاتر البحث
                </h3>
                <button 
                  onClick={() => setFiltersOpen(false)}
                  className="lg:hidden text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5 mobile:w-4 mobile:h-4" />
                </button>
              </div>

              {/* Search */}
              <div className="mb-6 mobile:mb-4">
                <label className="block text-sm font-semibold mb-3 text-slate-700 mobile:text-xs mobile:mb-2">البحث في الأخبار</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ابحث في الأخبار والمقالات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 pr-10 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white mobile:py-2 mobile:text-sm"
                  />
                  <Search className="absolute right-3 top-3 w-4 h-4 text-slate-400 mobile:top-2.5" />
                </div>
              </div>

              {/* Sort */}
              <div className="mb-6 mobile:mb-4">
                <label className="block text-sm font-semibold mb-3 text-slate-700 mobile:text-xs mobile:mb-2">ترتيب حسب</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white mobile:py-2 mobile:text-sm"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Categories */}
              <div className="mb-6 mobile:mb-4">
                <label className="block text-sm font-semibold mb-3 text-slate-700 mobile:text-xs mobile:mb-2">التصنيفات</label>
                <div className="space-y-2 max-h-60 overflow-y-auto mobile:max-h-40">
                  {categories.map((cat) => {
                    const IconComponent = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 mobile:py-2 ${
                          selectedCategory === cat.id
                            ? "bg-amber-600 text-white shadow-lg shadow-amber-200"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4 mobile:w-3 mobile:h-3" />
                          <span className="text-sm font-medium text-right mobile:text-xs">{cat.name}</span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full mobile:text-xxs ${
                          selectedCategory === cat.id 
                            ? "bg-white text-amber-600" 
                            : "bg-slate-200 text-slate-600"
                        }`}>
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tags */}
              <div className="mb-6 mobile:mb-4">
                <label className="block text-sm font-semibold mb-3 text-slate-700 mobile:text-xs mobile:mb-2">الوسوم</label>
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white mobile:py-2 mobile:text-sm"
                >
                  {tags.map((tag) => (
                    <option key={tag.id} value={tag.id}>
                      {tag.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reset Filters */}
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setSelectedTag("all");
                  setSortBy("newest");
                }}
                variant="outline"
                className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 mobile:py-2"
              >
                إعادة التعيين
              </Button>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 mobile:mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mobile:text-xl">{sortedNews.length} خبر متاح</h2>
                <p className="text-slate-600 mt-1 mobile:text-sm">
                  {selectedCategory !== "all" && `في ${categories.find(c => c.id === selectedCategory)?.name}`}
                  {selectedTag !== "all" && ` • الوسم: ${selectedTag}`}
                </p>
              </div>
              
              {/* Active Filters & Social */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mobile:gap-3">
                {/* Active Filters */}
                <div className="flex flex-wrap gap-2">
                  {selectedCategory !== "all" && (
                    <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full mobile:text-xxs">
                      {categories.find(c => c.id === selectedCategory)?.name}
                    </span>
                  )}
                  {selectedTag !== "all" && (
                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full mobile:text-xxs">
                      #{selectedTag}
                    </span>
                  )}
                </div>

                {/* Social Media */}
                <div className="flex gap-3 mobile:gap-2">
                  <button className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 mobile:w-8 mobile:h-8">
                    <Facebook className="w-5 h-5 mobile:w-4 mobile:h-4" />
                  </button>
                  <button className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 transition-all shadow-lg shadow-sky-200 mobile:w-8 mobile:h-8">
                    <Twitter className="w-5 h-5 mobile:w-4 mobile:h-4" />
                  </button>
                  <button className="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-all shadow-lg shadow-pink-200 mobile:w-8 mobile:h-8">
                    <Instagram className="w-5 h-5 mobile:w-4 mobile:h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* News Grid */}
            {currentNews.length === 0 ? (
              <Card className="text-center py-16 bg-white/50 backdrop-blur-sm mobile:py-12">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 mobile:w-16 mobile:h-16">
                  <Search className="w-10 h-10 text-slate-400 mobile:w-8 mobile:h-8" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-700 mb-2 mobile:text-xl">لا توجد أخبار</h3>
                <p className="text-slate-500 mb-6 text-lg mobile:text-base">لم نعثر على أي أخبار تطابق معايير البحث الخاصة بك</p>
                <Button 
                  onClick={() => { 
                    setSearchTerm(""); 
                    setSelectedCategory("all");
                    setSelectedTag("all");
                    setSortBy("newest");
                    setCurrentPage(1);
                  }}
                  className="bg-amber-600 hover:bg-amber-700 text-lg px-8 py-3 mobile:text-base mobile:px-6 mobile:py-2"
                >
                  عرض جميع الأخبار
                </Button>
              </Card>
            ) : (
              <>
                <div className="space-y-6 mobile:space-y-4">
                  {currentNews.map((item) => (
                    <NewsCard key={item.id} item={item} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8 mobile:mt-6">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-all mobile:p-1.5"
                    >
                      <ArrowLeft className="w-5 h-5 mobile:w-4 mobile:h-4" />
                    </button>
                    
                    {[...Array(totalPages)].map((_, index) => (
                      <button
                        key={index + 1}
                        onClick={() => setCurrentPage(index + 1)}
                        className={`w-10 h-10 rounded-lg font-semibold transition-all mobile:w-8 mobile:h-8 mobile:text-sm ${
                          currentPage === index + 1
                            ? 'bg-amber-600 text-white shadow-lg shadow-amber-200'
                            : 'border border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                    
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="p-2 rounded-lg border border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-all mobile:p-1.5"
                    >
                      <ArrowRight className="w-5 h-5 mobile:w-4 mobile:h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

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
          
          .mobile\\:py-0\\.5 {
            padding-top: 0.125rem;
            padding-bottom: 0.125rem;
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
          
          .mobile\\:gap-4 {
            gap: 1rem;
          }
          
          .mobile\\:gap-3 {
            gap: 0.75rem;
          }
          
          .mobile\\:gap-2 {
            gap: 0.5rem;
          }
          
          .mobile\\:w-8 {
            width: 2rem;
          }
          
          .mobile\\:h-8 {
            height: 2rem;
          }
          
          .mobile\\:w-6 {
            width: 1.5rem;
          }
          
          .mobile\\:h-6 {
            height: 1.5rem;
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
          
          .mobile\\:h-48 {
            height: 12rem;
          }
          
          .mobile\\:p-4 {
            padding: 1rem;
          }
          
          .mobile\\:p-1\\.5 {
            padding: 0.375rem;
          }
        }
      `}</style>
    </div>
  );
}