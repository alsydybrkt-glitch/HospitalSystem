import { useState } from 'react';
import {
  Calendar, Pill, Heart, TestTube, Stethoscope, Ambulance, Phone, Mail,
  MapPin, ArrowRight, Star, CheckCircle, Clock, Users, Shield, Activity,
  Sparkles, Bot, Award, Zap, TrendingUp, Menu, X, Moon, Sun
} from 'lucide-react';
import { useDarkMode } from '../../contexts/DarkModeContext';

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigate: (tab: string) => void;
}

export function LandingPage({ onGetStarted, onNavigate }: LandingPageProps) {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'الرئيسية', href: '#home' },
    { label: 'الخدمات', href: '#services' },
    { label: 'الأطباء', href: '#doctors' },
    { label: 'المقالات', href: '#articles' },
    { label: 'من نحن', href: '#about' },
    { label: 'تواصل معنا', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stats = [
    { value: '100000+', label: 'مريض راضٍ', icon: Users },
    { value: '8954+', label: 'مستشفى', icon: Shield },
    { value: '1000+', label: 'معمل تحاليل', icon: TestTube },
    { value: '9658+', label: 'صيدلية', icon: Pill },
  ];

  const services = [
    { icon: Pill, title: 'احصل على الدواء', description: 'اطلب الأدوية والوصفات الطبية', color: 'from-blue-500 to-blue-600' },
    { icon: Stethoscope, title: 'الأطباء', description: 'استشر أفضل الأطباء المتخصصين', color: 'from-blue-500 to-blue-600' },
    { icon: Heart, title: 'الجراحة', description: 'عمليات جراحية آمنة ومتقدمة', color: 'from-blue-500 to-blue-600' },
    { icon: TestTube, title: 'الخدمات المعملية', description: 'تحاليل دقيقة ونتائج سريعة', color: 'from-blue-500 to-blue-600' },
    { icon: Ambulance, title: 'رعاية طارئة', description: 'خدمات طوارئ متاحة 24/7', color: 'from-blue-500 to-blue-600' },
    { icon: Bot, title: 'مساعد ذكي', description: 'استشارات AI فورية متاحة دائماً', color: 'from-blue-500 to-blue-600' },
  ];

  const specializations = [
    { icon: Heart, name: 'أمراض القلب', doctors: '12 طبيب متخصص' },
    { icon: Activity, name: 'طب الأسنان', doctors: '24 طبيب متخصص' },
    { icon: Activity, name: 'الأعصاب', doctors: '8 طبيب متخصص' },
    { icon: Stethoscope, name: 'الرعاية الأولية', doctors: '45 طبيب متخصص' },
    { icon: Activity, name: 'المسالك البولية', doctors: '15 طبيب متخصص' },
  ];

  const reviews = [
    {
      name: 'أحمد محمود',
      role: 'مريض',
      text: 'أنا معجب بالتزامهم تجاه المرضى. كان الفريق دائماً لطيفاً. أوصي بـ عيادتي بشدة لأي شخص يحتاج إلى رعاية طبية جيدة.',
      rating: 5,
      avatar: 'أم',
    },
    {
      name: 'فاطمة حسن',
      role: 'مريضة',
      text: 'شكراً للفريق الطبي الاحترافي. لقد عاملوني كمريض متميز. أنصح بشدة!',
      rating: 5,
      avatar: 'فح',
    },
  ];

  const articles = [
    {
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600',
      category: 'الصحة النفسية',
      title: 'فهم أهمية الصحة النفسية المنتظمة',
      date: '15 مايو 2026',
      tag: 'صحة',
    },
    {
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600',
      category: 'الصحة العامة',
      title: 'دور التمارين في الحفاظ على صحتك',
      date: '12 مايو 2026',
      tag: 'رياضة',
    },
    {
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600',
      category: 'التغذية',
      title: 'نصائح للحفاظ على نمط حياة صحي',
      date: '10 مايو 2026',
      tag: 'نمط حياة',
    },
  ];

  const featuredDoctors = [
    {
      name: 'د. محمد أحمد',
      specialty: 'أخصائي قلب',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300',
      rating: 4.9,
    },
    {
      name: 'د. سارة حسن',
      specialty: 'أخصائية أطفال',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300',
      rating: 4.8,
    },
    {
      name: 'د. أحمد علي',
      specialty: 'أخصائي أسنان',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300',
      rating: 4.9,
    },
    {
      name: 'د. نور فاطمة',
      specialty: 'أخصائية عيون',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300',
      rating: 5.0,
    },
  ];

  const healthcareFeatures = [
    'ملف طبي إلكتروني موحد',
    'تقارير وتحليلات ذكية',
    'نظام مالي متكامل',
    'إدارة الموارد البشرية',
    'أمان وتشفير للبيانات',
    'دعم فني متواصل 24/7',
  ];

  return (
    <div className="bg-background" dir="rtl">
      {/* ===== Header/Navbar ===== */}
      <header className="sticky top-0 z-50 bg-card/95 dark:bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('#home')}
              className="flex items-center gap-3 text-right hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">عيادتي</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">منصة الرعاية الصحية</p>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="px-4 py-2 text-muted-foreground hover:text-primary dark:hover:text-blue-400 hover:bg-primary/10 dark:hover:bg-blue-950/30 rounded-lg transition-all font-medium"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
                aria-label="تبديل الوضع الليلي"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={onGetStarted}
                className="px-4 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-all font-medium"
              >
                تسجيل الدخول
              </button>

              <button
                onClick={onGetStarted}
                className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                ابدأ الآن
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={toggleDarkMode}
                className="p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
                aria-label="تبديل الوضع الليلي"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
                aria-label="فتح القائمة"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-border">
              <div className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      scrollToSection(link.href);
                      setIsMobileMenuOpen(false);
                    }}
                    className="px-4 py-3 text-muted-foreground hover:text-primary dark:hover:text-blue-400 hover:bg-primary/10 dark:hover:bg-blue-950/30 rounded-lg transition-all font-medium text-right"
                  >
                    {link.label}
                  </button>
                ))}
                <div className="flex flex-col gap-2 pt-4 border-t border-border mt-2">
                  <button
                    onClick={() => { onGetStarted(); setIsMobileMenuOpen(false); }}
                    className="px-4 py-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-all font-medium text-right"
                  >
                    تسجيل الدخول
                  </button>
                  <button
                    onClick={() => { onGetStarted(); setIsMobileMenuOpen(false); }}
                    className="px-4 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
                  >
                    ابدأ الآن
                  </button>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* ===== Hero Section ===== */}
      <section id="home" className="relative bg-gradient-to-br from-slate-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-20 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-blue-300 dark:bg-primary rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob" aria-hidden="true"></div>
        <div className="absolute top-40 right-10 w-48 h-48 sm:w-72 sm:h-72 bg-indigo-200 dark:bg-indigo-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob animation-delay-2000" aria-hidden="true"></div>
        <div className="absolute -bottom-8 left-20 w-48 h-48 sm:w-72 sm:h-72 bg-sky-200 dark:bg-sky-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-20 animate-blob animation-delay-4000" aria-hidden="true"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <div className="space-y-6 lg:space-y-8 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r bg-primary/20 dark:bg-blue-900/40 border border-primary/20 text-primary px-4 py-2 rounded-full shadow-sm">
                <Sparkles className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm font-bold">المستشفى الرائد في الرعاية الصحية في مصر</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.2]">
                نقدم لك ولعائلتك{' '}
                <span className="text-transparent bg-clip-text bg-primary hover:bg-primary-dark dark:from-blue-400 dark:to-purple-400">
                  رعاية طبية
                </span>{' '}
                متكاملة
              </h1>

              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
                احجز موعدك بسهولة مع نخبة من الاستشاريين والمتخصصين، وتلقى رعاية طبية متكاملة بأحدث المعايير العالمية{' '}
                <span className="font-semibold text-primary">في بيئة آمنة ومريحة.</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={onGetStarted}
                  className="group px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl transition-all font-bold text-lg flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:-translate-x-1"
                >
                  احجز موعد الآن
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => onNavigate('ai')}
                  className="px-8 py-4 bg-card text-foreground border border-border hover:border-primary rounded-2xl transition-all font-bold text-lg flex items-center justify-center gap-3 shadow-sm hover:shadow-md hover:-translate-x-1"
                >
                  <Bot className="w-5 h-5 text-primary" />
                  المساعد الذكي
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-5 pt-4">
                <div className="flex -space-x-3" aria-hidden="true">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="" loading="lazy" className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-900 object-cover" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" alt="" loading="lazy" className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-900 object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="" loading="lazy" className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-900 object-cover" />
                  <div className="w-10 h-10 rounded-full bg-muted border-2 border-white dark:border-gray-900 flex items-center justify-center text-xs font-bold text-muted-foreground">+</div>
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1" aria-label="تقييم 5 نجوم">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    يثق بنا أكثر من <span className="font-bold text-foreground">100,000</span> مريض
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mt-8 lg:mt-0">
              <div className="relative hero-image-clip overflow-hidden rounded-2xl lg:rounded-3xl bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=75"
                  srcSet="
                    https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=480&q=70 480w,
                    https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=75 800w,
                    https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=75 1200w
                  "
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt="فريق طبي متخصص"
                  width="800"
                  height="600"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-64 sm:h-96 lg:h-[600px] object-cover transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Stats Section ===== */}
      <section className="stats-section-clip bg-slate-900 dark:bg-slate-950 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-card/10 border border-white/20 rounded-xl lg:rounded-2xl mb-3 sm:mb-4 transform transition-transform group-hover:scale-110">
                  <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" aria-hidden="true" />
                </div>
                <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-1 sm:mb-2">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm lg:text-base text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Services Section ===== */}
      <section id="services" className="py-12 sm:py-16 lg:py-20 xl:py-28 bg-gradient-to-b from-white via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/20 dark:bg-blue-900/40 text-primary px-4 py-2 rounded-full mb-4">
              <Zap className="w-4 h-4" aria-hidden="true" />
              <span className="text-sm font-bold">خدماتنا</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              طريقك الموثوق لتحسين الصحة
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              حلولنا السلسة متاحة واستراتيجياتنا الصحية مصممة لتلبية احتياجاتك الفريدة
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service, index) => (
              <button
                key={index}
                className="relative bg-card rounded-xl lg:rounded-2xl p-6 sm:p-8 text-center transition-all duration-300 group cursor-pointer hover:shadow-xl hover:-translate-y-1 shadow-md w-full"
                aria-label={service.title}
              >
                <div className="relative z-10">
                  <div className={`inline-flex p-4 sm:p-5 rounded-xl lg:rounded-2xl bg-gradient-to-br ${service.color} mb-4 sm:mb-6 transform transition-transform group-hover:scale-110`}>
                    <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{service.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{service.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Reviews Section ===== */}
      <section className="reviews-section-clip py-12 sm:py-16 lg:py-20 bg-gradient-to-br bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/20 dark:bg-blue-900/40 text-primary px-4 py-2 rounded-full mb-4">
              <TrendingUp className="w-4 h-4" aria-hidden="true" />
              <span className="text-sm font-bold">آراء عملائنا</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">آراء المستخدمين</h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground">استكشف تجارب مرضانا الحقيقية</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-card rounded-xl lg:rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div
                    className="w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-2xl flex-shrink-0"
                    aria-hidden="true"
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-base sm:text-xl">{review.name}</h4>
                    <p className="text-sm sm:text-base text-muted-foreground">{review.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 sm:gap-1 mb-3 sm:mb-4" aria-label={`تقييم ${review.rating} من 5`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base lg:text-lg">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Specializations Section ===== */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">التخصصات الرائجة</h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground">استكشف أفضل التخصصات الطبية</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {specializations.map((spec, index) => (
              <button
                key={index}
                className={`${
                  index === 2
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-card text-foreground shadow-sm hover:shadow-lg'
                } rounded-xl lg:rounded-2xl p-4 sm:p-6 text-center transition-all cursor-pointer hover:-translate-y-1 w-full`}
              >
                <spec.icon
                  className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mx-auto mb-3 sm:mb-4 ${
                    index === 2 ? 'text-white' : 'text-primary'
                  }`}
                  aria-hidden="true"
                />
                <h3 className="font-bold mb-1 sm:mb-2 text-sm sm:text-base lg:text-lg">{spec.name}</h3>
                <p className={`text-xs sm:text-sm ${index === 2 ? 'text-blue-100' : 'text-muted-foreground'}`}>
                  {spec.doctors}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== About / Healthcare Management Section ===== */}
      <section id="about" className="healthcare-section-clip py-12 sm:py-16 lg:py-20 bg-gradient-to-br bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="bg-gradient-to-br bg-primary/20 dark:bg-blue-900/40 border border-primary/20 rounded-2xl lg:rounded-3xl p-4 sm:p-6">
                <img
                  src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800"
                  alt="إدارة المستشفيات"
                  className="rounded-xl lg:rounded-2xl w-full"
                  loading="lazy"
                />
              </div>
              <div className="hidden sm:flex absolute -top-4 sm:-top-6 -right-4 sm:-right-6 bg-card rounded-xl lg:rounded-2xl shadow-lg p-4 sm:p-6 items-center gap-3 sm:gap-4">
                <div className="bg-gradient-to-br bg-primary/20 dark:bg-blue-900/40 border border-primary/20 p-3 sm:p-4 rounded-lg lg:rounded-xl">
                  <Award className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-foreground">25+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground font-semibold">سنة من الخبرة</div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
                إدارة المستشفيات <span className="text-primary">أصبحت أسهل</span> وأكثر كفاءة
              </h2>
              <p className="text-muted-foreground mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg">
                نحن نقدم حلاً برمجياً متكاملاً يدير كل شيء داخل منشأتك الطبية. من استقبال المرضى إلى الفواتير والمخازن، نظامنا يضمن لك الدقة وسرعة الإنجاز لتقليل الأخطاء البشرية.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                {healthcareFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-muted-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <button className="px-6 sm:px-8 py-3 sm:py-4 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all font-bold text-base sm:text-lg shadow-lg hover:shadow-xl">
                اعرف المزيد
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Articles Section ===== */}
      <section id="articles" className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">أحدث المقالات</h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground">خبراء الصحة والمؤلفون يشاركون الصحة والرعاية</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {articles.map((article, index) => (
              <article
                key={index}
                className="bg-card rounded-xl lg:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="relative overflow-hidden article-image-clip">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-48 sm:h-56 lg:h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                    <span className={`px-3 sm:px-4 py-1.5 sm:py-2 ${
                      'bg-primary/20 text-primary dark:bg-blue-900/40 dark:text-blue-300'
                    } text-xs sm:text-sm font-bold rounded-full shadow-sm`}>
                      {article.tag}
                    </span>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="text-xs sm:text-sm text-primary font-bold mb-2">{article.category}</div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-foreground mb-2 sm:mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                      <time>{article.date}</time>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-8 sm:mt-10 lg:mt-12">
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all font-bold text-base sm:text-lg shadow-lg hover:shadow-xl">
              عرض جميع المقالات
            </button>
          </div>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="cta-section-clip py-12 sm:py-16 lg:py-20 bg-primary dark:bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10" aria-hidden="true"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-white text-center lg:text-right">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6">
                انضم إلى <span className="text-blue-200 dark:text-blue-300">نظامنا المتكامل</span>
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-blue-100 dark:text-blue-200 mb-6 sm:mb-8 leading-relaxed">
                اكتشف كيف يمكن لنظام الشفاء تغيير طريقة إدارتك لمستشفاك بشكل كامل، مما يتيح لك التركيز على تقديم أفضل رعاية لمرضاك وتقليل الأعباء الإدارية والتشغيلية.
              </p>
              <button
                onClick={onGetStarted}
                className="inline-flex px-6 sm:px-8 py-3 sm:py-4 bg-card hover:bg-muted dark:bg-gray-700/50 text-primary rounded-xl transition-all font-bold text-base sm:text-lg items-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl mx-auto lg:mx-0"
              >
                ابدأ تجربتك المجانية
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              </button>
            </div>
            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600"
                alt="طبيبة محترفة"
                loading="lazy"
                className="relative rounded-2xl lg:rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Featured Doctors Section ===== */}
      <section id="doctors" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">أطباء مميزون</h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground">تعرف على فريقنا من الأطباء المتخصصين</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {featuredDoctors.map((doctor, index) => (
              <div
                key={index}
                className="bg-card rounded-xl lg:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer doctor-card-clip"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    loading="lazy"
                    className="w-full h-56 sm:h-64 lg:h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 sm:p-6 text-center">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">{doctor.name}</h3>
                  <p className="text-primary font-semibold mb-3 text-sm sm:text-base">{doctor.specialty}</p>
                  <div className="flex items-center justify-center gap-2" aria-label={`تقييم ${doctor.rating}`}>
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                    <span className="font-bold text-foreground text-base sm:text-lg">{doctor.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Newsletter Section ===== */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-gray-900 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-center">
            <div className="text-white lg:col-span-1 text-center lg:text-right">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">اشترك في نشرتنا الإخبارية</h3>
              <p className="text-muted-foreground text-base sm:text-lg">احصل على آخر التحديثات والنصائح الصحية</p>
            </div>
            <div className="lg:col-span-2">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <label htmlFor="newsletter-email" className="sr-only">البريد الإلكتروني</label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-ring text-base sm:text-lg text-foreground bg-card"
                />
                <button className="px-6 sm:px-8 py-3 sm:py-4 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all font-bold text-base sm:text-lg whitespace-nowrap shadow-lg hover:shadow-xl">
                  اشترك الآن
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-gray-950 dark:bg-black border-t border-gray-800 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white">عيادتي</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                منصة الرعاية الصحية الشاملة التي تربطك بأفضل الأطباء والمستشفيات في مصر
              </p>
            </div>

            {/* Quick Links — use buttons for SPA navigation */}
            <div>
              <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                {navLinks.slice(0, 4).map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground hover:text-blue-400 transition-colors text-right w-full"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold mb-4">الخدمات</h4>
              <ul className="space-y-2">
                {['حجز المواعيد', 'الاستشارات الطبية', 'التحاليل الطبية', 'الصيدلية الإلكترونية'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection('#services')}
                      className="text-muted-foreground hover:text-blue-400 transition-colors text-right w-full"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" aria-hidden="true" />
                  <span dir="ltr">+20 123 456 7890</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" aria-hidden="true" />
                  <span>info@3iadaty.com</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" aria-hidden="true" />
                  <span>القاهرة، مصر</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-800 dark:border-gray-900">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-muted-foreground text-sm">
                © 2026 عيادتي. جميع الحقوق محفوظة.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-muted-foreground hover:text-blue-400 text-sm transition-colors">سياسة الخصوصية</a>
                <a href="#" className="text-muted-foreground hover:text-blue-400 text-sm transition-colors">الشروط والأحكام</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== Global Styles ===== */}
      <style>{`
        @keyframes blob {
          0%   { transform: translate(0px, 0px) scale(1); }
          33%  { transform: translate(30px, -50px) scale(1.1); }
          66%  { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }

        /* Clip Paths — desktop only to prevent mobile content clipping */
        .hero-image-clip {
          clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
        }
        @media (min-width: 1024px) {
          .stats-section-clip {
            clip-path: polygon(0 5%, 100% 0, 100% 95%, 0 100%);
          }
          .reviews-section-clip {
            clip-path: polygon(0 0, 100% 3%, 100% 100%, 0 97%);
          }
          .healthcare-section-clip {
            clip-path: polygon(0 3%, 100% 0, 100% 97%, 0 100%);
          }
          .cta-section-clip {
            clip-path: polygon(0 0, 100% 5%, 100% 100%, 0 95%);
          }
        }
        .article-image-clip {
          clip-path: polygon(0 0, 100% 0, 100% 90%, 0 100%);
        }
        .doctor-card-clip {
          clip-path: polygon(0 0, 100% 0, 100% 100%, 0 95%);
        }

        /* Scroll Offset for Sticky Header */
        section[id] {
          scroll-margin-top: 80px;
        }
      `}</style>
    </div>
  );
}