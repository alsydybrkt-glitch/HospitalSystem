import { Calendar, MapPin, Phone, X } from 'lucide-react';
import { AppCard } from './AppCard';


export function UpcomingAppointments() {
  const appointments = [
    {
      id: '1',
      doctor: 'د. أحمد محمود',
      specialty: 'طب الباطنة',
      date: '2026-05-05',
      time: '10:00',
      location: 'العيادة الرئيسية - الدور الثاني',
      phone: '0123456789',
      status: 'confirmed',
    },
    {
      id: '2',
      doctor: 'د. سارة علي',
      specialty: 'طب الأطفال',
      date: '2026-05-08',
      time: '14:30',
      location: 'العيادة الرئيسية - الدور الأول',
      phone: '0123456788',
      status: 'pending',
    },
    {
      id: '3',
      doctor: 'د. فاطمة يوسف',
      specialty: 'طب الأسنان',
      date: '2026-05-12',
      time: '16:00',
      location: 'فرع مدينة نصر',
      phone: '0123456787',
      status: 'confirmed',
    },
  ];

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <h2 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
        <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />
        المواعيد القادمة
      </h2>

      <div className="space-y-3 sm:space-y-4">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="border-2 border-border dark:border-gray-600 rounded-lg p-3 sm:p-4 lg:p-5 hover:border-purple-300 transition-colors"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-0 mb-3 sm:mb-4">
              <div>
                <h3 className="font-bold text-foreground dark:text-foreground text-base sm:text-lg">{appointment.doctor}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">{appointment.specialty}</p>
              </div>
              <span
                className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm whitespace-nowrap ${
                  appointment.status === 'confirmed'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                }`}
              >
                {appointment.status === 'confirmed' ? 'مؤكد' : 'قيد الانتظار'}
              </span>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 dark:text-purple-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm">
                  {new Date(appointment.date).toLocaleDateString('ar-EG', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}{' '}
                  - {appointment.time}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 dark:text-purple-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm">{appointment.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 dark:text-purple-400 flex-shrink-0" />
                <span dir="ltr" className="text-xs sm:text-sm">{appointment.phone}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border">
              <button className="flex-1 bg-purple-500 text-white py-2 sm:py-2.5 rounded-lg hover:bg-purple-600 transition-colors text-sm sm:text-base">
                عرض التفاصيل
              </button>
              <button className="px-4 py-2 sm:py-2.5 border-2 border-red-500 dark:border-red-400 text-red-500 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                <X className="w-4 h-4" />
                إلغاء
              </button>
            </div>
          </div>
        ))}
      </div>
    </AppCard>
  );
}
