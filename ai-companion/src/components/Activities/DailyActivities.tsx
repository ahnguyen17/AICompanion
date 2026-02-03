import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Coffee, Utensils, Star, Gift, Clock, Sparkles } from 'lucide-react';
import { useCompanionStore } from '../../store/companionStore';

const timeGreetings: Record<string, { greeting: string; icon: React.ReactNode; tip: string }> = {
  morning: {
    greeting: "Good morning! ☀️",
    icon: <Sun className="w-6 h-6 text-yellow-400" />,
    tip: "Start your day with a smile! Did you have breakfast?",
  },
  afternoon: {
    greeting: "Good afternoon! 🌤️",
    icon: <Coffee className="w-6 h-6 text-orange-400" />,
    tip: "Hope you're having a great day! Remember to take breaks!",
  },
  evening: {
    greeting: "Good evening! 🌅",
    icon: <Utensils className="w-6 h-6 text-pink-400" />,
    tip: "Time to relax! How was your day?",
  },
  night: {
    greeting: "Good night! 🌙",
    icon: <Moon className="w-6 h-6 text-indigo-400" />,
    tip: "Sweet dreams! Rest well for tomorrow!",
  },
};

const dailyFacts = [
  "🌍 The Earth rotates at about 1,000 miles per hour!",
  "🦋 Butterflies taste with their feet!",
  "🌈 No two rainbows are exactly the same!",
  "🐘 Elephants are the only animals that can't jump!",
  "🌸 Sunflowers can help clean radioactive soil!",
  "🦉 Owls can't move their eyeballs!",
  "🍎 Apples float because they're 25% air!",
  "🐧 Penguins propose with pebbles!",
];

const motivationalQuotes = [
  "Believe in yourself - you're capable of amazing things! 💪",
  "Every expert was once a beginner. Keep learning! 📚",
  "Kindness is a superpower. Use it often! 💖",
  "Mistakes help us grow. Embrace them! 🌱",
  "You make the world brighter just by being you! ✨",
];

export function DailyActivities() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [dailyFact, setDailyFact] = useState('');
  const [quote, setQuote] = useState('');
  const { name, happiness, energy, setEmotion, updateStats, feed } = useCompanionStore();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    setDailyFact(dailyFacts[Math.floor(Math.random() * dailyFacts.length)]);
    setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
    return () => clearInterval(timer);
  }, []);

  const getTimeOfDay = () => {
    const hour = currentTime.getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
  };

  const timeInfo = timeGreetings[getTimeOfDay()];

  const handleFeed = () => {
    feed();
    setEmotion('excited');
  };

  const handlePlay = () => {
    updateStats(happiness + 10, energy - 5);
    setEmotion('playful');
  };

  return (
    <div className="space-y-6">
      {/* Time-based Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-3">
          {timeInfo.icon}
          <h3 className="text-xl font-bold text-white">{timeInfo.greeting}</h3>
        </div>
        <p className="text-white/70">{timeInfo.tip}</p>
        <div className="flex items-center gap-2 mt-3 text-white/50 text-sm">
          <Clock className="w-4 h-4" />
          {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          onClick={handleFeed}
          className="p-4 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-xl flex flex-col items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-3xl">🍎</span>
          <span className="text-white font-medium">Feed {name}</span>
          <span className="text-white/50 text-xs">+20 Energy</span>
        </motion.button>

        <motion.button
          onClick={handlePlay}
          className="p-4 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded-xl flex flex-col items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-3xl">🎈</span>
          <span className="text-white font-medium">Play Time</span>
          <span className="text-white/50 text-xs">+10 Happy</span>
        </motion.button>
      </div>

      {/* Daily Fact */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white/5 rounded-xl p-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <Star className="w-5 h-5 text-yellow-400" />
          <span className="text-white/70 font-medium">Daily Fun Fact</span>
        </div>
        <p className="text-white">{dailyFact}</p>
      </motion.div>

      {/* Motivation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white/5 rounded-xl p-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          <span className="text-white/70 font-medium">{name} says:</span>
        </div>
        <p className="text-white italic">"{quote}"</p>
      </motion.div>

      {/* Energy Warning */}
      {energy < 30 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-yellow-500/20 border border-yellow-500/30 rounded-xl p-4 flex items-center gap-3"
        >
          <span className="text-2xl">😴</span>
          <div>
            <p className="text-yellow-200 font-medium">{name} is getting tired!</p>
            <p className="text-yellow-200/70 text-sm">Feed them to restore energy</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

