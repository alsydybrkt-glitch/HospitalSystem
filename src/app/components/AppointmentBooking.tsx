import { useState } from 'react';
import { Calendar, Clock, User, Stethoscope } from 'lucide-react';
import { AppCard } from './AppCard';


export function AppointmentBooking() {
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const doctors = [
    { id: '1', name: 'د. أحمد محمود', specialty: 'طب الباطنة', available: true },
    { id: '2', name: 'د. سارة علي', specialty: 'طب الأطفال', available: true },
    { id: '3', name: 'د. محمد حسن', specialty: 'جراحة عامة', available: false },
    { id: '4', name: 'د. فاطمة يوسف', specialty: 'طب الأسنان', available: true },
  ];

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    alert('تم حجز الموعد بنجاح!');
  };

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <h2 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
        <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
        حجز موعد جديد
      </h2>

      <form onSubmit={handleBooking} className="space-y-4 sm:space-y-6">
        <div>
          <label className="block text-muted-foreground mb-2">اختر الطبيب</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {doctors.map((doctor) => (
              <button
                key={doctor.id}
                type="button"
                onClick={() => setSelectedDoctor(doctor.id)}
                disabled={!doctor.available}
                className={`p-4 rounded-lg border-2 text-right transition-all ${
                  selectedDoctor === doctor.id
                    ? 'border-blue-500 dark:border-blue-400 bg-primary/10 dark:bg-blue-900/30'
                    : doctor.available
                    ? 'border-border dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 bg-card dark:bg-gray-700'
                    : 'border-border dark:border-gray-600 dark:border-border bg-muted dark:bg-gray-700/50 dark:bg-card/50 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-primary/20 dark:bg-blue-900/50 p-2 rounded-full">
                    <Stethoscope className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground dark:text-foreground">{doctor.name}</p>
                    <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                    {!doctor.available && (
                      <p className="text-xs text-red-500 dark:text-red-400">غير متاح</p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-muted-foreground mb-2 text-sm sm:text-base">اختر التاريخ</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full p-2.5 sm:p-3 border-2 border-border dark:border-gray-600 bg-card dark:bg-gray-700 text-foreground rounded-lg focus:border-blue-500 focus:outline-none text-sm sm:text-base"
            required
          />
        </div>

        <div>
          <label className="block text-muted-foreground mb-2 text-sm sm:text-base">اختر الوقت</label>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-3">
            {timeSlots.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => setSelectedTime(time)}
                className={`p-2 sm:p-3 rounded-lg border-2 transition-all ${
                  selectedTime === time
                    ? 'border-blue-500 dark:border-blue-400 bg-primary/10 dark:bg-blue-900/30 text-primary'
                    : 'border-border dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 bg-card dark:bg-gray-700 text-foreground'
                }`}
              >
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 mx-auto mb-1" />
                <span className="text-xs sm:text-sm">{time}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-muted-foreground mb-2 text-sm sm:text-base">ملاحظات (اختياري)</label>
          <textarea
            className="w-full p-2.5 sm:p-3 border-2 border-border dark:border-gray-600 bg-card dark:bg-gray-700 text-foreground placeholder:text-muted-foreground dark:placeholder:text-muted-foreground rounded-lg focus:border-blue-500 focus:outline-none resize-none text-sm sm:text-base"
            rows={3}
            placeholder="أضف أي ملاحظات أو أعراض تود إخبار الطبيب بها"
          />
        </div>

        <button
          type="submit"
          disabled={!selectedDoctor || !selectedDate || !selectedTime}
          className="w-full bg-primary text-white py-2.5 sm:py-3 rounded-lg hover:bg-primary transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed text-sm sm:text-base font-semibold"
        >
          تأكيد الحجز
        </button>
      </form>
    </AppCard>
  );
}
