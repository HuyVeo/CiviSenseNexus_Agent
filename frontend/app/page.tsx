"use client"

import { SmartGovHeader } from "@/components/kiosk/SmartGovHeader"
import { AIAvatar } from "@/components/kiosk/AIAvatar"
import { VoiceOrb } from "@/components/kiosk/VoiceOrb"
import { TranscriptBubble } from "@/components/kiosk/TranscriptBubble"
import { OCRDropzone } from "@/components/kiosk/OCRDropzone"
import { SessionTimeline } from "@/components/kiosk/SessionTimeline"
import { EmotionBadge } from "@/features/emotion/components/EmotionBadge"
import { EmotionCamera } from "@/features/emotion/components/EmotionCamera"
import { EmotionConfidenceBar } from "@/features/emotion/components/EmotionConfidenceBar"
import { useKioskStore } from "@/store/useKioskStore"
import { motion, AnimatePresence } from "framer-motion"

export default function KioskPage() {
  const { isSessionActive, aiResponse } = useKioskStore()

  return (
    <main className="min-h-screen bg-slate-900 bg-grid flex justify-center items-center relative overflow-hidden py-0 sm:py-8">
      {/* Background ambient glow behind the kiosk */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/20 rounded-full blur-[150px] pointer-events-none -z-10 glow-pulse" />

      {/* Simulated Physical Kiosk Hardware Wrapper */}
      <div className="w-full h-full max-w-[1080px] sm:max-h-[1920px] bg-slate-50 flex flex-col relative overflow-x-hidden overflow-y-auto sm:overflow-hidden mx-auto sm:rounded-[3rem] border-slate-300 sm:border-[16px] shadow-[0_20px_70px_-15px_rgba(0,0,0,0.5),inset_0_0_0_2px_rgba(255,255,255,0.8)]">
        
        {/* Hardware Bezel Inner Shadow */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_4px_30px_rgba(0,0,0,0.1)] z-50 rounded-[inherit]" />

        {/* Screen Content Mesh Background */}
        <div className="absolute inset-0 bg-mesh opacity-50 pointer-events-none -z-0" />

        <SmartGovHeader />
        
        <div className="flex-1 flex flex-col px-4 sm:px-10 py-6 sm:py-12 relative min-h-max z-10">
          
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-2">
              <EmotionBadge />
              <EmotionConfidenceBar />
            </div>
            
            {/* Realtime AI Vision Camera */}
            <div className="z-50 shadow-2xl">
              <EmotionCamera />
            </div>
          </div>
          
          {/* Top Section: Avatar & Speech */}
          <div className="flex-1 flex flex-col items-center justify-start mt-4 sm:mt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gradient mb-6 sm:mb-10 uppercase tracking-widest text-center px-4 drop-shadow-sm">
              AI Trợ Lý Hành Chính Công
            </h2>
            
            <div className="relative w-full flex justify-center items-center flex-col sm:flex-row">
              <TranscriptBubble />
              <div className="scale-90 sm:scale-125 my-4 sm:my-8 z-10 relative">
                <AIAvatar />
              </div>
            </div>
            
            {/* AI Text Response */}
            <div className="min-h-[100px] sm:min-h-[120px] w-full max-w-3xl flex items-center justify-center mt-8 sm:mt-12 z-20 px-2 sm:px-0">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={aiResponse}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -15 }}
                  className="bg-white/95 backdrop-blur-2xl px-6 py-4 sm:px-10 sm:py-8 rounded-2xl sm:rounded-[2rem] shadow-[0_15px_50px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,1)] border border-slate-100"
                >
                  <p className="text-xl sm:text-3xl text-center text-slate-800 font-semibold leading-normal">
                    {aiResponse}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Voice Control */}
            <div className="mt-8 sm:mt-12 mb-4">
              <VoiceOrb />
            </div>
          </div>

          {/* Bottom Section: Progress & Scan */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 z-10 w-full shrink-0 mb-8 sm:mb-8 pb-10 sm:pb-0">
            <SessionTimeline />
            <div className="flex flex-col justify-end">
              <AnimatePresence>
                {isSessionActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="h-full mt-4 md:mt-0"
                  >
                    <OCRDropzone />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>
    </main>
  )
}



