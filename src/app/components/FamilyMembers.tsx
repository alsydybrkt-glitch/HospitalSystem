import { Users, Plus, UserPlus, Calendar, Pill, FileText, Edit, Trash2 } from 'lucide-react';

export function FamilyMembers() {
  const members = [
    {
      id: '1',
      name: 'أحمد محمد عبدالله',
      relation: 'أنت',
      age: 36,
      bloodType: 'A+',
      avatar: 'أم',
      upcomingAppointments: 2,
      activeMedications: 3,
      lastVisit: '2026-04-28',
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: '2',
      name: 'منى أحمد',
      relation: 'الزوجة',
      age: 32,
      bloodType: 'O+',
      avatar: 'مأ',
      upcomingAppointments: 1,
      activeMedications: 1,
      lastVisit: '2026-04-25',
      color: 'from-pink-500 to-pink-600',
    },
    {
      id: '3',
      name: 'يوسف أحمد',
      relation: 'الابن',
      age: 8,
      bloodType: 'A+',
      avatar: 'يأ',
      upcomingAppointments: 1,
      activeMedications: 0,
      lastVisit: '2026-04-20',
      color: 'from-green-500 to-green-600',
    },
    {
      id: '4',
      name: 'فاطمة أحمد',
      relation: 'الابنة',
      age: 5,
      bloodType: 'O+',
      avatar: 'فأ',
      upcomingAppointments: 0,
      activeMedications: 0,
      lastVisit: '2026-03-15',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">إدارة العائلة</h2>
            <p className="text-sm sm:text-base opacity-90">أدر الملفات الطبية لجميع أفراد عائلتك في مكان واحد</p>
          </div>
          <button className="bg-card/20 backdrop-blur-sm hover:bg-card/30 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl transition-all flex items-center gap-2 w-full sm:w-auto justify-center">
            <UserPlus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="font-semibold text-sm sm:text-base">إضافة فرد جديد</span>
          </button>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {members.map((member) => (
          <div
            key={member.id}
            className="bg-card rounded-xl sm:rounded-2xl shadow-lg p-5 sm:p-6 hover:shadow-xl transition-shadow"
          >
            {/* Member Header */}
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-xl sm:text-2xl font-bold flex-shrink-0`}>
                {member.avatar}
              </div>
              <div className="flex-grow min-w-0">
                <h3 className="font-bold text-foreground text-base sm:text-lg truncate">{member.name}</h3>
                <p className="text-sm sm:text-base text-muted-foreground">{member.relation}</p>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1">
                  <span className="text-xs sm:text-sm text-muted-foreground">{member.age} سنة</span>
                  <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                  <span className="text-xs sm:text-sm text-red-600 font-semibold">{member.bloodType}</span>
                </div>
              </div>
              <div className="flex gap-1 sm:gap-2 flex-shrink-0">
                <button className="p-2 hover:bg-muted dark:bg-gray-700 rounded-lg transition-colors">
                  <Edit className="w-4 h-4 text-muted-foreground" />
                </button>
                {member.relation !== 'أنت' && (
                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="bg-primary/10 rounded-lg p-2 sm:p-3 text-center">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-primary mx-auto mb-1" />
                <div className="text-lg sm:text-xl font-bold text-primary">{member.upcomingAppointments}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground">مواعيد</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-2 sm:p-3 text-center">
                <Pill className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mx-auto mb-1" />
                <div className="text-lg sm:text-xl font-bold text-purple-600">{member.activeMedications}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground">أدوية</div>
              </div>
              <div className="bg-green-50 rounded-lg p-2 sm:p-3 text-center">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mx-auto mb-1" />
                <div className="text-[10px] sm:text-xs font-semibold text-green-600 truncate">
                  {new Date(member.lastVisit).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' })}
                </div>
                <div className="text-[10px] sm:text-xs text-muted-foreground">آخر زيارة</div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 sm:py-2.5 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all text-xs sm:text-sm font-semibold">
                عرض الملف الطبي
              </button>
              <button className="border-2 border-blue-500 text-primary py-2 sm:py-2.5 rounded-lg hover:bg-primary/10 transition-all text-xs sm:text-sm font-semibold">
                حجز موعد
              </button>
            </div>
          </div>
        ))}

        {/* Add New Member Card */}
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl sm:rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center hover:from-gray-200 hover:to-gray-300 transition-all cursor-pointer border-2 border-dashed border-gray-400">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-card rounded-full flex items-center justify-center mb-3 sm:mb-4">
            <Plus className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
          </div>
          <h3 className="font-bold text-foreground text-base sm:text-lg mb-2">إضافة فرد جديد</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">أضف أحد أفراد عائلتك لإدارة ملفه الطبي</p>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl p-5 sm:p-6 border-2 border-blue-200">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="bg-primary p-2 sm:p-3 rounded-lg flex-shrink-0">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-foreground dark:text-foreground mb-2 text-sm sm:text-base">مزايا إدارة العائلة</h4>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span>إدارة جميع الملفات الطبية في مكان واحد</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span>حجز مواعيد لجميع أفراد العائلة</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span>تتبع الأدوية والتطعيمات لكل فرد</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                <span>مشاركة السجلات الطبية بأمان مع الأطباء</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
