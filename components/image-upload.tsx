"use client"

import type React from "react"

import { useRef } from "react"
import { Upload } from "lucide-react"
import { Card } from "@/components/ui/card"

interface ImageUploadProps {
  onImageUpload: (url: string) => void
}

export default function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      onImageUpload(result)
    }
    reader.readAsDataURL(file)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <Card
      onClick={handleClick}
      className="cursor-pointer border-2 border-dashed border-white/30 bg-black/20 p-8 text-center transition-colors hover:border-white/50 hover:bg-black/30"
    >
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
      <Upload className="mx-auto h-8 w-8 text-white/60" />
      <p className="mt-3 text-sm font-medium text-white">Click to upload image</p>
      <p className="mt-1 text-xs text-white/50">PNG, JPG up to 10MB</p>
    </Card>
  )
}
