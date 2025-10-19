"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Star, Play } from "lucide-react"
import { fetchOngoingAnime, convertToAnime } from "@/lib/api-service"

export function TrendingSection() {
  const [trendingAnime, setTrendingAnime] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadTrendingAnime() {
      try {
        const data = await fetchOngoingAnime(1)
        if (data && data.length > 0) {
          const converted = data.slice(0, 6).map(convertToAnime)
          setTrendingAnime(converted)
        }
      } catch (error) {
        console.error("[v0] Error loading trending anime:", error)
      } finally {
        setLoading(false)
      }
    }

    loadTrendingAnime()
  }, [])

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="anime-text-gradient">Trending Now</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl">Discover the most popular anime series this season.</p>
        </div>

        {/* Anime Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? // Loading skeleton
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="anime-card">
                  <div className="relative h-64 overflow-hidden rounded-lg mb-4 bg-muted animate-pulse" />
                  <div className="space-y-2">
                    <div className="h-6 bg-muted rounded animate-pulse" />
                    <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
                  </div>
                </div>
              ))
            : trendingAnime.length > 0
              ? trendingAnime.map((anime) => (
                  <Link key={anime.id} href={`/anime/${anime.id}`}>
                    <div className="anime-card group">
                      {/* Image Container */}
                      <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                        <Image
                          src={anime.image || "/placeholder.svg"}
                          alt={anime.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            size="icon"
                            className="rounded-full bg-primary hover:bg-primary/90 shadow-lg"
                            style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
                          >
                            <Play className="h-6 w-6" />
                          </Button>
                        </div>

                        {/* Rating Badge */}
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

                        {/* Meta */}
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-xs text-muted-foreground">{anime.episodes} Episodes</span>
                          <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                            {anime.status === "ongoing" ? "Ongoing" : "Completed"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              : null}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link href="/browse">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 shadow-lg"
              style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
            >
              View All Anime
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
