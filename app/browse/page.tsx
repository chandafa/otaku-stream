"use client"

import { useState, useEffect, useMemo } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { BrowseFilters } from "@/components/browse/browse-filters"
import { AnimeGrid } from "@/components/browse/anime-grid"
import { fetchAllAnime, fetchAnimeByGenre, convertToAnime } from "@/lib/api-service"

export default function BrowsePage() {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<"rating" | "episodes" | "year">("rating")
  const [searchQuery, setSearchQuery] = useState("")
  const [allAnime, setAllAnime] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadAnime() {
      try {
        let data
        if (selectedGenre) {
          data = await fetchAnimeByGenre(selectedGenre.toLowerCase(), 1)
        } else {
          data = await fetchAllAnime(100)
        }

        if (data && data.length > 0) {
          const converted = data.map(convertToAnime)
          setAllAnime(converted)
        }
      } catch (error) {
        console.error("[v0] Error loading anime:", error)
      } finally {
        setLoading(false)
      }
    }

    loadAnime()
  }, [selectedGenre])

  // Filter and sort anime
  const filteredAnime = useMemo(() => {
    let result = allAnime

    // Filter by search query
    if (searchQuery) {
      result = result.filter((anime) => anime.title.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    // Filter by status
    if (selectedStatus) {
      result = result.filter((anime) => anime.status === selectedStatus)
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating
        case "episodes":
          return b.episodes - a.episodes
        case "year":
          return b.year - a.year
        default:
          return 0
      }
    })

    return result
  }, [selectedGenre, selectedStatus, sortBy, searchQuery, allAnime])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">
              <span className="anime-text-gradient">Browse Anime</span>
            </h1>
            <p className="text-muted-foreground">
              Discover {loading ? "..." : filteredAnime.length} anime series across all genres and categories.
            </p>
          </div>

          {/* Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <BrowseFilters
                selectedGenre={selectedGenre}
                selectedStatus={selectedStatus}
                sortBy={sortBy}
                searchQuery={searchQuery}
                onGenreChange={setSelectedGenre}
                onStatusChange={setSelectedStatus}
                onSortChange={setSortBy}
                onSearchChange={setSearchQuery}
              />
            </div>

            {/* Anime Grid */}
            <div className="lg:col-span-3">
              <AnimeGrid anime={filteredAnime} loading={loading} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
