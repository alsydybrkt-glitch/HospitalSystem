import { CreditCard, Download, CheckCircle, Clock } from 'lucide-react';
import { AppCard } from './AppCard';


export function Billing() {
  const invoices = [
    {
      id: 'INV-2026-045',
      date: '2026-04-28',
      description: 'استشارة طبية - د. أحمد محمود',
      amount: 200,
      status: 'paid',
      paymentMethod: 'بطاقة ائتمان',
    },
    {
      id: 'INV-2026-044',
      date: '2026-04-25',
      description: 'تحاليل طبية - مختبر المستشفى',
      amount: 450,
      status: 'paid',
      paymentMethod: 'نقدي',
    },
    {
      id: 'INV-2026-043',
      date: '2026-04-15',
      description: 'استشارة طبية - د. سارة علي',
      amount: 200,
      status: 'paid',
      paymentMethod: 'بطاقة ائتمان',
    },
    {
      id: 'INV-2026-042',
      date: '2026-05-05',
      description: 'موعد قادم - د. أحمد محمود',
      amount: 200,
      status: 'pending',
      paymentMethod: '-',
    },
  ];

  const totalPaid = invoices
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const totalPending = invoices
    .filter((inv) => inv.status === 'pending')
    .reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <h2 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
        <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" />
        الفواتير والمدفوعات
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-muted-foreground mb-1">إجمالي المدفوعات</p>
          <p className="text-2xl sm:text-3xl font-bold text-green-700">{totalPaid} جنيه</p>
        </div>
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-muted-foreground mb-1">المدفوعات المعلقة</p>
          <p className="text-2xl sm:text-3xl font-bold text-yellow-700">{totalPending} جنيه</p>
        </div>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="border-2 border-border dark:border-gray-600 rounded-lg p-3 sm:p-4 hover:border-emerald-300 transition-colors"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-0 mb-2">
              <div className="w-full sm:w-auto">
                <p className="font-bold text-foreground text-sm sm:text-base">{invoice.description}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {invoice.id} - {new Date(invoice.date).toLocaleDateString('ar-EG')}
                </p>
              </div>
              <div className="text-right sm:text-left w-full sm:w-auto">
                <p className="font-bold text-lg sm:text-xl text-foreground dark:text-foreground">{invoice.amount} جنيه</p>
                {invoice.status === 'paid' ? (
                  <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                    <CheckCircle className="w-3 h-3" />
                    مدفوع
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs">
                    <Clock className="w-3 h-3" />
                    معلق
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 pt-3 border-t border-border">
              <p className="text-xs sm:text-sm text-muted-foreground">
                <span className="font-semibold">طريقة الدفع: </span>
                {invoice.paymentMethod}
              </p>
              <button className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 transition-colors">
                <Download className="w-4 h-4" />
                <span className="text-xs sm:text-sm">تحميل الفاتورة</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t-2 border-border">
        <button className="w-full bg-emerald-500 text-white py-3 rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2">
          <CreditCard className="w-5 h-5" />
          إضافة طريقة دفع جديدة
        </button>
      </div>
    </AppCard>
  );
}
