import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Heart, Activity, Stethoscope } from 'lucide-react';
import { AppCard } from '../AppCard';


interface LoginPageProps {
  onLogin: (role: 'admin' | 'doctor' | 'patient') => void;
  onCreateAccount: () => void;
  onBackToLanding?: () => void;
}

export function LoginPage({ onLogin, onCreateAccount, onBackToLanding }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'doctor' | 'patient'>('patient');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950 flex" dir="rtl">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md">
          {/* Logo & Header */}
          <div className="text-center mb-8 flex flex-col items-center">
            <button 
              type="button"
              onClick={onBackToLanding}
              className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Heart className="w-8 h-8 text-white" />
            </button>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              مرحباً بك في عيادتي
            </h1>
            <p className="text-muted-foreground text-lg">
              منصة الرعاية الصحية الشاملة
            </p>
          </div>

          {/* Demo Role Selection */}
          <div className="bg-primary/10 dark:bg-blue-950/30 border border-primary/20 rounded-xl p-4 mb-6">
            <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-3">
              اختر الدور للدخول كـ:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { role: 'patient' as const, label: 'مريض', icon: Heart },
                { role: 'doctor' as const, label: 'طبيب', icon: Stethoscope },
                { role: 'admin' as const, label: 'مدير', icon: Activity },
              ].map(({ role, label, icon: Icon }) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className={`
                    flex flex-col items-center gap-2 p-3 rounded-lg transition-all
                    ${selectedRole === role
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-card text-muted-foreground hover:bg-primary/10 dark:hover:bg-gray-700'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Login Card */}
          <AppCard size="auth" shadow="xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  البريد الإلكتروني
                </label>
                <div className="relative">
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pr-11 pl-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-ring focus:border-transparent text-foreground placeholder:text-muted-foreground dark:placeholder:text-muted-foreground transition-all"
                    placeholder="example@email.com"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  كلمة المرور
                </label>
                <div className="relative">
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pr-11 pl-11 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-ring focus:border-transparent text-foreground placeholder:text-muted-foreground dark:placeholder:text-muted-foreground transition-all"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-muted-foreground dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-input text-primary focus:ring-ring"
                  />
                  <span className="text-sm text-muted-foreground">تذكرني</span>
                </label>
                <button
                  type="button"
                  className="text-sm text-primary hover:text-primary dark:hover:text-blue-300 font-medium"
                >
                  نسيت كلمة المرور؟
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full py-3 px-4 bg-primary hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]"
              >
                تسجيل الدخول
              </button>

              {/* Divider */}
              <div className="relative py-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-card text-muted-foreground">أو</span>
                </div>
              </div>

              {/* Google Login */}
              <button
                type="button"
                className="w-full py-3 px-4 bg-background border-2 border-border hover:bg-muted dark:hover:bg-gray-800 text-muted-foreground font-medium rounded-xl transition-all duration-200 flex items-center justify-center gap-3 group"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>الدخول باستخدام جوجل</span>
              </button>
            </form>
          </AppCard>

          {/* Create Account Link */}
          <p className="text-center mt-6 text-muted-foreground">
            ليس لديك حساب؟{' '}
            <button
              onClick={onCreateAccount}
              className="text-primary hover:text-primary dark:hover:text-blue-300 font-semibold"
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-600 dark:from-blue-800 dark:via-indigo-900 dark:to-purple-900 p-12 items-center justify-center relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-card rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-card rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-white max-w-lg">
          <h2 className="text-4xl font-bold mb-6 leading-tight">
            منصة الرعاية الصحية الشاملة
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            احجز مواعيدك الطبية، استشر الأطباء، وتابع صحتك بكل سهولة من مكان واحد
          </p>

          {/* Features */}
          <div className="space-y-4">
            {[
              { icon: Heart, text: 'حجز مواعيد فورية' },
              { icon: Stethoscope, text: 'استشارات طبية عن بُعد' },
              { icon: Activity, text: 'متابعة المؤشرات الصحية' },
            ].map(({ icon: Icon, text }, index) => (
              <div key={index} className="flex items-center gap-4 bg-card/10 backdrop-blur-sm rounded-xl p-4">
                <div className="w-12 h-12 bg-card/20 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-medium text-lg">{text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">+100K</div>
              <div className="text-blue-200 text-sm">مريض راضٍ</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">+1000</div>
              <div className="text-blue-200 text-sm">طبيب متخصص</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-blue-200 text-sm">دعم متواصل</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
