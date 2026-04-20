'use client'

import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoaderProps {
  className?: string
  size?: number
  text?: string
}

export function Loader({ className, size = 24, text }: LoaderProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <Loader2 
        className="animate-spin text-primary" 
        size={size} 
      />
      {text && <p className="text-sm font-bold text-muted-foreground animate-pulse uppercase tracking-widest">{text}</p>}
    </div>
  )
}

export function FullPageLoader({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <Loader size={40} text={text} />
    </div>
  )
}
