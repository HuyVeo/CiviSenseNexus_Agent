import Link from "next/link"
import { LayoutDashboard, Users, FileText, BarChart3, Settings, Shield } from "lucide-react"

export function DashboardSidebar() {
  const menuItems = [
    { name: "Tổng quan", icon: LayoutDashboard, href: "/dashboard", active: true },
    { name: "Phiên hỗ trợ", icon: Users, href: "#" },
    { name: "Hồ sơ", icon: FileText, href: "#" },
    { name: "AI Analytics", icon: BarChart3, href: "#" },
    { name: "Cài đặt", icon: Settings, href: "#" },
  ]

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col fixed left-0 top-0 h-screen shadow-2xl z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight leading-none">SMARTGOV</h2>
          <p className="text-xs text-slate-400 mt-1 font-medium tracking-wide">ENTERPRISE</p>
        </div>
      </div>
      
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-4">Menu</p>
        {menuItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.href}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group ${item.active ? 'bg-blue-600/10 text-blue-400 font-medium' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
          >
            <item.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${item.active ? 'text-blue-500' : 'text-slate-500 group-hover:text-slate-300'}`} />
            <span className="text-sm">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 mx-3 mb-4 rounded-xl bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50 flex items-center gap-3">
        <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
          CB
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-sm font-semibold text-slate-200 truncate">Cán bộ quản lý</p>
          <p className="text-xs text-slate-400 truncate">Quầy số 3</p>
        </div>
      </div>
    </aside>
  )
}
