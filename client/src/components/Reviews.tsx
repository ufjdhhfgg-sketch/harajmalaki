import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, ThumbsUp } from "lucide-react";

interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
  helpful: number;
}

interface ReviewsProps {
  productId: string;
}

export default function Reviews({ productId }: ReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      author: "أحمد محمد",
      rating: 5,
      text: "منتج ممتاز جداً، جودة عالية وسعر مناسب. أنصح به بشدة!",
      date: "منذ يومين",
      helpful: 12,
    },
    {
      id: 2,
      author: "فاطمة علي",
      rating: 4,
      text: "جيد جداً، لكن التوصيل استغرق وقتاً أطول من المتوقع.",
      date: "منذ أسبوع",
      helpful: 8,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5,
    text: "",
  });

  const handleSubmitReview = () => {
    if (formData.text.trim()) {
      const newReview: Review = {
        id: reviews.length + 1,
        author: "أنت",
        rating: formData.rating,
        text: formData.text,
        date: "الآن",
        helpful: 0,
      };
      setReviews([newReview, ...reviews]);
      setFormData({ rating: 5, text: "" });
      setShowForm(false);
    }
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <Card className="p-6">
        <div className="flex items-center gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-700 mb-2">
              {averageRating}
            </div>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(parseFloat(averageRating as string))
                      ? "fill-amber-500 text-amber-500"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-slate-600 text-sm">
              بناءً على {reviews.length} تقييم
            </p>
          </div>

          <div className="flex-1">
            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-amber-700 hover:bg-amber-800 text-white w-full"
            >
              اكتب تقييماً
            </Button>
          </div>
        </div>
      </Card>

      {/* Review Form */}
      {showForm && (
        <Card className="p-6">
          <h3 className="font-bold text-lg mb-4">اكتب تقييمك</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">التقييم</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setFormData({ ...formData, rating })}
                    className="p-1 transition"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        rating <= formData.rating
                          ? "fill-amber-500 text-amber-500"
                          : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                التعليق
              </label>
              <textarea
                value={formData.text}
                onChange={(e) =>
                  setFormData({ ...formData, text: e.target.value })
                }
                placeholder="شارك رأيك في هذا المنتج..."
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                rows={4}
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSubmitReview}
                className="flex-1 bg-amber-700 hover:bg-amber-800 text-white"
              >
                إرسال التقييم
              </Button>
              <Button
                onClick={() => setShowForm(false)}
                variant="outline"
                className="flex-1"
              >
                إلغاء
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg">التقييمات ({reviews.length})</h3>
        {reviews.map((review) => (
          <Card key={review.id} className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold">{review.author}</p>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? "fill-amber-500 text-amber-500"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-slate-500">{review.date}</p>
            </div>

            <p className="text-slate-700 mb-4">{review.text}</p>

            <button className="flex items-center gap-2 text-slate-600 hover:text-amber-700 transition">
              <ThumbsUp className="w-4 h-4" />
              <span className="text-sm">مفيد ({review.helpful})</span>
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
