import { useState } from 'react';
import { FileText, Download, Calendar, Filter, Printer, Share2 } from 'lucide-react';
import { AppCard } from '../AppCard';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid, SectionStack } from '../PageLayout';




interface Report {
  id: string;
  title: string;
  type: 'financial' | 'medical' | 'operational' | 'patient';
  date: string;
  generatedBy: string;
  status: 'completed' | 'pending' | 'scheduled';
  size: string;
}

const mockReports: Report[] = [
  {
    id: '1',
    title: 'تقرير الإيرادات الشهري - مايو 2024',
    type: 'financial',
    date: '2024-05-06',
    generatedBy: 'أحمد محمد',
    status: 'completed',
    size: '2.4 MB',
  },
  {
    id: '2',
    title: 'تقرير المرضى الجدد - أبريل 2024',
    type: 'patient',
    date: '2024-05-01',
    generatedBy: 'فاطمة علي',
    status: 'completed',
    size: '1.8 MB',
  },
  {
    id: '3',
    title: 'تقرير الأداء التشغيلي - الربع الأول',
    type: 'operational',
    date: '2024-04-15',
    generatedBy: 'أحمد محمد',
    status: 'completed',
    size: '3.2 MB',
  },
  {
    id: '4',
    title: 'تقرير جودة الرعاية الطبية',
    type: 'medical',
    date: '2024-04-10',
    generatedBy: 'سارة حسن',
    status: 'completed',
    size: '4.1 MB',
  },
  {
    id: '5',
    title: 'تقرير الإيرادات - يونيو 2024',
    type: 'financial',
    date: '2024-06-01',
    generatedBy: 'النظام',
    status: 'scheduled',
    size: '-',
  },
];

export function Reports() {
  const [filterType, setFilterType] = useState<'all' | 'financial' | 'medical' | 'operational' | 'patient'>('all');

  const filteredReports = mockReports.filter(report =>
    filterType === 'all' || report.type === filterType
  );

  const getTypeBadge = (type: string) => {
    const styles = {
      financial: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
      medical: 'bg-primary/20 dark:bg-blue-900/30 text-primary',
      operational: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      patient: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
    };
    const labels = {
      financial: 'مالي',
      medical: 'طبي',
      operational: 'تشغيلي',
      patient: 'مرضى',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[type as keyof typeof styles]}`}>
        {labels[type as keyof typeof labels]}
      </span>
    );
  };

  return (
    <PageContent>
      {/* Header */}
      <PageHeader
        title={<>التقارير</>}
        description={<>إدارة وتحميل التقارير التفصيلية</>}
        action={(
          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/30">
                    <FileText className="w-5 h-5" />
                    إنشاء تقرير جديد
                  </button>
        )}
      />

      {/* Stats */}
      <ResponsiveGrid variant="stats">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">تقارير مالية</div>
          <div className="text-3xl font-bold">
            {mockReports.filter(r => r.type === 'financial').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">تقارير طبية</div>
          <div className="text-3xl font-bold">
            {mockReports.filter(r => r.type === 'medical').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">تقارير تشغيلية</div>
          <div className="text-3xl font-bold">
            {mockReports.filter(r => r.type === 'operational').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">تقارير المرضى</div>
          <div className="text-3xl font-bold">
            {mockReports.filter(r => r.type === 'patient').length}
          </div>
        </div>
      </ResponsiveGrid>

      {/* Filters */}
      <AppCard>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="px-4 py-3 bg-muted dark:bg-gray-700 border border-border dark:border-gray-600 rounded-xl text-foreground focus:ring-2 focus:ring-ring focus:border-transparent"
            >
              <option value="all">كل الأنواع</option>
              <option value="financial">مالي</option>
              <option value="medical">طبي</option>
              <option value="operational">تشغيلي</option>
              <option value="patient">مرضى</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <select className="px-4 py-3 bg-muted dark:bg-gray-700 border border-border dark:border-gray-600 rounded-xl text-foreground focus:ring-2 focus:ring-ring focus:border-transparent">
              <option>آخر 30 يوم</option>
              <option>آخر 3 أشهر</option>
              <option>آخر 6 أشهر</option>
              <option>السنة الحالية</option>
            </select>
          </div>
        </div>
      </AppCard>

      {/* Reports List */}
      <SectionStack>
        {filteredReports.map((report) => (
          <AppCard
            key={report.id}
            className="hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground truncate">
                      {report.title}
                    </h3>
                    {getTypeBadge(report.type)}
                    {report.status === 'scheduled' && (
                      <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-xs font-medium">
                        مجدول
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{report.date}</span>
                    </div>
                    <div>تم الإنشاء بواسطة: {report.generatedBy}</div>
                    {report.size !== '-' && <div>الحجم: {report.size}</div>}
                  </div>
                </div>
              </div>

              {report.status === 'completed' && (
                <div className="flex items-center gap-2 flex-shrink-0 mr-4">
                  <button className="p-2 hover:bg-primary/10 dark:hover:bg-blue-900/20 text-primary rounded-lg transition-colors" title="تحميل">
                    <Download className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-muted dark:hover:bg-gray-700 text-muted-foreground rounded-lg transition-colors" title="طباعة">
                    <Printer className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg transition-colors" title="مشاركة">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </AppCard>
        ))}
      </SectionStack>
    </PageContent>
  );
}
