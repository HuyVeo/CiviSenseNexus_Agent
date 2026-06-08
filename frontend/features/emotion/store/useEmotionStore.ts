import { create } from 'zustand';
import { EmotionStore, EmotionType } from '../types';

export const useEmotionStore = create<EmotionStore>((set) => ({
  isDetecting: false,
  isModelLoaded: false,
  isLowLight: false,
  fps: 0,
  currentEmotion: null,
  confidence: 0,
  history: [],
  cameraError: null,

  setIsDetecting: (isDetecting) => set({ isDetecting }),
  
  setModelsLoaded: (isModelLoaded) => set({ isModelLoaded }),

  setLowLight: (isLowLight) => set({ isLowLight }),

  setFps: (fps) => set({ fps }),
  
  setDetectionResult: (emotion, confidence) => 
    set((state) => {
      // Avoid spamming history if same emotion and high frequency
      const newHistory = [...state.history, { emotion, confidence }];
      // Keep only last 50 entries to prevent memory leaks
      if (newHistory.length > 50) {
        newHistory.shift();
      }
      return {
        currentEmotion: emotion,
        confidence,
        history: newHistory,
      };
    }),
    
  setCameraError: (error) => set({ cameraError: error }),
  
  clearHistory: () => set({ history: [] })
}));
