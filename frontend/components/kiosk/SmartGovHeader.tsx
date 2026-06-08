import { Shield } from "lucide-react"

export function SmartGovHeader() {
  return (
    <header className="flex items-center justify-center py-4 sm:py-6 bg-white/80 backdrop-blur-3xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] border-b border-slate-200/50 z-50 relative sticky top-0">
      <div className="flex items-center gap-4 sm:gap-6 px-4">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-[0_10px_20px_rgba(220,38,38,0.3)] border border-red-500 shrink-0 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
          <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400 drop-shadow-md" />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight uppercase drop-shadow-sm">TRUNG TÂM PHỤC VỤ HÀNH CHÍNH CÔNG</h1>
          <p className="text-xs sm:text-xl text-orange-600 font-bold mt-0 sm:mt-1 uppercase tracking-widest sm:tracking-[0.2em] opacity-90">Hành chính phục vụ</p>
        </div>
      </div>
    </header>
  )
}


