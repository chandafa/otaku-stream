"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { fetchLatestAnime, convertToAnime } from "@/lib/api-service"

export function NewEpisodesSection() {
  const [newEpisodes, setNewEpisodes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadNewEpisodes() {
      try {
        const data = await fetchLatestAnime()
        if (data && data.length > 0) {
          const converted = data.slice(0, 6).map(convertToAnime)
          setNewEpisodes(converted)
        }
      } catch (error) {
        console.error("[v0] Error loading new episodes:", error)
      } finally {
        setLoading(false)
      }
    }

    loadNewEpisodes()
  }, [])

  return (
    <section className="py-12 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">New Episode Releases</h2>
          <Link href="/releases" className="text-primary hover:text-primary/80 text-sm font-medium">
            See all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 overflow-x-auto pb-4">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="aspect-video bg-muted rounded-lg animate-pulse" />
              ))
            : newEpisodes.slice(0, 3).map((anime) => (
                <Link key={anime.id} href={`/anime/${anime.slug}`}>
                  <div className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer">
                    <Image
                      src={anime.image || "/placeholder.svg"}
                      alt={anime.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

                    {/* Rating Badge */}
                    <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold">
                      {anime.rating.toFixed(1)}
                    </div>

                    {/* Episode Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-xs text-muted-foreground">Episode {anime.episodes}</p>
                      <p className="text-sm font-semibold line-clamp-2">{anime.title}</p>
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  )
}
