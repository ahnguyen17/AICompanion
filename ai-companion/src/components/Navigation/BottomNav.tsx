import { motion } from 'framer-motion';
import { Home, MessageCircle, Gamepad2, Calendar, Settings } from 'lucide-react';

type Tab = 'home' | 'chat' | 'games' | 'activities' | 'settings';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs = [
  { id: 'home' as const, icon: Home, label: 'Home' },
  { id: 'chat' as const, icon: MessageCircle, label: 'Chat' },
  { id: 'games' as const, icon: Gamepad2, label: 'Games' },
  { id: 'activities' as const, icon: Calendar, label: 'Daily' },
  { id: 'settings' as const, icon: Settings, label: 'Settings' },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/30 backdrop-blur-xl border-t border-white/10 safe-area-pb">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors
                ${isActive ? 'text-purple-400' : 'text-white/50 hover:text-white/70'}
              `}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={isActive ? { y: -2, scale: 1.1 } : { y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 500 }}
              >
                <tab.icon className="w-6 h-6" />
              </motion.div>
              <span className="text-xs font-medium">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -bottom-0 w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}

