import { useState } from 'react';
import { Pill, Clock, Bell, CheckCircle, Circle } from 'lucide-react';
import { AppCard } from './AppCard';


export function MedicationReminders() {
  const [medications, setMedications] = useState([
    {
      id: '1',
      name: 'أموكسيسيلين',
      dosage: '500mg',
      time: '09:00',
      taken: true,
      color: 'bg-primary',
    },
    {
      id: '2',
      name: 'فيتامين د',
      dosage: '1000 IU',
      time: '13:00',
      taken: true,
      color: 'bg-yellow-500',
    },
    {
      id: '3',
      name: 'أموكسيسيلين',
      dosage: '500mg',
      time: '17:00',
      taken: false,
      color: 'bg-primary',
    },
    {
      id: '4',
      name: 'أوميجا 3',
      dosage: '1000mg',
      time: '21:00',
      taken: false,
      color: 'bg-orange-500',
    },
  ]);

  const toggleMedication = (id: string) => {
    setMedications(
      medications.map((med) =>
        med.id === id ? { ...med, taken: !med.taken } : med
      )
    );
  };

  const takenCount = medications.filter((m) => m.taken).length;
  const progress = (takenCount / medications.length) * 100;

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
          <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />
          <span className="text-base sm:text-2xl">تذكير الأدوية - اليوم</span>
        </h2>
        <span className="text-xs sm:text-sm text-muted-foreground">
          {takenCount} من {medications.length} تم تناولها
        </span>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>التقدم اليومي</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {medications.map((med) => (
          <div
            key={med.id}
            className={`border-2 rounded-lg p-3 sm:p-4 transition-all ${
              med.taken
                ? 'border-green-200 bg-green-50'
                : 'border-border dark:border-gray-600 hover:border-purple-300'
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
              <button
                onClick={() => toggleMedication(med.id)}
                className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all ${
                  med.taken ? 'bg-green-500' : med.color
                }`}
              >
                {med.taken ? (
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                ) : (
                  <Circle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                )}
              </button>

              <div className="flex-grow min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`font-bold text-sm sm:text-base truncate ${med.taken ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                    {med.name}
                  </h3>
                  <span className="text-xs sm:text-sm text-muted-foreground flex-shrink-0">{med.dosage}</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{med.time}</span>
                </div>
              </div>

              <div className="flex-shrink-0">
                {med.taken ? (
                  <span className="text-green-600 text-xs sm:text-sm font-semibold hidden sm:inline">تم التناول ✓</span>
                ) : (
                  <button
                    onClick={() => toggleMedication(med.id)}
                    className="bg-purple-500 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg hover:bg-purple-600 transition-colors text-xs sm:text-sm whitespace-nowrap"
                  >
                    <span className="hidden sm:inline">تأكيد التناول</span>
                    <span className="sm:hidden">تأكيد</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t-2 border-border">
        <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2">
          <Pill className="w-5 h-5" />
          إضافة دواء جديد
        </button>
      </div>
    </AppCard>
  );
}
