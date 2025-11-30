import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Clock, AlertCircle } from "lucide-react";

export default function OfferDetails() {
  const [route, params] = useRoute("/offer/:id");

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 p-8 text-white">
            <h1 className="text-4xl font-bold mb-4">تخفيض 50% على الإلكترونيات</h1>
            <p className="text-lg text-red-100">عرض حصري محدود الوقت</p>
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50">
                <TrendingUp className="w-8 h-8 text-red-500 mb-2" />
                <p className="text-sm text-slate-600 mb-1">نسبة التخفيض</p>
                <p className="text-3xl font-bold text-red-600">50%</p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
                <Clock className="w-8 h-8 text-blue-500 mb-2" />
                <p className="text-sm text-slate-600 mb-1">ينتهي في</p>
                <p className="text-3xl font-bold text-blue-600">غداً</p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50">
                <AlertCircle className="w-8 h-8 text-green-500 mb-2" />
                <p className="text-sm text-slate-600 mb-1">الحالة</p>
                <p className="text-3xl font-bold text-green-600">نشط</p>
              </Card>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">تفاصيل العرض</h2>
              <p className="text-slate-700 mb-4">
                احصل على خصم 50% على جميع منتجات الإلكترونيات. هذا العرض محدود الوقت وينطبق على جميع المنتجات المؤهلة.
              </p>
              <ul className="space-y-2 text-slate-700">
                <li>✓ ينطبق على جميع الهواتف الذكية</li>
                <li>✓ ينطبق على الأجهزة اللوحية</li>
                <li>✓ ينطبق على الملحقات الإلكترونية</li>
                <li>✓ لا يمكن دمج مع عروض أخرى</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <Button className="flex-1 bg-amber-700 hover:bg-amber-800 text-white py-3">
                تصفح المنتجات المشمولة
              </Button>
              <Button variant="outline" className="flex-1 py-3">
                شارك العرض
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
