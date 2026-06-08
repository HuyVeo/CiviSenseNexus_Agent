"use client"

import { useEmotionStore } from '../store/useEmotionStore';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smile, Frown, Meh, AlertTriangle, UserX } from "lucide-react";
import { motion } from "framer-motion";

export function LiveEmotionCard() {
  const { currentEmotion, confidence, isDetecting } = useEmotionStore();

  const getDashboardStatus = () => {
    if (!isDetecting) return { title: 'Không có luồng video', icon: UserX, color: 'text-slate-400', bg: 'bg-slate-100' };
    
    switch (currentEmotion) {
      case 'happy': return { title: 'Hài lòng', icon: Smile, color: 'text-green-600', bg: 'bg-green-100' };
      case 'neutral': return { title: 'Bình thường', icon: Meh, color: 'text-blue-600', bg: 'bg-blue-100' };
      case 'sad':
      case 'fearful': return { title: 'Không hài lòng', icon: Frown, color: 'text-orange-600', bg: 'bg-orange-100' };
      case 'angry':
      case 'disgusted': return { title: 'Bức xúc - Cần hỗ trợ', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' };
      default: return { title: 'Đang theo dõi...', icon: Meh, color: 'text-slate-400', bg: 'bg-slate-100' };
    }
  };

  const status = getDashboardStatus();
  const Icon = status.icon;

  return (
    <Card className="border border-slate-200 shadow-sm bg-white rounded-3xl overflow-hidden hover:shadow-premium transition-shadow">
      <CardHeader className="border-b border-slate-100 bg-slate-50/50 pb-4 pt-5 px-6">
        <CardTitle className="text-lg font-bold text-slate-800 flex items-center justify-between">
          <span>Trạng thái Khách hàng Live</span>
          {isDetecting && (
            <div className="flex items-center gap-2 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Recording
            </div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex items-center gap-6">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${status.bg}`}>
            <Icon className={`w-8 h-8 ${status.color}`} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Đánh giá AI</p>
            <h3 className={`text-2xl font-extrabold ${status.color}`}>{status.title}</h3>
          </div>
        </div>

        {isDetecting && (
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Độ tin cậy của thuật toán</span>
              <span className="text-sm font-bold text-slate-800">{Math.round(confidence * 100)}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                className={`h-full rounded-full ${confidence > 0.8 ? 'bg-green-500' : confidence > 0.5 ? 'bg-orange-500' : 'bg-red-500'}`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.round(confidence * 100)}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
