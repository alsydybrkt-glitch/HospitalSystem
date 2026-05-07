import { motion } from 'framer-motion';
import { Calendar, Pill, Stethoscope, Clock, TrendingUp, Heart, Activity, FileText } from 'lucide-react';

export function DashboardOverview() {
  const stats = [
    {
      icon: Calendar,
      label: 'المواعيد القادمة',
      value: '3',
      change: '+2',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30',
    },
    {
      icon: Pill,
      label: 'الأدوية النشطة',
      value: '5',
      change: '+1',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30',
    },
    {
      icon: Stethoscope,
      label: 'الأطباء',
      value: '8',
      change: '+3',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30',
    },
    {
      icon: Clock,
      label: 'متوسط وقت الانتظار',
      value: '15',
      unit: 'دقيقة',
      change: '-5',
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30',
    },
  ];

  const quickActions = [
    { icon: Calendar, label: 'حجز موعد', color: 'from-blue-500 to-cyan-500' },
    { icon: Activity, label: 'المؤشرات الصحية', color: 'from-purple-500 to-pink-500' },
    { icon: FileText, label: 'السجل الطبي', color: 'from-green-500 to-emerald-500' },
    { icon: Heart, label: 'المساعد الذكي', color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-64 h-64 bg-card/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-card/10 rounded-full translate-x-1/2 translate-y-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">مرحباً بك، أحمد 👋</h1>
          <p className="text-blue-100 text-sm sm:text-base">كيف حالك اليوم؟ دعنا نتابع صحتك معاً</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 border border-border dark:border-gray-600 dark:border-border transition-all`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-xl shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              {stat.change && (
                <div className={`flex items-center gap-1 text-sm font-semibold ${
                  stat.change.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  <TrendingUp className={`w-4 h-4 ${stat.change.startsWith('-') ? 'rotate-180' : ''}`} />
                  {stat.change}
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-foreground">
              {stat.value}
              {stat.unit && <span className="text-lg text-muted-foreground mr-1">{stat.unit}</span>}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-background rounded-2xl p-6 border border-border dark:border-gray-600 dark:border-border">
        <h2 className="text-xl font-bold text-foreground mb-4">إجراءات سريعة</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-3 p-4 rounded-xl bg-muted dark:bg-gray-700/50 dark:bg-card hover:bg-muted dark:bg-gray-700 dark:hover:bg-gray-700 transition-all"
            >
              <div className={`p-3 bg-gradient-to-br ${action.color} rounded-xl`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-muted-foreground text-center">{action.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
