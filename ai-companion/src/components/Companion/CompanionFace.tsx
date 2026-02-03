import { motion } from 'framer-motion';
import type { Emotion } from '../../store/companionStore';
import { useCompanionStore } from '../../store/companionStore';

const eyeVariants: Record<Emotion, { left: string; right: string; animation?: object }> = {
  happy: { left: '◠', right: '◠' },
  excited: { left: '★', right: '★' },
  curious: { left: '◉', right: '◔' },
  sleepy: { left: '－', right: '－' },
  love: { left: '♥', right: '♥' },
  surprised: { left: '◯', right: '◯' },
  thinking: { left: '◑', right: '◐' },
  playful: { left: '◠', right: '◡' },
  sad: { left: '◡', right: '◡' },
};

const mouthVariants: Record<Emotion, string> = {
  happy: '◡',
  excited: '▽',
  curious: '○',
  sleepy: '～',
  love: '♡',
  surprised: '○',
  thinking: '～',
  playful: '◡',
  sad: '︵',
};

export function CompanionFace() {
  const { emotion, activity } = useCompanionStore();
  const eyes = eyeVariants[emotion];
  const mouth = mouthVariants[emotion];

  const isSleeping = activity === 'sleeping' || emotion === 'sleepy';
  
  return (
    <motion.div 
      className="relative flex flex-col items-center justify-center"
      animate={{ 
        y: isSleeping ? [0, -5, 0] : [0, -10, 0],
      }}
      transition={{ 
        duration: isSleeping ? 3 : 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 blur-3xl opacity-30 scale-150" />
      
      {/* Main body */}
      <motion.div 
        className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 shadow-2xl flex items-center justify-center"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{ 
          boxShadow: '0 0 60px rgba(139, 92, 246, 0.5), inset 0 0 60px rgba(255, 255, 255, 0.1)' 
        }}
      >
        {/* Inner glow */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
        
        {/* Face container */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          {/* Eyes */}
          <div className="flex gap-8 md:gap-12 text-4xl md:text-5xl">
            <motion.span 
              className="text-white drop-shadow-lg"
              animate={{ 
                scale: emotion === 'surprised' ? [1, 1.2, 1] : 1,
                rotate: emotion === 'curious' ? [0, 10, 0] : 0
              }}
              transition={{ duration: 0.5, repeat: emotion === 'surprised' ? Infinity : 0 }}
            >
              {eyes.left}
            </motion.span>
            <motion.span 
              className="text-white drop-shadow-lg"
              animate={{ 
                scale: emotion === 'surprised' ? [1, 1.2, 1] : 1,
                rotate: emotion === 'curious' ? [0, -10, 0] : 0
              }}
              transition={{ duration: 0.5, repeat: emotion === 'surprised' ? Infinity : 0 }}
            >
              {eyes.right}
            </motion.span>
          </div>
          
          {/* Blush (for love/happy) */}
          {(emotion === 'love' || emotion === 'happy') && (
            <div className="absolute top-8 flex gap-20 md:gap-28">
              <div className="w-6 h-3 rounded-full bg-pink-300/60 blur-sm" />
              <div className="w-6 h-3 rounded-full bg-pink-300/60 blur-sm" />
            </div>
          )}
          
          {/* Mouth */}
          <motion.span 
            className="text-3xl md:text-4xl text-white drop-shadow-lg"
            animate={{ 
              scale: emotion === 'excited' ? [1, 1.1, 1] : 1,
            }}
            transition={{ duration: 0.3, repeat: emotion === 'excited' ? Infinity : 0 }}
          >
            {mouth}
          </motion.span>
        </div>

        {/* Sleeping Zs */}
        {isSleeping && (
          <motion.div 
            className="absolute -top-4 -right-4 text-2xl text-white/70"
            animate={{ opacity: [0, 1, 0], y: [0, -20], x: [0, 10] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            z Z
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

