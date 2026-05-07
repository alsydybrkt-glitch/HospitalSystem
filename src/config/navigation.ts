import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  FileText,
  TestTube,
  Pill,
  Activity,
  MessageSquare,
  Bell,
  Settings,
  User,
  LogOut,
  Heart,
  DollarSign,
  BarChart3,
  ClipboardList,
  AlertCircle,
  UserCircle,
  FolderOpen,
  Bot,
  Phone,
  UsersRound,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: any;
  tab?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

// ADMIN NAVIGATION
export const adminNavigation: NavSection[] = [
  {
    title: 'الرئيسية',
    items: [
      { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, tab: 'dashboard' },
    ],
  },
  {
    title: 'إدارة النظام',
    items: [
      { id: 'manage-doctors', label: 'إدارة الأطباء', icon: Stethoscope, tab: 'doctors' },
      { id: 'manage-patients', label: 'إدارة المرضى', icon: Users, tab: 'patients' },
      { id: 'manage-appointments', label: 'إدارة الحجوزات', icon: Calendar, tab: 'appointments' },
      { id: 'manage-users', label: 'إدارة المستخدمين', icon: UserCircle, tab: 'users' },
    ],
  },
  {
    title: 'التحليلات',
    items: [
      { id: 'statistics', label: 'الإحصائيات', icon: BarChart3, tab: 'statistics' },
      { id: 'reports', label: 'التقارير', icon: ClipboardList, tab: 'reports' },
      { id: 'activities', label: 'النشاطات', icon: Activity, tab: 'activities' },
    ],
  },
  {
    title: 'المالية',
    items: [
      { id: 'invoices', label: 'الفواتير', icon: FileText, tab: 'invoices' },
      { id: 'payments', label: 'المدفوعات', icon: DollarSign, tab: 'payments' },
    ],
  },
  {
    title: 'الدعم',
    items: [
      { id: 'messages', label: 'الرسائل', icon: MessageSquare, tab: 'messages' },
      { id: 'complaints', label: 'الشكاوى', icon: AlertCircle, tab: 'complaints' },
      { id: 'notifications', label: 'الإشعارات', icon: Bell, tab: 'notifications' },
    ],
  },
  {
    title: 'الحساب',
    items: [
      { id: 'profile', label: 'الملف الشخصي', icon: User, tab: 'profile' },
      { id: 'settings', label: 'الإعدادات', icon: Settings, tab: 'settings' },
      { id: 'logout', label: 'تسجيل الخروج', icon: LogOut, tab: 'logout' },
    ],
  },
];

// DOCTOR NAVIGATION
export const doctorNavigation: NavSection[] = [
  {
    title: 'الرئيسية',
    items: [
      { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, tab: 'dashboard' },
    ],
  },
  {
    title: 'المرضى',
    items: [
      { id: 'my-patients', label: 'مرضاي', icon: Users, tab: 'patients' },
      { id: 'medical-records', label: 'السجلات الطبية', icon: FolderOpen, tab: 'records' },
      { id: 'prescriptions', label: 'الوصفات الطبية', icon: Pill, tab: 'prescriptions' },
    ],
  },
  {
    title: 'المواعيد',
    items: [
      { id: 'today-appointments', label: 'مواعيد اليوم', icon: Calendar, tab: 'appointments' },
      { id: 'telemedicine', label: 'الاستشارات عن بُعد', icon: Phone, tab: 'telemedicine' },
    ],
  },
  {
    title: 'الخدمات الطبية',
    items: [
      { id: 'lab-tests', label: 'التحاليل', icon: TestTube, tab: 'lab' },
      { id: 'medical-reports', label: 'التقارير الطبية', icon: FileText, tab: 'reports' },
    ],
  },
  {
    title: 'التواصل',
    items: [
      { id: 'messages', label: 'الرسائل', icon: MessageSquare, tab: 'messages' },
      { id: 'notifications', label: 'الإشعارات', icon: Bell, tab: 'notifications' },
    ],
  },
  {
    title: 'الحساب',
    items: [
      { id: 'profile', label: 'الملف الشخصي', icon: User, tab: 'profile' },
      { id: 'settings', label: 'الإعدادات', icon: Settings, tab: 'settings' },
      { id: 'logout', label: 'تسجيل الخروج', icon: LogOut, tab: 'logout' },
    ],
  },
];

// PATIENT NAVIGATION
export const patientNavigation: NavSection[] = [
  {
    title: 'الرئيسية',
    items: [
      { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, tab: 'dashboard' },
      { id: 'ai-assistant', label: 'المساعد الذكي', icon: Bot, tab: 'ai' },
    ],
  },
  {
    title: 'المواعيد',
    items: [
      { id: 'book-appointment', label: 'حجز موعد', icon: Calendar, tab: 'booking' },
      { id: 'my-appointments', label: 'مواعيدي', icon: ClipboardList, tab: 'appointments' },
    ],
  },
  {
    title: 'الخدمات الطبية',
    items: [
      { id: 'doctors', label: 'الأطباء', icon: Stethoscope, tab: 'doctors' },
      { id: 'medical-record', label: 'السجل الطبي', icon: FileText, tab: 'records' },
      { id: 'lab-results', label: 'التحاليل', icon: TestTube, tab: 'lab' },
      { id: 'prescriptions', label: 'الوصفات الطبية', icon: Pill, tab: 'prescriptions' },
      { id: 'health-metrics', label: 'المؤشرات الصحية', icon: Activity, tab: 'health' },
    ],
  },
  {
    title: 'الرعاية',
    items: [
      { id: 'medication-reminders', label: 'تذكير الأدوية', icon: Bell, tab: 'reminders' },
      { id: 'emergency', label: 'الطوارئ', icon: AlertCircle, tab: 'emergency' },
      { id: 'family', label: 'العائلة', icon: UsersRound, tab: 'family' },
    ],
  },
  {
    title: 'الحساب',
    items: [
      { id: 'notifications', label: 'الإشعارات', icon: Bell, tab: 'notifications' },
      { id: 'profile', label: 'الملف الشخصي', icon: User, tab: 'profile' },
      { id: 'settings', label: 'الإعدادات', icon: Settings, tab: 'settings' },
      { id: 'logout', label: 'تسجيل الخروج', icon: LogOut, tab: 'logout' },
    ],
  },
];

export function getNavigationForRole(role: 'admin' | 'doctor' | 'patient'): NavSection[] {
  switch (role) {
    case 'admin':
      return adminNavigation;
    case 'doctor':
      return doctorNavigation;
    case 'patient':
      return patientNavigation;
    default:
      return patientNavigation;
  }
}
