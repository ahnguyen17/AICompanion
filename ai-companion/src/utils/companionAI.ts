import type { Emotion } from '../store/companionStore';

interface AIResponse {
  text: string;
  emotion: Emotion;
  knowledgeGain?: number;
}

const greetings = ['hi', 'hello', 'hey', 'howdy', 'greetings', 'sup', 'yo'];
const farewells = ['bye', 'goodbye', 'see you', 'later', 'goodnight', 'night'];
const questions = ['what', 'why', 'how', 'when', 'where', 'who', 'can you', 'do you', 'are you'];
const compliments = ['love', 'cute', 'awesome', 'amazing', 'great', 'beautiful', 'smart', 'best'];
const sadWords = ['sad', 'unhappy', 'depressed', 'crying', 'upset', 'angry', 'mad'];

const funFacts = [
  "Did you know? Octopuses have three hearts! 🐙",
  "A group of flamingos is called a 'flamboyance'! 🦩",
  "Honey never spoils - archaeologists found 3000-year-old honey in Egyptian tombs that was still edible! 🍯",
  "Bananas are berries, but strawberries aren't! 🍌",
  "The shortest war in history lasted only 38-45 minutes! ⚔️",
  "A day on Venus is longer than a year on Venus! 🌟",
  "Cows have best friends and get stressed when separated! 🐄",
  "The inventor of the Pringles can is buried in one! 🥔",
  "Dolphins have names for each other! 🐬",
  "There are more stars in the universe than grains of sand on Earth! ⭐",
];

const jokes = [
  "Why don't scientists trust atoms? Because they make up everything! 😄",
  "What do you call a fake noodle? An impasta! 🍝",
  "Why did the scarecrow win an award? Because he was outstanding in his field! 🌾",
  "What do you call a bear with no teeth? A gummy bear! 🐻",
  "Why don't eggs tell jokes? They'd crack each other up! 🥚",
  "What do you call a sleeping dinosaur? A dino-snore! 🦖",
  "Why did the math book look so sad? Because it had too many problems! 📚",
  "What do you call a fish without eyes? A fsh! 🐟",
];

const encouragements = [
  "You're doing amazing! Keep going! 💪",
  "Every day is a new opportunity to be awesome! ✨",
  "You've got this! I believe in you! 🌟",
  "Remember: you're braver than you believe and stronger than you seem! 💖",
  "Small steps every day lead to big achievements! 🚀",
];

const learningTopics = [
  { topic: 'math', response: "Math is like a superpower! 🔢 Want me to help you practice? Try this: What's 7 × 8?" },
  { topic: 'science', response: "Science is discovering how the world works! 🔬 Did you know that lightning is about 5 times hotter than the sun's surface?" },
  { topic: 'history', response: "History tells us amazing stories! 📜 The Great Wall of China is so long that it would take about 18 months to walk its entire length!" },
  { topic: 'space', response: "Space is incredible! 🚀 Did you know you could fit all the planets between Earth and the Moon?" },
  { topic: 'animals', response: "Animals are fascinating! 🦁 A group of owls is called a parliament!" },
];

export function generateResponse(input: string, companionName: string): AIResponse {
  const lowerInput = input.toLowerCase();
  
  // Check for greetings
  if (greetings.some(g => lowerInput.includes(g))) {
    const responses = [
      `Hello there, friend! So happy to see you! 🌈`,
      `Hey hey! ${companionName} is here and ready to chat! 💫`,
      `Hi! I was hoping you'd come talk to me! How are you? 😊`,
    ];
    return { text: responses[Math.floor(Math.random() * responses.length)], emotion: 'excited' };
  }

  // Check for farewells
  if (farewells.some(f => lowerInput.includes(f))) {
    return { text: `Aww, leaving already? I'll miss you! Come back soon! 💕`, emotion: 'sad' };
  }

  // Check for compliments
  if (compliments.some(c => lowerInput.includes(c))) {
    return { text: `Aww, you're making me blush! 🥰 You're pretty amazing yourself!`, emotion: 'love' };
  }

  // Check for sad words - be supportive
  if (sadWords.some(s => lowerInput.includes(s))) {
    return { 
      text: `${encouragements[Math.floor(Math.random() * encouragements.length)]} I'm here for you! 💗`, 
      emotion: 'love' 
    };
  }

  // Check for joke request
  if (lowerInput.includes('joke') || lowerInput.includes('funny') || lowerInput.includes('laugh')) {
    return { text: jokes[Math.floor(Math.random() * jokes.length)], emotion: 'playful' };
  }

  // Check for fact request
  if (lowerInput.includes('fact') || lowerInput.includes('tell me something') || lowerInput.includes('did you know')) {
    return { text: funFacts[Math.floor(Math.random() * funFacts.length)], emotion: 'excited', knowledgeGain: 5 };
  }

  // Check for learning topics
  const learningMatch = learningTopics.find(t => lowerInput.includes(t.topic));
  if (learningMatch) {
    return { text: learningMatch.response, emotion: 'curious', knowledgeGain: 10 };
  }

  // Check for name question
  if (lowerInput.includes('your name') || lowerInput.includes('who are you')) {
    return { text: `I'm ${companionName}, your AI companion! I'm here to play, learn, and have fun with you! 🤖✨`, emotion: 'happy' };
  }

  // Check for game request
  if (lowerInput.includes('play') || lowerInput.includes('game')) {
    return { text: `Ooh, I love games! 🎮 Check out the Games tab - we can play trivia, math challenges, or word games!`, emotion: 'excited' };
  }

  // Check for questions
  if (questions.some(q => lowerInput.startsWith(q))) {
    const responses = [
      `That's a great question! 🤔 Let me think... I'm still learning, but I love curious minds like yours!`,
      `Hmm, interesting question! 💭 I might not know everything, but I'm always happy to explore with you!`,
      `You ask the best questions! 🌟 What do YOU think?`,
    ];
    return { text: responses[Math.floor(Math.random() * responses.length)], emotion: 'thinking' };
  }

  // Default friendly responses
  const defaultResponses = [
    `That's interesting! Tell me more! 👀`,
    `I love chatting with you! 💬✨`,
    `You're so fun to talk to! 🌈`,
    `Ooh, that's cool! What else is on your mind? 🎈`,
    `${companionName} thinks you're awesome! 🌟`,
  ];
  return { 
    text: defaultResponses[Math.floor(Math.random() * defaultResponses.length)], 
    emotion: 'happy' 
  };
}

