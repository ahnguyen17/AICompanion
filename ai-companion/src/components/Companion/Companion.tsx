import { motion } from 'framer-motion';
import { CompanionFace } from './CompanionFace';
import { useCompanionStore } from '../../store/companionStore';
import { Heart, Zap, Brain, Sparkles } from 'lucide-react';

export function Companion() {
  const { name, happiness, energy, knowledge, pet, emotion } = useCompanionStore();

  const handleTap = () => {
    pet();
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Companion Name */}
      <motion.h2 
        className="text-2xl md:text-3xl font-bold text-white/90 tracking-wide"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {name}
        <motion.span
          className="inline-block ml-2"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ✨
        </motion.span>
      </motion.h2>

      {/* Emotion indicator */}
      <motion.div 
        className="px-4 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/70 text-sm capitalize"
        key={emotion}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        Feeling {emotion}
      </motion.div>

      {/* Main Character - Tap to interact */}
      <motion.div
        onClick={handleTap}
        className="cursor-pointer select-none"
        whileTap={{ scale: 0.9 }}
      >
        <CompanionFace />
      </motion.div>

      {/* Tap hint */}
      <motion.p 
        className="text-white/50 text-sm"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Tap to pet me! 💕
      </motion.p>

      {/* Stats */}
      <div className="flex gap-4 mt-4">
        <StatBar icon={<Heart className="w-4 h-4" />} value={happiness} color="from-pink-500 to-red-500" label="Happy" />
        <StatBar icon={<Zap className="w-4 h-4" />} value={energy} color="from-yellow-400 to-orange-500" label="Energy" />
        <StatBar icon={<Brain className="w-4 h-4" />} value={knowledge} color="from-blue-400 to-purple-500" label="Smart" />
      </div>

      {/* Floating particles */}
      <FloatingParticles />
    </div>
  );
}

function StatBar({ icon, value, color, label }: { icon: React.ReactNode; value: number; color: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-white/70">{icon}</div>
      <div className="w-16 h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className={`h-full bg-gradient-to-r ${color} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <span className="text-xs text-white/50">{label}</span>
    </div>
  );
}

function FloatingParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `hsl(${Math.random() * 60 + 240}, 70%, 60%)`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}

