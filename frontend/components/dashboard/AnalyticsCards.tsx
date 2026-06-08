"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Users, FileCheck, Smile, Clock } from "lucide-react"

export function AnalyticsCards() {
  const cards = [
    { title: "Tổng phiên hôm nay", value: "128", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Tỷ lệ hoàn thành", value: "92%", icon: FileCheck, color: "text-green-600", bg: "bg-green-100" },
    { title: "Mức độ hài lòng", value: "4.8/5", icon: Smile, color: "text-orange-600", bg: "bg-orange-100" },
    { title: "Thời gian xử lý TB", value: "4m 12s", icon: Clock, color: "text-purple-600", bg: "bg-purple-100" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, i) => (
        <Card key={i} className="border border-slate-200 shadow-sm bg-white hover:shadow-premium hover:-translate-y-1 transition-all duration-300 rounded-3xl overflow-hidden group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${card.bg} transition-transform group-hover:scale-110 duration-300`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2.5 py-1 rounded-full text-xs font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                +12%
              </div>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-1">{card.value}</h3>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{card.title}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
