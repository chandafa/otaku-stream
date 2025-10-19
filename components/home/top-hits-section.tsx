"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Plus, Check } from "lucide-react"
import { fetchTopAnime, convertToAnime } from "@/lib/api-service"
import { cn } from "@/lib/utils"

export function TopHitsSection() {
  const [topAnime, setTopAnime] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [myList, setMyList] = useState<string[]>([])

  useEffect(() => {
    async function loadTopAnime() {
      try {
        const data = await fetchTopAnime()
        if (data && data.length > 0) {
          const converted = data.slice(0, 10).map(convertToAnime)
          setTopAnime(converted)
        }
      } catch (error) {
        console.error("[v0] Error loading top anime:", error)
      } finally {
        setLoading(false)
      }
    }

    loadTopAnime()
  }, [])

  const toggleMyList = (animeId: string) => {
    setMyList((prev) => (prev.includes(animeId) ? prev.filter((id) => id !== animeId) : [...prev, animeId]))
  }

  return (
    <section className="py-12 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Top Hits Anime</h2>
          <Link href="/top-hits" className="text-primary hover:text-primary/80 text-sm font-medium">
            See all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 overflow-x-auto pb-4">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-4 animate-pulse">
                  <div className="w-full aspect-video bg-muted rounded-lg" />
                  <div className="h-6 bg-muted rounded w-3/4" />
                </div>
              ))
            : topAnime.slice(0, 3).map((anime, index) => (
                <Link key={anime.id} href={`/anime/${anime.slug}`}>
                  <div className="flex flex-col gap-4 group cursor-pointer">
                    {/* Poster with Ranking */}
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden">
                      <Image
                        src={anime.image || "/placeholder.svg"}
                        alt={anime.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                      />
                      <div className="absolute bottom-4 left-4 bg-primary text-primary-foreground w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold">
                        {index + 1}
                      </div>
                      {/* Rating Badge */}
                      <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                        {anime.rating.toFixed(1)}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col gap-3">
                      <div>
                        <h3 className="font-semibold text-base group-hover:text-primary transition-colors line-clamp-2">
                          {anime.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {anime.year} | {anime.country}
                        </p>
                      </div>

                      {/* My List Button */}
                      <Button
                        size="sm"
                        variant={myList.includes(anime.id) ? "default" : "outline"}
                        className={cn(
                          "w-full gap-2",
                          myList.includes(anime.id)
                            ? "bg-primary hover:bg-primary/90"
                            : "border-primary text-primary hover:bg-primary/10",
                        )}
                        onClick={(e) => {
                          e.preventDefault()
                          toggleMyList(anime.id)
                        }}
                      >
                        {myList.includes(anime.id) ? (
                          <>
                            <Check className="h-4 w-4" />
                            My List
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" />
                            My List
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  )
}
