"use client"

import { useEmotionStore } from '../store/useEmotionStore';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartPulse, CheckCircle2, AlertCircle } from 'lucide-react';
import { EmotionType } from '../types';

const getEmotionConfig = (emotion: EmotionType | null) => {
  switch (emotion) {
    case 'happy':
      return { text: 'Mức độ hài lòng cao', color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-200', icon: CheckCircle2 };
    case 'neutral':
      return { text: 'Trạng thái ổn định', color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200', icon: HeartPulse };
    case 'sad':
    case 'fearful':
    case 'disgusted':
      return { text: 'Cần hỗ trợ thêm', color: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-200', icon: AlertCircle };
    case 'angry':
      return { text: 'Cần nhân viên hỗ trợ', color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200', icon: AlertCircle };
    case 'surprised':
      return { text: 'Đang theo dõi...', color: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-200', icon: HeartPulse };
    default:
      return { text: 'Đang phân tích...', color: 'text-slate-500', bg: 'bg-slate-100', border: 'border-slate-200', icon: HeartPulse };
  }
};

export function EmotionBadge() {
  const { currentEmotion, isDetecting } = useEmotionStore();

  const config = getEmotionConfig(currentEmotion);
  const Icon = config.icon;

  if (!isDetecting) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentEmotion || 'none'}
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.95 }}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm backdrop-blur-md ${config.bg} ${config.border}`}
      >
        <Icon className={`w-4 h-4 ${config.color}`} />
        <span className={`text-sm font-bold tracking-wide ${config.color}`}>
          {config.text}
          {currentEmotion && (
            <span className="opacity-75 font-medium ml-1">({currentEmotion})</span>
          )}
        </span>
      </motion.div>
    </AnimatePresence>
  );
}
