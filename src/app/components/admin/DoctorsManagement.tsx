import { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { AppCard } from '../AppCard';
import { PageHeader } from '../PageHeader';
import { PageContent, ResponsiveGrid } from '../PageLayout';
import { EntityTable, Column } from '../../../components/ui/EntityTable';
import { DataToolbar, FilterConfig } from '../../../components/ui/DataToolbar';
import Badge from '../../../components/ui/Badge';
import StatusBadge from '../../../components/ui/StatusBadge';
import ActionIconButton from '../../../components/ui/ActionIconButton';
import Button from '../../../components/ui/Button';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  patients: number;
  rating: number;
  joinDate: string;
}

const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'د. أحمد محمد',
    specialty: 'قلب وأوعية دموية',
    email: 'ahmad@example.com',
    phone: '0501234567',
    status: 'active',
    patients: 145,
    rating: 4.8,
    joinDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'د. فاطمة علي',
    specialty: 'أطفال',
    email: 'fatima@example.com',
    phone: '0509876543',
    status: 'active',
    patients: 198,
    rating: 4.9,
    joinDate: '2023-11-20',
  },
  {
    id: '3',
    name: 'د. خالد سعيد',
    specialty: 'عظام',
    email: 'khaled@example.com',
    phone: '0505551234',
    status: 'active',
    patients: 87,
    rating: 4.6,
    joinDate: '2024-03-10',
  },
  {
    id: '4',
    name: 'د. نورا حسن',
    specialty: 'نساء وولادة',
    email: 'nora@example.com',
    phone: '0507778899',
    status: 'inactive',
    patients: 156,
    rating: 4.7,
    joinDate: '2023-09-05',
  },
];

export function DoctorsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredDoctors = useMemo(() => {
    return mockDoctors.filter(doctor => {
      const matchesSearch = doctor.name.includes(searchTerm) ||
                           doctor.specialty.includes(searchTerm) ||
                           doctor.email.includes(searchTerm);
      const matchesFilter = filterStatus === 'all' || doctor.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filterStatus]);

  const columns: Column<Doctor>[] = [
    {
      header: 'الطبيب',
      key: 'name',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
            {row.name.charAt(3)}
          </div>
          <div className="font-medium">{row.name}</div>
        </div>
      ),
      sortable: true,
    },
    {
      header: 'التخصص',
      key: 'specialty',
      sortable: true,
    },
    {
      header: 'البريد الإلكتروني',
      key: 'email',
      className: 'hidden md:table-cell text-muted-foreground',
    },
    {
      header: 'الهاتف',
      key: 'phone',
      className: 'hidden lg:table-cell',
    },
    {
      header: 'المرضى',
      key: 'patients',
      className: 'hidden xl:table-cell text-center',
      sortable: true,
    },
    {
      header: 'التقييم',
      key: 'rating',
      accessor: (row) => (
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span className="font-medium">{row.rating}</span>
        </div>
      ),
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

  const renderActions = (row: Doctor) => (
    <div className="flex items-center justify-center gap-1">
      <ActionIconButton action="view" />
      <ActionIconButton action="edit" />
      <ActionIconButton action="delete" />
    </div>
  );

  return (
    <PageContent>
      {/* Header */}
      <PageHeader
        title={<>إدارة الأطباء</>}
        description={<>إدارة حسابات الأطباء ومعلوماتهم</>}
        action={(
          <Button variant="primary" className="gap-2 rounded-xl px-6 py-3 shadow-lg shadow-blue-500/30">
            <Plus className="w-5 h-5" />
            <span>إضافة طبيب جديد</span>
          </Button>
        )}
      />

      {/* Stats Cards */}
      <ResponsiveGrid variant="stats">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">إجمالي الأطباء</div>
          <div className="text-3xl font-bold">{mockDoctors.length}</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">نشط</div>
          <div className="text-3xl font-bold">
            {mockDoctors.filter(d => d.status === 'active').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">غير نشط</div>
          <div className="text-3xl font-bold">
            {mockDoctors.filter(d => d.status === 'inactive').length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">متوسط التقييم</div>
          <div className="text-3xl font-bold">
            {(mockDoctors.reduce((acc, d) => acc + d.rating, 0) / mockDoctors.length).toFixed(1)}
          </div>
        </div>
      </ResponsiveGrid>

      <div className="mt-8 space-y-4">
        {/* Toolbar */}
        <DataToolbar
          search={{
            value: searchTerm,
            onChange: setSearchTerm,
            placeholder: "البحث عن طبيب...",
          }}
          filters={filters}
          exportActions={[
            { label: 'تصدير PDF', format: 'pdf', onClick: () => {} },
            { label: 'تصدير Excel', format: 'excel', onClick: () => {} },
          ]}
        />

        {/* Table */}
        <EntityTable
          data={filteredDoctors}
          columns={columns}
          actions={renderActions}
          pagination={{
            currentPage: 1,
            totalPages: 1,
            totalItems: filteredDoctors.length,
            onPageChange: () => {},
          }}
        />
      </div>
    </PageContent>
  );
}
