"use client"

import { motion } from "framer-motion"
import { Mic, MicOff, Loader2, Volume2 } from "lucide-react"
import { useKioskStore } from "@/store/useKioskStore"
import { mockServices } from "@/services/mockApi"

export function VoiceOrb() {
  const { state, setState, isSessionActive, startSession, setUserInput, setAiResponse } = useKioskStore()

  const handlePress = async () => {
    if (!isSessionActive) {
      startSession()
    }
    
    if (state === 'idle' || state === 'speaking') {
      setState('listening')
      
      setTimeout(async () => {
        setState('processing')
        
        try {
          const response = await mockServices.processIntent("Bác muốn làm giấy khai sinh cho cháu")
          setUserInput(response.userInput)
          setAiResponse(response.aiResponse)
          setState('speaking')
          
          setTimeout(() => setState('idle'), 5000)
        } catch (e) {
          setState('idle')
        }
      }, 3000)
    } else if (state === 'listening') {
      setState('processing')
    }
  }

  const getIcon = () => {
    switch (state) {
      case 'listening': return <Mic className="w-8 h-8 sm:w-14 sm:h-14 text-white" />
      case 'processing': return <Loader2 className="w-8 h-8 sm:w-14 sm:h-14 text-white animate-spin" />
      case 'speaking': return <Volume2 className="w-8 h-8 sm:w-14 sm:h-14 text-white" />
      default: return <MicOff className="w-8 h-8 sm:w-14 sm:h-14 text-white" />
    }
  }

  const getText = () => {
    switch (state) {
      case 'listening': return 'Đang nghe...'
      case 'processing': return 'Đang xử lý...'
      case 'speaking': return 'AI đang trả lời'
      default: return 'Chạm để nói'
    }
  }

  const getButtonClass = () => {
    const base = "relative w-20 h-20 sm:w-36 sm:h-36 rounded-[2rem] sm:rounded-[3.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.15),inset_0_2px_15px_rgba(255,255,255,0.8)] flex items-center justify-center transition-all duration-300 z-10 cursor-pointer border border-white/80 backdrop-blur-xl"
    if (state === 'listening') {
      return `${base} bg-gradient-to-b from-green-400 to-green-600 scale-105 shadow-[0_0_50px_rgba(34,197,94,0.6)]`
    }
    if (state === 'processing') {
      return `${base} bg-gradient-to-b from-sky-400 to-blue-600`
    }
    return `${base} bg-gradient-to-b from-slate-700 to-slate-900 hover:scale-[1.02] active:scale-95`
  }

  return (
    <div className="flex flex-col items-center gap-4 sm:gap-8 mt-4 sm:mt-8 relative">
      <div className="relative flex items-center justify-center">
        {state === 'listening' && (
          <>
            <motion.div 
              className="absolute w-24 h-24 sm:w-40 sm:h-40 bg-green-500 rounded-full opacity-40 blur-md"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute w-24 h-24 sm:w-40 sm:h-40 bg-green-400 rounded-full opacity-20 blur-xl"
              animate={{ scale: [1, 2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: 0.2, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute w-24 h-24 sm:w-40 sm:h-40 bg-green-300 rounded-full opacity-10 blur-2xl"
              animate={{ scale: [1, 2.5, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: 0.4, ease: "easeInOut" }}
            />
          </>
        )}
        
        <button 
          onClick={handlePress}
          className={getButtonClass()}
        >
          {getIcon()}
        </button>
      </div>
      
      <motion.div 
        className="text-lg sm:text-2xl font-bold px-8 py-3 sm:px-12 sm:py-5 bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.08)] text-slate-800 min-w-[200px] sm:min-w-[280px] text-center border border-white"
        animate={state === 'listening' ? { opacity: [0.7, 1, 0.7], y: [0, -2, 0] } : { opacity: 1, y: 0 }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        {getText()}
      </motion.div>
    </div>
  )
}



