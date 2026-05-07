import { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid } from '../PageLayout';
import { EntityTable, Column } from '../../../components/ui/EntityTable';
import { DataToolbar, FilterConfig } from '../../../components/ui/DataToolbar';
import Badge from '../../../components/ui/Badge';
import StatusBadge from '../../../components/ui/StatusBadge';
import ActionIconButton from '../../../components/ui/ActionIconButton';
import Button from '../../../components/ui/Button';

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  email: string;
  phone: string;
  doctor: string;
  lastVisit: string;
  nextAppointment: string;
  status: 'active' | 'inactive';
}

const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'محمد عبدالله',
    age: 35,
    gender: 'male',
    email: 'mohamed@example.com',
    phone: '0501234567',
    doctor: 'د. أحمد محمد',
    lastVisit: '2024-05-01',
    nextAppointment: '2024-06-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'سارة أحمد',
    age: 28,
    gender: 'female',
    email: 'sara@example.com',
    phone: '0509876543',
    doctor: 'د. فاطمة علي',
    lastVisit: '2024-04-28',
    nextAppointment: '2024-05-20',
    status: 'active',
  },
  {
    id: '3',
    name: 'علي حسن',
    age: 42,
    gender: 'male',
    email: 'ali@example.com',
    phone: '0505551234',
    doctor: 'د. خالد سعيد',
    lastVisit: '2024-03-15',
    nextAppointment: '-',
    status: 'inactive',
  },
  {
    id: '4',
    name: 'فاطمة يوسف',
    age: 31,
    gender: 'female',
    email: 'fatima@example.com',
    phone: '0507778899',
    doctor: 'د. نورا حسن',
    lastVisit: '2024-05-03',
    nextAppointment: '2024-05-25',
    status: 'active',
  },
  {
    id: '5',
    name: 'عمر خالد',
    age: 25,
    gender: 'male',
    email: 'omar@example.com',
    phone: '0503334455',
    doctor: 'د. أحمد محمد',
    lastVisit: '2024-04-20',
    nextAppointment: '2024-06-01',
    status: 'active',
  },
];

export function PatientsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredPatients = useMemo(() => {
    return mockPatients.filter(patient => {
      const matchesSearch = patient.name.includes(searchTerm) ||
                           patient.email.includes(searchTerm) ||
                           patient.doctor.includes(searchTerm);
      const matchesFilter = filterStatus === 'all' || patient.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filterStatus]);

  const columns: Column<Patient>[] = [
    {
      header: 'المريض',
      key: 'name',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 bg-gradient-to-br ${
            row.gender === 'male' ? 'from-blue-500 to-blue-600' : 'from-pink-500 to-pink-600'
          } rounded-full flex items-center justify-center text-white font-semibold`}>
            {row.name.charAt(0)}
          </div>
          <div className="font-medium">{row.name}</div>
        </div>
      ),
      sortable: true,
    },
    {
      header: 'العمر',
      key: 'age',
      accessor: (row) => `${row.age} سنة`,
      className: 'hidden md:table-cell',
      sortable: true,
    },
    {
      header: 'النوع',
      key: 'gender',
      accessor: (row) => (row.gender === 'male' ? 'ذكر' : 'أنثى'),
      className: 'hidden lg:table-cell',
    },
    {
      header: 'البريد',
      key: 'email',
      className: 'hidden md:table-cell text-muted-foreground',
    },
    {
      header: 'الطبيب',
      key: 'doctor',
      sortable: true,
    },
    {
      header: 'آخر زيارة',
      key: 'lastVisit',
      className: 'hidden lg:table-cell',
      sortable: true,
    },
    {
      header: 'الحالة',
      key: 'status',
      accessor: (row) => (
        <StatusBadge variant={row.status === 'active' ? 'success' : 'muted'}>
          {row.status === 'active' ? 'نشط' : 'غير نشط'}
        </StatusBadge>
      ),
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
        { label: 'نشط', value: 'active' },
        { label: 'غير نشط', value: 'inactive' },
      ],
    },
  ];

  const renderActions = (row: Patient) => (
    <div className="flex items-center justify-center gap-1">
      <ActionIconButton action="records" tooltip="عرض السجل" />
      <ActionIconButton action="edit" />
      <ActionIconButton action="delete" />
    </div>
  );

  return (
    <PageContent>
      <PageHeader
        title={<>إدارة المرضى</>}
        description={<>إدارة حسابات المرضى وسجلاتهم الطبية</>}
        action={(
          <Button variant="primary" className="gap-2 rounded-xl px-6 py-3 shadow-lg shadow-blue-500/30">
            <Plus className="w-5 h-5" />
            <span>إضافة مريض جديد</span>
          </Button>
        )}
      />

      <ResponsiveGrid variant="stats">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">إجمالي المرضى</div>
          <div className="text-3xl font-bold">{mockPatients.length}</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">مرضى نشطون</div>
          <div className="text-3xl font-bold">
            {mockPatients.filter(p => p.status === 'active').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">مواعيد قادمة</div>
          <div className="text-3xl font-bold">
            {mockPatients.filter(p => p.nextAppointment !== '-').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">متوسط العمر</div>
          <div className="text-3xl font-bold">
            {Math.round(mockPatients.reduce((acc, p) => acc + p.age, 0) / mockPatients.length)}
          </div>
        </div>
      </ResponsiveGrid>

      <div className="mt-8 space-y-4">
        <DataToolbar
          search={{
            value: searchTerm,
            onChange: setSearchQuery => setSearchTerm(setSearchQuery),
            placeholder: "البحث عن مريض...",
          }}
          filters={filters}
          exportActions={[
            { label: 'تصدير PDF', format: 'pdf', onClick: () => {} },
            { label: 'تصدير CSV', format: 'csv', onClick: () => {} },
          ]}
        />

        <EntityTable
          data={filteredPatients}
          columns={columns}
          actions={renderActions}
          pagination={{
            currentPage: 1,
            totalPages: 1,
            totalItems: filteredPatients.length,
            onPageChange: () => {},
          }}
        />
      </div>
    </PageContent>
  );
}
