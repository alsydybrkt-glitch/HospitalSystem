import { LayoutDashboard, Calendar, Activity, Bell, UserCircle } from 'lucide-react';

type TabType = 'dashboard' | 'booking' | 'health' | 'notifications' | 'profile';

interface MobileBottomNavProps {
  activeTab: string;
  onTabChange: (tab: TabType) => void;
}

export function MobileBottomNav({ activeTab, onTabChange }: MobileBottomNavProps) {
  const tabs = [
    { id: 'dashboard' as TabType, label: 'الرئيسية', icon: LayoutDashboard },
    { id: 'booking' as TabType, label: 'حجز', icon: Calendar },
    { id: 'health' as TabType, label: 'الصحة', icon: Activity },
    { id: 'notifications' as TabType, label: 'إشعارات', icon: Bell },
    { id: 'profile' as TabType, label: 'حسابي', icon: UserCircle },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t-2 border-border dark:border-gray-600 shadow-lg z-50">
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center py-2 px-1 transition-all ${
              activeTab === tab.id
                ? 'text-primary'
                : 'text-muted-foreground'
            }`}
          >
            <tab.icon className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 ${
              activeTab === tab.id ? 'scale-110' : ''
            }`} />
            <span className="text-[10px] sm:text-xs font-semibold">{tab.label}</span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
