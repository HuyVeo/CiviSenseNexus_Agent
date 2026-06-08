"use client"

import { useKioskStore } from "@/store/useKioskStore"
import { Smile, Meh, Frown } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function EmotionBadge() {
  const { emotion, isSessionActive } = useKioskStore()

  if (!isSessionActive) return null;

  const getIcon = () => {
    switch (emotion) {
      case 'Happy': return <Smile className="w-6 h-6 mr-2 text-green-500" />
      case 'Sad': return <Frown className="w-6 h-6 mr-2 text-red-500" />
      default: return <Meh className="w-6 h-6 mr-2 text-blue-500" />
    }
  }

  return (
    <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-50">
      <Badge variant="outline" className="bg-white/90 backdrop-blur-md text-sm sm:text-lg py-2 sm:py-3 px-4 sm:px-6 shadow-md border-slate-200 rounded-xl sm:rounded-2xl">
        <span className="text-slate-500 mr-1 sm:mr-2 font-medium hidden sm:inline">Cảm xúc:</span>
        <span className="flex items-center text-slate-800 font-bold">
          {getIcon()} <span className="hidden sm:inline">{emotion}</span>
        </span>
      </Badge>
    </div>
  )
}

