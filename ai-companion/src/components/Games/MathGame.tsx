import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Star } from 'lucide-react';
import { useCompanionStore } from '../../store/companionStore';

function generateProblem() {
  const operations = ['+', '-', '×'];
  const op = operations[Math.floor(Math.random() * operations.length)];
  let a: number, b: number, answer: number;

  switch (op) {
    case '+':
      a = Math.floor(Math.random() * 50) + 1;
      b = Math.floor(Math.random() * 50) + 1;
      answer = a + b;
      break;
    case '-':
      a = Math.floor(Math.random() * 50) + 20;
      b = Math.floor(Math.random() * 20) + 1;
      answer = a - b;
      break;
    case '×':
      a = Math.floor(Math.random() * 12) + 1;
      b = Math.floor(Math.random() * 12) + 1;
      answer = a * b;
      break;
    default:
      a = 1; b = 1; answer = 2;
  }

  // Generate wrong answers
  const options = [answer];
  while (options.length < 4) {
    const wrong = answer + (Math.floor(Math.random() * 20) - 10);
    if (wrong !== answer && wrong > 0 && !options.includes(wrong)) {
      options.push(wrong);
    }
  }
  options.sort(() => Math.random() - 0.5);

  return { question: `${a} ${op} ${b} = ?`, answer, options };
}

export function MathGame() {
  const [problem, setProblem] = useState(generateProblem);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const { setEmotion, updateStats, name } = useCompanionStore();

  useEffect(() => {
    setEmotion('thinking');
  }, []);

  const handleAnswer = (value: number) => {
    if (selected !== null) return;
    setSelected(value);
    setShowResult(true);
    setTotalAnswered(t => t + 1);

    if (value === problem.answer) {
      setScore(s => s + (10 + streak * 2));
      setStreak(s => s + 1);
      setEmotion('excited');
      updateStats(undefined, undefined, 3);
    } else {
      setStreak(0);
      setEmotion('surprised');
    }

    setTimeout(() => {
      setProblem(generateProblem());
      setSelected(null);
      setShowResult(false);
      setEmotion('thinking');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-green-400" />
          <span className="text-white/70">Score: <span className="text-white font-bold">{score}</span></span>
        </div>
        <div className="flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-400" />
          <span className="text-white/70">Streak: <span className="text-yellow-400 font-bold">{streak}</span></span>
        </div>
      </div>

      {/* Streak bonus indicator */}
      {streak >= 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-lg"
        >
          <span className="text-yellow-400 font-semibold">🔥 {streak}x Streak Bonus! +{streak * 2} points</span>
        </motion.div>
      )}

      {/* Problem Card */}
      <motion.div
        key={problem.question}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-2xl p-8 text-center"
      >
        <p className="text-white/60 text-sm mb-4">{name} asks:</p>
        <h3 className="text-4xl font-bold text-white mb-8">{problem.question}</h3>

        <div className="grid grid-cols-2 gap-4">
          {problem.options.map((option, index) => (
            <motion.button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={selected !== null}
              className={`p-4 rounded-xl text-2xl font-bold transition-all
                ${selected === null ? 'bg-white/10 hover:bg-white/20 text-white' : ''}
                ${selected === option ? (option === problem.answer ? 'bg-green-500 text-white' : 'bg-red-500 text-white') : ''}
                ${showResult && option === problem.answer && selected !== option ? 'bg-green-500/50 text-white' : ''}
              `}
              whileHover={selected === null ? { scale: 1.05 } : {}}
              whileTap={selected === null ? { scale: 0.95 } : {}}
            >
              {option}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Progress */}
      <div className="text-center text-white/50 text-sm">
        Problems solved: {totalAnswered} | Accuracy: {totalAnswered > 0 ? Math.round((score / (totalAnswered * 10)) * 100) : 0}%
      </div>
    </div>
  );
}

