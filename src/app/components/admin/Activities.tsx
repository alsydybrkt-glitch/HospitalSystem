import { useState, useMemo } from 'react';
import { User, Calendar, FileText, DollarSign, UserPlus, UserMinus, Clock, Activity } from 'lucide-react';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid } from '../PageLayout';
import { EntityTable, Column } from '../../../components/ui/EntityTable';
import { DataToolbar, FilterConfig } from '../../../components/ui/DataToolbar';
import Badge from '../../../components/ui/Badge';

interface ActivityLog {
  id: string;
  type: 'login' | 'logout' | 'appointment' | 'payment' | 'record' | 'user_added' | 'user_removed';
  user: string;
  userRole: 'admin' | 'doctor' | 'patient' | 'staff';
  action: string;
  description: string;
  timestamp: string;
  ipAddress?: string;
}

const mockActivities: ActivityLog[] = [
  {
    id: '1',
    type: 'appointment',
    user: 'محمد عبدالله',
    userRole: 'patient',
    action: 'حجز موعد',
    description: 'حجز موعد مع د. أحمد محمد - قسم القلب',
    timestamp: '2024-05-06 14:30',
    ipAddress: '192.168.1.100',
  },
  {
    id: '2',
    type: 'payment',
    user: 'سارة أحمد',
    userRole: 'patient',
    action: 'دفع فاتورة',
    description: 'دفع فاتورة رقم INV-2024-045 بمبلغ 500 ر.س',
    timestamp: '2024-05-06 14:15',
    ipAddress: '192.168.1.101',
  },
  {
    id: '3',
    type: 'user_added',
    user: 'أحمد محمد',
    userRole: 'admin',
    action: 'إضافة مستخدم',
    description: 'إضافة طبيب جديد: د. خالد العمري - تخصص عظام',
    timestamp: '2024-05-06 13:45',
    ipAddress: '192.168.1.50',
  },
  {
    id: '4',
    type: 'record',
    user: 'د. فاطمة علي',
    userRole: 'doctor',
    action: 'تحديث سجل طبي',
    description: 'تحديث السجل الطبي للمريض: علي حسن',
    timestamp: '2024-05-06 13:20',
    ipAddress: '192.168.1.75',
  },
  {
    id: '5',
    type: 'login',
    user: 'د. نورا حسن',
    userRole: 'doctor',
    action: 'تسجيل دخول',
    description: 'تسجيل دخول للنظام',
    timestamp: '2024-05-06 13:00',
    ipAddress: '192.168.1.80',
  },
  {
    id: '6',
    type: 'appointment',
    user: 'فاطمة يوسف',
    userRole: 'patient',
    action: 'إلغاء موعد',
    description: 'إلغاء موعد مع د. نورا حسن',
    timestamp: '2024-05-06 12:45',
    ipAddress: '192.168.1.102',
  },
];

export function Activities() {
  const [filterType, setFilterType] = useState('all');
  const [filterRole, setFilterRole] = useState('all');

  const filteredActivities = useMemo(() => {
    return mockActivities.filter(activity => {
      const matchesType = filterType === 'all' || activity.type === filterType;
      const matchesRole = filterRole === 'all' || activity.userRole === filterRole;
      return matchesType && matchesRole;
    });
  }, [filterType, filterRole]);

  const columns: Column<ActivityLog>[] = [
    {
      header: 'المستخدم',
      key: 'user',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
            {row.user.charAt(0)}
          </div>
          <div>
            <div className="font-medium">{row.user}</div>
            <Badge variant="muted" className="text-[10px] h-4 px-1">{row.userRole}</Badge>
          </div>
        </div>
      ),
      sortable: true,
    },
    {
      header: 'النشاط',
      key: 'action',
      accessor: (row) => {
        const icons: Record<string, any> = {
          login: User,
          appointment: Calendar,
          payment: DollarSign,
          record: FileText,
          user_added: UserPlus,
          user_removed: UserMinus,
        };
        const colors: Record<string, string> = {
          login: 'text-success',
          appointment: 'text-info',
          payment: 'text-purple-500',
          record: 'text-warning',
          user_added: 'text-cyan-500',
          user_removed: 'text-destructive',
        };
        const Icon = icons[row.type] || Activity;
        return (
          <div className="flex items-center gap-2">
            <Icon className={`w-4 h-4 ${colors[row.type] || 'text-muted-foreground'}`} />
            <span className="font-medium">{row.action}</span>
          </div>
        );
      },
    },
    {
      header: 'الوصف',
      key: 'description',
      className: 'hidden md:table-cell text-muted-foreground max-w-xs truncate',
    },
    {
      header: 'الوقت',
      key: 'timestamp',
      accessor: (row) => (
        <div className="flex items-center gap-1 text-muted-foreground text-sm">
          <Clock className="w-3 h-3" />
          <span>{row.timestamp}</span>
        </div>
      ),
      sortable: true,
    },
    {
      header: 'IP Address',
      key: 'ipAddress',
      className: 'hidden lg:table-cell text-xs font-mono text-muted-foreground',
    },
  ];

  const filters: FilterConfig[] = [
    {
      label: 'نوع النشاط',
      key: 'type',
      value: filterType,
      onChange: setFilterType,
      options: [
        { label: 'تسجيل دخول', value: 'login' },
        { label: 'مواعيد', value: 'appointment' },
        { label: 'مدفوعات', value: 'payment' },
        { label: 'سجلات طبية', value: 'record' },
        { label: 'إضافة مستخدمين', value: 'user_added' },
        { label: 'حذف مستخدمين', value: 'user_removed' },
      ],
    },
    {
      label: 'الدور',
      key: 'role',
      value: filterRole,
      onChange: setFilterRole,
      options: [
        { label: 'مدير', value: 'admin' },
        { label: 'طبيب', value: 'doctor' },
        { label: 'مريض', value: 'patient' },
        { label: 'موظف', value: 'staff' },
      ],
    },
  ];

  return (
    <PageContent>
      <PageHeader
        title={<>سجل النشاطات</>}
        description={<>متابعة جميع الأنشطة والعمليات في النظام</>}
      />

      <ResponsiveGrid variant="statsFive">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">إجمالي النشاطات</div>
          <div className="text-3xl font-bold">{mockActivities.length}</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">تسجيلات دخول</div>
          <div className="text-3xl font-bold">{mockActivities.filter(a => a.type === 'login').length}</div>
        </div>
        <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">المواعيد</div>
          <div className="text-3xl font-bold">{mockActivities.filter(a => a.type === 'appointment').length}</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">المدفوعات</div>
          <div className="text-3xl font-bold">{mockActivities.filter(a => a.type === 'payment').length}</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">السجلات</div>
          <div className="text-3xl font-bold">{mockActivities.filter(a => a.type === 'record').length}</div>
        </div>
      </ResponsiveGrid>

      <div className="mt-8 space-y-4">
        <DataToolbar
          filters={filters}
          exportActions={[
            { label: 'تصدير PDF', format: 'pdf', onClick: () => {} },
            { label: 'تصدير Excel', format: 'excel', onClick: () => {} },
          ]}
        />

        <EntityTable
          data={filteredActivities}
          columns={columns}
          pagination={{
            currentPage: 1,
            totalPages: 1,
            totalItems: filteredActivities.length,
            onPageChange: () => {},
          }}
        />
      </div>
    </PageContent>
  );
}
