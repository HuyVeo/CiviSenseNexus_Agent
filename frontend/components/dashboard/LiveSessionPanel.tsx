"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useSessionStore } from "@/store/useSessionStore"
import { motion } from "framer-motion"

export function LiveSessionPanel() {
  const { sessions } = useSessionStore()

  return (
    <Card className="border border-slate-200 shadow-sm bg-white col-span-1 h-[600px] flex flex-col rounded-3xl overflow-hidden">
      <CardHeader className="border-b border-slate-100 bg-slate-50/50 pb-5 pt-6 px-6">
        <CardTitle className="text-xl font-bold flex items-center justify-between text-slate-800">
          <span>Giám sát thời gian thực</span>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
            </span>
            Trực tiếp
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-y-auto bg-slate-50/30">
        <div className="divide-y divide-slate-100">
          {sessions.map((session, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={session.id} 
              className={`p-6 flex flex-col gap-4 hover:bg-slate-50 transition-colors ${session.status === 'active' ? 'bg-blue-50/40 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-500' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg ${session.status === 'active' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-slate-100 text-slate-500'}`}>
                    K{session.id}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-lg">Kiosk #{session.id}</p>
                    <p className="text-sm text-slate-500 font-medium">{session.startTime}</p>
                  </div>
                </div>
                <Badge variant={session.status === 'active' ? 'default' : 'secondary'} className="px-3 py-1">
                  {session.status === 'active' ? 'Đang tương tác' : 'Hoàn thành'}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-2 bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Dịch vụ</p>
                  <p className="text-sm font-bold text-slate-800">{session.serviceType || 'Đang xác định...'}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Cảm xúc</p>
                  <p className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    {session.emotion === 'Happy' ? '😊 Tích cực' : session.emotion === 'Neutral' ? '😐 Bình thường' : '😔 Tiêu cực'}
                  </p>
                </div>
                <div className="col-span-2 mt-2">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Độ tin cậy (AI)</p>
                    <p className="text-sm font-bold text-blue-600">{session.confidenceScore * 100}%</p>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out" 
                      style={{ width: `${session.confidenceScore * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
