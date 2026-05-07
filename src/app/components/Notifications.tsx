import { Bell, Calendar, Pill, FileText, CheckCircle, X } from 'lucide-react';
import { AppCard } from './AppCard';


export function Notifications() {
  const notifications = [
    {
      id: '1',
      type: 'appointment',
      icon: Calendar,
      title: 'موعد قادم',
      message: 'لديك موعد مع د. أحمد محمود غداً الساعة 10:00 صباحاً',
      time: 'منذ ساعة',
      read: false,
      color: 'bg-primary',
    },
    {
      id: '2',
      type: 'medication',
      icon: Pill,
      title: 'تذكير بالدواء',
      message: 'حان موعد تناول دواء أموكسيسيلين 500mg',
      time: 'منذ 3 ساعات',
      read: false,
      color: 'bg-purple-500',
    },
    {
      id: '3',
      type: 'lab',
      icon: FileText,
      title: 'نتائج التحاليل جاهزة',
      message: 'نتائج تحليل وظائف الكبد متاحة الآن',
      time: 'منذ 5 ساعات',
      read: false,
      color: 'bg-green-500',
    },
    {
      id: '4',
      type: 'success',
      icon: CheckCircle,
      title: 'تم تأكيد الموعد',
      message: 'تم تأكيد موعدك مع د. سارة علي بتاريخ 8 مايو',
      time: 'منذ يوم',
      read: true,
      color: 'bg-emerald-500',
    },
    {
      id: '5',
      type: 'appointment',
      icon: Calendar,
      title: 'تذكير بالموعد',
      message: 'موعدك مع د. فاطمة يوسف بعد 3 أيام',
      time: 'منذ يومين',
      read: true,
      color: 'bg-primary',
    },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
          <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
          الإشعارات
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs sm:text-sm px-2 py-1 rounded-full">
              {unreadCount}
            </span>
          )}
        </h2>
        <button className="text-primary hover:text-primary text-xs sm:text-sm font-semibold">
          تحديد الكل كمقروء
        </button>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`border-2 rounded-lg p-3 sm:p-4 transition-all hover:shadow-md ${
              notification.read ? 'border-border dark:border-gray-600 bg-muted' : 'border-blue-200 bg-primary/10'
            }`}
          >
            <div className="flex gap-2 sm:gap-3 lg:gap-4">
              <div className={`${notification.color} p-2 sm:p-2.5 lg:p-3 rounded-lg h-fit flex-shrink-0`}>
                <notification.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>

              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className={`font-bold text-sm sm:text-base ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                    {notification.title}
                  </h3>
                  <button className="text-muted-foreground hover:text-muted-foreground flex-shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className={`text-xs sm:text-sm mb-2 ${notification.read ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
                  {notification.message}
                </p>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 sm:gap-0">
                  <span className="text-[10px] sm:text-xs text-muted-foreground">{notification.time}</span>
                  {!notification.read && (
                    <button className="text-[10px] sm:text-xs text-primary hover:text-primary font-semibold">
                      تحديد كمقروء
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t-2 border-border dark:border-gray-600 text-center">
        <button className="text-primary hover:text-primary font-semibold">
          عرض جميع الإشعارات
        </button>
      </div>
    </AppCard>
  );
}
