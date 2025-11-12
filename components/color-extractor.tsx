"use client"

import { useEffect, useRef, useState } from "react"

interface ColorExtractorProps {
  imageUrl: string
  onColorsExtracted: (colors: string[]) => void
}

export default function ColorExtractor({ imageUrl, onColorsExtracted }: ColorExtractorProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const img = imgRef.current
    if (!img || !imageUrl) return

    setError(null)

    const extractColors = () => {
      const canvas = canvasRef.current
      if (!canvas) return

      if (img.naturalWidth === 0 || img.naturalHeight === 0) {
        console.log("[v0] Image dimensions are 0, waiting for proper load")
        return
      }

      const ctx = canvas.getContext("2d")
      if (!ctx) return

      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight

      try {
        ctx.drawImage(img, 0, 0)

        if (canvas.width === 0 || canvas.height === 0) {
          console.log("[v0] Canvas dimensions are 0, cannot extract data")
          setError("Image failed to load properly. Please try another URL.")
          return
        }

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imageData.data

        // Extract color palette using a simple histogram approach
        const colorMap: { [key: string]: number } = {}

        // Sample more pixels for better accuracy (every 4th pixel instead of 8th)
        for (let i = 0; i < data.length; i += 16) {
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          const a = data[i + 3]

          // Skip transparent or very dark pixels
          if (a < 128 || r + g + b < 30) continue

          // Create a color key with reduced precision for grouping similar colors
          // Clamp values to 255 to prevent overflow in hex conversion
          const rRounded = Math.min(Math.round(r / 32) * 32, 255)
          const gRounded = Math.min(Math.round(g / 32) * 32, 255)
          const bRounded = Math.min(Math.round(b / 32) * 32, 255)
          const key = `${rRounded},${gRounded},${bRounded}`
          colorMap[key] = (colorMap[key] || 0) + 1
        }

        // Sort colors by frequency and convert to hex
        const sortedColors = Object.entries(colorMap)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 10)
          .map(([color]) => {
            const [r, g, b] = color.split(",").map(Number)
            return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0").toUpperCase()}`
          })

        // Filter out white and very light colors (but keep other colors including black)
        const filteredColors = sortedColors.filter((c) => {
          // Parse hex color
          const r = Number.parseInt(c.slice(1, 3), 16)
          const g = Number.parseInt(c.slice(3, 5), 16)
          const b = Number.parseInt(c.slice(5, 7), 16)
          // Filter out white and very light colors (average > 240)
          return (r + g + b) / 3 < 240
        })

        // Get top 3 non-white colors for better gradient mixing
        const topColors = filteredColors.slice(0, 3)

        if (topColors.length < 3) {
          // If not enough colors after filtering, use the top colors without filtering
          const fallbackColors = sortedColors.slice(0, 3)
          onColorsExtracted(fallbackColors.length >= 3 ? fallbackColors : ["#C41E3A", "#8B1538", "#0051BA"])
        } else {
          onColorsExtracted(topColors)
        }
      } catch (err) {
        console.log("[v0] Error during color extraction:", err)
        setError("Failed to extract colors from image. Please try another URL.")
        onColorsExtracted(["#C41E3A", "#0051BA"])
      }
    }

    const handleImageLoad = () => {
      setTimeout(extractColors, 100)
    }

    const handleImageError = () => {
      console.log("[v0] Image failed to load")
      setError("Unable to load image. Check the URL and ensure it's publicly accessible.")
      onColorsExtracted(["#C41E3A", "#0051BA"])
    }

    if (img.complete && img.naturalWidth > 0) {
      extractColors()
    } else {
      img.addEventListener("load", handleImageLoad)
      img.addEventListener("error", handleImageError)
      return () => {
        img.removeEventListener("load", handleImageLoad)
        img.removeEventListener("error", handleImageError)
      }
    }
  }, [imageUrl, onColorsExtracted])

  return (
    <>
      <img
        ref={imgRef}
        src={imageUrl || "/placeholder.svg"}
        alt="Cricket match"
        className="h-full w-full object-cover"
        crossOrigin="anonymous"
        onError={() => setError("Failed to load image")}
      />
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-center text-sm text-white/80">
          {error}
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </>
  )
}
