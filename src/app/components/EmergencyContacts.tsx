import { Phone, Plus, Edit, Trash2, AlertCircle, Ambulance, Shield } from 'lucide-react';

export function EmergencyContacts() {
  const emergencyContacts = [
    {
      id: '1',
      name: 'محمد عبدالله',
      relation: 'الأب',
      phone: '01012345678',
      phone2: '01112345678',
      priority: 1,
    },
    {
      id: '2',
      name: 'فاطمة حسن',
      relation: 'الأم',
      phone: '01098765432',
      phone2: null,
      priority: 2,
    },
    {
      id: '3',
      name: 'د. أحمد محمود',
      relation: 'الطبيب الخاص',
      phone: '01023456789',
      phone2: '0225551234',
      priority: 3,
    },
  ];

  const emergencyServices = [
    {
      name: 'الإسعاف',
      number: '123',
      icon: Ambulance,
      color: 'from-red-500 to-red-600',
    },
    {
      name: 'الشرطة',
      number: '122',
      icon: Shield,
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'الحماية المدنية',
      number: '180',
      icon: AlertCircle,
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-orange-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 flex items-center gap-2 sm:gap-3">
              <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8" />
              جهات الاتصال الطارئة
            </h2>
            <p className="text-sm sm:text-base opacity-90">احتفظ بأرقام الطوارئ في متناول يدك</p>
          </div>
        </div>
      </div>

      {/* Emergency Services */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {emergencyServices.map((service, index) => (
          <button
            key={index}
            className={`bg-gradient-to-br ${service.color} text-white rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:shadow-xl transition-all transform hover:scale-105`}
          >
            <service.icon className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 mx-auto" />
            <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{service.name}</h3>
            <div className="text-3xl sm:text-4xl font-bold" dir="ltr">{service.number}</div>
            <p className="text-xs sm:text-sm opacity-90 mt-2">اضغط للاتصال</p>
          </button>
        ))}
      </div>

      {/* Personal Emergency Contacts */}
      <div className="bg-card rounded-xl sm:rounded-2xl shadow-lg p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 sm:mb-6">
          <h3 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground">جهات الاتصال الشخصية</h3>
          <button className="bg-primary text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg hover:bg-primary transition-colors flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center">
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            إضافة جهة اتصال
          </button>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {emergencyContacts.map((contact) => (
            <div
              key={contact.id}
              className="border-2 border-border dark:border-gray-600 rounded-lg sm:rounded-xl p-4 sm:p-5 hover:border-blue-300 transition-colors"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-0 mb-3 sm:mb-4">
                <div className="w-full sm:w-auto">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="bg-primary text-white w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-sm sm:text-base">
                      {contact.priority}
                    </div>
                    <h4 className="font-bold text-foreground text-base sm:text-lg">{contact.name}</h4>
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground mr-9 sm:mr-10">{contact.relation}</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none p-2 hover:bg-primary/10 rounded-lg transition-colors">
                    <Edit className="w-4 h-4 sm:w-5 sm:h-5 text-primary mx-auto" />
                  </button>
                  <button className="flex-1 sm:flex-none p-2 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 mx-auto" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 bg-green-500 text-white py-2.5 sm:py-3 px-4 rounded-lg hover:bg-green-600 transition-colors"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-semibold text-sm sm:text-base" dir="ltr">{contact.phone}</span>
                  <span className="text-xs sm:text-sm opacity-90">(رئيسي)</span>
                </a>
                {contact.phone2 && (
                  <a
                    href={`tel:${contact.phone2}`}
                    className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 bg-primary text-white py-2.5 sm:py-3 px-4 rounded-lg hover:bg-primary transition-colors"
                  >
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="font-semibold text-sm sm:text-base" dir="ltr">{contact.phone2}</span>
                    <span className="text-xs sm:text-sm opacity-90">(بديل)</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Medical Alert Info */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl sm:rounded-2xl p-5 sm:p-6 border-2 border-red-200">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="bg-red-500 p-2 sm:p-3 rounded-lg flex-shrink-0">
            <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-foreground dark:text-foreground mb-2 text-sm sm:text-base">معلومات طبية مهمة</h4>
            <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span><span className="font-semibold">فصيلة الدم:</span> A+</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span><span className="font-semibold">الحساسية:</span> بنسلين</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span><span className="font-semibold">الحالات المزمنة:</span> ضغط دم مرتفع</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
                <span><span className="font-semibold">الأدوية الحالية:</span> أموكسيسيلين، فيتامين د</span>
              </div>
            </div>
            <button className="mt-4 text-red-600 hover:text-red-700 font-semibold text-xs sm:text-sm flex items-center gap-1">
              <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
              تحديث المعلومات
            </button>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-primary/10 rounded-xl sm:rounded-2xl p-5 sm:p-6 border-2 border-blue-200">
        <h4 className="font-bold text-foreground dark:text-foreground mb-3 sm:mb-4 text-base sm:text-lg">نصائح في حالات الطوارئ</h4>
        <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground">
          <li className="flex items-start gap-2 sm:gap-3">
            <span className="bg-primary text-white w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0">1</span>
            <span>ابقَ هادئاً وقيّم الموقف</span>
          </li>
          <li className="flex items-start gap-2 sm:gap-3">
            <span className="bg-primary text-white w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0">2</span>
            <span>اتصل بالإسعاف (123) في حالات الطوارئ الحرجة</span>
          </li>
          <li className="flex items-start gap-2 sm:gap-3">
            <span className="bg-primary text-white w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0">3</span>
            <span>أبلغ جهة الاتصال الطارئة المسجلة</span>
          </li>
          <li className="flex items-start gap-2 sm:gap-3">
            <span className="bg-primary text-white w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0">4</span>
            <span>اصطحب معك بطاقة الهوية والسجل الطبي إن أمكن</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
