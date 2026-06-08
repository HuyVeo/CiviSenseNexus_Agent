import * as React from "react"
import { cn } from "@/lib/utils"

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "dark" | "blue"
  glow?: boolean
}

const GlassPanel = React.forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, variant = "default", glow = false, ...props }, ref) => {
    
    const variants = {
      default: "glass-panel text-slate-800",
      dark: "glass-panel-dark text-slate-100",
      blue: "bg-blue-500/10 backdrop-blur-xl border border-blue-400/30 text-blue-900 shadow-premium",
    }
    
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[2.5rem]",
          variants[variant],
          glow && "glow-subtle",
          className
        )}
        {...props}
      />
    )
  }
)
GlassPanel.displayName = "GlassPanel"

export { GlassPanel }
