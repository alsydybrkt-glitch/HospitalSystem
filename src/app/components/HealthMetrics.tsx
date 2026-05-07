import { Activity, Heart, Droplet, Weight, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AppCard } from './AppCard';


export function HealthMetrics() {
  const bloodPressureData = [
    { id: 'bp1', date: 'يناير', systolic: 120, diastolic: 80 },
    { id: 'bp2', date: 'فبراير', systolic: 118, diastolic: 78 },
    { id: 'bp3', date: 'مارس', systolic: 122, diastolic: 82 },
    { id: 'bp4', date: 'أبريل', systolic: 119, diastolic: 79 },
    { id: 'bp5', date: 'مايو', systolic: 121, diastolic: 80 },
  ];

  const weightData = [
    { id: 'w1', month: 'يناير', weight: 75 },
    { id: 'w2', month: 'فبراير', weight: 74.5 },
    { id: 'w3', month: 'مارس', weight: 73.8 },
    { id: 'w4', month: 'أبريل', weight: 73.2 },
    { id: 'w5', month: 'مايو', weight: 72.5 },
  ];

  const metrics = [
    {
      icon: Heart,
      label: 'ضغط الدم',
      value: '120/80',
      unit: 'mmHg',
      status: 'normal',
      change: '-2%',
      color: 'from-red-400 to-pink-500',
    },
    {
      icon: Activity,
      label: 'معدل النبض',
      value: '72',
      unit: 'bpm',
      status: 'normal',
      change: '+1%',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: Droplet,
      label: 'نسبة السكر',
      value: '95',
      unit: 'mg/dL',
      status: 'normal',
      change: '0%',
      color: 'from-purple-400 to-indigo-500',
    },
    {
      icon: Weight,
      label: 'الوزن',
      value: '72.5',
      unit: 'kg',
      status: 'normal',
      change: '-2.5 kg',
      color: 'from-green-400 to-emerald-500',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <AppCard size="responsive" radius="lg" shadow="md">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground mb-4 sm:mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          المؤشرات الصحية
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl bg-gradient-to-br p-6 text-white shadow-lg"
              style={{
                backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
              }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-90`}></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-2 sm:mb-4">
                  <metric.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8" />
                  <span className="flex items-center gap-0.5 sm:gap-1 text-xs sm:text-sm">
                    {metric.change.startsWith('-') ? (
                      <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />
                    ) : metric.change.startsWith('+') ? (
                      <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                    ) : null}
                    {metric.change}
                  </span>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1">
                    {metric.value}
                    <span className="text-xs sm:text-sm font-normal ml-1">{metric.unit}</span>
                  </p>
                  <p className="text-xs sm:text-sm opacity-90">{metric.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </AppCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <AppCard size="responsive" radius="lg" shadow="md">
          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-foreground mb-3 sm:mb-4">ضغط الدم - آخر 5 أشهر</h3>
          <ResponsiveContainer width="100%" height={200} className="sm:h-[250px]">
            <LineChart data={bloodPressureData} id="blood-pressure-chart">
              <CartesianGrid strokeDasharray="3 3" key="bp-grid" />
              <XAxis dataKey="date" style={{ fontSize: '0.75rem' }} key="bp-xaxis" />
              <YAxis style={{ fontSize: '0.75rem' }} key="bp-yaxis" />
              <Tooltip key="bp-tooltip" />
              <Line key="systolic-line" type="monotone" dataKey="systolic" stroke="#3b82f6" strokeWidth={2} name="الانقباضي" dot={false} />
              <Line key="diastolic-line" type="monotone" dataKey="diastolic" stroke="#ef4444" strokeWidth={2} name="الانبساطي" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </AppCard>

        <AppCard size="responsive" radius="lg" shadow="md">
          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-foreground mb-3 sm:mb-4">الوزن - آخر 5 أشهر</h3>
          <ResponsiveContainer width="100%" height={200} className="sm:h-[250px]">
            <AreaChart data={weightData} id="weight-chart">
              <CartesianGrid strokeDasharray="3 3" key="weight-grid" />
              <XAxis dataKey="month" style={{ fontSize: '0.75rem' }} key="weight-xaxis" />
              <YAxis style={{ fontSize: '0.75rem' }} key="weight-yaxis" />
              <Tooltip key="weight-tooltip" />
              <Area key="weight-area" type="monotone" dataKey="weight" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="الوزن (kg)" />
            </AreaChart>
          </ResponsiveContainer>
        </AppCard>
      </div>
    </div>
  );
}
