"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Star, Play } from "lucide-react"
import type { Anime } from "@/lib/anime-data"

interface SearchResultsProps {
  query: string
  results: Anime[]
  loading?: boolean
}

export function SearchResults({ query, results, loading = false }: SearchResultsProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          {query ? (
            <>
              Search Results for <span className="anime-text-gradient">"{query}"</span>
            </>
          ) : (
            <span className="anime-text-gradient">Search Anime</span>
          )}
        </h1>
        <p className="text-muted-foreground">{loading ? "Searching..." : `Found ${results.length} anime`}</p>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="anime-card">
              <div className="relative h-64 overflow-hidden rounded-lg mb-4 bg-muted animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded animate-pulse" />
                <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
              </div>
            </div>
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-2">{query ? "No results found" : "Start searching"}</h3>
            <p className="text-muted-foreground">
              {query ? "Try searching with different keywords." : "Enter an anime title to search."}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((anime) => (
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

                  {/* Genres */}
                  <div className="flex gap-2 flex-wrap pt-2">
                    {anime.genre.slice(0, 2).map((g) => (
                      <span key={g} className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                        {g}
                      </span>
                    ))}
                  </div>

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
          ))}
        </div>
      )}
    </div>
  )
}
