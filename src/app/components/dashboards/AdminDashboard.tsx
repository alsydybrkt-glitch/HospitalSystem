import { Users, Calendar, DollarSign, Activity, UserCheck, Clock, AlertCircle } from 'lucide-react';
import { AppCard } from '../AppCard';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid, SectionStack } from '../PageLayout';
import { StatCard } from '../StatCard';




export function AdminDashboard() {
  const stats = [
    {
      title: 'إجمالي الأطباء',
      value: '245',
      change: '+12%',
      trend: 'up',
      icon: UserCheck,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'إجمالي المرضى',
      value: '8,547',
      change: '+23%',
      trend: 'up',
      icon: Users,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'الإيرادات الشهرية',
      value: '524,000 ر.س',
      change: '+18%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'المواعيد اليوم',
      value: '156',
      change: '+8%',
      trend: 'up',
      icon: Calendar,
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const recentActivities = [
    { id: 1, action: 'تسجيل طبيب جديد', user: 'د. أحمد محمود', time: 'منذ 5 دقائق', type: 'success' },
    { id: 2, action: 'حجز موعد جديد', user: 'مريم أحمد', time: 'منذ 12 دقيقة', type: 'info' },
    { id: 3, action: 'دفع فاتورة', user: 'محمد سعيد', time: 'منذ 23 دقيقة', type: 'success' },
    { id: 4, action: 'تحديث ملف طبي', user: 'د. سارة حسن', time: 'منذ ساعة', type: 'info' },
    { id: 5, action: 'شكوى جديدة', user: 'أحمد علي', time: 'منذ ساعتين', type: 'warning' },
  ];

  const appointmentStats = {
    total: 1247,
    completed: 892,
    pending: 245,
    cancelled: 110,
  };

  return (
    <PageContent>
      {/* Header */}
      <PageHeader
        title={<>لوحة تحكم المدير</>}
        description={<>نظرة شاملة على أداء النظام والإحصائيات</>}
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
            trend={{ value: stat.change, direction: stat.trend as 'up' | 'down' | 'neutral' }}
          />
        ))}
      </ResponsiveGrid>

      <ResponsiveGrid variant="sidebar">
        {/* Appointment Analytics */}
        <AppCard className="lg:col-span-2">
          <h2 className="text-xl font-bold text-foreground mb-6">تحليل المواعيد</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-primary/10 dark:bg-blue-950/30 rounded-xl">
              <div className="text-2xl font-bold text-primary mb-1">
                {appointmentStats.total}
              </div>
              <div className="text-sm text-muted-foreground">الإجمالي</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-950/30 rounded-xl">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
                {appointmentStats.completed}
              </div>
              <div className="text-sm text-muted-foreground">مكتمل</div>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/30 rounded-xl">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                {appointmentStats.pending}
              </div>
              <div className="text-sm text-muted-foreground">قيد الانتظار</div>
            </div>
            <div className="text-center p-4 bg-red-50 dark:bg-red-950/30 rounded-xl">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400 mb-1">
                {appointmentStats.cancelled}
              </div>
              <div className="text-sm text-muted-foreground">ملغي</div>
            </div>
          </div>

          {/* Simple Bar Chart Representation */}
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">نسبة الإكمال</span>
                <span className="text-sm font-semibold text-foreground">71.5%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full" style={{ width: '71.5%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">نسبة الإلغاء</span>
                <span className="text-sm font-semibold text-foreground">8.8%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full" style={{ width: '8.8%' }}></div>
              </div>
            </div>
          </div>
        </AppCard>

        {/* Recent Activity */}
        <AppCard>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">آخر النشاطات</h2>
            <Activity className="w-5 h-5 text-muted-foreground" />
          </div>

          <SectionStack>
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-border dark:border-border last:border-0 last:pb-0">
                <div className={`
                  w-2 h-2 rounded-full mt-2 flex-shrink-0
                  ${activity.type === 'success' ? 'bg-green-500' : activity.type === 'warning' ? 'bg-orange-500' : 'bg-primary'}
                `}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.user}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </SectionStack>
        </AppCard>
      </ResponsiveGrid>

      {/* System Statistics */}
      <ResponsiveGrid variant="twoColumns">
        <AppCard>
          <h2 className="text-xl font-bold text-foreground mb-6">إحصائيات الأطباء</h2>
          <SectionStack>
            {[
              { specialty: 'القلب والأوعية الدموية', count: 45, color: 'blue' },
              { specialty: 'الأطفال', count: 38, color: 'purple' },
              { specialty: 'الأسنان', count: 52, color: 'green' },
              { specialty: 'العظام', count: 31, color: 'orange' },
              { specialty: 'الجلدية', count: 28, color: 'pink' },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">{item.specialty}</span>
                  <span className="text-sm font-semibold text-foreground">{item.count}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`bg-${item.color}-500 h-2 rounded-full`}
                    style={{ width: `${(item.count / 52) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </SectionStack>
        </AppCard>

        <AppCard>
          <h2 className="text-xl font-bold text-foreground mb-6">تنبيهات النظام</h2>
          <div className="space-y-3">
            {[
              { message: 'تحتاج 15 فاتورة إلى مراجعة', type: 'warning' },
              { message: '3 شكاوى جديدة تحتاج إلى رد', type: 'error' },
              { message: 'تحديث النظام متاح', type: 'info' },
              { message: 'نسخة احتياطية تمت بنجاح', type: 'success' },
            ].map((alert, index) => (
              <div
                key={index}
                className={`
                  flex items-start gap-3 p-3 rounded-lg
                  ${alert.type === 'warning' ? 'bg-orange-50 dark:bg-orange-950/30' : ''}
                  ${alert.type === 'error' ? 'bg-red-50 dark:bg-red-950/30' : ''}
                  ${alert.type === 'info' ? 'bg-primary/10 dark:bg-blue-950/30' : ''}
                  ${alert.type === 'success' ? 'bg-green-50 dark:bg-green-950/30' : ''}
                `}
              >
                <AlertCircle className={`
                  w-5 h-5 flex-shrink-0 mt-0.5
                  ${alert.type === 'warning' ? 'text-orange-600 dark:text-orange-400' : ''}
                  ${alert.type === 'error' ? 'text-red-600 dark:text-red-400' : ''}
                  ${alert.type === 'info' ? 'text-primary' : ''}
                  ${alert.type === 'success' ? 'text-green-600 dark:text-green-400' : ''}
                `} />
                <p className="text-sm text-muted-foreground">{alert.message}</p>
              </div>
            ))}
          </div>
        </AppCard>
      </ResponsiveGrid>
    </PageContent>
  );
}
