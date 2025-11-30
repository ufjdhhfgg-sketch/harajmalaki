import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CreditCard, MapPin, User } from "lucide-react";
import { useState } from "react";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);

  const handleComplete = () => {
    alert("تم إكمال الطلب بنجاح!");
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-3xl font-bold mb-8">إكمال الطلب</h1>

        {/* Steps */}
        <div className="flex gap-4 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1">
              <div
                className={`p-3 rounded-lg text-center font-semibold ${
                  step >= s
                    ? "bg-amber-700 text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                الخطوة {s}
              </div>
            </div>
          ))}
        </div>

        {/* Step 1: Shipping */}
        {step === 1 && (
          <Card className="p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-6 h-6" />
              عنوان التسليم
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="العنوان الكامل"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="المدينة"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="الرمز البريدي"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg"
              />
              <Button
                onClick={() => setStep(2)}
                className="w-full bg-amber-700 hover:bg-amber-800 text-white"
              >
                التالي
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <Card className="p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <CreditCard className="w-6 h-6" />
              طريقة الدفع
            </h2>
            <div className="space-y-4">
              <label className="flex items-center gap-3 p-4 border-2 border-amber-700 rounded-lg cursor-pointer">
                <input type="radio" name="payment" defaultChecked />
                <span>بطاقة ائتمان</span>
              </label>
              <input
                type="text"
                placeholder="رقم البطاقة"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="px-4 py-2 border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  className="px-4 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1"
                >
                  السابق
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="flex-1 bg-amber-700 hover:bg-amber-800 text-white"
                >
                  التالي
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <Card className="p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">تأكيد الطلب</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between p-3 bg-slate-100 rounded">
                <span>المجموع الفرعي</span>
                <span>3,100 ر.س</span>
              </div>
              <div className="flex justify-between p-3 bg-slate-100 rounded">
                <span>الشحن</span>
                <span>50 ر.س</span>
              </div>
              <div className="flex justify-between p-3 bg-slate-100 rounded">
                <span>الضريبة</span>
                <span>465 ر.س</span>
              </div>
              <div className="flex justify-between p-3 bg-amber-100 rounded font-bold text-lg">
                <span>الإجمالي</span>
                <span>3,615 ر.س</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="flex-1"
              >
                السابق
              </Button>
              <Button
                onClick={handleComplete}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                تأكيد الطلب
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
