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

interface SystemUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'doctor' | 'patient' | 'staff';
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: string;
  createdAt: string;
  permissions: string[];
}

const mockUsers: SystemUser[] = [
  {
    id: '1',
    name: 'أحمد محمد',
    email: 'ahmad.admin@hospital.com',
    phone: '0501234567',
    role: 'admin',
    status: 'active',
    lastLogin: '2024-05-06 10:30',
    createdAt: '2023-01-15',
    permissions: ['all'],
  },
  {
    id: '2',
    name: 'د. فاطمة علي',
    email: 'fatima@hospital.com',
    phone: '0509876543',
    role: 'doctor',
    status: 'active',
    lastLogin: '2024-05-06 09:15',
    createdAt: '2023-11-20',
    permissions: ['view_patients', 'edit_records', 'prescribe'],
  },
  {
    id: '3',
    name: 'محمد عبدالله',
    email: 'mohamed@example.com',
    phone: '0505551234',
    role: 'patient',
    status: 'active',
    lastLogin: '2024-05-05 14:20',
    createdAt: '2024-03-10',
    permissions: ['view_own_records'],
  },
  {
    id: '4',
    name: 'سارة حسن',
    email: 'sara.staff@hospital.com',
    phone: '0507778899',
    role: 'staff',
    status: 'active',
    lastLogin: '2024-05-06 08:00',
    createdAt: '2024-02-01',
    permissions: ['schedule_appointments', 'view_patients'],
  },
  {
    id: '5',
    name: 'خالد سعيد',
    email: 'khaled@example.com',
    phone: '0503334455',
    role: 'patient',
    status: 'suspended',
    lastLogin: '2024-04-20 16:45',
    createdAt: '2023-08-15',
    permissions: ['view_own_records'],
  },
];

export function UsersManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredUsers = useMemo(() => {
    return mockUsers.filter(user => {
      const matchesSearch = user.name.includes(searchTerm) ||
                           user.email.includes(searchTerm) ||
                           user.phone.includes(searchTerm);
      const matchesRole = filterRole === 'all' || user.role === filterRole;
      const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [searchTerm, filterRole, filterStatus]);

  const columns: Column<SystemUser>[] = [
    {
      header: 'المستخدم',
      key: 'name',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 bg-gradient-to-br ${
            row.role === 'admin' ? 'from-purple-500 to-purple-600' :
            row.role === 'doctor' ? 'from-blue-500 to-blue-600' :
            row.role === 'patient' ? 'from-green-500 to-green-600' :
            'from-orange-500 to-orange-600'
          } rounded-full flex items-center justify-center text-white font-semibold`}>
            {row.name.charAt(0)}
          </div>
          <div>
            <div className="font-medium">{row.name}</div>
            <div className="text-xs text-muted-foreground">انضم {row.createdAt}</div>
          </div>
        </div>
      ),
      sortable: true,
    },
    {
      header: 'البريد',
      key: 'email',
      className: 'hidden md:table-cell text-muted-foreground',
    },
    {
      header: 'الدور',
      key: 'role',
      accessor: (row) => {
        const labels: Record<string, string> = {
          admin: 'مدير',
          doctor: 'طبيب',
          patient: 'مريض',
          staff: 'موظف',
        };
        const variants: Record<string, any> = {
          admin: 'secondary',
          doctor: 'info',
          patient: 'success',
          staff: 'warning',
        };
        return <Badge variant={variants[row.role]}>{labels[row.role]}</Badge>;
      },
      sortable: true,
    },
    {
      header: 'آخر دخول',
      key: 'lastLogin',
      className: 'hidden lg:table-cell text-sm',
      sortable: true,
    },
    {
      header: 'الحالة',
      key: 'status',
      accessor: (row) => {
        const statusMap: Record<string, { label: string, variant: any }> = {
          active: { label: 'نشط', variant: 'success' },
          suspended: { label: 'موقوف', variant: 'danger' },
          inactive: { label: 'غير نشط', variant: 'muted' },
        };
        const config = statusMap[row.status] || { label: row.status, variant: 'muted' };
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
    {
      label: 'الحالة',
      key: 'status',
      value: filterStatus,
      onChange: setFilterStatus,
      options: [
        { label: 'نشط', value: 'active' },
        { label: 'موقوف', value: 'suspended' },
        { label: 'غير نشط', value: 'inactive' },
      ],
    },
  ];

  const renderActions = (row: SystemUser) => (
    <div className="flex items-center justify-center gap-1">
      <ActionIconButton action="permissions" />
      <ActionIconButton action="edit" />
      <ActionIconButton action="delete" />
    </div>
  );

  return (
    <PageContent>
      <PageHeader
        title={<>إدارة المستخدمين</>}
        description={<>إدارة حسابات وصلاحيات المستخدمين</>}
        action={(
          <Button variant="primary" className="gap-2 rounded-xl px-6 py-3 shadow-lg shadow-blue-500/30">
            <Plus className="w-5 h-5" />
            <span>إضافة مستخدم جديد</span>
          </Button>
        )}
      />

      <ResponsiveGrid variant="statsFive">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">إجمالي المستخدمين</div>
          <div className="text-3xl font-bold">{mockUsers.length}</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">مدراء</div>
          <div className="text-3xl font-bold">{mockUsers.filter(u => u.role === 'admin').length}</div>
        </div>
        <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">أطباء</div>
          <div className="text-3xl font-bold">{mockUsers.filter(u => u.role === 'doctor').length}</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">مرضى</div>
          <div className="text-3xl font-bold">{mockUsers.filter(u => u.role === 'patient').length}</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="text-sm opacity-90 mb-1">موظفين</div>
          <div className="text-3xl font-bold">{mockUsers.filter(u => u.role === 'staff').length}</div>
        </div>
      </ResponsiveGrid>

      <div className="mt-8 space-y-4">
        <DataToolbar
          search={{
            value: searchTerm,
            onChange: setSearchTerm,
            placeholder: "البحث عن مستخدم...",
          }}
          filters={filters}
          exportActions={[
            { label: 'تصدير PDF', format: 'pdf', onClick: () => {} },
            { label: 'تصدير Excel', format: 'excel', onClick: () => {} },
          ]}
        />

        <EntityTable
          data={filteredUsers}
          columns={columns}
          actions={renderActions}
          pagination={{
            currentPage: 1,
            totalPages: 1,
            totalItems: filteredUsers.length,
            onPageChange: () => {},
          }}
        />
      </div>
    </PageContent>
  );
}
