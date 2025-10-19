"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Play, Plus } from "lucide-react"
import Image from "next/image"
import { fetchHomeAnime, convertToAnime } from "@/lib/api-service"

export function HeroSection() {
  const [featuredAnime, setFeaturedAnime] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isInMyList, setIsInMyList] = useState(false)

  useEffect(() => {
    async function loadFeaturedAnime() {
      try {
        const data = await fetchHomeAnime()
        if (data && data.length > 0) {
          const converted = convertToAnime(data[0])
          setFeaturedAnime(converted)
        }
      } catch (error) {
        console.error("[v0] Error loading featured anime:", error)
      } finally {
        setLoading(false)
      }
    }

    loadFeaturedAnime()
  }, [])

  if (loading) {
    return (
      <section className="relative w-full overflow-hidden bg-background">
        <div className="relative h-96 md:h-screen w-full bg-muted animate-pulse" />
      </section>
    )
  }

  const anime = featuredAnime || {
    title: "Demon Slayer: Kimetsu",
    synopsis: "Humanity fights for survival against giant humanoid creatures called Titans.",
    rating: 9.0,
    episodes: 139,
    year: 2013,
    genre: ["Action", "Shounen", "Martial Arts", "Adventure"],
    image: "/anime-poster.jpg",
  }

  return (
    <section className="relative w-full overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="relative h-96 md:h-screen w-full">
        <Image src={anime.image || "/anime-poster.jpg"} alt={anime.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-4 md:space-y-6">
            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">{anime.title}</h1>

            {/* Genres */}
            <div className="flex gap-2 flex-wrap">
              {anime.genre.slice(0, 4).map((genre: string) => (
                <span key={genre} className="text-xs md:text-sm text-muted-foreground">
                  {genre}
                </span>
              ))}
            </div>

            <div className="flex gap-3 pt-4 flex-wrap">
              <Button
                size="lg"
                className="gap-2 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-6"
              >
                <Play className="h-5 w-5 fill-current" />
                Play
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary/50 hover:bg-primary/10 bg-transparent text-white font-semibold rounded-full px-6"
                onClick={() => setIsInMyList(!isInMyList)}
              >
                <Plus className="h-5 w-5" />
                My List
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Accent */}
      <div className="absolute bottom-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" />
    </section>
  )
}
