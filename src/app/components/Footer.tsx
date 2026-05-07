import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Smartphone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-2 rounded-lg">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">عيادتي</h3>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
              نظام متكامل لإدارة صحتك وصحة عائلتك بكل سهولة وأمان.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-primary transition-colors">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-400 transition-colors">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-pink-600 transition-colors">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-primary-dark transition-colors">
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-red-600 transition-colors">
                <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">عن عيادتي</a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">الأطباء</a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">التخصصات</a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">المدونة</a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">الوظائف</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-base sm:text-lg font-bold mb-4">الدعم</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">مركز المساعدة</a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">الأسئلة الشائعة</a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">سياسة الخصوصية</a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">الشروط والأحكام</a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">اتصل بنا</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base sm:text-lg font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-muted-foreground">
                  القاهرة، مصر الجديدة<br />
                  شارع الحجاز، برج النور
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                <a href="tel:+201234567890" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors" dir="ltr">
                  +20 123 456 7890
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                <a href="mailto:info@clinic.com" className="text-sm sm:text-base text-muted-foreground hover:text-white transition-colors">
                  info@clinic.com
                </a>
              </li>
            </ul>

            {/* App Download */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-3">حمّل التطبيق</h5>
              <div className="flex flex-col gap-2">
                <a href="#" className="bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <Smartphone className="w-5 h-5" />
                  <div className="text-right">
                    <p className="text-[10px] text-muted-foreground">متوفر على</p>
                    <p className="text-xs font-semibold">App Store</p>
                  </div>
                </a>
                <a href="#" className="bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                  <Smartphone className="w-5 h-5" />
                  <div className="text-right">
                    <p className="text-[10px] text-muted-foreground">متوفر على</p>
                    <p className="text-xs font-semibold">Google Play</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-right">
              © 2026 عيادتي. جميع الحقوق محفوظة.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">سياسة الخصوصية</a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">الشروط والأحكام</a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors">ملفات تعريف الارتباط</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
