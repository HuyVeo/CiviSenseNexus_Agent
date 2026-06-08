import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variantStyles = {
    default: "border-transparent bg-blue-100 text-blue-800 hover:bg-blue-200",
    secondary: "border-transparent bg-sky-100 text-sky-800 hover:bg-sky-200",
    success: "border-transparent bg-green-100 text-green-800 hover:bg-green-200",
    destructive: "border-transparent bg-red-100 text-red-800 hover:bg-red-200",
    outline: "text-slate-700 border-slate-200 bg-white",
  }

  return (
    <div className={cn("inline-flex items-center rounded-full border px-3 py-1 text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] focus:ring-offset-2", variantStyles[variant], className)} {...props} />
  )
}

export { Badge }
