"use client"

import { useState, useCallback, useEffect } from "react"
import ColorExtractor from "@/components/color-extractor"
import ColorPalette from "@/components/color-palette"
import ImageUpload from "@/components/image-upload"
import TeamImageInputs from "@/components/team-image-inputs"
import { Card } from "@/components/ui/card"

export default function Home() {
  const [imageUrl, setImageUrl] = useState<string>("/cricket-match-south-africa-england.jpg")
  const [teamImageUrls, setTeamImageUrls] = useState<{ team1: string; team2: string }>({ team1: "", team2: "" })
  const [dominantColors, setDominantColors] = useState<string[]>(["#C41E3A", "#0051BA"])
  const [gradientAngle, setGradientAngle] = useState<number>(135)
  const [mode, setMode] = useState<"single" | "dual">("single")
  const [team1Colors, setTeam1Colors] = useState<string[]>(["#C41E3A", "#8B1538", "#5A0A23"])
  const [team2Colors, setTeam2Colors] = useState<string[]>(["#0051BA", "#003D8F", "#002964"])

  const handleImageUpload = useCallback((url: string) => {
    setImageUrl(url)
    setMode("single")
  }, [])

  const handleTeam1Change = useCallback((url: string) => {
    setTeamImageUrls((prev) => ({ ...prev, team1: url }))
  }, [])

  const handleTeam2Change = useCallback((url: string) => {
    setTeamImageUrls((prev) => ({ ...prev, team2: url }))
  }, [])

  const handleTeam1ColorsExtracted = useCallback((colors: string[]) => {
    console.log("[v0] Team 1 colors extracted:", colors)
    setTeam1Colors(colors.length >= 3 ? colors.slice(0, 3) : [...colors, "#C41E3A", "#8B1538"].slice(0, 3))
  }, [])

  const handleTeam2ColorsExtracted = useCallback((colors: string[]) => {
    console.log("[v0] Team 2 colors extracted:", colors)
    setTeam2Colors(colors.length >= 3 ? colors.slice(0, 3) : [...colors, "#0051BA", "#003D8F"].slice(0, 3))
  }, [])

  const handleSingleColorsExtracted = useCallback((colors: string[]) => {
    console.log("[v0] Single mode colors extracted:", colors)
    setDominantColors(colors)
  }, [])

  useEffect(() => {
    if (mode === "dual") {
      console.log("[v0] Syncing team colors to dominant:", team1Colors, team2Colors)
      // Create a beautiful mixed gradient with all 6 colors
      const mixedColors = [
        team1Colors[0],
        team1Colors[1],
        team1Colors[2],
        team2Colors[0],
        team2Colors[1],
        team2Colors[2],
      ]
      setDominantColors(mixedColors)
    }
  }, [team1Colors, team2Colors, mode])

  const gradientStyle = {
    background:
      mode === "dual" && dominantColors.length === 6
        ? `linear-gradient(${gradientAngle}deg, ${dominantColors[0]} 0%, ${dominantColors[1]} 20%, ${dominantColors[2]} 40%, ${dominantColors[3]} 60%, ${dominantColors[4]} 80%, ${dominantColors[5]} 100%)`
        : `linear-gradient(${gradientAngle}deg, ${dominantColors[0]}, ${dominantColors[1]})`,
  }

  return (
    <main className="min-h-screen w-full" style={gradientStyle}>
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white">Team Color Gradient Generator</h1>
          <p className="mt-2 text-white/80">
            Upload a cricket match image or provide two team image URLs to extract colors and create dynamic gradients
          </p>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Image Section */}
          <div className="lg:col-span-2">
            {mode === "single" ? (
              <>
                <Card className="overflow-hidden border-white/20 bg-black/40 backdrop-blur">
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <ColorExtractor imageUrl={imageUrl} onColorsExtracted={handleSingleColorsExtracted} />
                  </div>
                </Card>

                {/* Image Upload */}
                <div className="mt-6">
                  <ImageUpload onImageUpload={handleImageUpload} />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="overflow-hidden border-white/20 bg-black/40 backdrop-blur">
                    <div className="relative aspect-square w-full overflow-hidden bg-black">
                      <ColorExtractor
                        imageUrl={teamImageUrls.team1 || "/team1-logo.png"}
                        onColorsExtracted={handleTeam1ColorsExtracted}
                      />
                    </div>
                  </Card>
                  <Card className="overflow-hidden border-white/20 bg-black/40 backdrop-blur">
                    <div className="relative aspect-square w-full overflow-hidden bg-black">
                      <ColorExtractor
                        imageUrl={teamImageUrls.team2 || "/team2-logo.png"}
                        onColorsExtracted={handleTeam2ColorsExtracted}
                      />
                    </div>
                  </Card>
                </div>

                {/* Team URL Inputs */}
                <div className="mt-6">
                  <TeamImageInputs onTeam1Change={handleTeam1Change} onTeam2Change={handleTeam2Change} />
                </div>
              </>
            )}

            {/* Mode Toggle */}
            <div className="mt-6 flex gap-4">
              <button
                onClick={() => setMode("single")}
                className={`flex-1 rounded-lg px-4 py-2 font-medium transition-all ${
                  mode === "single"
                    ? "bg-white text-black"
                    : "border border-white/30 bg-black/20 text-white hover:bg-black/40"
                }`}
              >
                Single Image
              </button>
              <button
                onClick={() => setMode("dual")}
                className={`flex-1 rounded-lg px-4 py-2 font-medium transition-all ${
                  mode === "dual"
                    ? "bg-white text-black"
                    : "border border-white/30 bg-black/20 text-white hover:bg-black/40"
                }`}
              >
                Dual Team
              </button>
            </div>
          </div>

          {/* Sidebar Controls */}
          <div className="space-y-6">
            {/* Gradient Angle Control */}
            <Card className="border-white/20 bg-black/40 p-6 backdrop-blur">
              <h2 className="text-lg font-semibold text-white">Gradient Angle</h2>
              <div className="mt-4 space-y-4">
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={gradientAngle}
                  onChange={(e) => setGradientAngle(Number.parseInt(e.target.value))}
                  className="w-full"
                />
                <p className="text-sm text-white/70">Current: {gradientAngle}°</p>
              </div>
            </Card>

            {/* Color Palette */}
            <ColorPalette colors={dominantColors} />

            {/* Instructions */}
            <Card className="border-white/20 bg-black/40 p-6 backdrop-blur">
              <h3 className="text-sm font-semibold text-white">How It Works</h3>
              <ul className="mt-3 space-y-2 text-xs text-white/70">
                <li>
                  • <strong>Single Mode:</strong> Upload a cricket match image
                </li>
                <li>
                  • <strong>Dual Mode:</strong> Enter two team image URLs
                </li>
                <li>• Colors extract automatically</li>
                <li>• Adjust gradient angle</li>
                <li>• View hex color codes</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
