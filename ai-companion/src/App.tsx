import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Companion } from './components/Companion/Companion';
import { ChatInterface } from './components/Chat/ChatInterface';
import { MiniGames } from './components/Games/MiniGames';
import { DailyActivities } from './components/Activities/DailyActivities';
import { SettingsPanel } from './components/Settings/SettingsPanel';
import { BottomNav } from './components/Navigation/BottomNav';
import { useCompanionStore } from './store/companionStore';

type Tab = 'home' | 'chat' | 'games' | 'activities' | 'settings';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const { setEmotion, energy, updateStats } = useCompanionStore();

  // Simulate energy decay over time
  useEffect(() => {
    const interval = setInterval(() => {
      updateStats(undefined, Math.max(0, energy - 1));
      if (energy < 20) {
        setEmotion('sleepy');
      }
    }, 60000); // Every minute
    return () => clearInterval(interval);
  }, [energy, updateStats, setEmotion]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Companion />;
      case 'chat':
        return <ChatInterface />;
      case 'games':
        return <MiniGames />;
      case 'activities':
        return <DailyActivities />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <Companion />;
    }
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20">
        <div className="max-w-lg mx-auto px-4 py-6 min-h-full flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
