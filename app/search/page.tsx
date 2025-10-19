"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Search, Sliders } from "lucide-react"
import { MobileNav } from "@/components/layout/mobile-nav"
import { searchAnime, convertToAnime } from "@/lib/api-service"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""
  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [topSearches] = useState([
    { title: "Attack on Titan Final Season Part 2", image: "/placeholder.svg?key=aot" },
    { title: "Demon Slayer: Entertainment Distri Arc", image: "/placeholder.svg?key=ds" },
    { title: "Kaguya-sama: Love is War Season 3", image: "/placeholder.svg?key=ks" },
    { title: "Spy x Family", image: "/placeholder.svg?key=sf" },
  ])

  useEffect(() => {
    async function performSearch() {
      if (query.trim()) {
        setLoading(true)
        try {
          const data = await searchAnime(query)
          if (data && data.length > 0) {
            const converted = data.map(convertToAnime)
            setResults(converted)
          } else {
            setResults([])
          }
        } catch (error) {
          console.error("[v0] Error searching anime:", error)
          setResults([])
        } finally {
          setLoading(false)
        }
      } else {
        setResults([])
      }
    }

    performSearch()
  }, [query])

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="px-4 py-4 space-y-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search anime..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <Sliders className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        {query.trim() === "" ? (
          // Top Searches
          <div>
            <h2 className="text-lg font-bold mb-4">Top Searches</h2>
            <div className="space-y-3">
              {topSearches.map((search, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(search.title)}
                  className="w-full flex gap-4 group cursor-pointer hover:opacity-80 transition-opacity"
                >
                  {/* Poster */}
                  <div className="relative w-20 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image src={search.image || "/placeholder.svg"} alt={search.title} fill className="object-cover" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 text-left py-1">
                    <h3 className="font-semibold text-base group-hover:text-primary transition-colors line-clamp-2">
                      {search.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : loading ? (
          // Loading State
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-video bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : results.length > 0 ? (
          // Results
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.map((anime) => (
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
                  <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold">
                    {anime.rating.toFixed(1)}
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-sm font-semibold line-clamp-2">{anime.title}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          // Not Found State
          <div className="flex flex-col items-center justify-center py-20 text-center">
            {/* Illustration */}
            <div className="mb-8 w-48 h-48 relative">
              <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Mountain illustration */}
                <path
                  d="M 40 120 L 100 60 L 160 120"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-muted-foreground"
                />
                <circle cx="100" cy="80" r="8" fill="currentColor" className="text-primary" />
                <path
                  d="M 60 140 Q 80 130 100 140 Q 120 130 140 140"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-muted-foreground"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-primary mb-4">Not Found</h2>
            <p className="text-muted-foreground max-w-sm">
              Sorry, the keyword you entered could not be found. Try to check again or search with other keywords.
            </p>
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  )
}
