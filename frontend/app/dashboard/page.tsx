import { AnalyticsCards } from "@/components/dashboard/AnalyticsCards"
import { LiveSessionPanel } from "@/components/dashboard/LiveSessionPanel"
import { LiveEmotionCard } from "@/features/emotion/components/LiveEmotionCard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Tổng quan hệ thống</h1>
        <p className="text-lg text-slate-500 font-medium">Giám sát và quản lý các phiên hỗ trợ hành chính công qua AI Kiosk</p>
      </div>

      <AnalyticsCards />
      <LiveEmotionCard />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2">
          <Card className="h-[600px] border border-slate-200 shadow-sm flex flex-col rounded-3xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50 pb-5 pt-6 px-6">
              <CardTitle className="text-xl font-bold text-slate-800">Thống kê dịch vụ theo khung giờ</CardTitle>
            </CardHeader>
            <CardContent className="p-8 flex-1 flex flex-col items-center justify-center bg-white">
              <div className="w-full max-w-4xl aspect-[2/1] bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center relative overflow-hidden group/chart">
                {/* Horizontal Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between px-8 py-10 pointer-events-none opacity-40">
                  {[1,2,3,4].map(i => <div key={i} className="w-full h-px bg-slate-200" />)}
                </div>
                
                <div className="absolute inset-0 px-12 pb-12 pt-10 flex items-end justify-between gap-4 sm:gap-8">
                  {[40, 70, 45, 90, 65, 80, 55, 30].map((h, i) => (
                    <div key={i} className="w-full h-full relative group flex items-end justify-center">
                      <div 
                        className="w-full max-w-[48px] bg-gradient-to-t from-blue-600 to-sky-400 opacity-80 rounded-t-xl transition-all duration-500 group-hover:opacity-100 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.5)]"
                        style={{ height: `${h}%` }}
                      />
                      {/* Tooltip on hover */}
                      <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                        {h * 2} yêu cầu
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-3 left-0 w-full flex justify-between px-12 text-sm text-slate-400 font-semibold">
                  <span>08:00</span>
                  <span>10:00</span>
                  <span>12:00</span>
                  <span>14:00</span>
                  <span>16:00</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <LiveSessionPanel />
      </div>
    </div>
  )
}
