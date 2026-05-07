# نظام الأدوار (Role-Based System)

## نظرة عامة

تم تطوير نظام شامل للأدوار (Admin, Doctor, Patient) مع واجهة تسجيل دخول احترافية ولوحات تحكم مخصصة لكل دور.

---

## 🎯 المميزات الرئيسية

✅ **صفحة تسجيل دخول احترافية** - تصميم SaaS حديث مع دعم كامل للوضع الداكن  
✅ **نظام أدوار متكامل** - Admin, Doctor, Patient لكل منهم واجهة خاصة  
✅ **Sidebar ديناميكية** - تتغير حسب دور المستخدم  
✅ **لوحات تحكم مخصصة** - Dashboard مختلف لكل دور  
✅ **تصميم متجاوب** - يعمل على جميع الأحجام  
✅ **Dark/Light Mode** - دعم كامل للوضعين  

---

## 📁 الملفات الجديدة

### 1. Authentication

```
src/app/components/auth/
└── LoginPage.tsx          # صفحة تسجيل الدخول الاحترافية
```

### 2. Role Context

```
src/contexts/
└── RoleContext.tsx        # Context للأدوار والمصادقة
```

### 3. Navigation Config

```
src/config/
└── navigation.ts          # تعريف القوائم لكل دور
```

### 4. Dashboards

```
src/app/components/dashboards/
├── AdminDashboard.tsx     # لوحة تحكم المدير
├── DoctorDashboard.tsx    # لوحة تحكم الطبيب
└── PatientDashboard.tsx   # لوحة تحكم المريض
```

### 5. Updated Files

```
src/app/App.tsx                      # محدّث بنظام الأدوار
src/app/components/layout/Sidebar.tsx  # محدّث ليعمل بالأدوار
```

---

## 🚀 كيفية الاستخدام

### تسجيل الدخول

عند فتح التطبيق، سترى:
1. **Landing Page** - الصفحة الرئيسية
2. **Login Page** - صفحة تسجيل الدخول

في صفحة تسجيل الدخول، اختر الدور:
- 🟦 **مريض (Patient)** - الوضع الافتراضي
- 🟪 **طبيب (Doctor)** - للأطباء
- 🟨 **مدير (Admin)** - للإدارة

> **ملاحظة:** هذا نظام UI فقط - لا يوجد مصادقة backend حقيقية

---

## 📋 الأدوار والصلاحيات

### 👨‍💼 ADMIN (المدير)

**Sidebar:**
- الرئيسية
  - لوحة التحكم
- إدارة النظام
  - إدارة الأطباء
  - إدارة المرضى
  - إدارة الحجوزات
  - إدارة المستخدمين
- التحليلات
  - الإحصائيات
  - التقارير
  - النشاطات
- المالية
  - الفواتير
  - المدفوعات
- الدعم
  - الرسائل
  - الشكاوى
  - الإشعارات
- الحساب
  - الملف الشخصي
  - الإعدادات
  - تسجيل الخروج

**Dashboard:**
- إجمالي الأطباء والمرضى
- الإيرادات الشهرية
- تحليل المواعيد
- آخر النشاطات
- إحصائيات الأطباء
- تنبيهات النظام

---

### 👨‍⚕️ DOCTOR (الطبيب)

**Sidebar:**
- الرئيسية
  - لوحة التحكم
- المرضى
  - مرضاي
  - السجلات الطبية
  - الوصفات الطبية
- المواعيد
  - مواعيد اليوم
  - الاستشارات عن بُعد
- الخدمات الطبية
  - التحاليل
  - التقارير الطبية
- التواصل
  - الرسائل
  - الإشعارات
- الحساب
  - الملف الشخصي
  - الإعدادات
  - تسجيل الخروج

**Dashboard:**
- مواعيد اليوم
- إجمالي المرضى
- الاستشارات عن بُعد
- الوصفات الجديدة
- قائمة مواعيد اليوم
- الإشعارات
- المرضى الحديثون
- إجراءات سريعة

---

### 👤 PATIENT (المريض)

**Sidebar:**
- الرئيسية
  - لوحة التحكم
  - المساعد الذكي
- المواعيد
  - حجز موعد
  - مواعيدي
- الخدمات الطبية
  - الأطباء
  - السجل الطبي
  - التحاليل
  - الوصفات الطبية
  - المؤشرات الصحية
- الرعاية
  - تذكير الأدوية
  - الطوارئ
  - العائلة
- الحساب
  - الإشعارات
  - الملف الشخصي
  - الإعدادات
  - تسجيل الخروج

**Dashboard:**
- إجراءات سريعة
- المؤشرات الصحية
- المواعيد القادمة
- تذكير الأدوية
- نتائج التحاليل
- بطاقة المساعد الذكي

---

## 💻 كود الأمثلة

### استخدام Role Context

```tsx
import { useRole } from '@/contexts/RoleContext';

function MyComponent() {
  const { role, isAuthenticated, login, logout } = useRole();

  // Check role
  if (role === 'admin') {
    // Show admin content
  }

  // Login
  const handleLogin = () => {
    login('doctor'); // أو 'admin' أو 'patient'
  };

  // Logout
  const handleLogout = () => {
    logout();
  };
}
```

### إضافة صفحة جديدة لدور معين

في `src/config/navigation.ts`:

```ts
export const doctorNavigation: NavSection[] = [
  {
    title: 'قسم جديد',
    items: [
      { 
        id: 'new-page', 
        label: 'صفحة جديدة', 
        icon: MyIcon, 
        tab: 'new-page' 
      },
    ],
  },
];
```

في `src/app/App.tsx`:

```tsx
case 'new-page':
  return <NewPageComponent />;
```

---

## 🎨 التصميم

### صفحة تسجيل الدخول

- **Split-screen Layout** - قسمين (نموذج + illustration)
- **Modern Healthcare Design** - ألوان طبية احترافية
- **Responsive** - يتكيف مع جميع الأحجام
- **Dark Mode Support** - دعم كامل
- **Demo Role Selection** - اختيار الدور للتجربة
- **Google Sign-in** - زر تسجيل الدخول بجوجل
- **Smooth Animations** - حركات سلسة

### Dashboards

كل Dashboard يحتوي على:
- **Stats Cards** - بطاقات الإحصائيات
- **Widgets** - عناصر تفاعلية
- **Charts/Analytics** - رسوم بيانية
- **Quick Actions** - إجراءات سريعة
- **Recent Activity** - آخر النشاطات

### Sidebar

- **Role-based Menu** - قائمة حسب الدور
- **Active Indicators** - مؤشر الصفحة النشطة
- **Smooth Transitions** - انتقالات سلسة
- **Mobile Responsive** - قائمة منسدلة للموبايل
- **User Card** - بطاقة المستخدم

---

## 🔄 سير العمل (Flow)

```
1. Landing Page
   ↓
2. Login Page (اختيار الدور)
   ↓
3. Dashboard (حسب الدور)
   ├── Admin → AdminDashboard
   ├── Doctor → DoctorDashboard
   └── Patient → PatientDashboard
   ↓
4. Navigation (Sidebar حسب الدور)
   ↓
5. Content (الصفحات المتاحة للدور)
```

---

## 📱 Responsive Design

### Desktop (lg+)
- Sidebar ظاهرة دائماً
- Full dashboard layout
- كل الـ widgets ظاهرة

### Tablet (md)
- Sidebar منسدلة
- Grid columns محدودة
- بعض الـ widgets مخفية

### Mobile (sm)
- Sidebar overlay
- Single column layout
- الأساسيات فقط

---

## 🌗 Dark Mode

جميع المكونات تدعم الوضع الداكن:
- ✅ Login Page
- ✅ All Dashboards
- ✅ Sidebar
- ✅ All Components

استخدام:
```tsx
className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
```

---

## ⚙️ التخصيص

### تغيير الألوان

في `src/styles/theme.css`:
```css
--primary: #3b82f6; /* الأزرق الأساسي */
--secondary: #8b5cf6; /* البنفسجي الثانوي */
```

### إضافة دور جديد

1. أضف النوع في `RoleContext.tsx`:
```ts
export type UserRole = 'admin' | 'doctor' | 'patient' | 'nurse';
```

2. أضف Navigation في `navigation.ts`:
```ts
export const nurseNavigation: NavSection[] = [...];
```

3. أضف Dashboard:
```tsx
// NurseDashboard.tsx
export function NurseDashboard() { ... }
```

4. حدّث `App.tsx`:
```tsx
case 'nurse':
  return <NurseDashboard />;
```

---

## 🐛 استكشاف الأخطاء

### Sidebar لا تظهر القائمة الصحيحة
- تأكد من أن `role` محدد بشكل صحيح
- تحقق من `getNavigationForRole(role)`

### Dashboard فارغة
- تأكد من أن المكون مستورد بشكل صحيح
- تحقق من `renderDashboard()` في App.tsx

### Dark Mode لا يعمل
- تأكد من وجود `dark:` classes
- تحقق من `DarkModeProvider`

---

## 📚 الموارد

- [React Context API](https://react.dev/reference/react/useContext)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)

---

## ✅ قائمة التحقق

- [x] صفحة تسجيل دخول احترافية
- [x] نظام Role Context
- [x] Navigation config لكل دور
- [x] Admin Dashboard
- [x] Doctor Dashboard
- [x] Patient Dashboard
- [x] Role-based Sidebar
- [x] Dark mode support
- [x] Responsive design
- [x] Smooth animations
- [x] Documentation

---

## 🎉 الخلاصة

تم إنشاء نظام أدوار متكامل واحترافي مع:
- ✨ تصميم حديث وجذاب
- 🎯 تنظيم واضح للأدوار
- 📱 تجاوب كامل
- 🌗 دعم الوضع الداكن
- 🚀 سهولة التطوير والتوسع

**النظام جاهز للاستخدام!** 🎊
