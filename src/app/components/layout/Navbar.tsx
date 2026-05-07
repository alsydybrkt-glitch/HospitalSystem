import { motion } from 'framer-motion';
import { Search, Bell, Moon, Sun, Menu, Settings, LogOut, User } from 'lucide-react';
import { useDarkMode } from '../../../contexts/DarkModeContext';
import { useState } from 'react';

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-card/80 dark:bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Menu & Search */}
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-muted-foreground" />
            </button>

            {/* Search */}
            <div className="hidden sm:flex items-center flex-1 max-w-2xl">
              <div className="relative w-full">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="ابحث عن أطباء، مواعيد، سجلات..."
                  className="w-full pr-12 pl-4 py-2.5 bg-muted border-0 rounded-xl focus:ring-2 focus:ring-ring dark:focus:ring-ring text-foreground placeholder-gray-500 dark:placeholder-gray-400 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Mobile Search */}
            <button className="sm:hidden p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors">
              <Search className="w-6 h-6 text-muted-foreground" />
            </button>

            {/* Notifications */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              <Bell className="w-6 h-6 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </motion.button>

            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleDarkMode}
              className="p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              {isDarkMode ? (
                <Sun className="w-6 h-6 text-muted-foreground" />
              ) : (
                <Moon className="w-6 h-6 text-muted-foreground" />
              )}
            </motion.button>

            {/* User Menu */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1.5 pr-3 hover:bg-accent hover:text-accent-foreground rounded-xl transition-colors"
              >
                <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                  أم
                </div>
                <span className="hidden md:block font-semibold text-foreground text-sm">أحمد محمد</span>
              </motion.button>

              {/* Dropdown */}
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute left-0 mt-2 w-56 bg-card rounded-xl shadow-xl border border-border overflow-hidden"
                >
                  <div className="p-3 border-b border-border">
                    <p className="font-semibold text-foreground">أحمد محمد</p>
                    <p className="text-sm text-muted-foreground">ahmed@example.com</p>
                  </div>
                  <div className="p-2">
                    <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted dark:hover:bg-gray-700 rounded-lg transition-colors text-right">
                      <User className="w-5 h-5 text-muted-foreground" />
                      <span className="text-muted-foreground">الملف الشخصي</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted dark:hover:bg-gray-700 rounded-lg transition-colors text-right">
                      <Settings className="w-5 h-5 text-muted-foreground" />
                      <span className="text-muted-foreground">الإعدادات</span>
                    </button>
                  </div>
                  <div className="p-2 border-t border-border">
                    <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-right text-red-600 dark:text-red-400">
                      <LogOut className="w-5 h-5" />
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
