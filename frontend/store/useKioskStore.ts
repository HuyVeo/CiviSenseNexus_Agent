import { create } from 'zustand';

export type KioskState = 'idle' | 'listening' | 'processing' | 'speaking';

interface KioskStore {
  state: KioskState;
  userInput: string;
  aiResponse: string;
  isSessionActive: boolean;
  ocrData: any | null;
  emotion: string;
  
  setState: (state: KioskState) => void;
  setUserInput: (input: string) => void;
  setAiResponse: (response: string) => void;
  startSession: () => void;
  endSession: () => void;
  setOcrData: (data: any) => void;
  setEmotion: (emotion: string) => void;
}

export const useKioskStore = create<KioskStore>((set) => ({
  state: 'idle',
  userInput: '',
  aiResponse: 'Xin chào! Tôi là AI Trợ lý Hành chính công. Bác cần hỗ trợ dịch vụ gì hôm nay?',
  isSessionActive: false,
  ocrData: null,
  emotion: 'Neutral',

  setState: (state) => set({ state }),
  setUserInput: (userInput) => set({ userInput }),
  setAiResponse: (aiResponse) => set({ aiResponse }),
  startSession: () => set({ isSessionActive: true, state: 'idle', userInput: '', aiResponse: 'Xin chào! Tôi là AI Trợ lý Hành chính công. Bác cần hỗ trợ dịch vụ gì hôm nay?' }),
  endSession: () => set({ isSessionActive: false, state: 'idle', userInput: '', aiResponse: '', ocrData: null }),
  setOcrData: (ocrData) => set({ ocrData }),
  setEmotion: (emotion) => set({ emotion }),
}));
