import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ShoppingBag, Heart, Share2, Star, Truck, Shield, 
  RotateCcw, Check, MapPin, User, Clock, Package,
  ArrowLeft, ArrowRight
} from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import Reviews from "@/components/Reviews";

export default function ProductDetails() {
  const [route, params] = useRoute("/product/:id");
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedColor, setSelectedColor] = useState("black");
  const [selectedSize, setSelectedSize] = useState("128GB");
  const [currentImage, setCurrentImage] = useState(0);

  // بيانات المنتج مع تفاصيل أكثر
  const productData = {
    id: params?.id || "1",
    title: "آيفون 15 برو ماكس - 512GB",
    price: 5499,
    originalPrice: 6299,
    rating: 4.8,
    reviews: 124,
    stock: 15,
    category: "electronics",
    brand: "apple",
    description: "هاتف آيفون 15 برو ماكس بأحدث تقنيات Apple. شاشة Super Retina XDR بحجم 6.7 بوصة، شريحة A17 Pro، نظام كاميرا متطور مع عدسة تليفوتوغرافي 5x، وتصميم من التيتانيوم الخالص.",
    features: [
      "شريحة A17 Pro - الأسرع في الهواتف",
      "كاميرا رئيسية 48 ميجابكسل",
      "تصميم من التيتانيوم الخالص",
      "شاشة Super Retina XDR",
      "بطارية تدوم طوال اليوم",
      "مقاوم للماء والغبار IP68"
    ],
    specifications: {
      "الشاشة": "6.7 بوصة Super Retina XDR",
      "المعالج": "A17 Pro",
      "التخزين": "512GB",
      "الكاميرا": "48MP + 12MP + 12MP",
      "البطارية": "4441 mAh",
      "نظام التشغيل": "iOS 17"
    },
    seller: "التقنية المتطورة",
    sellerRating: 4.9,
    location: "الرياض",
    warranty: "ضمان سنتين",
    delivery: "توصيل مجاني",
    returns: "استرجاع خلال 30 يوم",
    deliveryTime: "2-4 أيام عمل",
    
    // متغيرات المنتج
    colors: [
      { id: "black", name: "أسود", value: "#000000", images: [
        "/api/placeholder/600/500?text=iPhone+Black",
        "/api/placeholder/600/500?text=iPhone+Black+Side",
        "/api/placeholder/600/500?text=iPhone+Black+Back"
      ]},
      { id: "white", name: "أبيض", value: "#F8FAFC", images: [
        "/api/placeholder/600/500?text=iPhone+White",
        "/api/placeholder/600/500?text=iPhone+White+Side",
        "/api/placeholder/600/500?text=iPhone+White+Back"
      ]},
      { id: "blue", name: "أزرق", value: "#3B82F6", images: [
        "/api/placeholder/600/500?text=iPhone+Blue",
        "/api/placeholder/600/500?text=iPhone+Blue+Side",
        "/api/placeholder/600/500?text=iPhone+Blue+Back"
      ]}
    ],
    sizes: [
      { id: "128GB", name: "128 جيجابايت", price: 4899 },
      { id: "256GB", name: "256 جيجابايت", price: 5199 },
      { id: "512GB", name: "512 جيجابايت", price: 5499, isSelected: true },
      { id: "1TB", name: "1 تيرابايت", price: 6199 }
    ]
  };

  // الحصول على الصور الحالية بناءً على اللون المختار
  const currentColor = productData.colors.find(color => color.id === selectedColor);
  const currentImages = currentColor?.images || productData.colors[0].images;

  // الحصول على السعر بناءً على الحجم المختار
  const currentSize = productData.sizes.find(size => size.id === selectedSize);
  const currentPrice = currentSize?.price || productData.price;

  const handleAddToCart = () => {
    addItem({
      id: `product-${productData.id}-${selectedColor}-${selectedSize}`,
      type: "product",
      title: `${productData.title} - ${selectedColor} - ${selectedSize}`,
      price: currentPrice,
      quantity: quantity,
    });
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % currentImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + currentImages.length) % currentImages.length);
  };

  return (
    <div className="bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm text-slate-600">
          <Link href="/">
            <a className="hover:text-blue-700 transition-colors">الرئيسية</a>
          </Link>
          <span>/</span>
          <Link href="/products">
            <a className="hover:text-blue-700 transition-colors">المنتجات</a>
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-medium">{productData.title}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <Card className="overflow-hidden relative">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 h-96 lg:h-[500px] flex items-center justify-center relative">
                <img 
                  src={currentImages[currentImage]} 
                  alt={productData.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                {currentImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                    >
                      <ArrowRight className="w-5 h-5 text-slate-700" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                    >
                      <ArrowLeft className="w-5 h-5 text-slate-700" />
                    </button>
                  </>
                )}
                
                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                  {currentImage + 1} / {currentImages.length}
                </div>
              </div>
            </Card>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {currentImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`border-2 rounded-lg overflow-hidden transition-all ${
                    currentImage === index ? 'border-blue-500' : 'border-slate-200'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${productData.title} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <Card className="p-6">
              {/* Brand & Category */}
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                  {productData.brand}
                </span>
                <span className="text-slate-500 text-sm">{productData.category}</span>
              </div>

              <h1 className="text-3xl font-bold mb-4 text-slate-900">{productData.title}</h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(productData.rating)
                          ? "fill-amber-500 text-amber-500"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-600">
                  {productData.rating} ({productData.reviews} تقييم)
                </span>
                <span className="text-sm text-slate-600">• 450 مبيع</span>
              </div>

              {/* Color Selection */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 text-slate-800">اللون</h3>
                <div className="flex gap-3">
                  {productData.colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => {
                        setSelectedColor(color.id);
                        setCurrentImage(0); // Reset to first image when color changes
                      }}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                        selectedColor === color.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div
                        className="w-8 h-8 rounded-full border border-slate-300"
                        style={{ backgroundColor: color.value }}
                      />
                      <span className="text-sm font-medium text-slate-700">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 text-slate-800">السعة</h3>
                <div className="grid grid-cols-2 gap-3">
                  {productData.sizes.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size.id)}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        selectedSize === size.id
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-slate-200 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <div className="font-semibold">{size.name}</div>
                      <div className="text-sm text-slate-600 mt-1">
                        {size.price.toLocaleString()} ر.س
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 text-slate-800">المميزات الرئيسية</h3>
                <div className="grid gap-2">
                  {productData.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 text-slate-700">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seller Info */}
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h4 className="font-bold mb-3 text-slate-800">معلومات البائع</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{productData.seller}</p>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{productData.sellerRating}</span>
                        <MapPin className="w-3 h-3" />
                        <span>{productData.location}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="text-sm border-blue-200 text-blue-700 hover:bg-blue-50">
                    زيارة المتجر
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Specifications */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-6 text-slate-900">المواصفات الفنية</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(productData.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b border-slate-100">
                    <span className="text-slate-600 font-medium">{key}</span>
                    <span className="text-slate-900">{value}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Reviews */}
            <Reviews productId={productData.id} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card className="p-6 sticky top-20 border-2 border-blue-100">
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-amber-700">
                    {currentPrice.toLocaleString()} ر.س
                  </span>
                  {productData.originalPrice > currentPrice && (
                    <span className="text-lg text-slate-500 line-through">
                      {productData.originalPrice.toLocaleString()} ر.س
                    </span>
                  )}
                </div>
                {productData.originalPrice > currentPrice && (
                  <p className="text-sm text-green-600 font-semibold">
                    توفير {(productData.originalPrice - currentPrice).toLocaleString()} ر.س
                  </p>
                )}
                
                {/* Selected Options */}
                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  <div className="flex justify-between">
                    <span>اللون:</span>
                    <span className="text-slate-900 font-medium">
                      {productData.colors.find(c => c.id === selectedColor)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>السعة:</span>
                    <span className="text-slate-900 font-medium">{selectedSize}</span>
                  </div>
                </div>
              </div>

              {/* Stock */}
              <div className="mb-6 pb-6 border-b border-slate-200">
                <p className="text-sm text-slate-600 mb-2">
                  المتوفر: <span className="font-bold text-green-600">{productData.stock} وحدة</span>
                </p>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(productData.stock / 20) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-slate-700">الكمية</label>
                <div className="flex items-center gap-3 border border-slate-300 rounded-lg p-2 bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded transition-colors"
                  >
                    −
                  </button>
                  <span className="flex-1 text-center font-semibold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(productData.stock, quantity + 1))}
                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <Button
                onClick={handleAddToCart}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white mb-4 py-3 text-lg shadow-lg shadow-blue-200"
              >
                <ShoppingBag className="w-5 h-5 ml-2" />
                إضافة إلى السلة
              </Button>

              {/* Delivery Info */}
              <div className="space-y-3 text-sm text-slate-600 mb-6">
                <div className="flex items-center gap-3">
                  <Truck className="w-4 h-4 text-green-500" />
                  <span>{productData.delivery}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Package className="w-4 h-4 text-blue-500" />
                  <span>التوصيل خلال {productData.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-amber-500" />
                  <span>{productData.warranty}</span>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw className="w-4 h-4 text-purple-500" />
                  <span>{productData.returns}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`flex-1 p-3 rounded-lg border transition-all flex items-center justify-center gap-2 ${
                    isFavorite
                      ? "bg-red-50 border-red-300 text-red-600"
                      : "border-slate-300 text-slate-600 hover:border-red-300 hover:text-red-600"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
                  <span className="text-sm font-medium">المفضلة</span>
                </button>
                <button className="flex-1 p-3 rounded-lg border border-slate-300 text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-all flex items-center justify-center gap-2">
                  <Share2 className="w-5 h-5" />
                  <span className="text-sm font-medium">مشاركة</span>
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}