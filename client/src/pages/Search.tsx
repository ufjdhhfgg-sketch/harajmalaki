import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search as SearchIcon, Filter, X } from "lucide-react";
import { useState } from "react";

export default function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    category: "all",
    priceMin: "",
    priceMax: "",
    condition: "all",
  });

  const results = [
    { id: 1, title: "هاتف ذكي", price: 1500, category: "إلكترونيات" },
    { id: 2, title: "ساعة ذكية", price: 800, category: "إلكترونيات" },
    { id: 3, title: "قميص عصري", price: 150, category: "ملابس" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">البحث المتقدم</h1>
          <div className="relative">
            <input
              type="text"
              placeholder="ابحث عن منتج أو مزاد..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border-2 border-amber-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
            />
            <SearchIcon className="absolute right-4 top-3.5 w-5 h-5 text-amber-700" />
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="md:col-span-1">
            <Card className="p-4 sticky top-20">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                الفلترة المتقدمة
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">التصنيف</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    <option value="all">جميع التصنيفات</option>
                    <option value="electronics">إلكترونيات</option>
                    <option value="clothes">ملابس</option>
                    <option value="furniture">أثاث</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">نطاق السعر</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="من"
                      value={filters.priceMin}
                      onChange={(e) => setFilters({ ...filters, priceMin: e.target.value })}
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder="إلى"
                      value={filters.priceMax}
                      onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">الحالة</label>
                  <select
                    value={filters.condition}
                    onChange={(e) => setFilters({ ...filters, condition: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    <option value="all">جميع الحالات</option>
                    <option value="new">جديد</option>
                    <option value="used">مستعمل</option>
                  </select>
                </div>

                <Button className="w-full bg-amber-700 hover:bg-amber-800 text-white">
                  بحث
                </Button>
              </div>
            </Card>
          </div>

          <div className="md:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-600">
                تم العثور على <span className="font-bold">{results.length}</span> نتائج
              </p>
              <select className="px-3 py-2 border border-slate-300 rounded-lg">
                <option>الأحدث أولاً</option>
                <option>الأرخص أولاً</option>
                <option>الأغلى أولاً</option>
              </select>
            </div>

            {results.length === 0 ? (
              <Card className="p-8 text-center">
                <SearchIcon className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                <p className="text-slate-600 text-lg">لا توجد نتائج</p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {results.map((result) => (
                  <Card key={result.id} className="overflow-hidden hover:shadow-lg transition">
                    <div className="bg-slate-300 h-40 flex items-center justify-center">
                      <SearchIcon className="w-12 h-12 text-slate-400" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2">{result.title}</h3>
                      <p className="text-sm text-slate-600 mb-3">{result.category}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-amber-700 font-bold text-lg">
                          {result.price} ر.س
                        </span>
                        <Button className="bg-amber-700 hover:bg-amber-800 text-white">
                          عرض
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
