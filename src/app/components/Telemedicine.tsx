import { Video, Phone, MessageSquare, Calendar, Clock, CheckCircle } from 'lucide-react';

export function Telemedicine() {
  const upcomingSessions = [
    {
      id: '1',
      doctor: 'د. أحمد محمود',
      specialty: 'طب الباطنة',
      date: '2026-05-03',
      time: '14:00',
      type: 'video',
      status: 'scheduled',
    },
    {
      id: '2',
      doctor: 'د. سارة علي',
      specialty: 'طب الأطفال',
      date: '2026-05-05',
      time: '10:30',
      type: 'phone',
      status: 'scheduled',
    },
  ];

  const pastSessions = [
    {
      id: '3',
      doctor: 'د. فاطمة يوسف',
      specialty: 'طب الأسنان',
      date: '2026-04-28',
      time: '16:00',
      type: 'video',
      duration: '25 دقيقة',
      notes: 'استشارة حول ألم الأسنان',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header with Quick Actions */}
      <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">الاستشارات عن بُعد</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <button className="bg-card/20 backdrop-blur-sm hover:bg-card/30 py-3 sm:py-4 rounded-lg sm:rounded-xl transition-all flex items-center justify-center gap-2 sm:gap-3">
            <Video className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="font-semibold text-sm sm:text-base">مكالمة فيديو</span>
          </button>
          <button className="bg-card/20 backdrop-blur-sm hover:bg-card/30 py-3 sm:py-4 rounded-lg sm:rounded-xl transition-all flex items-center justify-center gap-2 sm:gap-3">
            <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="font-semibold text-sm sm:text-base">مكالمة صوتية</span>
          </button>
          <button className="bg-card/20 backdrop-blur-sm hover:bg-card/30 py-3 sm:py-4 rounded-lg sm:rounded-xl transition-all flex items-center justify-center gap-2 sm:gap-3">
            <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="font-semibold text-sm sm:text-base">محادثة نصية</span>
          </button>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div className="bg-card rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-teal-500" />
          الجلسات القادمة
        </h3>

        <div className="space-y-3 sm:space-y-4">
          {upcomingSessions.map((session) => (
            <div
              key={session.id}
              className="border-2 border-teal-200 bg-teal-50 rounded-lg sm:rounded-xl p-4 sm:p-5"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-0 mb-3 sm:mb-4">
                <div>
                  <h4 className="font-bold text-foreground text-base sm:text-lg">{session.doctor}</h4>
                  <p className="text-sm sm:text-base text-muted-foreground">{session.specialty}</p>
                </div>
                <div className="flex items-center gap-2 bg-teal-500 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                  {session.type === 'video' ? (
                    <Video className="w-4 h-4" />
                  ) : (
                    <Phone className="w-4 h-4" />
                  )}
                  <span className="text-xs sm:text-sm font-semibold">
                    {session.type === 'video' ? 'فيديو' : 'صوت'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-teal-500" />
                  <span>{new Date(session.date).toLocaleDateString('ar-EG')}</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-teal-500" />
                  <span>{session.time}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button className="flex-1 bg-teal-500 text-white py-2 sm:py-2.5 rounded-lg hover:bg-teal-600 transition-colors font-semibold text-sm sm:text-base">
                  انضم الآن
                </button>
                <button className="px-4 sm:px-6 py-2 sm:py-2.5 border-2 border-teal-500 text-teal-500 rounded-lg hover:bg-teal-50 transition-colors font-semibold text-sm sm:text-base">
                  إعادة جدولة
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Sessions */}
      <div className="bg-card rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
          الجلسات السابقة
        </h3>

        <div className="space-y-3 sm:space-y-4">
          {pastSessions.map((session) => (
            <div
              key={session.id}
              className="border-2 border-border dark:border-gray-600 rounded-lg sm:rounded-xl p-4 sm:p-5 hover:border-input transition-colors"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-0 mb-3">
                <div>
                  <h4 className="font-bold text-foreground text-base sm:text-lg">{session.doctor}</h4>
                  <p className="text-sm sm:text-base text-muted-foreground">{session.specialty}</p>
                </div>
                <span className="bg-muted dark:bg-gray-700 text-muted-foreground px-3 py-1 rounded-full text-xs sm:text-sm">
                  {session.duration}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{new Date(session.date).toLocaleDateString('ar-EG')}</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{session.time}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                <span className="font-semibold">الملاحظات: </span>
                {session.notes}
              </p>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button className="flex-1 bg-muted dark:bg-gray-700 text-muted-foreground py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm sm:text-base">
                  عرض التقرير
                </button>
                <button className="flex-1 bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 transition-colors text-sm sm:text-base">
                  حجز جلسة متابعة
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it Works */}
      <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl sm:rounded-2xl p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6">كيف تعمل الاستشارات عن بُعد؟</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-teal-500 text-white rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto mb-3 sm:mb-4">
              1
            </div>
            <h4 className="font-bold text-foreground dark:text-foreground mb-2 text-sm sm:text-base">احجز موعدك</h4>
            <p className="text-xs sm:text-sm text-muted-foreground">اختر الطبيب والوقت المناسب</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-teal-500 text-white rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto mb-3 sm:mb-4">
              2
            </div>
            <h4 className="font-bold text-foreground dark:text-foreground mb-2 text-sm sm:text-base">انضم للجلسة</h4>
            <p className="text-xs sm:text-sm text-muted-foreground">اتصل بالطبيب في الوقت المحدد</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-teal-500 text-white rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto mb-3 sm:mb-4">
              3
            </div>
            <h4 className="font-bold text-foreground dark:text-foreground mb-2 text-sm sm:text-base">احصل على الوصفة</h4>
            <p className="text-xs sm:text-sm text-muted-foreground">استلم الوصفة والتقرير الطبي</p>
          </div>
        </div>
      </div>
    </div>
  );
}
