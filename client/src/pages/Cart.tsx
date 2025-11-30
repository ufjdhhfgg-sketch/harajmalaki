import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export default function Cart() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
  const total = getTotalPrice();
  const tax = Math.round(total * 0.15);
  const shipping = 50;
  const grandTotal = total + tax + shipping;

  return (
    <div className="bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-8">
          <ShoppingBag className="w-8 h-8 text-amber-700" />
          <h1 className="text-3xl font-bold text-slate-900">سلة التسوق</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {items.length === 0 ? (
              <Card className="p-8 text-center">
                <ShoppingBag className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                <p className="text-slate-600 text-lg mb-4">سلتك فارغة</p>
                <Link href="/products">
                  <Button className="bg-amber-700 hover:bg-amber-800 text-white">
                    تصفح المنتجات
                  </Button>
                </Link>
              </Card>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <Card key={item.id} className="p-4 flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="text-amber-700 font-semibold">{item.price} ر.س</p>
                      <p className="text-xs text-slate-500 mt-1">
                        النوع: {item.type === "auction" ? "مزاد" : item.type === "product" ? "منتج" : "عرض"}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="p-2 bg-slate-200 rounded hover:bg-slate-300"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-lg font-semibold w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 bg-slate-200 rounded hover:bg-slate-300"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 bg-red-100 text-red-700 rounded hover:bg-red-200"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </Card>
                ))}

                {items.length > 0 && (
                  <div className="mt-6">
                    <Button
                      onClick={clearCart}
                      variant="outline"
                      className="text-red-600 border-red-600 hover:bg-red-50"
                    >
                      مسح السلة
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="md:col-span-1">
            <Card className="p-6 sticky top-20">
              <h3 className="font-bold text-lg mb-4">ملخص الطلب</h3>
              <div className="space-y-3 mb-6 border-b pb-4">
                <div className="flex justify-between">
                  <span className="text-slate-600">المجموع الفرعي</span>
                  <span className="font-semibold">{total} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">الشحن</span>
                  <span className="font-semibold">{shipping} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">الضريبة (15%)</span>
                  <span className="font-semibold">{tax} ر.س</span>
                </div>
              </div>
              <div className="flex justify-between mb-6 text-lg font-bold">
                <span>الإجمالي</span>
                <span className="text-amber-700">{grandTotal} ر.س</span>
              </div>

              {items.length > 0 ? (
                <Link href="/checkout">
                  <Button className="w-full bg-amber-700 hover:bg-amber-800 text-white">
                    المتابعة للدفع
                  </Button>
                </Link>
              ) : (
                <Button disabled className="w-full">
                  السلة فارغة
                </Button>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
