import { useState } from 'react';
import { Bell, Shield, Globe, Database, Mail, Smartphone, Moon, Sun, Save } from 'lucide-react';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { AppCard } from './AppCard';
import { PageHeader } from './PageHeader';
import { PageContent, ResponsiveGrid, SectionStack } from './PageLayout';




export function Settings() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [language, setLanguage] = useState('ar');
  const [twoFactor, setTwoFactor] = useState(false);
  const [autoBackup, setAutoBackup] = useState(true);

  return (
    <PageContent>
      {/* Header */}
      <PageHeader
        title={<>الإعدادات</>}
        description={<>إدارة إعدادات النظام والتفضيلات</>}
      />

      <ResponsiveGrid variant="twoColumns">
        {/* Appearance Settings */}
        <AppCard>
          <div className="flex items-center gap-3 mb-6">
            {isDarkMode ? (
              <Moon className="w-6 h-6 text-primary" />
            ) : (
              <Sun className="w-6 h-6 text-primary" />
            )}
            <h2 className="text-xl font-bold text-foreground">المظهر</h2>
          </div>

          <SectionStack>
            <div className="flex items-center justify-between p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <div>
                <div className="font-medium text-foreground">الوضع الداكن</div>
                <div className="text-sm text-muted-foreground">تفعيل الوضع الداكن للواجهة</div>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isDarkMode ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-card transition-transform ${
                    isDarkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <label className="block font-medium text-foreground mb-2">
                اللغة
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-2 bg-card border border-border dark:border-gray-600 rounded-lg text-foreground focus:ring-2 focus:ring-ring"
              >
                <option value="ar">العربية</option>
                <option value="en">English</option>
              </select>
            </div>
          </SectionStack>
        </AppCard>

        {/* Notification Settings */}
        <AppCard>
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground">الإشعارات</h2>
          </div>

          <SectionStack>
            <div className="flex items-center justify-between p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium text-foreground">إشعارات البريد</div>
                  <div className="text-sm text-muted-foreground">إرسال إشعارات عبر البريد</div>
                </div>
              </div>
              <button
                onClick={() => setEmailNotifications(!emailNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  emailNotifications ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-card transition-transform ${
                    emailNotifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium text-foreground">رسائل SMS</div>
                  <div className="text-sm text-muted-foreground">إرسال إشعارات نصية</div>
                </div>
              </div>
              <button
                onClick={() => setSmsNotifications(!smsNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  smsNotifications ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-card transition-transform ${
                    smsNotifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </SectionStack>
        </AppCard>

        {/* Security Settings */}
        <AppCard>
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground">الأمان</h2>
          </div>

          <SectionStack>
            <div className="flex items-center justify-between p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <div>
                <div className="font-medium text-foreground">المصادقة الثنائية</div>
                <div className="text-sm text-muted-foreground">طبقة أمان إضافية للحساب</div>
              </div>
              <button
                onClick={() => setTwoFactor(!twoFactor)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  twoFactor ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-card transition-transform ${
                    twoFactor ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
                تغيير كلمة المرور
              </button>
            </div>

            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <button className="w-full px-4 py-2 bg-muted dark:bg-gray-700 text-muted-foreground rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                عرض الأنشطة الأمنية
              </button>
            </div>
          </SectionStack>
        </AppCard>

        {/* System Settings */}
        <AppCard>
          <div className="flex items-center gap-3 mb-6">
            <Database className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground">النظام</h2>
          </div>

          <SectionStack>
            <div className="flex items-center justify-between p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <div>
                <div className="font-medium text-foreground">النسخ الاحتياطي التلقائي</div>
                <div className="text-sm text-muted-foreground">نسخ احتياطي يومي للبيانات</div>
              </div>
              <button
                onClick={() => setAutoBackup(!autoBackup)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  autoBackup ? 'bg-primary' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-card transition-transform ${
                    autoBackup ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
                إنشاء نسخة احتياطية الآن
              </button>
            </div>

            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <div className="text-sm text-muted-foreground mb-2">
                آخر نسخة احتياطية: 2024-05-06 02:00
              </div>
              <div className="text-xs text-muted-foreground dark:text-muted-foreground">
                حجم النسخة الاحتياطية: 2.4 GB
              </div>
            </div>
          </SectionStack>
        </AppCard>

        {/* General Settings */}
        <AppCard className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground">إعدادات عامة</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <label className="block font-medium text-foreground mb-2">
                اسم المستشفى
              </label>
              <input
                type="text"
                defaultValue="مستشفى النور الطبي"
                className="w-full px-4 py-2 bg-card border border-border dark:border-gray-600 rounded-lg text-foreground focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <label className="block font-medium text-foreground mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                defaultValue="info@alnoorhospital.com"
                className="w-full px-4 py-2 bg-card border border-border dark:border-gray-600 rounded-lg text-foreground focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <label className="block font-medium text-foreground mb-2">
                رقم الهاتف
              </label>
              <input
                type="tel"
                defaultValue="+966 11 234 5678"
                className="w-full px-4 py-2 bg-card border border-border dark:border-gray-600 rounded-lg text-foreground focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="p-4 bg-muted dark:bg-gray-700/50 dark:bg-gray-700/50 rounded-xl">
              <label className="block font-medium text-foreground mb-2">
                المنطقة الزمنية
              </label>
              <select className="w-full px-4 py-2 bg-card border border-border dark:border-gray-600 rounded-lg text-foreground focus:ring-2 focus:ring-ring">
                <option>(GMT+3:00) الرياض</option>
                <option>(GMT+2:00) القاهرة</option>
                <option>(GMT+4:00) دبي</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-blue-500/30">
              <Save className="w-5 h-5" />
              حفظ التغييرات
            </button>
          </div>
        </AppCard>
      </ResponsiveGrid>
    </PageContent>
  );
}
