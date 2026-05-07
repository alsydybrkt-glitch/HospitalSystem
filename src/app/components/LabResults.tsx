import { FlaskConical, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { AppCard } from './AppCard';


export function LabResults() {
  const labTests = [
    {
      id: '1',
      name: 'تحليل صورة دم كاملة',
      date: '2026-04-25',
      status: 'completed',
      results: [
        { test: 'كرات الدم البيضاء', value: '7.2', unit: '×10³/μL', range: '4.0-11.0', status: 'normal' },
        { test: 'كرات الدم الحمراء', value: '4.8', unit: '×10⁶/μL', range: '4.5-5.5', status: 'normal' },
        { test: 'الهيموجلوبين', value: '14.5', unit: 'g/dL', range: '13.5-17.5', status: 'normal' },
        { test: 'الصفائح الدموية', value: '245', unit: '×10³/μL', range: '150-400', status: 'normal' },
      ],
    },
    {
      id: '2',
      name: 'وظائف الكلى',
      date: '2026-04-25',
      status: 'completed',
      results: [
        { test: 'الكرياتينين', value: '1.1', unit: 'mg/dL', range: '0.7-1.3', status: 'normal' },
        { test: 'اليوريا', value: '28', unit: 'mg/dL', range: '7-20', status: 'high' },
        { test: 'حمض اليوريك', value: '5.5', unit: 'mg/dL', range: '3.5-7.2', status: 'normal' },
      ],
    },
    {
      id: '3',
      name: 'وظائف الكبد',
      date: '2026-04-20',
      status: 'pending',
      results: [],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'high':
        return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'low':
        return <TrendingDown className="w-4 h-4 text-orange-500" />;
      default:
        return <Minus className="w-4 h-4 text-green-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'high':
      case 'low':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-green-50 border-green-200';
    }
  };

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <h2 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
        <FlaskConical className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-500" />
        نتائج التحاليل
      </h2>

      <div className="space-y-4 sm:space-y-6">
        {labTests.map((test) => (
          <div key={test.id} className="border-2 border-border dark:border-gray-600 rounded-lg p-3 sm:p-4 lg:p-5">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-0 mb-3 sm:mb-4">
              <div>
                <h3 className="font-bold text-foreground text-base sm:text-lg">{test.name}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {new Date(test.date).toLocaleDateString('ar-EG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <span
                className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm whitespace-nowrap ${
                  test.status === 'completed'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
              >
                {test.status === 'completed' ? 'مكتمل' : 'قيد المعالجة'}
              </span>
            </div>

            {test.results.length > 0 ? (
              <div className="space-y-2">
                {test.results.map((result, idx) => (
                  <div
                    key={idx}
                    className={`border-2 rounded-lg p-2 sm:p-3 ${getStatusColor(result.status)}`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(result.status)}
                        <span className="font-semibold text-foreground text-sm sm:text-base">{result.test}</span>
                      </div>
                      <div className="text-right sm:text-left w-full sm:w-auto">
                        <span className="font-bold text-foreground text-sm sm:text-base">
                          {result.value} {result.unit}
                        </span>
                        <p className="text-[10px] sm:text-xs text-muted-foreground">المعدل الطبيعي: {result.range}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">النتائج غير متاحة بعد</p>
            )}
          </div>
        ))}
      </div>
    </AppCard>
  );
}
