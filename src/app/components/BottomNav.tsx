import { motion } from 'motion/react';
import { Home, Search, Camera, Trophy, Library } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Discover' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'camera', icon: Camera, label: 'Camera' },
    { id: 'challenges', icon: Trophy, label: 'Challenges' },
    { id: 'library', icon: Library, label: 'Library' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-200/50 px-6 pb-6 pt-3 rounded-t-[2rem] shadow-2xl z-40">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center gap-1 py-2 px-3 rounded-2xl transition-all"
            >
              {/* Camera Button - Special Style */}
              {tab.id === 'camera' ? (
                <div className="absolute -top-6 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-xl shadow-primary/30 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-white" />
                </div>
              ) : (
                <>
                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-primary/10 rounded-2xl"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}

                  {/* Icon */}
                  <Icon
                    className={`w-6 h-6 relative z-10 transition-colors ${
                      isActive ? 'text-primary' : 'text-gray-400'
                    }`}
                  />

                  {/* Label */}
                  <span
                    className={`text-xs relative z-10 transition-colors ${
                      isActive ? 'text-primary' : 'text-gray-400'
                    }`}
                  >
                    {tab.label}
                  </span>
                </>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}