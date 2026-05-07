import { Star, MapPin, Phone, Calendar, Award, Languages } from 'lucide-react';
import { AppCard } from './AppCard';


export function DoctorsList() {
  const doctors = [
    {
      id: '1',
      name: 'د. أحمد محمود إبراهيم',
      specialty: 'طب الباطنة والجهاز الهضمي',
      rating: 4.9,
      reviews: 287,
      experience: '15 سنة',
      languages: ['العربية', 'الإنجليزية'],
      location: 'العيادة الرئيسية - الدور الثاني',
      phone: '0123456789',
      price: 200,
      available: true,
      education: 'دكتوراه من جامعة القاهرة',
      specializations: ['القولون العصبي', 'قرحة المعدة', 'التهاب الكبد'],
      nextAvailable: '2026-05-03 - 10:00',
    },
    {
      id: '2',
      name: 'د. سارة علي حسن',
      specialty: 'طب الأطفال وحديثي الولادة',
      rating: 4.8,
      reviews: 342,
      experience: '12 سنة',
      languages: ['العربية', 'الإنجليزية', 'الفرنسية'],
      location: 'العيادة الرئيسية - الدور الأول',
      phone: '0123456788',
      price: 200,
      available: true,
      education: 'ماجستير من جامعة عين شمس',
      specializations: ['التطعيمات', 'التغذية', 'الحساسية'],
      nextAvailable: '2026-05-04 - 14:00',
    },
    {
      id: '3',
      name: 'د. محمد حسن علي',
      specialty: 'جراحة عامة ومناظير',
      rating: 4.7,
      reviews: 198,
      experience: '18 سنة',
      languages: ['العربية', 'الإنجليزية'],
      location: 'فرع المعادي',
      phone: '0123456787',
      price: 300,
      available: false,
      education: 'دكتوراه من جامعة الإسكندرية',
      specializations: ['المناظير', 'جراحة السمنة', 'الفتق'],
      nextAvailable: '2026-05-10 - 09:00',
    },
    {
      id: '4',
      name: 'د. فاطمة يوسف محمد',
      specialty: 'طب وجراحة الأسنان',
      rating: 4.9,
      reviews: 412,
      experience: '10 سنوات',
      languages: ['العربية'],
      location: 'فرع مدينة نصر',
      phone: '0123456786',
      price: 150,
      available: true,
      education: 'بكالوريوس من جامعة القاهرة',
      specializations: ['تجميل الأسنان', 'زراعة', 'تقويم'],
      nextAvailable: '2026-05-03 - 16:00',
    },
  ];

  return (
    <AppCard size="responsive" radius="lg" shadow="md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground">قائمة الأطباء</h2>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select className="px-3 sm:px-4 py-2 border-2 border-border dark:border-gray-600 bg-card dark:bg-gray-700 text-foreground rounded-lg focus:border-blue-500 focus:outline-none text-sm sm:text-base">
            <option>جميع التخصصات</option>
            <option>طب الباطنة</option>
            <option>طب الأطفال</option>
            <option>جراحة</option>
            <option>أسنان</option>
          </select>
          <select className="px-3 sm:px-4 py-2 border-2 border-border dark:border-gray-600 bg-card dark:bg-gray-700 text-foreground rounded-lg focus:border-blue-500 focus:outline-none text-sm sm:text-base">
            <option>الأعلى تقييماً</option>
            <option>الأقل سعراً</option>
            <option>الأقرب موعداً</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className={`border-2 rounded-xl p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl ${
              doctor.available ? 'border-border dark:border-gray-600 dark:border-border hover:border-blue-300 dark:hover:border-blue-500 bg-card' : 'border-border dark:border-gray-600 dark:border-border bg-muted dark:bg-gray-700/50 dark:bg-card/50'
            }`}
          >
            <div className="flex gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-primary flex items-center justify-center text-white text-lg sm:text-xl lg:text-2xl font-bold">
                  {doctor.name.split(' ')[1][0]}{doctor.name.split(' ')[2][0]}
                </div>
                {doctor.available && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-green-500 rounded-full border-2 sm:border-4 border-white"></div>
                )}
              </div>

              <div className="flex-grow min-w-0">
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-foreground mb-1 truncate">{doctor.name}</h3>
                <p className="text-primary font-semibold mb-2 text-sm sm:text-base">{doctor.specialty}</p>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-foreground dark:text-foreground">{doctor.rating}</span>
                    <span className="text-muted-foreground">({doctor.reviews} تقييم)</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Award className="w-4 h-4" />
                    <span>{doctor.experience}</span>
                  </div>
                </div>
              </div>

              <div className="text-left">
                <div className="text-2xl font-bold text-foreground dark:text-foreground">{doctor.price} جنيه</div>
                <div className="text-sm text-muted-foreground">سعر الكشف</div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span>{doctor.education}</span>
              </div>
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-green-500 dark:text-green-400" />
                <span>{doctor.languages.join(' • ')}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500 dark:text-red-400" />
                <span>{doctor.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                <span dir="ltr">{doctor.phone}</span>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-semibold text-muted-foreground mb-2">التخصصات:</p>
              <div className="flex flex-wrap gap-2">
                {doctor.specializations.map((spec, idx) => (
                  <span
                    key={idx}
                    className="bg-primary/20 dark:bg-blue-900/30 text-primary px-3 py-1 rounded-full text-xs font-semibold"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 sm:pt-4 border-t-2 border-border dark:border-gray-600 dark:border-border">
              {doctor.available ? (
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <button className="flex-grow bg-primary text-white py-2.5 sm:py-3 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all flex items-center justify-center gap-2 font-semibold text-sm sm:text-base">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                    احجز موعد
                  </button>
                  <button className="px-4 py-2.5 sm:py-3 border-2 border-blue-500 text-primary rounded-lg hover:bg-primary/10 transition-colors flex items-center justify-center sm:block">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-muted-foreground mb-2">غير متاح حالياً</p>
                  <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4" />
                    أقرب موعد: {doctor.nextAvailable}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </AppCard>
  );
}
