import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Activity, BarChart3 } from 'lucide-react';
import { AppCard } from '../AppCard';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid, SectionStack } from '../PageLayout';




export function Statistics() {
  const monthlyData = [
    { month: 'يناير', patients: 120, revenue: 45000, appointments: 180 },
    { month: 'فبراير', patients: 135, revenue: 52000, appointments: 195 },
    { month: 'مارس', patients: 150, revenue: 58000, appointments: 210 },
    { month: 'أبريل', patients: 145, revenue: 55000, appointments: 200 },
    { month: 'مايو', patients: 165, revenue: 62000, appointments: 230 },
  ];

  const specialtyStats = [
    { name: 'قلب وأوعية', patients: 245, percentage: 25, color: 'blue' },
    { name: 'أطفال', patients: 198, percentage: 20, color: 'purple' },
    { name: 'عظام', patients: 176, percentage: 18, color: 'green' },
    { name: 'نساء وولادة', patients: 156, percentage: 16, color: 'pink' },
    { name: 'أخرى', patients: 205, percentage: 21, color: 'gray' },
  ];

  return (
    <PageContent>
      {/* Header */}
      <PageHeader
        title={<>الإحصائيات</>}
        description={<>تحليل شامل لأداء المستشفى</>}
      />

      {/* Overview Stats */}
      <ResponsiveGrid variant="stats">
        <AppCard>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              +12%
            </div>
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">980</div>
          <div className="text-sm text-muted-foreground">إجمالي المرضى</div>
        </AppCard>

        <AppCard>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              +8%
            </div>
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">1,015</div>
          <div className="text-sm text-muted-foreground">إجمالي المواعيد</div>
        </AppCard>

        <AppCard>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              +15%
            </div>
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">272,000 ر.س</div>
          <div className="text-sm text-muted-foreground">الإيرادات الكلية</div>
        </AppCard>

        <AppCard>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="flex items-center gap-1 text-red-600 dark:text-red-400 text-sm font-medium">
              <TrendingDown className="w-4 h-4" />
              -3%
            </div>
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">94.5%</div>
          <div className="text-sm text-muted-foreground">معدل الحضور</div>
        </AppCard>
      </ResponsiveGrid>

      {/* Charts Row */}
      <ResponsiveGrid variant="twoColumns">
        {/* Monthly Trends */}
        <AppCard>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">الاتجاه الشهري</h2>
            <select className="px-4 py-2 bg-muted dark:bg-gray-700 border border-border dark:border-gray-600 rounded-lg text-sm text-foreground">
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>

          <SectionStack>
            {monthlyData.map((data, index) => {
              const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));
              const width = (data.revenue / maxRevenue) * 100;
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">{data.month}</span>
                    <span className="text-sm text-muted-foreground">{data.revenue.toLocaleString()} ر.س</span>
                  </div>
                  <div className="w-full bg-muted dark:bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-primary h-3 rounded-full transition-all duration-500"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">{data.patients} مريض</span>
                    <span className="text-xs text-muted-foreground">{data.appointments} موعد</span>
                  </div>
                </div>
              );
            })}
          </SectionStack>
        </AppCard>

        {/* Specialty Distribution */}
        <AppCard>
          <h2 className="text-xl font-bold text-foreground mb-6">التوزيع حسب التخصص</h2>
          <div className="space-y-5">
            {specialtyStats.map((specialty, index) => {
              const colors = {
                blue: 'from-blue-500 to-blue-600',
                purple: 'from-purple-500 to-purple-600',
                green: 'from-green-500 to-green-600',
                pink: 'from-pink-500 to-pink-600',
                gray: 'from-gray-500 to-gray-600',
              };
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">{specialty.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground">{specialty.patients} مريض</span>
                      <span className="text-sm font-semibold text-foreground">{specialty.percentage}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-muted dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className={`bg-gradient-to-r ${colors[specialty.color as keyof typeof colors]} h-2.5 rounded-full transition-all duration-500`}
                      style={{ width: `${specialty.percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </AppCard>
      </ResponsiveGrid>

      {/* Additional Stats */}
      <ResponsiveGrid variant="sidebar">
        {/* Top Doctors */}
        <AppCard>
          <h2 className="text-xl font-bold text-foreground mb-4">أفضل الأطباء</h2>
          <div className="space-y-3">
            {[
              { name: 'د. فاطمة علي', rating: 4.9, patients: 198 },
              { name: 'د. أحمد محمد', rating: 4.8, patients: 145 },
              { name: 'د. نورا حسن', rating: 4.7, patients: 156 },
            ].map((doctor, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted dark:bg-gray-700/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{doctor.name}</div>
                    <div className="text-sm text-muted-foreground">{doctor.patients} مريض</div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-foreground">{doctor.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </AppCard>

        {/* Revenue Breakdown */}
        <AppCard>
          <h2 className="text-xl font-bold text-foreground mb-4">تفصيل الإيرادات</h2>
          <SectionStack>
            {[
              { label: 'المواعيد', amount: 180000, color: 'blue' },
              { label: 'العمليات', amount: 52000, color: 'purple' },
              { label: 'التحاليل', amount: 25000, color: 'green' },
              { label: 'أخرى', amount: 15000, color: 'orange' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full bg-${item.color}-500`} />
                  <span className="text-muted-foreground">{item.label}</span>
                </div>
                <span className="font-semibold text-foreground">
                  {item.amount.toLocaleString()} ر.س
                </span>
              </div>
            ))}
          </SectionStack>
        </AppCard>

        {/* Performance Metrics */}
        <AppCard>
          <h2 className="text-xl font-bold text-foreground mb-4">مؤشرات الأداء</h2>
          <SectionStack>
            {[
              { label: 'رضا المرضى', value: 92, color: 'green' },
              { label: 'وقت الانتظار', value: 78, color: 'yellow' },
              { label: 'جودة الخدمة', value: 95, color: 'blue' },
              { label: 'كفاءة العمليات', value: 88, color: 'purple' },
            ].map((metric, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">{metric.label}</span>
                  <span className="text-sm font-semibold text-foreground">{metric.value}%</span>
                </div>
                <div className="w-full bg-muted dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`bg-${metric.color}-500 h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            ))}
          </SectionStack>
        </AppCard>
      </ResponsiveGrid>
    </PageContent>
  );
}
