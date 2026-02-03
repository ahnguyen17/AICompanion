import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import { useCompanionStore } from '../../store/companionStore';

const triviaQuestions = [
  { question: "What is the largest planet in our solar system?", options: ["Mars", "Jupiter", "Saturn", "Neptune"], answer: 1 },
  { question: "How many legs does a spider have?", options: ["6", "8", "10", "4"], answer: 1 },
  { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], answer: 2 },
  { question: "Which animal is known as 'King of the Jungle'?", options: ["Tiger", "Elephant", "Lion", "Bear"], answer: 2 },
  { question: "What color are emeralds?", options: ["Red", "Blue", "Green", "Yellow"], answer: 2 },
  { question: "How many days are in a week?", options: ["5", "6", "7", "8"], answer: 2 },
  { question: "What do bees make?", options: ["Milk", "Honey", "Butter", "Cheese"], answer: 1 },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Mercury", "Jupiter"], answer: 1 },
  { question: "What is the fastest land animal?", options: ["Lion", "Horse", "Cheetah", "Elephant"], answer: 2 },
  { question: "How many colors are in a rainbow?", options: ["5", "6", "7", "8"], answer: 2 },
];

export function TriviaGame() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const { setEmotion, updateStats, name } = useCompanionStore();

  const question = triviaQuestions[currentQ];

  useEffect(() => {
    setEmotion('curious');
  }, []);

  const handleAnswer = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    setShowResult(true);

    if (index === question.answer) {
      setScore(s => s + 1);
      setEmotion('excited');
    } else {
      setEmotion('surprised');
    }

    setTimeout(() => {
      if (currentQ < triviaQuestions.length - 1) {
        setCurrentQ(q => q + 1);
        setSelected(null);
        setShowResult(false);
        setEmotion('curious');
      } else {
        setGameOver(true);
        updateStats(undefined, undefined, score * 5);
        setEmotion(score >= 7 ? 'excited' : score >= 4 ? 'happy' : 'thinking');
      }
    }, 1500);
  };

  if (gameOver) {
    return (
      <motion.div 
        className="text-center py-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h3 className="text-3xl font-bold text-white mb-4">🎉 Great Job!</h3>
        <p className="text-xl text-white/80 mb-2">You scored {score}/{triviaQuestions.length}</p>
        <p className="text-white/60 mb-6">
          {score >= 7 ? `${name} is so proud of you! 🌟` : score >= 4 ? "Nice work! Keep learning! 📚" : "Practice makes perfect! 💪"}
        </p>
        <motion.button
          onClick={() => { setCurrentQ(0); setScore(0); setGameOver(false); setSelected(null); }}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full text-white font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Play Again
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="flex justify-between items-center text-white/60 text-sm">
        <span>Question {currentQ + 1}/{triviaQuestions.length}</span>
        <span>Score: {score}</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
          animate={{ width: `${((currentQ + 1) / triviaQuestions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <motion.div 
        key={currentQ}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 rounded-2xl p-6"
      >
        <div className="flex items-start gap-3 mb-6">
          <Lightbulb className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
          <h3 className="text-lg text-white font-medium">{question.question}</h3>
        </div>

        <div className="grid gap-3">
          {question.options.map((option, index) => (
            <motion.button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selected !== null}
              className={`p-4 rounded-xl text-left transition-all flex items-center gap-3
                ${selected === null ? 'bg-white/5 hover:bg-white/10 text-white' : ''}
                ${selected === index ? (index === question.answer ? 'bg-green-500/30 text-green-300' : 'bg-red-500/30 text-red-300') : ''}
                ${showResult && index === question.answer && selected !== index ? 'bg-green-500/20 text-green-300' : ''}
                ${selected !== null && selected !== index && index !== question.answer ? 'opacity-50' : ''}
              `}
              whileHover={selected === null ? { scale: 1.02 } : {}}
              whileTap={selected === null ? { scale: 0.98 } : {}}
            >
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
              {showResult && index === question.answer && <CheckCircle className="w-5 h-5 ml-auto text-green-400" />}
              {showResult && selected === index && index !== question.answer && <XCircle className="w-5 h-5 ml-auto text-red-400" />}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

