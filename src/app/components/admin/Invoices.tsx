import { useState, useMemo } from 'react';
import { Plus, DollarSign, Clock, XCircle, CheckCircle } from 'lucide-react';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid } from '../PageLayout';
import { EntityTable, Column } from '../../../components/ui/EntityTable';
import { DataToolbar, FilterConfig } from '../../../components/ui/DataToolbar';
import Badge from '../../../components/ui/Badge';
import StatusBadge from '../../../components/ui/StatusBadge';
import ActionIconButton from '../../../components/ui/ActionIconButton';
import Button from '../../../components/ui/Button';

interface Invoice {
  id: string;
  invoiceNumber: string;
  patientName: string;
  doctor: string;
  service: string;
  amount: number;
  date: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue' | 'cancelled';
  paymentMethod?: string;
}

const mockInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    patientName: 'محمد عبدالله',
    doctor: 'د. أحمد محمد',
    service: 'كشف قلب',
    amount: 500,
    date: '2024-05-06',
    dueDate: '2024-05-20',
    status: 'paid',
    paymentMethod: 'بطاقة ائتمان',
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    patientName: 'سارة أحمد',
    doctor: 'د. فاطمة علي',
    service: 'فحص شامل',
    amount: 800,
    date: '2024-05-05',
    dueDate: '2024-05-19',
    status: 'pending',
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    patientName: 'علي حسن',
    doctor: 'د. خالد سعيد',
    service: 'عملية عظام',
    amount: 5000,
    date: '2024-04-28',
    dueDate: '2024-05-12',
    status: 'overdue',
  },
  {
    id: '4',
    invoiceNumber: 'INV-2024-004',
    patientName: 'فاطمة يوسف',
    doctor: 'د. نورا حسن',
    service: 'متابعة حمل',
    amount: 350,
    date: '2024-05-04',
    dueDate: '2024-05-18',
    status: 'paid',
    paymentMethod: 'نقدي',
  },
  {
    id: '5',
    invoiceNumber: 'INV-2024-005',
    patientName: 'عمر خالد',
    doctor: 'د. أحمد محمد',
    service: 'تخطيط قلب',
    amount: 300,
    date: '2024-05-03',
    dueDate: '2024-05-17',
    status: 'cancelled',
  },
];

export function Invoices() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredInvoices = useMemo(() => {
    return mockInvoices.filter(invoice => {
      const matchesSearch = invoice.invoiceNumber.includes(searchTerm) ||
                           invoice.patientName.includes(searchTerm) ||
                           invoice.doctor.includes(searchTerm);
      const matchesFilter = filterStatus === 'all' || invoice.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filterStatus]);

  const totalRevenue = mockInvoices
    .filter(i => i.status === 'paid')
    .reduce((sum, i) => sum + i.amount, 0);

  const pendingAmount = mockInvoices
    .filter(i => i.status === 'pending')
    .reduce((sum, i) => sum + i.amount, 0);

  const overdueAmount = mockInvoices
    .filter(i => i.status === 'overdue')
    .reduce((sum, i) => sum + i.amount, 0);

  const columns: Column<Invoice>[] = [
    {
      header: 'رقم الفاتورة',
      key: 'invoiceNumber',
      accessor: (row) => (
        <span className="font-medium text-primary">{row.invoiceNumber}</span>
      ),
      sortable: true,
    },
    {
      header: 'المريض',
      key: 'patientName',
      sortable: true,
    },
    {
      header: 'الطبيب',
      key: 'doctor',
      className: 'hidden md:table-cell text-muted-foreground',
    },
    {
      header: 'الخدمة',
      key: 'service',
      className: 'hidden lg:table-cell',
    },
    {
      header: 'المبلغ',
      key: 'amount',
      accessor: (row) => (
        <span className="font-bold">{row.amount.toLocaleString()} ر.س</span>
      ),
      sortable: true,
    },
    {
      header: 'التاريخ',
      key: 'date',
      className: 'hidden xl:table-cell text-sm',
    },
    {
      header: 'الحالة',
      key: 'status',
      accessor: (row) => {
        const variants: Record<string, any> = {
          paid: { label: 'مدفوعة', variant: 'success' },
          pending: { label: 'معلقة', variant: 'warning' },
          overdue: { label: 'متأخرة', variant: 'danger' },
          cancelled: { label: 'ملغاة', variant: 'muted' },
        };
        const config = variants[row.status];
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
      label: 'الحالة',
      key: 'status',
      value: filterStatus,
      onChange: setFilterStatus,
      options: [
        { label: 'مدفوعة', value: 'paid' },
        { label: 'معلقة', value: 'pending' },
        { label: 'متأخرة', value: 'overdue' },
        { label: 'ملغاة', value: 'cancelled' },
      ],
    },
  ];

  const renderActions = (row: Invoice) => (
    <div className="flex items-center justify-center gap-1">
      <ActionIconButton action="view" />
      <ActionIconButton action="download" />
    </div>
  );

  return (
    <PageContent>
      <PageHeader
        title={<>الفواتير</>}
        description={<>إدارة الفواتير والمدفوعات</>}
        action={(
          <Button variant="primary" className="gap-2 rounded-xl px-6 py-3 shadow-lg shadow-blue-500/30">
            <Plus className="w-5 h-5" />
            <span>إنشاء فاتورة جديدة</span>
          </Button>
        )}
      />

      <ResponsiveGrid variant="stats">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">إجمالي المدفوع</div>
          </div>
          <div className="text-3xl font-bold">{totalRevenue.toLocaleString()} ر.س</div>
          <div className="text-sm opacity-75 mt-1">
            {mockInvoices.filter(i => i.status === 'paid').length} فاتورة
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">معلقة</div>
          </div>
          <div className="text-3xl font-bold">{pendingAmount.toLocaleString()} ر.س</div>
          <div className="text-sm opacity-75 mt-1">
            {mockInvoices.filter(i => i.status === 'pending').length} فاتورة
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">متأخرة</div>
          </div>
          <div className="text-3xl font-bold">{overdueAmount.toLocaleString()} ر.س</div>
          <div className="text-sm opacity-75 mt-1">
            {mockInvoices.filter(i => i.status === 'overdue').length} فاتورة
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">إجمالي الفواتير</div>
          </div>
          <div className="text-3xl font-bold">{mockInvoices.length}</div>
          <div className="text-sm opacity-75 mt-1">هذا الشهر</div>
        </div>
      </ResponsiveGrid>

      <div className="mt-8 space-y-4">
        <DataToolbar
          search={{
            value: searchTerm,
            onChange: setSearchTerm,
            placeholder: "البحث عن فاتورة...",
          }}
          filters={filters}
          exportActions={[
            { label: 'تصدير PDF', format: 'pdf', onClick: () => {} },
            { label: 'تصدير CSV', format: 'csv', onClick: () => {} },
            { label: 'تصدير Excel', format: 'excel', onClick: () => {} },
          ]}
        />

        <EntityTable
          data={filteredInvoices}
          columns={columns}
          actions={renderActions}
          pagination={{
            currentPage: 1,
            totalPages: 1,
            totalItems: filteredInvoices.length,
            onPageChange: () => {},
          }}
        />
      </div>
    </PageContent>
  );
}
