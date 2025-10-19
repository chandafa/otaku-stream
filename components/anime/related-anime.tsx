"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Star, Play } from "lucide-react"
import { fetchAllAnime, convertToAnime } from "@/lib/api-service"

interface RelatedAnimeProps {
  currentAnimeId: string
}

export function RelatedAnime({ currentAnimeId }: RelatedAnimeProps) {
  const [relatedAnime, setRelatedAnime] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadRelatedAnime() {
      try {
        const data = await fetchAllAnime(50)
        if (data && data.length > 0) {
          const converted = data
            .filter((a: any) => a.slug !== currentAnimeId)
            .slice(0, 6)
            .map(convertToAnime)
          setRelatedAnime(converted)
        }
      } catch (error) {
        console.error("[v0] Error loading related anime:", error)
      } finally {
        setLoading(false)
      }
    }

    loadRelatedAnime()
  }, [currentAnimeId])

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/20 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="anime-text-gradient">You Might Also Like</span>
          </h2>
          <p className="text-muted-foreground">Discover similar anime series.</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="anime-card">
                  <div className="relative h-64 overflow-hidden rounded-lg mb-4 bg-muted animate-pulse" />
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded animate-pulse" />
                    <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
                  </div>
                </div>
              ))
            : relatedAnime.map((anime) => (
                <Link key={anime.id} href={`/anime/${anime.id}`}>
                  <div className="anime-card group">
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                      <Image
                        src={anime.image || "/placeholder.svg"}
                        alt={anime.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          size="icon"
                          className="rounded-full bg-primary hover:bg-primary/90 shadow-lg"
                          style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
                        >
                          <Play className="h-6 w-6" />
                        </Button>
                      </div>
                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-background/80 backdrop-blur px-3 py-1 rounded-full">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span className="text-sm font-semibold">{anime.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                        {anime.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{anime.synopsis}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-muted-foreground">{anime.episodes} Episodes</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                          {anime.status === "ongoing" ? "Ongoing" : "Completed"}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  )
}
