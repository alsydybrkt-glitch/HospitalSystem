import { Calendar, Users, FileText, Clock, Video, Pill, Activity, Bell } from 'lucide-react';
import { AppCard } from '../AppCard';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid, SectionStack } from '../PageLayout';
import { StatCard } from '../StatCard';




export function DoctorDashboard() {
  const stats = [
    {
      title: 'مواعيد اليوم',
      value: '12',
      subtitle: '3 قادمة',
      icon: Calendar,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'إجمالي المرضى',
      value: '156',
      subtitle: '+8 هذا الأسبوع',
      icon: Users,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'الاستشارات عن بُعد',
      value: '5',
      subtitle: 'اليوم',
      icon: Video,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'الوصفات الجديدة',
      value: '18',
      subtitle: 'هذا الأسبوع',
      icon: Pill,
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const todayAppointments = [
    {
      id: 1,
      patient: 'أحمد محمود',
      time: '09:00 ص',
      type: 'كشف عام',
      status: 'completed',
    },
    {
      id: 2,
      patient: 'سارة أحمد',
      time: '10:30 ص',
      type: 'متابعة',
      status: 'in-progress',
    },
    {
      id: 3,
      patient: 'محمد حسن',
      time: '11:00 ص',
      type: 'استشارة عن بُعد',
      status: 'upcoming',
    },
    {
      id: 4,
      patient: 'فاطمة علي',
      time: '02:00 م',
      type: 'كشف عام',
      status: 'upcoming',
    },
    {
      id: 5,
      patient: 'خالد سعيد',
      time: '03:30 م',
      type: 'متابعة',
      status: 'upcoming',
    },
  ];

  const recentPatients = [
    { id: 1, name: 'أحمد محمود', age: 45, lastVisit: 'اليوم', condition: 'متابعة ضغط الدم' },
    { id: 2, name: 'سارة أحمد', age: 32, lastVisit: 'أمس', condition: 'فحص روتيني' },
    { id: 3, name: 'محمد حسن', age: 28, lastVisit: 'منذ يومين', condition: 'ألم في الصدر' },
    { id: 4, name: 'فاطمة علي', age: 55, lastVisit: 'منذ 3 أيام', condition: 'متابعة سكري' },
  ];

  const notifications = [
    { id: 1, message: 'تذكير: موعد مع محمد حسن الساعة 11:00 ص', time: 'منذ 5 دقائق', type: 'appointment' },
    { id: 2, message: 'نتائج تحليل جديدة متاحة لأحمد محمود', time: 'منذ 30 دقيقة', type: 'lab' },
    { id: 3, message: 'طلب تجديد وصفة طبية من سارة أحمد', time: 'منذ ساعة', type: 'prescription' },
  ];

  return (
    <PageContent>
      {/* Header */}
      <PageHeader
        title={<>لوحة تحكم الطبيب</>}
        description={<>مرحباً د. محمد أحمد - لديك {todayAppointments.filter(a => a.status === 'upcoming').length} مواعيد قادمة اليوم</>}
      />

      {/* Stats Cards */}
      <ResponsiveGrid variant="dashboardStats">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            icon={stat.icon}
            title={stat.title}
            value={stat.value}
            iconColor={stat.color}
            description={stat.subtitle}
          />
        ))}
      </ResponsiveGrid>

      <ResponsiveGrid variant="sidebar">
        {/* Today's Appointments */}
        <AppCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">مواعيد اليوم</h2>
            <button className="text-sm text-primary hover:text-primary dark:hover:text-blue-300 font-medium">
              عرض الكل
            </button>
          </div>

          <div className="space-y-3">
            {todayAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className={`
                  flex items-center gap-4 p-4 rounded-xl border transition-all
                  ${appointment.status === 'completed'
                    ? 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800'
                    : appointment.status === 'in-progress'
                    ? 'bg-primary/10 dark:bg-blue-950/30 border-primary/20'
                    : 'bg-muted border-border'
                  }
                `}
              >
                <div className="flex-shrink-0">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center font-bold text-white
                    ${appointment.status === 'completed'
                      ? 'bg-green-500'
                      : appointment.status === 'in-progress'
                      ? 'bg-primary'
                      : 'bg-gray-400'
                    }
                  `}>
                    {appointment.patient.charAt(0)}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground">{appointment.patient}</p>
                  <p className="text-sm text-muted-foreground">{appointment.type}</p>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">{appointment.time}</span>
                </div>
                <div>
                  <span className={`
                    px-3 py-1 rounded-full text-xs font-semibold
                    ${appointment.status === 'completed'
                      ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                      : appointment.status === 'in-progress'
                      ? 'bg-primary/20 dark:bg-blue-900 text-primary'
                      : 'bg-muted text-muted-foreground'
                    }
                  `}>
                    {appointment.status === 'completed' ? 'مكتمل' : appointment.status === 'in-progress' ? 'جاري' : 'قادم'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </AppCard>

        {/* Notifications */}
        <AppCard>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">الإشعارات</h2>
            <Bell className="w-5 h-5 text-muted-foreground" />
          </div>

          <SectionStack>
            {notifications.map((notification) => (
              <div key={notification.id} className="flex items-start gap-3 pb-4 border-b border-border dark:border-border last:border-0 last:pb-0">
                <div className={`
                  w-2 h-2 rounded-full mt-2 flex-shrink-0
                  ${notification.type === 'appointment' ? 'bg-primary' : notification.type === 'lab' ? 'bg-green-500' : 'bg-orange-500'}
                `}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{notification.message}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </SectionStack>
        </AppCard>
      </ResponsiveGrid>

      {/* Recent Patients */}
      <AppCard>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">المرضى الحديثون</h2>
          <button className="text-sm text-primary hover:text-primary dark:hover:text-blue-300 font-medium">
            عرض الكل
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">المريض</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">العمر</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">آخر زيارة</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">الحالة</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">إجراء</th>
              </tr>
            </thead>
            <tbody>
              {recentPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-border dark:border-border hover:bg-muted dark:hover:bg-gray-900 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                        {patient.name.charAt(0)}
                      </div>
                      <span className="font-medium text-foreground">{patient.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">{patient.age} سنة</td>
                  <td className="py-4 px-4 text-muted-foreground">{patient.lastVisit}</td>
                  <td className="py-4 px-4 text-muted-foreground">{patient.condition}</td>
                  <td className="py-4 px-4">
                    <button className="text-primary hover:text-primary dark:hover:text-blue-300 font-medium text-sm">
                      عرض الملف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AppCard>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: FileText, label: 'إضافة تقرير طبي', color: 'blue' },
          { icon: Pill, label: 'كتابة وصفة طبية', color: 'green' },
          { icon: Activity, label: 'عرض التحاليل', color: 'purple' },
          { icon: Video, label: 'بدء استشارة عن بُعد', color: 'orange' },
        ].map((action, index) => (
          <button
            key={index}
            className={`
              p-4 bg-card rounded-xl border border-border
              hover:shadow-md transition-all duration-200 flex items-center gap-3
            `}
          >
            <div className={`w-10 h-10 rounded-lg bg-${action.color}-100 dark:bg-${action.color}-950/30 flex items-center justify-center`}>
              <action.icon className={`w-5 h-5 text-${action.color}-600 dark:text-${action.color}-400`} />
            </div>
            <span className="font-medium text-foreground">{action.label}</span>
          </button>
        ))}
      </div>
    </PageContent>
  );
}
