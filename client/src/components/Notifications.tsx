import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bell, X, Check } from "lucide-react";

interface Notification {
  id: number;
  type: "auction" | "offer" | "news" | "system";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export default function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: "auction",
      title: "انتهى المزاد",
      message: "انتهى المزاد على هاتف ذكي جديد. تحقق من النتائج!",
      timestamp: "منذ 5 دقائق",
      read: false,
    },
    {
      id: 2,
      type: "offer",
      title: "عرض خاص",
      message: "عرض حصري: خصم 30% على الإلكترونيات",
      timestamp: "منذ ساعة",
      read: false,
    },
    {
      id: 3,
      type: "news",
      title: "خبر جديد",
      message: "نصائح للبيع بنجاح على الحراج الملكي",
      timestamp: "منذ يومين",
      read: true,
    },
  ]);

  const [emailPreferences, setEmailPreferences] = useState({
    auctions: true,
    offers: true,
    news: true,
    promotions: true,
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleDeleteNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const getNotificationIcon = (type: string) => {
    const icons: Record<string, string> = {
      auction: "🔨",
      offer: "🎉",
      news: "📰",
      system: "⚙️",
    };
    return icons[type] || "📢";
  };

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-slate-100 rounded-lg transition"
      >
        <Bell className="w-6 h-6 text-slate-700" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notifications Panel */}
      {isOpen && (
        <Card className="absolute top-12 right-0 w-96 shadow-2xl z-50 max-h-96 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-amber-700 text-white p-4 flex items-center justify-between">
            <h3 className="font-bold">الإشعارات</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-amber-800 rounded transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b">
            <button className="flex-1 px-4 py-2 text-sm font-semibold text-amber-700 border-b-2 border-amber-700">
              الإشعارات
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="flex-1 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-amber-700"
            >
              الإعدادات
            </button>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-slate-600">
                <Bell className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>لا توجد إشعارات</p>
              </div>
            ) : (
              <div className="space-y-2 p-4">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-3 rounded-lg border-l-4 ${
                      notif.read
                        ? "bg-slate-50 border-slate-300"
                        : "bg-blue-50 border-blue-500"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">
                            {getNotificationIcon(notif.type)}
                          </span>
                          <h4 className="font-semibold text-sm">
                            {notif.title}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          {notif.message}
                        </p>
                        <p className="text-xs text-slate-500 mt-2">
                          {notif.timestamp}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        {!notif.read && (
                          <button
                            onClick={() => handleMarkAsRead(notif.id)}
                            className="p-1 hover:bg-blue-200 rounded transition"
                            title="تحديد كمقروء"
                          >
                            <Check className="w-4 h-4 text-blue-600" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteNotification(notif.id)}
                          className="p-1 hover:bg-red-200 rounded transition"
                          title="حذف"
                        >
                          <X className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t p-3 flex gap-2">
              <Button
                onClick={handleMarkAllAsRead}
                variant="outline"
                className="flex-1 text-xs"
              >
                تحديد الكل كمقروء
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Settings Panel */}
      {isOpen && (
        <Card className="absolute top-12 right-0 w-96 shadow-2xl z-50 hidden">
          <div className="p-4">
            <h3 className="font-bold mb-4">تفضيلات الإشعارات</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailPreferences.auctions}
                  onChange={(e) =>
                    setEmailPreferences({
                      ...emailPreferences,
                      auctions: e.target.checked,
                    })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm">إشعارات المزادات</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailPreferences.offers}
                  onChange={(e) =>
                    setEmailPreferences({
                      ...emailPreferences,
                      offers: e.target.checked,
                    })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm">إشعارات العروض</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailPreferences.news}
                  onChange={(e) =>
                    setEmailPreferences({
                      ...emailPreferences,
                      news: e.target.checked,
                    })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm">إشعارات الأخبار</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailPreferences.promotions}
                  onChange={(e) =>
                    setEmailPreferences({
                      ...emailPreferences,
                      promotions: e.target.checked,
                    })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm">النشرات البريدية الترويجية</span>
              </label>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
