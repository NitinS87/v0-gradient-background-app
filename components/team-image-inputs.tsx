"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Link, Upload } from "lucide-react"

interface TeamImageInputsProps {
  onTeam1Change: (url: string) => void
  onTeam2Change: (url: string) => void
}

export default function TeamImageInputs({ onTeam1Change, onTeam2Change }: TeamImageInputsProps) {
  const [team1Url, setTeam1Url] = useState<string>("")
  const [team2Url, setTeam2Url] = useState<string>("")
  const [team1UploadedUrl, setTeam1UploadedUrl] = useState<string>("")
  const [team2UploadedUrl, setTeam2UploadedUrl] = useState<string>("")

  const handleTeam1UrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value
    setTeam1Url(url)
    onTeam1Change(url || team1UploadedUrl)
  }

  const handleTeam2UrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value
    setTeam2Url(url)
    onTeam2Change(url || team2UploadedUrl)
  }

  const handleTeam1FileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const blobUrl = event.target?.result as string
        setTeam1UploadedUrl(blobUrl)
        setTeam1Url("")
        onTeam1Change(blobUrl)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTeam2FileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const blobUrl = event.target?.result as string
        setTeam2UploadedUrl(blobUrl)
        setTeam2Url("")
        onTeam2Change(blobUrl)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="space-y-4">
      <Card className="border-white/20 bg-black/40 p-6 backdrop-blur">
        <h3 className="text-lg font-semibold text-white">Team Images</h3>
        <p className="mt-1 text-sm text-white/60">Upload files or paste image URLs for each team</p>

        <div className="mt-6 space-y-6">
          {/* Team 1 */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-white">Team 1</h4>

            {/* Upload Option */}
            <div>
              <label className="flex items-center gap-2 text-sm text-white/80">
                <Upload className="h-4 w-4" />
                Upload Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleTeam1FileUpload}
                className="mt-2 w-full text-sm text-white/60 file:mr-3 file:rounded-lg file:border file:border-white/20 file:bg-white/5 file:px-3 file:py-1 file:text-sm file:font-medium file:text-white hover:file:bg-white/10"
              />
              {team1UploadedUrl && <p className="mt-1 text-xs text-green-400">✓ Image uploaded</p>}
            </div>

            {/* URL Option */}
            <div>
              <label className="flex items-center gap-2 text-sm text-white/80">
                <Link className="h-4 w-4" />
                Or paste URL
              </label>
              <input
                type="url"
                value={team1Url}
                onChange={handleTeam1UrlChange}
                placeholder="https://example.com/team1.jpg"
                className="mt-2 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-white placeholder-white/40 transition-colors focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/20"
              />
            </div>
          </div>

          {/* Team 2 */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-white">Team 2</h4>

            {/* Upload Option */}
            <div>
              <label className="flex items-center gap-2 text-sm text-white/80">
                <Upload className="h-4 w-4" />
                Upload Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleTeam2FileUpload}
                className="mt-2 w-full text-sm text-white/60 file:mr-3 file:rounded-lg file:border file:border-white/20 file:bg-white/5 file:px-3 file:py-1 file:text-sm file:font-medium file:text-white hover:file:bg-white/10"
              />
              {team2UploadedUrl && <p className="mt-1 text-xs text-green-400">✓ Image uploaded</p>}
            </div>

            {/* URL Option */}
            <div>
              <label className="flex items-center gap-2 text-sm text-white/80">
                <Link className="h-4 w-4" />
                Or paste URL
              </label>
              <input
                type="url"
                value={team2Url}
                onChange={handleTeam2UrlChange}
                placeholder="https://example.com/team2.jpg"
                className="mt-2 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-white placeholder-white/40 transition-colors focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/20"
              />
            </div>
          </div>

          {/* Info */}
          <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-white/70">
            <p>💡 Upload local images or use direct image URLs (JPG, PNG) from public sources like Cricbuzz or ESPN.</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
