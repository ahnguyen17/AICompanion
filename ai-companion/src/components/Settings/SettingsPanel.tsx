import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Palette, Volume2, Info, Heart } from 'lucide-react';
import { useCompanionStore } from '../../store/companionStore';

export function SettingsPanel() {
  const { name, setName, happiness, energy, knowledge } = useCompanionStore();
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(name);

  const handleSaveName = () => {
    if (tempName.trim()) {
      setName(tempName.trim());
    }
    setEditingName(false);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white flex items-center gap-2">
        <span>Settings</span>
        <span className="text-purple-400">⚙️</span>
      </h2>

      {/* Companion Name */}
      <div className="bg-white/5 rounded-2xl p-4">
        <div className="flex items-center gap-3 mb-4">
          <User className="w-5 h-5 text-purple-400" />
          <span className="text-white font-medium">Companion Name</span>
        </div>
        {editingName ? (
          <div className="flex gap-2">
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              className="flex-1 px-4 py-2 bg-white/10 rounded-lg text-white outline-none focus:ring-2 focus:ring-purple-500"
              autoFocus
              maxLength={20}
            />
            <motion.button
              onClick={handleSaveName}
              className="px-4 py-2 bg-purple-500 rounded-lg text-white font-medium"
              whileTap={{ scale: 0.95 }}
            >
              Save
            </motion.button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-white/70">{name}</span>
            <motion.button
              onClick={() => setEditingName(true)}
              className="px-4 py-2 bg-white/10 rounded-lg text-white/70 text-sm"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Edit
            </motion.button>
          </div>
        )}
      </div>

      {/* Companion Stats */}
      <div className="bg-white/5 rounded-2xl p-4">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="w-5 h-5 text-pink-400" />
          <span className="text-white font-medium">Companion Stats</span>
        </div>
        <div className="space-y-3">
          <StatRow label="Happiness" value={happiness} color="pink" emoji="❤️" />
          <StatRow label="Energy" value={energy} color="yellow" emoji="⚡" />
          <StatRow label="Knowledge" value={knowledge} color="blue" emoji="🧠" />
        </div>
      </div>

      {/* Theme (placeholder) */}
      <div className="bg-white/5 rounded-2xl p-4 opacity-60">
        <div className="flex items-center gap-3 mb-2">
          <Palette className="w-5 h-5 text-orange-400" />
          <span className="text-white font-medium">Theme</span>
          <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full">Coming Soon</span>
        </div>
        <p className="text-white/50 text-sm">Customize your companion's colors</p>
      </div>

      {/* Sound (placeholder) */}
      <div className="bg-white/5 rounded-2xl p-4 opacity-60">
        <div className="flex items-center gap-3 mb-2">
          <Volume2 className="w-5 h-5 text-green-400" />
          <span className="text-white font-medium">Sounds</span>
          <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full">Coming Soon</span>
        </div>
        <p className="text-white/50 text-sm">Toggle sound effects</p>
      </div>

      {/* About */}
      <div className="bg-white/5 rounded-2xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <Info className="w-5 h-5 text-blue-400" />
          <span className="text-white font-medium">About</span>
        </div>
        <p className="text-white/50 text-sm">
          AI Companion v1.0.0<br />
          Your friendly digital pet! 🤖💕
        </p>
      </div>
    </div>
  );
}

function StatRow({ label, value, color, emoji }: { label: string; value: number; color: string; emoji: string }) {
  const colorMap: Record<string, string> = {
    pink: 'from-pink-500 to-red-500',
    yellow: 'from-yellow-400 to-orange-500',
    blue: 'from-blue-400 to-purple-500',
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-lg">{emoji}</span>
      <span className="text-white/70 w-24">{label}</span>
      <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${colorMap[color]}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <span className="text-white/50 text-sm w-10 text-right">{value}%</span>
    </div>
  );
}

