import { Calendar, Heart, Pill, Activity, TestTube, Bell, Bot, TrendingUp } from 'lucide-react';
import { AppCard } from '../AppCard';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid, SectionStack } from '../PageLayout';
import { StatCard } from '../StatCard';




export function PatientDashboard() {
  const healthMetrics = [
    {
      title: 'نبضات القلب',
      value: '72',
      unit: 'bpm',
      status: 'normal',
      icon: Heart,
      color: 'from-red-500 to-pink-600',
    },
    {
      title: 'ضغط الدم',
      value: '120/80',
      unit: 'mmHg',
      status: 'normal',
      icon: Activity,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'الوزن',
      value: '72',
      unit: 'kg',
      status: 'normal',
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'السكر',
      value: '95',
      unit: 'mg/dL',
      status: 'normal',
      icon: TestTube,
      color: 'from-green-500 to-green-600',
    },
  ];

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'د. محمد أحمد',
      specialty: 'أخصائي قلب',
      date: 'غداً',
      time: '10:00 ص',
      type: 'كشف روتيني',
      status: 'confirmed',
    },
    {
      id: 2,
      doctor: 'د. سارة حسن',
      specialty: 'أخصائية أطفال',
      date: 'الأحد القادم',
      time: '02:00 م',
      type: 'استشارة عن بُعد',
      status: 'pending',
    },
  ];

  const medications = [
    { id: 1, name: 'أسبرين', dosage: '100 ملجم', time: '08:00 ص', taken: true },
    { id: 2, name: 'فيتامين د', dosage: '1000 وحدة', time: '12:00 م', taken: false },
    { id: 3, name: 'أوميجا 3', dosage: '500 ملجم', time: '08:00 م', taken: false },
  ];

  const recentLabResults = [
    { id: 1, test: 'تحليل دم شامل', date: 'منذ 3 أيام', status: 'normal', doctor: 'د. محمد أحمد' },
    { id: 2, test: 'تحليل سكر', date: 'منذ أسبوع', status: 'normal', doctor: 'د. سارة حسن' },
    { id: 3, test: 'تحليل كوليسترول', date: 'منذ أسبوعين', status: 'attention', doctor: 'د. محمد أحمد' },
  ];

  return (
    <PageContent>
      {/* Header */}
      <PageHeader
        title={<>مرحباً، أحمد 👋</>}
        description={<>كيف حالك اليوم؟ لديك موعد قادم غداً</>}
      />

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: Calendar, label: 'حجز موعد', color: 'blue' },
          { icon: Bot, label: 'المساعد الذكي', color: 'purple' },
          { icon: Pill, label: 'الأدوية', color: 'green' },
          { icon: TestTube, label: 'التحاليل', color: 'orange' },
        ].map((action, index) => (
          <button
            key={index}
            className="p-4 bg-card rounded-xl border border-border hover:shadow-lg transition-all duration-200 flex flex-col items-center gap-2"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color === 'blue' ? 'from-blue-500 to-blue-600' : action.color === 'purple' ? 'from-purple-500 to-purple-600' : action.color === 'green' ? 'from-green-500 to-green-600' : 'from-orange-500 to-orange-600'} flex items-center justify-center`}>
              <action.icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm font-medium text-foreground">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Health Metrics */}
      <AppCard>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">المؤشرات الصحية</h2>
          <button className="text-sm text-primary hover:text-primary dark:hover:text-blue-300 font-medium">
            عرض التفاصيل
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {healthMetrics.map((metric, index) => (
            <StatCard
              key={index}
              icon={metric.icon}
              title={metric.title}
              value={metric.value}
              valueSuffix={metric.unit}
              iconColor={metric.color}
              surface="subtle"
              size="compact"
              badge={
                <span className="px-2 py-1 bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full">
                  Ø·Ø¨ÙŠØ¹ÙŠ
                </span>
              }
            />
          ))}
        </div>
      </AppCard>

      <ResponsiveGrid variant="sidebar">
        {/* Upcoming Appointments */}
        <AppCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">المواعيد القادمة</h2>
            <button className="text-sm text-primary hover:text-primary dark:hover:text-blue-300 font-medium">
              عرض الكل
            </button>
          </div>

          <SectionStack>
            {upcomingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border border-blue-100 dark:border-blue-900 rounded-xl"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">
                    {appointment.doctor.split(' ')[1].charAt(0)}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground mb-1">{appointment.doctor}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{appointment.specialty}</p>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{appointment.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                      <span>{appointment.time}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      appointment.status === 'confirmed'
                        ? 'bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400'
                        : 'bg-orange-100 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400'
                    }`}>
                      {appointment.status === 'confirmed' ? 'مؤكد' : 'قيد الانتظار'}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <button className="w-full py-3 px-4 bg-primary hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all">
              احجز موعد جديد
            </button>
          </SectionStack>
        </AppCard>

        {/* Medication Reminders */}
        <AppCard>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">تذكير الأدوية</h2>
            <Pill className="w-5 h-5 text-muted-foreground" />
          </div>

          <div className="space-y-3">
            {medications.map((med) => (
              <div key={med.id} className={`
                flex items-center gap-3 p-3 rounded-lg border
                ${med.taken
                  ? 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800'
                  : 'bg-muted border-border'
                }
              `}>
                <input
                  type="checkbox"
                  checked={med.taken}
                  readOnly
                  className="w-5 h-5 rounded border-input text-green-600 focus:ring-green-500"
                />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${med.taken ? 'line-through text-muted-foreground dark:text-muted-foreground' : 'text-foreground'}`}>
                    {med.name}
                  </p>
                  <p className="text-xs text-muted-foreground dark:text-muted-foreground">{med.dosage} - {med.time}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 py-2 px-4 bg-primary/20 dark:bg-blue-950/30 hover:bg-blue-200 dark:hover:bg-blue-900/30 text-primary font-medium rounded-lg transition-colors text-sm">
            إضافة دواء جديد
          </button>
        </AppCard>
      </ResponsiveGrid>

      {/* Recent Lab Results */}
      <AppCard>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">نتائج التحاليل الأخيرة</h2>
          <button className="text-sm text-primary hover:text-primary dark:hover:text-blue-300 font-medium">
            عرض الكل
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">التحليل</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">التاريخ</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">الطبيب</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">الحالة</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">إجراء</th>
              </tr>
            </thead>
            <tbody>
              {recentLabResults.map((result) => (
                <tr key={result.id} className="border-b border-border dark:border-border hover:bg-muted dark:hover:bg-gray-900 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <TestTube className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{result.test}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">{result.date}</td>
                  <td className="py-4 px-4 text-muted-foreground">{result.doctor}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      result.status === 'normal'
                        ? 'bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400'
                        : 'bg-orange-100 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400'
                    }`}>
                      {result.status === 'normal' ? 'طبيعي' : 'يحتاج متابعة'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button className="text-primary hover:text-primary dark:hover:text-blue-300 font-medium text-sm">
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AppCard>

      {/* AI Assistant Card */}
      <div className="bg-primary dark:from-blue-800 dark:via-indigo-900 dark:to-purple-900 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-card/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold">المساعد الذكي</h3>
            <p className="text-blue-100 dark:text-blue-200 text-sm">احصل على استشارة فورية</p>
          </div>
        </div>
        <p className="text-blue-100 dark:text-blue-200 mb-4">
          اسأل المساعد الذكي عن أي استفسارات صحية أو احصل على نصائح طبية فورية
        </p>
        <button className="px-6 py-3 bg-card hover:bg-muted text-primary font-semibold rounded-xl transition-colors shadow-lg">
          بدء محادثة
        </button>
      </div>
    </PageContent>
  );
}
