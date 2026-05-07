import { User, Mail, Phone, MapPin, Calendar, Edit, Shield, CreditCard, Bell } from 'lucide-react';
import { AppCard } from './AppCard';


export function UserProfile() {
  const userInfo = {
    name: 'أحمد محمد عبدالله',
    email: 'ahmed.mohamed@email.com',
    phone: '01234567890',
    birthDate: '1990-05-15',
    gender: 'ذكر',
    bloodType: 'A+',
    address: 'القاهرة، مصر الجديدة، شارع الحجاز',
    emergencyContact: 'محمد عبدالله - 01098765432',
    insuranceProvider: 'شركة التأمين الصحي المصرية',
    insuranceNumber: 'INS-2026-123456',
  };

  const medicalHistory = [
    { condition: 'حساسية من البنسلين', severity: 'عالية', color: 'text-red-600' },
    { condition: 'ضغط دم مرتفع (تحت السيطرة)', severity: 'متوسطة', color: 'text-yellow-600' },
    { condition: 'نقص فيتامين د', severity: 'منخفضة', color: 'text-primary' },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-primary rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 text-white">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/30 flex-shrink-0">
            <span className="text-3xl sm:text-4xl lg:text-5xl font-bold">أم</span>
          </div>
          <div className="flex-grow text-center sm:text-right w-full">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 sm:mb-2">{userInfo.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4 text-xs sm:text-sm">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Mail className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="truncate">{userInfo.email}</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Phone className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span dir="ltr">{userInfo.phone}</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="truncate">
                  {new Date(userInfo.birthDate).toLocaleDateString('ar-EG')} ({new Date().getFullYear() - new Date(userInfo.birthDate).getFullYear()} سنة)
                </span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="truncate">{userInfo.address}</span>
              </div>
            </div>
          </div>
          <button className="bg-card/20 backdrop-blur-sm hover:bg-card/30 px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-all flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center">
            <Edit className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">تعديل الملف</span>
            <span className="sm:hidden">تعديل</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <AppCard size="responsive" radius="lg" shadow="md">
          <h3 className="text-lg sm:text-xl font-bold text-foreground dark:text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            المعلومات الشخصية
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">الجنس:</span>
              <span className="font-semibold text-foreground dark:text-foreground">{userInfo.gender}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">فصيلة الدم:</span>
              <span className="font-semibold text-red-600">{userInfo.bloodType}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">رقم الطوارئ:</span>
              <span className="font-semibold text-foreground dark:text-foreground" dir="ltr">{userInfo.emergencyContact}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">العنوان:</span>
              <span className="font-semibold text-foreground dark:text-foreground">{userInfo.address}</span>
            </div>
          </div>
        </AppCard>

        <AppCard size="responsive" radius="lg" shadow="md">
          <h3 className="text-lg sm:text-xl font-bold text-foreground dark:text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
            التأمين الصحي
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">شركة التأمين:</span>
              <span className="font-semibold text-foreground dark:text-foreground">{userInfo.insuranceProvider}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">رقم البوليصة:</span>
              <span className="font-semibold text-foreground dark:text-foreground">{userInfo.insuranceNumber}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">تاريخ الانتهاء:</span>
              <span className="font-semibold text-green-600">2027-12-31</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">الحالة:</span>
              <span className="font-semibold text-green-600">نشط ✓</span>
            </div>
          </div>
          <button className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors">
            عرض تفاصيل التغطية
          </button>
        </AppCard>
      </div>

      <AppCard size="responsive" radius="lg" shadow="md">
        <h3 className="text-lg sm:text-xl font-bold text-foreground dark:text-foreground mb-3 sm:mb-4 flex items-center gap-2">
          <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
          التاريخ الطبي والحساسيات
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {medicalHistory.map((item, index) => (
            <div
              key={index}
              className="border-2 border-border dark:border-gray-600 rounded-lg p-4 hover:border-red-300 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-foreground dark:text-foreground">{item.condition}</h4>
                <span className={`text-xs px-2 py-1 rounded-full ${item.color} bg-opacity-10`}>
                  {item.severity}
                </span>
              </div>
              <p className={`text-sm ${item.color}`}>
                {item.severity === 'عالية' ? '⚠️ تحذير هام' : item.severity === 'متوسطة' ? '⚡ يتطلب متابعة' : 'ℹ️ للعلم'}
              </p>
            </div>
          ))}
        </div>
        <button className="mt-4 text-primary hover:text-primary font-semibold flex items-center gap-2">
          <Edit className="w-4 h-4" />
          تحديث التاريخ الطبي
        </button>
      </AppCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <AppCard size="responsive" radius="lg" shadow="md">
          <h3 className="text-lg sm:text-xl font-bold text-foreground dark:text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
            الخصوصية والأمان
          </h3>
          <div className="space-y-3">
            <button className="w-full text-right p-3 border-2 border-border dark:border-gray-600 rounded-lg hover:border-purple-300 transition-colors">
              تغيير كلمة المرور
            </button>
            <button className="w-full text-right p-3 border-2 border-border dark:border-gray-600 rounded-lg hover:border-purple-300 transition-colors">
              إعدادات الخصوصية
            </button>
            <button className="w-full text-right p-3 border-2 border-border dark:border-gray-600 rounded-lg hover:border-purple-300 transition-colors">
              تفعيل المصادقة الثنائية
            </button>
          </div>
        </AppCard>

        <AppCard size="responsive" radius="lg" shadow="md">
          <h3 className="text-lg sm:text-xl font-bold text-foreground dark:text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
            وسائل الدفع
          </h3>
          <div className="space-y-3">
            <div className="p-3 border-2 border-border dark:border-gray-600 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                  VISA
                </div>
                <div>
                  <p className="font-semibold text-foreground dark:text-foreground">•••• 4532</p>
                  <p className="text-xs text-muted-foreground">ينتهي 12/2027</p>
                </div>
              </div>
            </div>
            <button className="w-full text-center p-3 border-2 border-emerald-500 text-emerald-500 rounded-lg hover:bg-emerald-50 transition-colors">
              + إضافة بطاقة جديدة
            </button>
          </div>
        </AppCard>
      </div>
    </div>
  );
}
