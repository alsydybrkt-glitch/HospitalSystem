import { useState, useMemo } from 'react';
import { CreditCard, DollarSign, TrendingUp, Calendar, CheckCircle, Clock } from 'lucide-react';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid } from '../PageLayout';
import { EntityTable, Column } from '../../../components/ui/EntityTable';
import { DataToolbar, FilterConfig } from '../../../components/ui/DataToolbar';
import Badge from '../../../components/ui/Badge';
import StatusBadge from '../../../components/ui/StatusBadge';

interface Payment {
  id: string;
  transactionId: string;
  patientName: string;
  invoiceNumber: string;
  amount: number;
  paymentMethod: 'credit_card' | 'debit_card' | 'cash' | 'bank_transfer' | 'insurance';
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  date: string;
  time: string;
  cardLast4?: string;
}

const mockPayments: Payment[] = [
  {
    id: '1',
    transactionId: 'TXN-2024-00156',
    patientName: 'محمد عبدالله',
    invoiceNumber: 'INV-2024-001',
    amount: 500,
    paymentMethod: 'credit_card',
    status: 'completed',
    date: '2024-05-06',
    time: '14:30',
    cardLast4: '4532',
  },
  {
    id: '2',
    transactionId: 'TXN-2024-00155',
    patientName: 'سارة أحمد',
    invoiceNumber: 'INV-2024-002',
    amount: 800,
    paymentMethod: 'bank_transfer',
    status: 'pending',
    date: '2024-05-06',
    time: '13:45',
  },
  {
    id: '3',
    transactionId: 'TXN-2024-00154',
    patientName: 'فاطمة يوسف',
    invoiceNumber: 'INV-2024-004',
    amount: 350,
    paymentMethod: 'cash',
    status: 'completed',
    date: '2024-05-06',
    time: '12:20',
  },
  {
    id: '4',
    transactionId: 'TXN-2024-00153',
    patientName: 'علي حسن',
    invoiceNumber: 'INV-2024-003',
    amount: 5000,
    paymentMethod: 'insurance',
    status: 'completed',
    date: '2024-05-05',
    time: '16:15',
  },
  {
    id: '5',
    transactionId: 'TXN-2024-00152',
    patientName: 'عمر خالد',
    invoiceNumber: 'INV-2024-006',
    amount: 300,
    paymentMethod: 'debit_card',
    status: 'failed',
    date: '2024-05-05',
    time: '15:30',
    cardLast4: '8765',
  },
  {
    id: '6',
    transactionId: 'TXN-2024-00151',
    patientName: 'نورا سعيد',
    invoiceNumber: 'INV-2024-005',
    amount: 1200,
    paymentMethod: 'credit_card',
    status: 'refunded',
    date: '2024-05-05',
    time: '14:00',
    cardLast4: '1234',
  },
];

export function Payments() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMethod, setFilterMethod] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredPayments = useMemo(() => {
    return mockPayments.filter(payment => {
      const matchesSearch = payment.transactionId.includes(searchTerm) ||
                           payment.patientName.includes(searchTerm) ||
                           payment.invoiceNumber.includes(searchTerm);
      const matchesMethod = filterMethod === 'all' || payment.paymentMethod === filterMethod;
      const matchesStatus = filterStatus === 'all' || payment.status === filterStatus;
      return matchesSearch && matchesMethod && matchesStatus;
    });
  }, [searchTerm, filterMethod, filterStatus]);

  const totalCompleted = mockPayments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalPending = mockPayments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalRefunded = mockPayments
    .filter(p => p.status === 'refunded')
    .reduce((sum, p) => sum + p.amount, 0);

  const columns: Column<Payment>[] = [
    {
      header: 'رقم المعاملة',
      key: 'transactionId',
      accessor: (row) => (
        <span className="font-medium text-primary">{row.transactionId}</span>
      ),
      sortable: true,
    },
    {
      header: 'المريض',
      key: 'patientName',
      sortable: true,
    },
    {
      header: 'الفاتورة',
      key: 'invoiceNumber',
      className: 'hidden md:table-cell',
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
      header: 'طريقة الدفع',
      key: 'paymentMethod',
      accessor: (row) => {
        const labels: Record<string, string> = {
          credit_card: 'بطاقة ائتمان',
          debit_card: 'بطاقة مدين',
          cash: 'نقدي',
          bank_transfer: 'تحويل بنكي',
          insurance: 'تأمين',
        };
        return (
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-muted-foreground" />
            <span>{labels[row.paymentMethod]}</span>
            {row.cardLast4 && <span className="text-xs text-muted-foreground">(****{row.cardLast4})</span>}
          </div>
        );
      },
      className: 'hidden lg:table-cell',
    },
    {
      header: 'الوقت',
      key: 'date',
      accessor: (row) => (
        <div className="flex items-center gap-1 text-muted-foreground text-sm">
          <Calendar className="w-4 h-4" />
          <span>{row.date} {row.time}</span>
        </div>
      ),
      className: 'hidden xl:table-cell',
      sortable: true,
    },
    {
      header: 'الحالة',
      key: 'status',
      accessor: (row) => {
        const configs: Record<string, any> = {
          completed: { label: 'مكتملة', variant: 'success' },
          pending: { label: 'معلقة', variant: 'warning' },
          failed: { label: 'فشلت', variant: 'danger' },
          refunded: { label: 'مستردة', variant: 'muted' },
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
      label: 'طريقة الدفع',
      key: 'method',
      value: filterMethod,
      onChange: setFilterMethod,
      options: [
        { label: 'بطاقة ائتمان', value: 'credit_card' },
        { label: 'بطاقة مدين', value: 'debit_card' },
        { label: 'نقدي', value: 'cash' },
        { label: 'تحويل بنكي', value: 'bank_transfer' },
        { label: 'تأمين', value: 'insurance' },
      ],
    },
    {
      label: 'الحالة',
      key: 'status',
      value: filterStatus,
      onChange: setFilterStatus,
      options: [
        { label: 'مكتملة', value: 'completed' },
        { label: 'معلقة', value: 'pending' },
        { label: 'فشلت', value: 'failed' },
        { label: 'مستردة', value: 'refunded' },
      ],
    },
  ];

  return (
    <PageContent>
      <PageHeader
        title={<>المدفوعات</>}
        description={<>إدارة ومتابعة جميع المعاملات المالية</>}
      />

      <ResponsiveGrid variant="stats">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">المدفوعات المكتملة</div>
          </div>
          <div className="text-3xl font-bold">{totalCompleted.toLocaleString()} ر.س</div>
          <div className="flex items-center gap-1 text-sm opacity-75 mt-2">
            <TrendingUp className="w-4 h-4" />
            +12% من الشهر الماضي
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">معلقة</div>
          </div>
          <div className="text-3xl font-bold">{totalPending.toLocaleString()} ر.س</div>
          <div className="text-sm opacity-75 mt-2">
            {mockPayments.filter(p => p.status === 'pending').length} معاملة
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">إجمالي المعاملات</div>
          </div>
          <div className="text-3xl font-bold">{mockPayments.length}</div>
          <div className="text-sm opacity-75 mt-2">هذا الشهر</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="w-5 h-5 opacity-90" />
            <div className="text-sm opacity-90">مستردة</div>
          </div>
          <div className="text-3xl font-bold">{totalRefunded.toLocaleString()} ر.س</div>
          <div className="text-sm opacity-75 mt-2">
            {mockPayments.filter(p => p.status === 'refunded').length} معاملة
          </div>
        </div>
      </ResponsiveGrid>

      <div className="mt-8 space-y-4">
        <DataToolbar
          search={{
            value: searchTerm,
            onChange: setSearchTerm,
            placeholder: "البحث عن معاملة...",
          }}
          filters={filters}
          exportActions={[
            { label: 'تصدير PDF', format: 'pdf', onClick: () => {} },
            { label: 'تصدير Excel', format: 'excel', onClick: () => {} },
          ]}
        />

        <EntityTable
          data={filteredPayments}
          columns={columns}
          pagination={{
            currentPage: 1,
            totalPages: 1,
            totalItems: filteredPayments.length,
            onPageChange: () => {},
          }}
        />
      </div>
    </PageContent>
  );
}
