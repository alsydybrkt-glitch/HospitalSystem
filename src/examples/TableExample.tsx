import { useState, useMemo } from 'react';
import { EntityTable, Column } from '../components/ui/EntityTable';
import { DataToolbar, FilterConfig, ExportAction } from '../components/ui/DataToolbar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Edit2, Trash2, Eye, UserPlus, FileText, Calendar } from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  lastVisit: string;
  status: 'active' | 'inactive' | 'pending' | 'cancelled';
  insurance: string;
}

const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'أحمد محمد علي',
    email: 'ahmed.m@example.com',
    phone: '0501234567',
    lastVisit: '2024-05-01',
    status: 'active',
    insurance: 'بوبا العربية',
  },
  {
    id: '2',
    name: 'سارة عبد الرحمن',
    email: 'sara.a@example.com',
    phone: '0507654321',
    lastVisit: '2024-04-28',
    status: 'pending',
    insurance: 'التعاونية',
  },
  {
    id: '3',
    name: 'محمود حسن الخالدي',
    email: 'm.khalidi@example.com',
    phone: '0555555555',
    lastVisit: '2024-05-05',
    status: 'active',
    insurance: 'ميدغلف',
  },
  {
    id: '4',
    name: 'ليلى يوسف',
    email: 'layla.y@example.com',
    phone: '0567890123',
    lastVisit: '2024-03-15',
    status: 'inactive',
    insurance: 'لا يوجد',
  },
  {
    id: '5',
    name: 'فهد سليمان',
    email: 'fahad.s@example.com',
    phone: '0544444333',
    lastVisit: '2024-05-02',
    status: 'cancelled',
    insurance: 'بوبا العربية',
  },
  {
    id: '6',
    name: 'مريم إبراهيم',
    email: 'mariam.i@example.com',
    phone: '0533333222',
    lastVisit: '2024-04-30',
    status: 'active',
    insurance: 'التعاونية',
  }
];

export default function TableExample() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [insuranceFilter, setInsuranceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const filteredData = useMemo(() => {
    return mockPatients.filter(p => {
      const matchesSearch = p.name.includes(searchQuery) || p.email.includes(searchQuery) || p.phone.includes(searchQuery);
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchesInsurance = insuranceFilter === 'all' || p.insurance === insuranceFilter;
      return matchesSearch && matchesStatus && matchesInsurance;
    });
  }, [searchQuery, statusFilter, insuranceFilter]);

  const filters: FilterConfig[] = [
    {
      label: 'الحالة',
      key: 'status',
      value: statusFilter,
      onChange: setStatusFilter,
      options: [
        { label: 'نشط', value: 'active' },
        { label: 'غير نشط', value: 'inactive' },
        { label: 'قيد الانتظار', value: 'pending' },
        { label: 'ملغي', value: 'cancelled' },
      ]
    },
    {
      label: 'شركة التأمين',
      key: 'insurance',
      value: insuranceFilter,
      onChange: setInsuranceFilter,
      options: [
        { label: 'بوبا العربية', value: 'بوبا العربية' },
        { label: 'التعاونية', value: 'التعاونية' },
        { label: 'ميدغلف', value: 'ميدغلف' },
        { label: 'لا يوجد', value: 'لا يوجد' },
      ]
    }
  ];

  const exportActions: ExportAction[] = [
    { label: 'تصدير PDF', format: 'pdf', onClick: () => alert('جاري تصدير PDF...') },
    { label: 'تصدير CSV', format: 'csv', onClick: () => alert('جاري تصدير CSV...') },
    { label: 'تصدير Excel', format: 'excel', onClick: () => alert('جاري تصدير Excel...') },
  ];

  const sortOptions = [
    { label: 'الأحدث أولاً', value: 'newest' },
    { label: 'الأقدم أولاً', value: 'oldest' },
    { label: 'الاسم (أ-ي)', value: 'name-asc' },
    { label: 'الاسم (ي-أ)', value: 'name-desc' },
  ];

  const columns: Column<Patient>[] = [
    {
      header: 'المريض',
      key: 'name',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
            {row.name.charAt(0)}
          </div>
          <div className="flex flex-col text-right">
            <span className="font-semibold">{row.name}</span>
            <span className="text-xs text-muted-foreground">{row.email}</span>
          </div>
        </div>
      ),
      sortable: true,
    },
    {
      header: 'رقم الهاتف',
      key: 'phone',
      className: 'text-muted-foreground',
    },
    {
      header: 'آخر زيارة',
      key: 'lastVisit',
      accessor: (row) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-3 w-3 text-muted-foreground" />
          <span>{row.lastVisit}</span>
        </div>
      ),
      sortable: true,
    },
    {
      header: 'التأمين',
      key: 'insurance',
      className: 'font-medium',
    },
    {
      header: 'الحالة',
      key: 'status',
      accessor: (row) => {
        const variants: Record<Patient['status'], any> = {
          active: { label: 'نشط', variant: 'success' },
          inactive: { label: 'غير نشط', variant: 'muted' },
          pending: { label: 'قيد الانتظار', variant: 'warning' },
          cancelled: { label: 'ملغي', variant: 'destructive' },
        };
        const { label, variant } = variants[row.status];
        return <Badge variant={variant}>{label}</Badge>;
      },
      sortable: true,
    },
  ];

  const handleAction = (id: string, type: string) => {
    console.log(`Action ${type} for patient ${id}`);
  };

  const renderActions = (row: Patient) => (
    <div className="flex items-center justify-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-info hover:text-info hover:bg-info/10"
        onClick={() => handleAction(row.id, 'view')}
      >
        <Eye className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-primary hover:text-primary hover:bg-primary/10"
        onClick={() => handleAction(row.id, 'edit')}
      >
        <Edit2 className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
        onClick={() => handleAction(row.id, 'delete')}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <div className="space-y-8 p-4 bg-background min-h-screen" dir="rtl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold">إدارة المرضى</h1>
          <p className="text-muted-foreground mt-1">عرض وإدارة جميع سجلات المرضى في النظام.</p>
        </div>
        <Button variant="primary" className="gap-2 rounded-xl h-12 px-6">
          <UserPlus className="h-5 w-5" />
          <span>إضافة مريض جديد</span>
        </Button>
      </div>

      <div className="space-y-6">
        {/* Data Toolbar Component */}
        <DataToolbar
          search={{
            value: searchQuery,
            onChange: setSearchQuery,
            placeholder: "بحث عن مريض بالاسم، البريد أو الجوال..."
          }}
          filters={filters}
          sort={{
            options: sortOptions,
            value: sortBy,
            onChange: setSortBy
          }}
          exportActions={exportActions}
        />

        {/* Actual Table Component */}
        <EntityTable
          data={filteredData}
          columns={columns}
          actions={renderActions}
          isLoading={isLoading}
          pagination={{
            currentPage: currentPage,
            totalPages: 5,
            totalItems: 48,
            onPageChange: (page) => {
              setIsLoading(true);
              setCurrentPage(page);
              setTimeout(() => setIsLoading(false), 500);
            }
          }}
          onRowClick={(row) => console.log('Row clicked:', row)}
        />
      </div>

      {/* Secondary Table Example (Empty State) */}
      <div className="mt-16 space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 bg-primary rounded-full" />
          <h2 className="text-xl font-bold">التقارير المؤرشفة</h2>
        </div>
        <EntityTable
          data={[]}
          columns={[
            { header: 'اسم التقرير', key: 'title' },
            { header: 'التاريخ', key: 'date' },
            { header: 'الحجم', key: 'size' },
          ]}
          emptyMessage="لا توجد تقارير مؤرشفة"
          emptySubMessage="عند أرشفة تقارير طبية، ستظهر هنا تلقائياً."
          actions={() => <Button variant="ghost" size="sm" className="rounded-lg"><FileText className="h-4 w-4" /></Button>}
        />
      </div>
    </div>
  );
}
