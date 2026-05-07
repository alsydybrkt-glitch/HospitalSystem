# دليل نظام التصميم (Design System Guide)

## 🎨 نظرة عامة

تم إنشاء نظام تصميم شامل وقابل لإعادة الاستخدام للمشروع الطبي، يتضمن:

- ✅ Design Tokens (متغيرات التصميم)
- ✅ نظام ألوان متسق
- ✅ دعم كامل للوضع الداكن
- ✅ تصميم متجاوب (Responsive)
- ✅ مكونات UI قابلة لإعادة الاستخدام
- ✅ دعم TypeScript كامل

---

## 📁 هيكل الملفات

```
src/
├── styles/
│   ├── tokens.css          # ← متغيرات CSS للألوان، التباعدات، الخطوط، إلخ
│   ├── theme.css           # ← ثيم المشروع (Light + Dark mode)
│   ├── fonts.css           # ← الخطوط
│   └── index.css           # ← نقطة الدخول للأنماط
│
├── config/
│   └── designTokens.ts     # ← Tokens بصيغة TypeScript
│
├── components/
│   └── ui/
│       └── Button.tsx      # ← مثال: مكون Button باستخدام tokens
│
└── examples/
    └── DesignTokensExample.tsx  # ← أمثلة عملية كاملة
```

---

## 🚀 البداية السريعة

### 1. استخدام الألوان في CSS/Tailwind

```tsx
// في مكونات React
<div className="bg-primary text-primary-foreground p-4 rounded-xl">
  محتوى بلون أساسي
</div>

<div className="bg-card border border-border shadow-lg rounded-2xl p-6">
  بطاقة بتصميم متسق
</div>
```

### 2. استخدام Tokens في TypeScript

```tsx
import { tokens } from '@/config/designTokens';

function MyComponent() {
  return (
    <div style={{
      backgroundColor: tokens.colors.brand.blue[500],
      padding: tokens.spacing[6],
      borderRadius: tokens.borderRadius.xl
    }}>
      محتوى
    </div>
  );
}
```

### 3. استخدام مكون Button

```tsx
import Button from '@/components/ui/Button';

<Button variant="primary" size="md">احجز موعد</Button>
<Button variant="secondary" size="lg">المساعد الذكي</Button>
<Button variant="outline" size="sm">المزيد</Button>
<Button variant="danger" fullWidth>حذف</Button>
```

---

## 🎨 لوحة الألوان

### الألوان الأساسية

| اللون | الاستخدام | المتغير |
|-------|----------|---------|
| 🔵 الأزرق | الأزرار الأساسية، الروابط | `--color-brand-blue-{50-950}` |
| 🟣 البنفسجي | الأزرار الثانوية، التأكيدات | `--color-brand-purple-{50-950}` |
| ⚫ المحايد | النصوص، الخلفيات | `--color-neutral-{50-950}` |

### الألوان الدلالية

| اللون | الاستخدام | المتغير | الكلاس |
|-------|----------|---------|--------|
| 🟢 أخضر | النجاح، التأكيد | `--color-success-{50-900}` | `bg-success` |
| 🟡 برتقالي | التحذيرات | `--color-warning-{50-900}` | `bg-warning` |
| 🔴 أحمر | الأخطاء، الحذف | `--color-danger-{50-900}` | `bg-destructive` |
| 🔵 سماوي | المعلومات | `--color-info-{50-900}` | `bg-info` |

---

## 📐 مقياس التباعد (Spacing Scale)

```css
spacing-1  = 4px   (0.25rem)
spacing-2  = 8px   (0.5rem)
spacing-3  = 12px  (0.75rem)
spacing-4  = 16px  (1rem)      ← الأكثر استخداماً
spacing-6  = 24px  (1.5rem)
spacing-8  = 32px  (2rem)
spacing-12 = 48px  (3rem)
spacing-16 = 64px  (4rem)
```

**استخدام:**
```tsx
<div className="p-4">      {/* padding: 16px */}
<div className="mb-6">     {/* margin-bottom: 24px */}
<div className="gap-8">    {/* gap: 32px */}
```

---

## 📝 أحجام الخطوط

```css
text-xs    = 12px   (0.75rem)
text-sm    = 14px   (0.875rem)
text-base  = 16px   (1rem)      ← الحجم الافتراضي
text-lg    = 18px   (1.125rem)
text-xl    = 20px   (1.25rem)
text-2xl   = 24px   (1.5rem)
text-4xl   = 36px   (2.25rem)
text-6xl   = 60px   (3.75rem)
```

---

## 🔄 الحواف المدورة (Border Radius)

```css
rounded-sm   = 6px    (0.375rem)
rounded-base = 8px    (0.5rem)
rounded-lg   = 12px   (0.75rem)   ← الأكثر استخداماً
rounded-xl   = 16px   (1rem)
rounded-2xl  = 20px   (1.25rem)
rounded-3xl  = 24px   (1.5rem)
rounded-full = 9999px (دائري كامل)
```

---

## 🌗 الوضع الداكن (Dark Mode)

جميع الألوان تدعم الوضع الداكن تلقائياً!

```tsx
// يعمل في كلا الوضعين
<div className="bg-card text-card-foreground">
  المحتوى
</div>

// تخصيص للوضع الداكن فقط
<div className="bg-white dark:bg-gray-900">
  المحتوى
</div>
```

**المتغيرات تتغير تلقائياً:**
- `bg-primary` في الوضع الفاتح → أزرق داكن (#3b82f6)
- `bg-primary` في الوضع الداكن → أزرق فاتح (#60a5fa)

---

## 📱 التصميم المتجاوب (Responsive)

### نقاط التوقف (Breakpoints)

```css
sm:   640px   (هواتف كبيرة)
md:   768px   (أجهزة لوحية)
lg:   1024px  (أجهزة لوحية كبيرة)
xl:   1280px  (شاشات سطح المكتب)
2xl:  1536px  (شاشات كبيرة)
```

### الاستخدام:

```tsx
<div className="text-sm sm:text-base lg:text-lg">
  نص يتكيف مع حجم الشاشة
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  شبكة متجاوبة
</div>

<div className="p-4 sm:p-6 lg:p-8">
  تباعد متجاوب
</div>
```

---

## 🧩 المكونات المتاحة

### Button Component

```tsx
import Button from '@/components/ui/Button';

// الأشكال المختلفة (Variants)
<Button variant="primary">أساسي</Button>
<Button variant="secondary">ثانوي</Button>
<Button variant="outline">حدود</Button>
<Button variant="ghost">شبح</Button>
<Button variant="danger">خطر</Button>

// الأحجام (Sizes)
<Button size="sm">صغير</Button>
<Button size="md">متوسط</Button>
<Button size="lg">كبير</Button>

// عرض كامل
<Button fullWidth>عرض كامل</Button>
```

---

## 📦 أمثلة عملية

### بطاقة منتج

```tsx
<div className="bg-card border border-border rounded-2xl shadow-lg p-6">
  <img 
    src="/product.jpg" 
    alt="منتج" 
    className="w-full h-48 object-cover rounded-xl mb-4"
  />
  
  <h3 className="text-2xl font-bold text-card-foreground mb-2">
    اسم المنتج
  </h3>
  
  <p className="text-muted-foreground mb-4">
    وصف مختصر للمنتج
  </p>
  
  <div className="flex items-center justify-between">
    <span className="text-2xl font-bold text-primary">99 ر.س</span>
    <Button variant="primary" size="md">إضافة للسلة</Button>
  </div>
</div>
```

### نموذج إدخال

```tsx
<form className="bg-card p-6 rounded-2xl shadow-lg space-y-4">
  <div>
    <label className="block text-sm font-medium text-foreground mb-2">
      الاسم
    </label>
    <input
      type="text"
      className="w-full px-4 py-2.5 bg-input-background border border-input
                 rounded-lg focus:ring-2 focus:ring-ring 
                 text-foreground placeholder:text-muted-foreground"
      placeholder="أدخل اسمك"
    />
  </div>
  
  <Button type="submit" variant="primary" size="lg" fullWidth>
    إرسال
  </Button>
</form>
```

### رسالة تنبيه

```tsx
// رسالة نجاح
<div className="bg-success/10 border-2 border-success rounded-xl p-4">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center text-success-foreground">
      ✓
    </div>
    <p className="text-foreground font-semibold">تم الحفظ بنجاح!</p>
  </div>
</div>

// رسالة خطأ
<div className="bg-destructive/10 border-2 border-destructive rounded-xl p-4">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center text-destructive-foreground">
      ✕
    </div>
    <p className="text-foreground font-semibold">حدث خطأ!</p>
  </div>
</div>
```

---

## ✅ أفضل الممارسات

### افعل ✅

1. **استخدم Design Tokens دائماً**
   ```tsx
   ✅ className="bg-primary"
   ❌ className="bg-blue-500"
   ```

2. **استخدم الألوان الدلالية للحالات**
   ```tsx
   ✅ <Button variant="danger">حذف</Button>
   ❌ <Button className="bg-red-500">حذف</Button>
   ```

3. **استخدم مقياس التباعد المحدد**
   ```tsx
   ✅ className="p-4 mb-6"
   ❌ className="p-[17px] mb-[25px]"
   ```

### لا تفعل ❌

1. **لا تستخدم ألوان مخصصة**
   ```tsx
   ❌ style={{ backgroundColor: '#1a2b3c' }}
   ✅ className="bg-neutral-800"
   ```

2. **لا تنسخ الأكواد - استخدم المكونات**
   ```tsx
   ❌ <button className="px-8 py-4 bg-blue-500...">
   ✅ <Button variant="primary">نص</Button>
   ```

3. **لا تستخدم قيم عشوائية**
   ```tsx
   ❌ style={{ padding: '13px' }}
   ✅ className="p-3" {/* 12px */}
   ```

---

## 🧪 معاينة الأمثلة

لمعاينة جميع الأمثلة والمكونات:

1. افتح ملف: `src/examples/DesignTokensExample.tsx`
2. قم باستيراده في التطبيق لرؤية جميع الأمثلة العملية

```tsx
import DesignTokensExample from '@/examples/DesignTokensExample';

// في أي صفحة
<DesignTokensExample />
```

---

## 📚 الموارد الإضافية

- 📄 [README_DESIGN_TOKENS.md](./README_DESIGN_TOKENS.md) - دليل مفصل للـ Tokens
- 📁 [src/styles/tokens.css](./src/styles/tokens.css) - جميع متغيرات CSS
- 📁 [src/config/designTokens.ts](./src/config/designTokens.ts) - Tokens بصيغة TypeScript
- 📁 [src/components/ui/Button.tsx](./src/components/ui/Button.tsx) - مثال مكون Button
- 📁 [src/examples/DesignTokensExample.tsx](./src/examples/DesignTokensExample.tsx) - أمثلة عملية

---

## 🔧 إضافة مكونات جديدة

عند إضافة مكون جديد:

1. استخدم Design Tokens
2. ادعم الوضع الداكن
3. اجعله متجاوب
4. أضف TypeScript types
5. وثق الاستخدام

```tsx
// مثال: مكون Card جديد
import { tokens } from '@/config/designTokens';

interface CardProps {
  title: string;
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning';
}

export function Card({ title, children, variant = 'default' }: CardProps) {
  const variantStyles = {
    default: 'bg-card border-border',
    success: 'bg-success/10 border-success',
    warning: 'bg-warning/10 border-warning',
  };

  return (
    <div className={`
      ${variantStyles[variant]}
      border-2 rounded-2xl p-6 shadow-lg
    `}>
      <h3 className="text-xl font-bold text-foreground mb-4">{title}</h3>
      {children}
    </div>
  );
}
```

---

## 🎯 الخلاصة

نظام التصميم الجديد يوفر:

✅ **اتساق**: تصميم موحد عبر كل المشروع  
✅ **قابلية الصيانة**: تعديل الألوان من مكان واحد  
✅ **سرعة التطوير**: مكونات جاهزة للاستخدام  
✅ **تجربة مستخدم أفضل**: تصميم متجاوب ودعم الوضع الداكن  
✅ **TypeScript**: دعم كامل مع autocomplete  

**ابدأ الآن واستخدم Design Tokens في مكوناتك!** 🚀

---

تم إنشاء هذا النظام لتسهيل التطوير وضمان جودة التصميم. 🎨✨
