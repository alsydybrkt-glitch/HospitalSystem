# Design Tokens - دليل الاستخدام

## نظرة عامة

نظام Design Tokens يوفر مجموعة موحدة ومتسقة من قيم التصميم القابلة لإعادة الاستخدام عبر المشروع بأكمله.

## الملفات الأساسية

### 1. `/src/styles/tokens.css`
ملف CSS يحتوي على جميع متغيرات التصميم (CSS Custom Properties):
- الألوان (Colors)
- التباعدات (Spacing)
- الخطوط (Typography)
- الحواف المدورة (Border Radius)
- الظلال (Shadows)
- وأكثر...

### 2. `/src/config/designTokens.ts`
ملف TypeScript يوفر نفس القيم للاستخدام في JavaScript/TypeScript مع دعم autocomplete كامل.

## كيفية الاستخدام

### في CSS/Tailwind

```css
/* استخدام متغيرات CSS مباشرة */
.my-element {
  background-color: var(--color-brand-blue-500);
  padding: var(--spacing-4);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}

/* في Tailwind - استخدام الكلاسات الموجودة */
<div className="bg-primary text-primary-foreground p-4 rounded-xl shadow-lg">
  محتوى
</div>
```

### في React Components

```tsx
import { tokens } from '@/config/designTokens';

function MyComponent() {
  return (
    <div
      style={{
        backgroundColor: tokens.colors.brand.blue[500],
        padding: tokens.spacing[4],
        borderRadius: tokens.borderRadius.xl,
        boxShadow: tokens.boxShadow.lg,
      }}
    >
      محتوى
    </div>
  );
}
```

### استخدام مكون Button

```tsx
import Button from '@/components/ui/Button';

function MyPage() {
  return (
    <>
      <Button variant="primary" size="md">
        زر أساسي
      </Button>
      
      <Button variant="secondary" size="lg">
        زر ثانوي
      </Button>
      
      <Button variant="outline" size="sm">
        زر حدود
      </Button>
      
      <Button variant="danger" fullWidth>
        زر خطر
      </Button>
    </>
  );
}
```

## الألوان المتاحة

### ألوان العلامة التجارية
- **الأزرق (Blue)**: `--color-brand-blue-{50-950}`
- **البنفسجي (Purple)**: `--color-brand-purple-{50-950}`

### الألوان المحايدة
- **الرمادي (Neutral)**: `--color-neutral-{50-950}`

### الألوان الدلالية
- **النجاح (Success)**: `--color-success-{50-900}` - أخضر
- **التحذير (Warning)**: `--color-warning-{50-900}` - برتقالي
- **الخطر (Danger)**: `--color-danger-{50-900}` - أحمر
- **المعلومات (Info)**: `--color-info-{50-900}` - سماوي

## التباعدات (Spacing)

```css
--spacing-0   /* 0 */
--spacing-1   /* 4px */
--spacing-2   /* 8px */
--spacing-3   /* 12px */
--spacing-4   /* 16px */
--spacing-6   /* 24px */
--spacing-8   /* 32px */
--spacing-12  /* 48px */
--spacing-16  /* 64px */
```

## أحجام الخطوط

```css
--font-size-xs    /* 12px */
--font-size-sm    /* 14px */
--font-size-base  /* 16px */
--font-size-lg    /* 18px */
--font-size-xl    /* 20px */
--font-size-2xl   /* 24px */
--font-size-4xl   /* 36px */
--font-size-6xl   /* 60px */
```

## الحواف المدورة (Border Radius)

```css
--radius-sm    /* 6px */
--radius-base  /* 8px */
--radius-lg    /* 12px */
--radius-xl    /* 16px */
--radius-2xl   /* 20px */
--radius-3xl   /* 24px */
--radius-full  /* دائري كامل */
```

## الظلال (Shadows)

```css
--shadow-sm    /* ظل صغير */
--shadow-base  /* ظل أساسي */
--shadow-md    /* ظل متوسط */
--shadow-lg    /* ظل كبير */
--shadow-xl    /* ظل كبير جداً */
--shadow-2xl   /* ظل ضخم */
```

## نقاط التوقف (Breakpoints)

```typescript
breakpoints = {
  sm: '640px',   // أجهزة محمولة كبيرة
  md: '768px',   // أجهزة لوحية
  lg: '1024px',  // أجهزة لوحية كبيرة / حواسيب صغيرة
  xl: '1280px',  // شاشات سطح المكتب
  '2xl': '1536px' // شاشات كبيرة
}
```

## أفضل الممارسات

### ✅ افعل
- استخدم design tokens بدلاً من القيم الثابتة
- استخدم الألوان الدلالية (success, warning, danger) للحالات المناسبة
- استخدم مقياس التباعد المحدد (spacing scale)
- استخدم TypeScript للحصول على autocomplete

### ❌ لا تفعل
- لا تستخدم قيم hex colors مباشرة
- لا تخترع قيم جديدة للتباعد خارج المقياس
- لا تستخدم inline styles بدون سبب
- لا تنسخ القيم - استخدم المتغيرات

## إضافة قيم جديدة

إذا كنت بحاجة إلى إضافة قيمة جديدة:

1. أضفها إلى `/src/styles/tokens.css`
2. أضفها إلى `/src/config/designTokens.ts`
3. وثق الاستخدام في هذا الملف
4. تأكد من توافقها مع الوضع الداكن

## الوضع الداكن (Dark Mode)

جميع الألوان تدعم الوضع الداكن تلقائياً. استخدم الكلاس `dark:` في Tailwind أو CSS variables التي تتغير تلقائياً.

```tsx
<div className="bg-primary text-primary-foreground dark:bg-primary-dark">
  يعمل في كلا الوضعين
</div>
```

## أمثلة عملية

### بطاقة منتج

```tsx
<div className="bg-card p-6 rounded-2xl shadow-lg border border-border">
  <h3 className="text-2xl font-bold text-foreground mb-4">عنوان البطاقة</h3>
  <p className="text-muted-foreground mb-6">وصف البطاقة</p>
  <Button variant="primary" size="md">اتخذ إجراء</Button>
</div>
```

### نموذج بإدخال

```tsx
<form className="space-y-4">
  <div>
    <label className="block text-sm font-medium text-foreground mb-2">
      الاسم
    </label>
    <input
      type="text"
      className="w-full px-4 py-2 bg-input-background border border-input rounded-lg
                 focus:ring-2 focus:ring-ring focus:border-transparent
                 text-foreground placeholder:text-muted-foreground"
      placeholder="أدخل اسمك"
    />
  </div>
  
  <Button type="submit" variant="primary" size="lg" fullWidth>
    إرسال
  </Button>
</form>
```

## الدعم والمساعدة

لأي استفسارات حول استخدام Design Tokens، راجع:
- ملف `tokens.css` لجميع المتغيرات المتاحة
- ملف `designTokens.ts` للاستخدام في TypeScript
- مكون `Button.tsx` كمثال عملي

---

تم إنشاء هذا النظام لضمان تصميم متسق وقابل للصيانة عبر المشروع بأكمله. 🎨
