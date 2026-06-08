"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useKioskStore } from "@/store/useKioskStore"
import { Mic } from "lucide-react"

export function TranscriptBubble() {
  const { userInput, state } = useKioskStore()

  return (
    <AnimatePresence>
      {state !== 'idle' && userInput && (
        <div className="absolute top-[-80px] sm:top-[-40px] left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:right-[-40px] w-[90vw] sm:w-[460px] z-50">
          <div className="hidden sm:block absolute left-[40px] bottom-[-14px] w-0 h-0 border-l-[15px] border-l-transparent border-t-[20px] border-t-white/95 border-r-[15px] border-r-transparent drop-shadow-lg z-10" />
          <div className="sm:hidden absolute left-1/2 -translate-x-1/2 bottom-[-14px] w-0 h-0 border-l-[15px] border-l-transparent border-t-[20px] border-t-white/95 border-r-[15px] border-r-transparent drop-shadow-lg z-10" />
          
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.2 } }}
            className="relative bg-white/95 backdrop-blur-2xl rounded-[2rem] p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,1)] border border-slate-100 z-20"
          >
            <div className="flex items-center gap-3 mb-4 text-slate-500 font-semibold text-sm sm:text-base border-b border-slate-100 pb-3 uppercase tracking-wider">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shadow-inner">
                <Mic className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              Người dân đang nói...
            </div>
            
            <p className="text-xl sm:text-3xl text-slate-800 leading-relaxed font-medium">
              {userInput.split(/(khai sinh|sổ hộ khẩu|cccd)/i).map((part, i) => 
                ['khai sinh', 'sổ hộ khẩu', 'cccd'].includes(part.toLowerCase()) ? (
                  <strong key={i} className="text-blue-600 font-extrabold bg-blue-50 px-1 rounded-md">{part}</strong>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}





