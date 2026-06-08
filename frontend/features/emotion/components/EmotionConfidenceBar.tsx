"use client"

import { useEmotionStore } from '../store/useEmotionStore';
import { motion } from 'framer-motion';

export function EmotionConfidenceBar() {
  const { confidence, isDetecting } = useEmotionStore();

  if (!isDetecting) return null;

  const percentage = Math.round(confidence * 100);

  return (
    <div className="w-full max-w-[200px] flex flex-col gap-1.5 mt-2">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Độ tin cậy AI</span>
        <span className="text-xs font-bold text-blue-500">{percentage}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-200/50 rounded-full overflow-hidden backdrop-blur-sm">
        <motion.div 
          className="h-full bg-blue-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        />
      </div>
    </div>
  );
}
