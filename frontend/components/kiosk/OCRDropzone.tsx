"use client"

import { useState } from "react"
import { UploadCloud, CheckCircle2, FileText } from "lucide-react"
import { mockServices } from "@/services/mockApi"
import { useKioskStore } from "@/store/useKioskStore"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { GlassPanel } from "@/components/ui/GlassPanel"

export function OCRDropzone() {
  const [isUploading, setIsUploading] = useState(false)
  const { setOcrData, ocrData } = useKioskStore()

  const handleSimulateUpload = async () => {
    setIsUploading(true)
    const data = await mockServices.processOCR()
    setOcrData(data)
    setIsUploading(false)
  }

  if (ocrData) {
    return (
      <GlassPanel className="p-5 sm:p-8 flex flex-col h-full justify-center bg-white/80 border-t border-l border-white">
        <div className="flex items-center gap-3 sm:gap-4 text-green-600 mb-5 sm:mb-8 border-b border-slate-100 pb-4 sm:pb-5">
          <div className="w-10 h-10 sm:w-14 sm:h-14 bg-green-100 rounded-full flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">Trích xuất thành công</h3>
        </div>
        <div className="space-y-4 sm:space-y-5 bg-slate-50 p-5 sm:p-6 rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center border-b border-slate-200/50 pb-3">
            <span className="text-slate-500 font-medium text-sm sm:text-lg">Họ tên</span>
            <strong className="text-slate-900 text-base sm:text-xl">{ocrData.fullName}</strong>
          </div>
          <div className="flex justify-between items-center border-b border-slate-200/50 pb-3">
            <span className="text-slate-500 font-medium text-sm sm:text-lg">Số CCCD</span>
            <strong className="text-slate-900 text-base sm:text-xl font-mono">{ocrData.idNumber}</strong>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-slate-500 font-medium text-sm sm:text-lg whitespace-nowrap mr-4">Địa chỉ</span>
            <strong className="text-slate-900 text-sm sm:text-lg text-right leading-tight" title={ocrData.address}>{ocrData.address}</strong>
          </div>
        </div>
      </GlassPanel>
    )
  }

  return (
    <GlassPanel className="p-6 sm:p-10 border-2 border-dashed border-blue-200 bg-blue-50/30 text-center flex flex-col items-center justify-center h-full hover:border-blue-400 hover:bg-blue-50/50 transition-colors">
      <motion.div 
        className="relative w-20 h-20 sm:w-28 sm:h-28 bg-white rounded-full flex items-center justify-center mb-6 sm:mb-8 shadow-[0_10px_30px_rgba(37,99,235,0.1)] shrink-0"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-20" />
        <FileText className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600" />
      </motion.div>
      <h3 className="text-xl sm:text-3xl font-extrabold text-slate-800 mb-2 sm:mb-4 tracking-tight">Khu vực quét giấy tờ</h3>
      <p className="text-sm sm:text-lg text-slate-500 mb-6 sm:mb-10 max-w-xs mx-auto leading-relaxed">Vui lòng đặt CCCD hoặc hồ sơ vào khay quét để hệ thống tự động trích xuất</p>
      
      <Button 
        onClick={handleSimulateUpload} 
        disabled={isUploading}
        size="lg"
        variant="default"
        className="w-full mt-auto"
      >
        {isUploading ? (
          <>
            <motion.div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3" />
            Đang phân tích OCR...
          </>
        ) : (
          "Bắt đầu quét dữ liệu"
        )}
      </Button>
    </GlassPanel>
  )
}



