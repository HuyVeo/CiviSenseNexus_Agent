"use client"

import { motion } from "framer-motion"
import { useKioskStore } from "@/store/useKioskStore"

export function AIAvatar() {
  const { state } = useKioskStore()

  const eyeVariants = {
    idle: { scaleY: [1, 0.1, 1], transition: { repeat: Infinity, duration: 4, times: [0, 0.05, 0.1] } },
    listening: { scaleY: 1, scaleX: 1.15, backgroundColor: "#22c55e", boxShadow: "0 0 30px rgba(34,197,94,0.6), inset 0 0 10px rgba(255,255,255,0.8)" },
    processing: { scaleX: [1, 0.6, 1], backgroundColor: "#38bdf8", transition: { repeat: Infinity, duration: 1, ease: "easeInOut" } },
    speaking: { scaleY: [1, 0.5, 1.2, 1], backgroundColor: "#2563eb", transition: { repeat: Infinity, duration: 0.25, ease: "circInOut" } }
  }

  return (
    <div className="relative flex items-center justify-center w-64 h-64">
      <motion.div 
        className="absolute inset-0 rounded-full bg-blue-500 opacity-20 blur-[60px]"
        animate={{
          scale: state === 'listening' ? [1, 1.4, 1] : 1,
          opacity: state === 'listening' ? [0.4, 0.7, 0.4] : 0.2
        }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      />
      
      <motion.div 
        className="relative w-48 h-48 rounded-[4rem] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.2),inset_0_2px_20px_rgba(255,255,255,1),inset_0_-5px_15px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center border border-white/60 bg-gradient-to-br from-white via-slate-50 to-slate-200 z-10"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <div className="w-40 h-28 bg-slate-900 rounded-[2rem] mt-4 flex items-center justify-center gap-7 relative overflow-hidden shadow-[inset_0_8px_25px_rgba(0,0,0,0.9)] border-[3px] border-slate-700/80">
          {/* Glass reflection on screen */}
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none rounded-t-[2rem]" />
          
          <motion.div 
            className="w-9 h-9 bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8),inset_0_2px_5px_rgba(255,255,255,0.8)]"
            variants={eyeVariants}
            animate={state}
          />
          <motion.div 
            className="w-9 h-9 bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.8),inset_0_2px_5px_rgba(255,255,255,0.8)]"
            variants={eyeVariants}
            animate={state}
          />
        </div>
        
        <div className="mt-6 flex gap-2 items-center justify-center h-4">
          {[1,2,3,4].map((i) => (
            <motion.div 
              key={i}
              className="w-[6px] bg-slate-300 rounded-full shadow-[inset_0_1px_3px_rgba(0,0,0,0.2)]"
              animate={state === 'speaking' ? { height: [6, 16, 6] } : { height: 6 }}
              transition={{ repeat: Infinity, duration: 0.3, delay: i * 0.1, ease: "easeInOut" }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}


