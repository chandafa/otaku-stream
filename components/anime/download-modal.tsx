"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Episode {
  number: number
  title: string
  image: string
}

interface DownloadModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  episodes: Episode[]
  onDownload: (selectedEpisodes: number[], quality: string) => void
}

export function DownloadModal({ open, onOpenChange, episodes, onDownload }: DownloadModalProps) {
  const [selectedEpisodes, setSelectedEpisodes] = useState<Set<number>>(new Set())
  const [quality, setQuality] = useState("720p")

  const handleEpisodeToggle = (episodeNumber: number) => {
    const newSelected = new Set(selectedEpisodes)
    if (newSelected.has(episodeNumber)) {
      newSelected.delete(episodeNumber)
    } else {
      newSelected.add(episodeNumber)
    }
    setSelectedEpisodes(newSelected)
  }

  const handleDownload = () => {
    if (selectedEpisodes.size > 0) {
      onDownload(Array.from(selectedEpisodes), quality)
      setSelectedEpisodes(new Set())
      onOpenChange(false)
    }
  }

  const handleCancel = () => {
    setSelectedEpisodes(new Set())
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-border max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Download</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Quality Selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Quality</label>
            <Select value={quality} onValueChange={setQuality}>
              <SelectTrigger className="bg-input border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="1080p">1080p</SelectItem>
                <SelectItem value="720p">720p</SelectItem>
                <SelectItem value="480p">480p</SelectItem>
                <SelectItem value="360p">360p</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Episodes Section */}
          <div className="space-y-3">
            <h3 className="font-semibold">Episodes</h3>
            <div className="grid grid-cols-3 gap-3">
              {episodes.slice(0, 9).map((episode) => (
                <div
                  key={episode.number}
                  className="relative cursor-pointer group"
                  onClick={() => handleEpisodeToggle(episode.number)}
                >
                  <div className="relative h-24 rounded-lg overflow-hidden border-2 border-transparent group-hover:border-primary transition-colors">
                    <Image
                      src={episode.image || "/placeholder.svg?height=96&width=144&query=anime episode"}
                      alt={`Episode ${episode.number}`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Checkbox checked={selectedEpisodes.has(episode.number)} onChange={() => {}} className="h-6 w-6" />
                  </div>
                  <p className="text-xs text-center mt-1 font-medium">EP {episode.number}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="gap-3 sm:gap-3">
          <Button variant="outline" onClick={handleCancel} className="flex-1 bg-transparent">
            Cancel
          </Button>
          <Button
            onClick={handleDownload}
            disabled={selectedEpisodes.size === 0}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Download
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
