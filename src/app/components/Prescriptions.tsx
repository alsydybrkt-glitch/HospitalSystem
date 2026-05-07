import { Pill, AlertCircle, CheckCircle } from 'lucide-react';
import { AppCard } from './AppCard';


export function Prescriptions() {
  const prescriptions = [
    {
      id: '1',
      medication: 'أموكسيسيلين 500mg',
      dosage: 'قرص واحد 3 مرات يومياً',
      duration: '7 أيام',
      doctor: 'د. أحمد محمود',
      date: '2026-04-28',
      status: 'active',
      instructions: 'يؤخذ بعد الأكل',
    },
    {
      id: '2',
      medication: 'فيتامين د 1000 وحدة',
      dosage: 'قرص واحد يومياً',
      duration: '3 أشهر',
      doctor: 'د. أحمد محمود',
      date: '2026-04-28',
      status: 'active',
      instructions: 'يفضل مع وجبة الإفطار',
    },
    {
      id: '3',
      medication: 'باراسيتامول 500mg',
      dosage: 'قرص عند الحاجة',
      duration: 'حسب الحاجة',
      doctor: 'د. سارة علي',
      date: '2026-04-15',
      status: 'completed',
      instructions: 'للألم أو الحرارة',
    },
  ];

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <h2 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
        <Pill className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
        الوصفات الطبية
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {prescriptions.map((prescription) => (
          <div
            key={prescription.id}
            className={`border-2 rounded-lg p-3 sm:p-4 lg:p-5 transition-all ${
              prescription.status === 'active'
                ? 'border-blue-200 bg-primary/10'
                : 'border-border dark:border-gray-600 bg-muted'
            }`}
          >
            <div className="flex justify-between items-start gap-2 mb-3">
              <h3 className="font-bold text-foreground text-sm sm:text-base">{prescription.medication}</h3>
              {prescription.status === 'active' ? (
                <span className="bg-primary text-white px-2 py-1 rounded-full text-xs flex items-center gap-1 whitespace-nowrap flex-shrink-0">
                  <AlertCircle className="w-3 h-3" />
                  نشط
                </span>
              ) : (
                <span className="bg-gray-400 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1 whitespace-nowrap flex-shrink-0">
                  <CheckCircle className="w-3 h-3" />
                  منتهي
                </span>
              )}
            </div>

            <div className="space-y-2 text-xs sm:text-sm">
              <div>
                <span className="font-semibold text-muted-foreground">الجرعة: </span>
                <span className="text-muted-foreground">{prescription.dosage}</span>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground">المدة: </span>
                <span className="text-muted-foreground">{prescription.duration}</span>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground">تعليمات: </span>
                <span className="text-muted-foreground">{prescription.instructions}</span>
              </div>
              <div className="pt-2 border-t border-input">
                <span className="text-muted-foreground text-xs">
                  {prescription.doctor} - {new Date(prescription.date).toLocaleDateString('ar-EG')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppCard>
  );
}
