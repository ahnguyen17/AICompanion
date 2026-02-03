import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw } from 'lucide-react';
import { useCompanionStore } from '../../store/companionStore';

const words = [
  { word: 'HAPPY', hint: 'A feeling of joy 😊' },
  { word: 'STAR', hint: 'Twinkles in the night sky ⭐' },
  { word: 'BOOK', hint: 'You read stories from this 📚' },
  { word: 'MOON', hint: 'Shines at night 🌙' },
  { word: 'FISH', hint: 'Lives in water 🐟' },
  { word: 'TREE', hint: 'Has leaves and branches 🌳' },
  { word: 'BIRD', hint: 'Can fly in the sky 🐦' },
  { word: 'CAKE', hint: 'Sweet treat for birthdays 🎂' },
  { word: 'RAIN', hint: 'Falls from clouds ☔' },
  { word: 'LOVE', hint: 'A warm feeling in your heart ❤️' },
  { word: 'MUSIC', hint: 'You listen to songs 🎵' },
  { word: 'ROBOT', hint: 'A machine that can move 🤖' },
  { word: 'PIZZA', hint: 'Delicious food with cheese 🍕' },
  { word: 'OCEAN', hint: 'A very large body of water 🌊' },
  { word: 'SMILE', hint: 'What your face does when happy 😄' },
];

export function WordGame() {
  const [currentWord, setCurrentWord] = useState(() => words[Math.floor(Math.random() * words.length)]);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const { setEmotion, updateStats, name } = useCompanionStore();

  const maxWrong = 6;
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  useEffect(() => {
    setEmotion('curious');
  }, []);

  const handleGuess = (letter: string) => {
    if (guessed.includes(letter) || gameOver) return;
    
    setGuessed([...guessed, letter]);

    if (currentWord.word.includes(letter)) {
      setEmotion('excited');
      // Check win
      const newGuessed = [...guessed, letter];
      if (currentWord.word.split('').every(l => newGuessed.includes(l))) {
        setWon(true);
        setGameOver(true);
        updateStats(undefined, undefined, 15);
      }
    } else {
      const newWrong = wrongGuesses + 1;
      setWrongGuesses(newWrong);
      setEmotion('surprised');
      if (newWrong >= maxWrong) {
        setGameOver(true);
        setEmotion('sad');
      }
    }
  };

  const resetGame = () => {
    setCurrentWord(words[Math.floor(Math.random() * words.length)]);
    setGuessed([]);
    setWrongGuesses(0);
    setGameOver(false);
    setWon(false);
    setEmotion('curious');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-orange-400" />
          <span className="text-white font-medium">Word Wizard</span>
        </div>
        <div className="text-white/70">
          Tries left: {Array(maxWrong - wrongGuesses).fill('❤️').join('')}
          {Array(wrongGuesses).fill('🖤').join('')}
        </div>
      </div>

      {/* Hint */}
      <div className="bg-white/10 rounded-xl p-4 text-center">
        <p className="text-white/60 text-sm mb-1">Hint from {name}:</p>
        <p className="text-white text-lg">{currentWord.hint}</p>
      </div>

      {/* Word Display */}
      <div className="flex justify-center gap-3 py-6">
        {currentWord.word.split('').map((letter, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`w-12 h-14 flex items-center justify-center text-2xl font-bold rounded-lg border-b-4
              ${guessed.includes(letter) ? 'bg-white/20 text-white border-green-400' : 'bg-white/5 border-white/20'}
            `}
          >
            {guessed.includes(letter) || gameOver ? letter : '_'}
          </motion.div>
        ))}
      </div>

      {/* Game Over Message */}
      {gameOver && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center py-4 rounded-xl ${won ? 'bg-green-500/20' : 'bg-red-500/20'}`}
        >
          <p className="text-xl font-bold text-white mb-2">
            {won ? '🎉 You Won!' : `The word was: ${currentWord.word}`}
          </p>
          <p className="text-white/70">
            {won ? `${name} is so proud! +15 knowledge` : `Don't give up! Try again!`}
          </p>
        </motion.div>
      )}

      {/* Keyboard */}
      <div className="flex flex-wrap justify-center gap-2">
        {alphabet.map(letter => {
          const isGuessed = guessed.includes(letter);
          const isCorrect = currentWord.word.includes(letter);
          return (
            <motion.button
              key={letter}
              onClick={() => handleGuess(letter)}
              disabled={isGuessed || gameOver}
              className={`w-9 h-10 rounded-lg font-bold text-sm transition-all
                ${isGuessed ? (isCorrect ? 'bg-green-500 text-white' : 'bg-red-500/50 text-white/50') : 'bg-white/10 text-white hover:bg-white/20'}
                ${gameOver ? 'opacity-50' : ''}
              `}
              whileHover={!isGuessed && !gameOver ? { scale: 1.1 } : {}}
              whileTap={!isGuessed && !gameOver ? { scale: 0.9 } : {}}
            >
              {letter}
            </motion.button>
          );
        })}
      </div>

      {/* New Game Button */}
      <motion.button
        onClick={resetGame}
        className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold flex items-center justify-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <RefreshCw className="w-5 h-5" />
        New Word
      </motion.button>
    </div>
  );
}

