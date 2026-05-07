import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import { useRole } from '../../../contexts/RoleContext';
import { getNavigationForRole } from '../../../config/navigation';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ activeTab, onTabChange, isOpen, onClose }: SidebarProps) {
  const { role, logout } = useRole();
  const menuSections = getNavigationForRole(role);

  const handleItemClick = (itemId: string, tab?: string) => {
    if (itemId === 'logout') {
      logout();
    } else if (tab) {
      onTabChange(tab);
      onClose();
    }
  };

  const roleLabels = {
    admin: 'مدير النظام',
    doctor: 'طبيب',
    patient: 'مريض',
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 right-0 h-full w-72 bg-background shadow-2xl z-50 overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          lg:translate-x-0 lg:relative lg:shadow-none lg:border-l lg:border-border lg:dark:border-border
          lg:w-64
        `}
      >
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border p-4 lg:p-5 z-10">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => handleItemClick('dashboard', 'dashboard')}
              className="flex items-center gap-2.5 text-right hover:opacity-80 transition-opacity"
            >
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-foreground text-sm">عيادتي</h2>
                <p className="text-xs text-muted-foreground">{roleLabels[role]}</p>
              </div>
            </button>
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-3 lg:p-4 space-y-5">
          {menuSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.tab === activeTab;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item.id, item.tab)}
                      className={`
                        w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-all duration-200
                        ${isActive
                          ? 'bg-primary text-white shadow-lg shadow-blue-500/30'
                          : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                        }
                      `}
                    >
                      <Icon className={`w-[18px] h-[18px] flex-shrink-0 ${isActive ? 'text-white' : 'text-muted-foreground'}`} />
                      <span className="font-medium text-sm flex-1">{item.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="w-1.5 h-1.5 rounded-full bg-card flex-shrink-0"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User Card */}
        <div className="sticky bottom-0 bg-background border-t border-border p-3 lg:p-4">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-lg p-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                {role === 'admin' ? 'م' : role === 'doctor' ? 'د' : 'أ'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate text-sm">
                  {role === 'admin' ? 'مدير النظام' : role === 'doctor' ? 'د. محمد أحمد' : 'أحمد محمد'}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {roleLabels[role]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
