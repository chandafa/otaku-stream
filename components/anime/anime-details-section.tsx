"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Play, Download } from "lucide-react"
import { RatingModal } from "./rating-modal"
import { DownloadModal } from "./download-modal"
import { DownloadProgressModal } from "./download-progress-modal"

interface AnimeDetailsSectionProps {
  anime: {
    id: string
    title: string
    image: string
    rating: number
    year: number
    status: string
    genres: string[]
    synopsis: string
    episodes: number
  }
}

export function AnimeDetailsSection({ anime }: AnimeDetailsSectionProps) {
  const [ratingModalOpen, setRatingModalOpen] = useState(false)
  const [downloadModalOpen, setDownloadModalOpen] = useState(false)
  const [downloadProgressOpen, setDownloadProgressOpen] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState(47)

  // Mock rating distribution
  const ratingDistribution = {
    5: 35000,
    4: 20000,
    3: 8000,
    2: 4000,
    1: 2575,
  }

  const mockEpisodes = Array.from({ length: 12 }, (_, i) => ({
    number: i + 1,
    title: `Episode ${i + 1}`,
    image: `/placeholder.svg?height=96&width=144&query=anime episode ${i + 1}`,
  }))

  const handleRatingSubmit = (rating: number) => {
    console.log("Rating submitted:", rating)
  }

  const handleDownload = (selectedEpisodes: number[], quality: string) => {
    console.log("Download started:", selectedEpisodes, quality)
    setDownloadProgressOpen(true)
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 500)
  }

  return (
    <>
      <section className="relative py-12 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Poster */}
            <div className="md:col-span-1">
              <div
                className="relative h-96 rounded-lg overflow-hidden shadow-lg"
                style={{
                  boxShadow: "0 0 20px rgba(34, 197, 94, 0.5), 0 0 40px rgba(34, 197, 94, 0.3)",
                }}
              >
                <Image src={anime.image || "/placeholder.svg"} alt={anime.title} fill className="object-cover" />
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-2 space-y-6">
              {/* Title and Rating */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{anime.title}</h1>
                <div className="flex flex-wrap gap-3 items-center">
                  <div className="flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full">
                    <span className="text-2xl font-bold text-primary">{anime.rating.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">/10</span>
                  </div>
                  <span className="text-sm px-3 py-2 rounded-full bg-muted text-muted-foreground">{anime.year}</span>
                  <span className="text-sm px-3 py-2 rounded-full bg-muted text-muted-foreground">18+</span>
                  <span className="text-sm px-3 py-2 rounded-full bg-muted text-muted-foreground">Japan</span>
                  <span className="text-sm px-3 py-2 rounded-full bg-muted text-muted-foreground">Subtitle</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 flex-wrap">
                <Button
                  size="lg"
                  className="gap-2 bg-primary hover:bg-primary/90 flex-1 min-w-[150px]"
                  style={{
                    boxShadow: "0 0 20px rgba(34, 197, 94, 0.5), 0 0 40px rgba(34, 197, 94, 0.3)",
                  }}
                >
                  <Play className="h-5 w-5" />
                  Play
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-primary/50 hover:bg-primary/10 flex-1 min-w-[150px] bg-transparent"
                  onClick={() => setDownloadModalOpen(true)}
                >
                  <Download className="h-5 w-5" />
                  Download
                </Button>
              </div>

              {/* Synopsis */}
              <div>
                <h2 className="text-lg font-semibold mb-3">Synopsis</h2>
                <p className="text-muted-foreground leading-relaxed line-clamp-3">{anime.synopsis}</p>
              </div>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Genre</p>
                  <p className="font-semibold">{anime.genres.join(", ")}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Episodes</p>
                  <p className="font-semibold">{anime.episodes}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <p className="font-semibold capitalize">{anime.status}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <RatingModal
        open={ratingModalOpen}
        onOpenChange={setRatingModalOpen}
        currentRating={anime.rating}
        totalRatings={69575}
        ratingDistribution={ratingDistribution}
        onSubmitRating={handleRatingSubmit}
      />

      <DownloadModal
        open={downloadModalOpen}
        onOpenChange={setDownloadModalOpen}
        episodes={mockEpisodes}
        onDownload={handleDownload}
      />

      <DownloadProgressModal
        open={downloadProgressOpen}
        onOpenChange={setDownloadProgressOpen}
        episodeNumber={1}
        progress={downloadProgress}
        totalSize="239.5 MB"
        downloadedSize="122.8 MB"
        onHide={() => setDownloadProgressOpen(false)}
      />
    </>
  )
}
