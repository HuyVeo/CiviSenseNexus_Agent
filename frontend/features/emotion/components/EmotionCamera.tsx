"use client"

import { useEmotionDetection } from '../hooks/useEmotionDetection';
import { useEmotionStore } from '../store/useEmotionStore';
import { Camera, CameraOff, Loader2, SunMoon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function EmotionCamera() {
  const { videoRef } = useEmotionDetection(150);
  const { isDetecting, cameraError, isModelLoaded, isLowLight, fps } = useEmotionStore();

  return (
    <div className="relative w-32 h-40 sm:w-48 sm:h-64 rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border-2 border-slate-700/50 shadow-2xl group">
      {/* Video feed */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity: isModelLoaded ? 1 : 0 }}
      />
      
      {/* Dark overlay for better UI blending */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
      
      {/* Loading / Error States */}
      {!isModelLoaded && !cameraError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm z-10">
          <Loader2 className="w-6 h-6 text-blue-500 animate-spin mb-2" />
          <p className="text-[10px] sm:text-xs text-blue-400 font-medium">Khởi động AI...</p>
        </div>
      )}

      {cameraError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md z-10 p-2 text-center">
          <CameraOff className="w-8 h-8 text-red-500 mb-2" />
          <p className="text-[10px] text-red-400 font-medium">{cameraError}</p>
        </div>
      )}

      {/* Low Light Warning */}
      <AnimatePresence>
        {isLowLight && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-0 left-0 w-full p-2 bg-gradient-to-b from-orange-500/80 to-transparent z-20 flex flex-col items-center pt-3"
          >
            <SunMoon className="w-4 h-4 text-white mb-1 drop-shadow-md" />
            <span className="text-[9px] font-bold text-white text-center drop-shadow-md uppercase tracking-wider leading-tight">
              Môi trường thiếu sáng
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detection Indicator */}
      {isDetecting && (
        <motion.div 
          className="absolute top-3 right-3 w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)] z-30"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}

      {/* Frame overlay */}
      <div className="absolute inset-4 border border-white/10 rounded-xl pointer-events-none z-20 transition-colors duration-500 group-hover:border-white/30" />
      
      <div className="absolute bottom-3 left-3 flex flex-col gap-0.5 opacity-80 z-30">
        <div className="flex items-center gap-1.5">
          <Camera className="w-3 h-3 text-white" />
          <span className="text-[9px] font-bold text-white uppercase tracking-wider drop-shadow-md">AI Vision</span>
        </div>
        {fps > 0 && (
          <span className="text-[8px] font-mono text-green-400 ml-4.5 drop-shadow-md">{fps} FPS</span>
        )}
      </div>
    </div>
  );
}
