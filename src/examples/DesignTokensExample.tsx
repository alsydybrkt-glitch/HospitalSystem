/**
 * Design Tokens Usage Examples
 * أمثلة عملية لاستخدام Design Tokens
 */

import { tokens } from '../config/designTokens';
import Button from '../components/ui/Button';

export function DesignTokensExample() {
  return (
    <div className="p-8 space-y-12 bg-background" dir="rtl">
      {/* Colors Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">الألوان (Colors)</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Brand Blues */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">الأزرق</h3>
            <div className="space-y-2">
              <div className="h-12 rounded-lg bg-[var(--color-brand-blue-500)] flex items-center justify-center text-white text-sm">
                500
              </div>
              <div className="h-12 rounded-lg bg-[var(--color-brand-blue-400)] flex items-center justify-center text-white text-sm">
                400
              </div>
              <div className="h-12 rounded-lg bg-[var(--color-brand-blue-600)] flex items-center justify-center text-white text-sm">
                600
              </div>
            </div>
          </div>

          {/* Brand Purples */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">البنفسجي</h3>
            <div className="space-y-2">
              <div className="h-12 rounded-lg bg-[var(--color-brand-purple-600)] flex items-center justify-center text-white text-sm">
                600
              </div>
              <div className="h-12 rounded-lg bg-[var(--color-brand-purple-400)] flex items-center justify-center text-white text-sm">
                400
              </div>
              <div className="h-12 rounded-lg bg-[var(--color-brand-purple-700)] flex items-center justify-center text-white text-sm">
                700
              </div>
            </div>
          </div>

          {/* Semantic Colors */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">دلالية</h3>
            <div className="space-y-2">
              <div className="h-12 rounded-lg bg-success flex items-center justify-center text-success-foreground text-sm">
                نجاح
              </div>
              <div className="h-12 rounded-lg bg-warning flex items-center justify-center text-warning-foreground text-sm">
                تحذير
              </div>
              <div className="h-12 rounded-lg bg-destructive flex items-center justify-center text-destructive-foreground text-sm">
                خطر
              </div>
            </div>
          </div>

          {/* Neutrals */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">محايدة</h3>
            <div className="space-y-2">
              <div className="h-12 rounded-lg bg-[var(--color-neutral-200)] flex items-center justify-center text-neutral-900 text-sm">
                200
              </div>
              <div className="h-12 rounded-lg bg-[var(--color-neutral-500)] flex items-center justify-center text-white text-sm">
                500
              </div>
              <div className="h-12 rounded-lg bg-[var(--color-neutral-800)] flex items-center justify-center text-white text-sm">
                800
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spacing Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">التباعدات (Spacing)</h2>
        <div className="space-y-3">
          {[1, 2, 3, 4, 6, 8, 12, 16].map((size) => (
            <div key={size} className="flex items-center gap-4">
              <div className="w-20 text-sm text-muted-foreground">
                spacing-{size}
              </div>
              <div
                className="h-8 bg-primary rounded"
                style={{ width: `var(--spacing-${size})` }}
              />
              <div className="text-sm text-muted-foreground">
                {tokens.spacing[size as keyof typeof tokens.spacing]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">الخطوط (Typography)</h2>
        <div className="space-y-4">
          <p style={{ fontSize: 'var(--font-size-xs)' }}>
            نص صغير جداً (xs) - {tokens.fontSize.xs}
          </p>
          <p style={{ fontSize: 'var(--font-size-sm)' }}>
            نص صغير (sm) - {tokens.fontSize.sm}
          </p>
          <p style={{ fontSize: 'var(--font-size-base)' }}>
            نص أساسي (base) - {tokens.fontSize.base}
          </p>
          <p style={{ fontSize: 'var(--font-size-lg)' }}>
            نص كبير (lg) - {tokens.fontSize.lg}
          </p>
          <p style={{ fontSize: 'var(--font-size-xl)' }}>
            نص كبير جداً (xl) - {tokens.fontSize.xl}
          </p>
          <p style={{ fontSize: 'var(--font-size-2xl)' }}>
            نص ضخم (2xl) - {tokens.fontSize['2xl']}
          </p>
        </div>
      </section>

      {/* Border Radius Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">الحواف المدورة (Border Radius)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(['sm', 'base', 'lg', 'xl', '2xl', '3xl'] as const).map((size) => (
            <div key={size} className="text-center">
              <div
                className="h-24 bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-semibold mb-2"
                style={{ borderRadius: `var(--radius-${size})` }}
              >
                {size}
              </div>
              <div className="text-sm text-muted-foreground">
                {tokens.borderRadius[size]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shadows Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">الظلال (Shadows)</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {(['sm', 'base', 'md', 'lg', 'xl', '2xl'] as const).map((size) => (
            <div key={size} className="text-center">
              <div
                className="h-24 bg-card rounded-xl flex items-center justify-center font-semibold mb-2"
                style={{ boxShadow: `var(--shadow-${size})` }}
              >
                shadow-{size}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Buttons Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">الأزرار (Buttons)</h2>

        <div className="space-y-6">
          {/* Variants */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">الأشكال (Variants)</h3>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">أساسي</Button>
              <Button variant="secondary">ثانوي</Button>
              <Button variant="outline">حدود</Button>
              <Button variant="ghost">شبح</Button>
              <Button variant="danger">خطر</Button>
            </div>
          </div>

          {/* Sizes */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">الأحجام (Sizes)</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" size="sm">صغير</Button>
              <Button variant="primary" size="md">متوسط</Button>
              <Button variant="primary" size="lg">كبير</Button>
            </div>
          </div>

          {/* Full Width */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">عرض كامل</h3>
            <Button variant="primary" size="lg" fullWidth>
              زر بعرض كامل
            </Button>
          </div>
        </div>
      </section>

      {/* Cards Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">البطاقات (Cards)</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Simple Card */}
          <div className="bg-card p-6 rounded-xl shadow-md border border-border">
            <h3 className="text-xl font-bold text-card-foreground mb-3">بطاقة بسيطة</h3>
            <p className="text-muted-foreground mb-4">
              هذه بطاقة بسيطة تستخدم design tokens للألوان والتباعدات.
            </p>
            <Button variant="primary" size="sm">اقرأ المزيد</Button>
          </div>

          {/* Success Card */}
          <div className="bg-success/10 border-2 border-success p-6 rounded-xl">
            <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center text-success-foreground mb-4">
              ✓
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">نجاح</h3>
            <p className="text-muted-foreground">
              تم إتمام العملية بنجاح!
            </p>
          </div>

          {/* Warning Card */}
          <div className="bg-warning/10 border-2 border-warning p-6 rounded-xl">
            <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center text-warning-foreground mb-4">
              ⚠
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">تحذير</h3>
            <p className="text-muted-foreground">
              يرجى الانتباه لهذا التنبيه.
            </p>
          </div>
        </div>
      </section>

      {/* Form Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">النماذج (Forms)</h2>

        <div className="max-w-md bg-card p-6 rounded-2xl shadow-lg border border-border">
          <h3 className="text-2xl font-bold text-card-foreground mb-6">نموذج تسجيل الدخول</h3>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                className="w-full px-4 py-2.5 bg-input-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent text-foreground placeholder:text-muted-foreground transition-all"
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                كلمة المرور
              </label>
              <input
                type="password"
                className="w-full px-4 py-2.5 bg-input-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent text-foreground placeholder:text-muted-foreground transition-all"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded border-input text-primary focus:ring-ring"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground">
                تذكرني
              </label>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              تسجيل الدخول
            </Button>

            <Button type="button" variant="outline" size="md" fullWidth>
              نسيت كلمة المرور؟
            </Button>
          </form>
        </div>
      </section>

      {/* Inline Styles Example */}
      <section>
        <h2 className="text-3xl font-bold text-foreground mb-6">استخدام TypeScript Tokens</h2>

        <div className="space-y-4">
          <div
            style={{
              backgroundColor: tokens.colors.brand.blue[100],
              color: tokens.colors.brand.blue[900],
              padding: tokens.spacing[6],
              borderRadius: tokens.borderRadius['2xl'],
              boxShadow: tokens.boxShadow.md,
              border: `2px solid ${tokens.colors.brand.blue[300]}`,
            }}
          >
            <p className="font-semibold">
              هذا العنصر يستخدم tokens من TypeScript مباشرة في inline styles
            </p>
            <p className="text-sm mt-2 opacity-80">
              مفيد عندما تحتاج لحسابات ديناميكية أو قيم متغيرة
            </p>
          </div>
        </div>
      </section>

      {/* Documentation Link */}
      <section className="bg-gradient-to-r from-primary to-secondary p-8 rounded-2xl text-white">
        <h2 className="text-3xl font-bold mb-4">المزيد من المعلومات</h2>
        <p className="text-lg mb-6 text-white/90">
          راجع ملف README_DESIGN_TOKENS.md للحصول على دليل كامل لاستخدام Design Tokens
        </p>
        <Button variant="outline" size="lg" className="bg-card text-primary hover:bg-card/90">
          اقرأ الوثائق
        </Button>
      </section>
    </div>
  );
}

export default DesignTokensExample;
