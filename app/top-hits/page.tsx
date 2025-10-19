"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Plus, Check, ArrowLeft, Search } from "lucide-react"
import { MobileNav } from "@/components/layout/mobile-nav"
import { fetchTopAnime, convertToAnime } from "@/lib/api-service"

export default function TopHitsPage() {
  const [topAnime, setTopAnime] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [myList, setMyList] = useState<string[]>([])

  useEffect(() => {
    async function loadTopAnime() {
      try {
        const data = await fetchTopAnime()
        if (data && data.length > 0) {
          const converted = data.map(convertToAnime)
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
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Top Hits Anime</h1>
          </div>
          <Button variant="ghost" size="icon" className="h-10 w-10">
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="space-y-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex gap-4 animate-pulse">
                  <div className="w-24 h-32 bg-muted rounded-lg flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-6 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                  </div>
                </div>
              ))
            : topAnime.map((anime) => (
                <Link key={anime.id} href={`/anime/${anime.slug}`}>
                  <div className="flex gap-4 group cursor-pointer">
                    {/* Poster */}
                    <div className="relative w-24 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                      <Image
                        src={anime.image || "/placeholder.svg"}
                        alt={anime.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                      />
                      {/* Rating Badge */}
                      <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold">
                        {anime.rating.toFixed(1)}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-semibold text-base group-hover:text-primary transition-colors line-clamp-2">
                          {anime.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {anime.year} | {anime.country}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{anime.genre.join(", ")}</p>
                      </div>

                      {/* My List Button */}
                      <Button
                        size="sm"
                        variant={myList.includes(anime.id) ? "default" : "outline"}
                        className={`w-fit gap-2 ${
                          myList.includes(anime.id)
                            ? "bg-primary hover:bg-primary/90"
                            : "border-primary text-primary hover:bg-primary/10"
                        }`}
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
      </main>

      <MobileNav />
    </div>
  )
}
