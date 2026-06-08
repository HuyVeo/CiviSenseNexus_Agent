"use client"

import { useKioskStore } from "@/store/useKioskStore"
import { CheckCircle2, Circle, Mic, FileText, CheckSquare } from "lucide-react"
import { GlassPanel } from "@/components/ui/GlassPanel"

export function SessionTimeline() {
  const { isSessionActive, ocrData } = useKioskStore()
  
  if (!isSessionActive) return null;

  const steps = [
    { id: 1, name: 'Nhận diện giọng nói', icon: Mic, status: 'complete' },
    { id: 2, name: 'Trích xuất OCR', icon: FileText, status: ocrData ? 'complete' : 'current' },
    { id: 3, name: 'Kiểm tra hợp lệ', icon: CheckSquare, status: ocrData?.isValid ? 'complete' : 'upcoming' },
  ]

  return (
    <GlassPanel className="p-5 sm:p-8 flex flex-col h-full border-t border-l border-white/80">
      <h3 className="text-xl sm:text-2xl font-extrabold mb-6 sm:mb-8 text-slate-800 tracking-tight">Tiến trình xử lý</h3>
      <div className="space-y-4 sm:space-y-6 flex-1">
        {steps.map((step, idx) => (
          <div key={step.id} className="relative">
            <div className={`flex items-center gap-4 sm:gap-6 relative z-10 p-3 sm:p-4 rounded-2xl transition-all duration-500 ${step.status === 'current' ? 'bg-white shadow-[0_5px_20px_rgba(37,99,235,0.08)] border border-blue-100 scale-[1.02]' : 'bg-transparent'}`}>
              <div className="shrink-0">
                {step.status === 'complete' ? (
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                ) : step.status === 'current' ? (
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-blue-500 flex items-center justify-center relative bg-white shadow-lg">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 bg-blue-500 rounded-full animate-pulse" />
                  </div>
                ) : (
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
                    <Circle className="w-6 h-6 sm:w-7 sm:h-7 text-slate-300" />
                  </div>
                )}
              </div>
              <div>
                <p className={`text-base sm:text-xl font-bold ${step.status === 'upcoming' ? 'text-slate-400' : 'text-slate-800'}`}>
                  {step.name}
                </p>
                {step.status === 'current' && (
                  <p className="text-sm sm:text-base text-blue-500 font-medium mt-1">Đang thực hiện...</p>
                )}
              </div>
            </div>
            {idx < steps.length - 1 && (
              <div className={`absolute left-[30px] sm:left-[38px] top-10 sm:top-12 w-[3px] h-10 sm:h-14 -z-0 rounded-full ${step.status === 'complete' ? 'bg-green-500' : 'bg-slate-200'}`} />
            )}
          </div>
        ))}
      </div>
    </GlassPanel>
  )
}



