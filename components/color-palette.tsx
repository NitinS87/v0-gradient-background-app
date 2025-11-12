"use client"

import { Card } from "@/components/ui/card"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

interface ColorPaletteProps {
  colors: string[]
}

export default function ColorPalette({ colors }: ColorPaletteProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyToClipboard = (color: string, index: number) => {
    navigator.clipboard.writeText(color)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <Card className="border-white/20 bg-black/40 p-6 backdrop-blur">
      <h2 className="text-lg font-semibold text-white">Extracted Colors</h2>
      <div className="mt-4 space-y-3">
        {colors.map((color, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-lg bg-white/5 p-3 transition-colors hover:bg-white/10"
          >
            <div className="h-12 w-12 rounded-lg border border-white/20" style={{ backgroundColor: color }} />
            <div className="flex-1">
              <p className="text-sm font-mono text-white">{color}</p>
              <p className="text-xs text-white/50">Team {index + 1}</p>
            </div>
            <button
              onClick={() => copyToClipboard(color, index)}
              className="rounded p-2 transition-colors hover:bg-white/10"
              title="Copy color code"
            >
              {copiedIndex === index ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <Copy className="h-4 w-4 text-white/60" />
              )}
            </button>
          </div>
        ))}
      </div>
    </Card>
  )
}
