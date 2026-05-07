import { useState, useMemo } from 'react';
import { AlertCircle, Clock, MessageSquare, CheckCircle, XCircle } from 'lucide-react';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid } from '../PageLayout';
import { EntityTable, Column } from '../../../components/ui/EntityTable';
import { DataToolbar, FilterConfig } from '../../../components/ui/DataToolbar';
import Badge from '../../../components/ui/Badge';
import StatusBadge from '../../../components/ui/StatusBadge';
import ActionIconButton from '../../../components/ui/ActionIconButton';
import Button from '../../../components/ui/Button';

interface Complaint {
  id: string;
  ticketNumber: string;
  patientName: string;
  subject: string;
  category: 'service' | 'staff' | 'facility' | 'billing' | 'medical' | 'other';
  description: string;
  status: 'new' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  submittedDate: string;
  assignedTo?: string;
}

const mockComplaints: Complaint[] = [
  {
    id: '1',
    ticketNumber: 'CMPL-2024-078',
    patientName: 'علي حسن',
    subject: 'تأخير في الموعد',
    category: 'service',
    description: 'انتظرت أكثر من ساعة بعد موعدي المحدد مع د. أحمد محمد دون إخطار مسبق',
    status: 'new',
    priority: 'high',
    submittedDate: '2024-05-06 14:00',
  },
  {
    id: '2',
    ticketNumber: 'CMPL-2024-077',
    patientName: 'فاطمة يوسف',
    subject: 'خطأ في الفاتورة',
    category: 'billing',
    description: 'تم احتساب مبلغ أكبر من المتفق عليه في الفاتورة رقم INV-2024-003',
    status: 'in_progress',
    priority: 'medium',
    submittedDate: '2024-05-06 12:30',
    assignedTo: 'أحمد محمد',
  },
  {
    id: '3',
    ticketNumber: 'CMPL-2024-076',
    patientName: 'محمد عبدالله',
    subject: 'نظافة الانتظار',
    category: 'facility',
    description: 'صالة الانتظار في الطابق الثاني غير نظيفة وتحتاج لتحسين',
    status: 'resolved',
    priority: 'low',
    submittedDate: '2024-05-05 16:15',
    assignedTo: 'سارة حسن',
  },
  {
    id: '4',
    ticketNumber: 'CMPL-2024-075',
    patientName: 'سارة أحمد',
    subject: 'تعامل غير لائق من الموظف',
    category: 'staff',
    description: 'تعرضت لمعاملة غير مهنية من أحد موظفي الاستقبال',
    status: 'in_progress',
    priority: 'urgent',
    submittedDate: '2024-05-05 14:20',
    assignedTo: 'أحمد محمد',
  },
  {
    id: '5',
    ticketNumber: 'CMPL-2024-074',
    patientName: 'عمر خالد',
    subject: 'جودة الخدمة الطبية',
    category: 'medical',
    description: 'لم يتم شرح التشخيص والعلاج بشكل كافٍ من قبل الطبيب',
    status: 'closed',
    priority: 'medium',
    submittedDate: '2024-05-04 11:00',
    assignedTo: 'فاطمة علي',
  },
];

export function Complaints() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const filteredComplaints = useMemo(() => {
    return mockComplaints.filter(complaint => {
      const matchesSearch = complaint.ticketNumber.includes(searchTerm) ||
                           complaint.patientName.includes(searchTerm) ||
                           complaint.subject.includes(searchTerm);
      const matchesCategory = filterCategory === 'all' || complaint.category === filterCategory;
      const matchesStatus = filterStatus === 'all' || complaint.status === filterStatus;
      const matchesPriority = filterPriority === 'all' || complaint.priority === filterPriority;
      return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
    });
  }, [searchTerm, filterCategory, filterStatus, filterPriority]);

  const columns: Column<Complaint>[] = [
    {
      header: 'رقم التذكرة',
      key: 'ticketNumber',
      accessor: (row) => <span className="font-medium text-primary">{row.ticketNumber}</span>,
      sortable: true,
    },
    {
      header: 'المريض',
      key: 'patientName',
      sortable: true,
    },
    {
      header: 'الموضوع',
      key: 'subject',
      className: 'max-w-xs truncate',
    },
    {
      header: 'الفئة',
      key: 'category',
      accessor: (row) => {
        const labels: Record<string, string> = {
          service: 'الخدمة',
          staff: 'الموظفين',
          facility: 'المرافق',
          billing: 'الفوترة',
          medical: 'طبي',
          other: 'أخرى',
        };
        const variants: Record<string, any> = {
          service: 'info',
          staff: 'secondary',
          facility: 'warning',
          billing: 'success',
          medical: 'destructive',
          other: 'muted',
        };
        return <Badge variant={variants[row.category]}>{labels[row.category]}</Badge>;
      },
      sortable: true,
    },
    {
      header: 'الأولوية',
      key: 'priority',
      accessor: (row) => {
        const labels: Record<string, string> = {
          low: 'منخفضة',
          medium: 'متوسطة',
          high: 'عالية',
          urgent: 'عاجلة',
        };
        const variants: Record<string, any> = {
          low: 'muted',
          medium: 'info',
          high: 'warning',
          urgent: 'destructive',
        };
        return <Badge variant={variants[row.priority]}>{labels[row.priority]}</Badge>;
      },
      sortable: true,
    },
    {
      header: 'الحالة',
      key: 'status',
      accessor: (row) => {
        const configs: Record<string, any> = {
          new: { label: 'جديدة', variant: 'info' },
          in_progress: { label: 'قيد المعالجة', variant: 'warning' },
          resolved: { label: 'محلولة', variant: 'success' },
          closed: { label: 'مغلقة', variant: 'muted' },
        };
        const config = configs[row.status];
        return (
          <StatusBadge variant={config.variant}>
            {config.label}
          </StatusBadge>
        );
      },
      sortable: true,
    },
  ];

  const filters: FilterConfig[] = [
    {
      label: 'الفئة',
      key: 'category',
      value: filterCategory,
      onChange: setFilterCategory,
      options: [
        { label: 'الخدمة', value: 'service' },
        { label: 'الموظفين', value: 'staff' },
        { label: 'المرافق', value: 'facility' },
        { label: 'الفوترة', value: 'billing' },
        { label: 'طبي', value: 'medical' },
      ],
    },
    {
      label: 'الأولوية',
      key: 'priority',
      value: filterPriority,
      onChange: setFilterPriority,
      options: [
        { label: 'منخفضة', value: 'low' },
        { label: 'متوسطة', value: 'medium' },
        { label: 'عالية', value: 'high' },
        { label: 'عاجلة', value: 'urgent' },
      ],
    },
    {
      label: 'الحالة',
      key: 'status',
      value: filterStatus,
      onChange: setFilterStatus,
      options: [
        { label: 'جديدة', value: 'new' },
        { label: 'قيد المعالجة', value: 'in_progress' },
        { label: 'محلولة', value: 'resolved' },
        { label: 'مغلقة', value: 'closed' },
      ],
    },
  ];

  const renderActions = (row: Complaint) => (
    <div className="flex items-center justify-center gap-1">
      <ActionIconButton action="view" tooltip="التفاصيل" icon={MessageSquare} />
    </div>
  );

  return (
    <PageContent>
      <PageHeader
        title={<>الشكاوى</>}
        description={<>إدارة ومتابعة شكاوى المرضى</>}
      />

      <ResponsiveGrid variant="stats">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">جديدة</div>
          </div>
          <div className="text-3xl font-bold">{mockComplaints.filter(c => c.status === 'new').length}</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">قيد المعالجة</div>
          </div>
          <div className="text-3xl font-bold">{mockComplaints.filter(c => c.status === 'in_progress').length}</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">محلولة</div>
          </div>
          <div className="text-3xl font-bold">{mockComplaints.filter(c => c.status === 'resolved').length}</div>
        </div>
        <div className="bg-gradient-to-br from-gray-500 to-gray-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">مغلقة</div>
          </div>
          <div className="text-3xl font-bold">{mockComplaints.filter(c => c.status === 'closed').length}</div>
        </div>
      </ResponsiveGrid>

      <div className="mt-8 space-y-4">
        <DataToolbar
          search={{
            value: searchTerm,
            onChange: setSearchTerm,
            placeholder: "البحث عن شكوى...",
          }}
          filters={filters}
          exportActions={[
            { label: 'تصدير PDF', format: 'pdf', onClick: () => {} },
            { label: 'تصدير Excel', format: 'excel', onClick: () => {} },
          ]}
        />

        <EntityTable
          data={filteredComplaints}
          columns={columns}
          actions={renderActions}
          pagination={{
            currentPage: 1,
            totalPages: 1,
            totalItems: filteredComplaints.length,
            onPageChange: () => {},
          }}
        />
      </div>
    </PageContent>
  );
}
