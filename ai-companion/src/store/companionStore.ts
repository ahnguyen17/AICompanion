import { create } from 'zustand';

export type Emotion = 'happy' | 'excited' | 'curious' | 'sleepy' | 'love' | 'surprised' | 'thinking' | 'playful' | 'sad';
export type Activity = 'idle' | 'chatting' | 'playing' | 'learning' | 'dancing' | 'sleeping';

interface CompanionState {
  name: string;
  emotion: Emotion;
  activity: Activity;
  happiness: number;
  energy: number;
  knowledge: number;
  lastInteraction: Date;
  messageHistory: Message[];
  
  // Actions
  setName: (name: string) => void;
  setEmotion: (emotion: Emotion) => void;
  setActivity: (activity: Activity) => void;
  updateStats: (happiness?: number, energy?: number, knowledge?: number) => void;
  addMessage: (message: Message) => void;
  pet: () => void;
  feed: () => void;
  play: () => void;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'companion';
  timestamp: Date;
}

export const useCompanionStore = create<CompanionState>((set, get) => ({
  name: 'Buddy',
  emotion: 'happy',
  activity: 'idle',
  happiness: 80,
  energy: 70,
  knowledge: 50,
  lastInteraction: new Date(),
  messageHistory: [],

  setName: (name) => set({ name }),
  setEmotion: (emotion) => set({ emotion }),
  setActivity: (activity) => set({ activity }),
  
  updateStats: (happiness, energy, knowledge) => set((state) => ({
    happiness: happiness !== undefined ? Math.min(100, Math.max(0, happiness)) : state.happiness,
    energy: energy !== undefined ? Math.min(100, Math.max(0, energy)) : state.energy,
    knowledge: knowledge !== undefined ? Math.min(100, Math.max(0, knowledge)) : state.knowledge,
  })),

  addMessage: (message) => set((state) => ({
    messageHistory: [...state.messageHistory, message],
    lastInteraction: new Date(),
  })),

  pet: () => {
    const state = get();
    set({
      happiness: Math.min(100, state.happiness + 10),
      emotion: 'love',
      lastInteraction: new Date(),
    });
    setTimeout(() => set({ emotion: 'happy' }), 3000);
  },

  feed: () => {
    const state = get();
    set({
      energy: Math.min(100, state.energy + 20),
      happiness: Math.min(100, state.happiness + 5),
      emotion: 'excited',
      lastInteraction: new Date(),
    });
    setTimeout(() => set({ emotion: 'happy' }), 2000);
  },

  play: () => {
    const state = get();
    set({
      happiness: Math.min(100, state.happiness + 15),
      energy: Math.max(0, state.energy - 10),
      emotion: 'playful',
      activity: 'playing',
      lastInteraction: new Date(),
    });
  },
}));

