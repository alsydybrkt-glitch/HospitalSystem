import { FileText, Download, Eye } from 'lucide-react';
import { AppCard } from './AppCard';


export function MedicalRecords() {
  const records = [
    {
      id: '1',
      date: '2026-04-28',
      doctor: 'د. أحمد محمود',
      diagnosis: 'فحص دوري',
      prescription: 'فيتامين د، كالسيوم',
      notes: 'النتائج طبيعية، يُنصح بالمتابعة بعد 6 أشهر',
    },
    {
      id: '2',
      date: '2026-04-15',
      doctor: 'د. سارة علي',
      diagnosis: 'التهاب الحلق',
      prescription: 'مضاد حيوي، خافض حرارة',
      notes: 'راحة لمدة 3 أيام',
    },
    {
      id: '3',
      date: '2026-03-22',
      doctor: 'د. فاطمة يوسف',
      diagnosis: 'تنظيف أسنان',
      prescription: 'غسول فم طبي',
      notes: 'حالة الأسنان جيدة',
    },
  ];

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <h2 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
        <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
        السجل الطبي
      </h2>

      <div className="space-y-3 sm:space-y-4">
        {records.map((record) => (
          <div
            key={record.id}
            className="border-2 border-border dark:border-gray-600 rounded-lg p-3 sm:p-4 lg:p-5 hover:border-green-300 transition-colors"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-0 mb-3">
              <div className="w-full sm:w-auto">
                <p className="font-semibold text-foreground dark:text-foreground text-base sm:text-lg">{record.diagnosis}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {new Date(record.date).toLocaleDateString('ar-EG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm whitespace-nowrap">
                {record.doctor}
              </span>
            </div>

            <div className="space-y-2 text-xs sm:text-sm">
              <div>
                <span className="font-semibold text-muted-foreground">الوصفة الطبية: </span>
                <span className="text-muted-foreground">{record.prescription}</span>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground">ملاحظات: </span>
                <span className="text-muted-foreground">{record.notes}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border">
              <button className="flex items-center justify-center sm:justify-start gap-2 text-primary hover:text-primary dark:hover:text-blue-300 transition-colors py-2 sm:py-0">
                <Eye className="w-4 h-4" />
                <span className="text-xs sm:text-sm">عرض التفاصيل</span>
              </button>
              <button className="flex items-center justify-center sm:justify-start gap-2 text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors py-2 sm:py-0">
                <Download className="w-4 h-4" />
                <span className="text-xs sm:text-sm">تحميل التقرير</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </AppCard>
  );
}
