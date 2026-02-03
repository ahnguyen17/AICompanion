import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Brain, Calculator, BookOpen, ArrowLeft, Trophy } from 'lucide-react';
import { useCompanionStore } from '../../store/companionStore';
import { TriviaGame } from './TriviaGame';
import { MathGame } from './MathGame';
import { WordGame } from './WordGame';

type GameType = 'menu' | 'trivia' | 'math' | 'word';

export function MiniGames() {
  const [currentGame, setCurrentGame] = useState<GameType>('menu');
  const { name } = useCompanionStore();

  const games = [
    { id: 'trivia' as const, name: 'Trivia Quest', icon: Brain, color: 'from-purple-500 to-indigo-500', desc: 'Test your knowledge!' },
    { id: 'math' as const, name: 'Math Challenge', icon: Calculator, color: 'from-green-500 to-teal-500', desc: 'Sharpen your math skills!' },
    { id: 'word' as const, name: 'Word Wizard', icon: BookOpen, color: 'from-orange-500 to-pink-500', desc: 'Guess the word!' },
  ];

  return (
    <div className="h-full flex flex-col">
      <AnimatePresence mode="wait">
        {currentGame === 'menu' ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <Gamepad2 className="w-8 h-8 text-purple-400" />
              <div>
                <h2 className="text-xl font-bold text-white">Games</h2>
                <p className="text-white/60 text-sm">{name} wants to play with you!</p>
              </div>
            </div>

            {/* Game Cards */}
            <div className="grid gap-4">
              {games.map((game, index) => (
                <motion.button
                  key={game.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setCurrentGame(game.id)}
                  className={`p-4 rounded-2xl bg-gradient-to-r ${game.color} flex items-center gap-4 text-left hover:scale-[1.02] active:scale-[0.98] transition-transform`}
                >
                  <div className="p-3 bg-white/20 rounded-xl">
                    <game.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{game.name}</h3>
                    <p className="text-white/70 text-sm">{game.desc}</p>
                  </div>
                  <Trophy className="w-5 h-5 text-yellow-300 ml-auto" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={currentGame}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col"
          >
            {/* Back Button */}
            <motion.button
              onClick={() => setCurrentGame('menu')}
              className="flex items-center gap-2 text-white/70 hover:text-white mb-4 self-start"
              whileHover={{ x: -5 }}
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Games
            </motion.button>

            {/* Game Content */}
            <div className="flex-1">
              {currentGame === 'trivia' && <TriviaGame />}
              {currentGame === 'math' && <MathGame />}
              {currentGame === 'word' && <WordGame />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

