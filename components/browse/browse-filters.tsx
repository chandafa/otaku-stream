"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { fetchGenres } from "@/lib/api-service"

const statuses = ["ongoing", "completed"]

interface BrowseFiltersProps {
  selectedGenre: string | null
  selectedStatus: string | null
  sortBy: "rating" | "episodes" | "year"
  searchQuery: string
  onGenreChange: (genre: string | null) => void
  onStatusChange: (status: string | null) => void
  onSortChange: (sort: "rating" | "episodes" | "year") => void
  onSearchChange: (query: string) => void
}

export function BrowseFilters({
  selectedGenre,
  selectedStatus,
  sortBy,
  searchQuery,
  onGenreChange,
  onStatusChange,
  onSortChange,
  onSearchChange,
}: BrowseFiltersProps) {
  const [genres, setGenres] = useState<string[]>([])
  const [loadingGenres, setLoadingGenres] = useState(true)

  useEffect(() => {
    async function loadGenres() {
      try {
        const data = await fetchGenres()
        if (data && data.length > 0) {
          setGenres(data.slice(0, 12).map((g) => g.charAt(0).toUpperCase() + g.slice(1)))
        }
      } catch (error) {
        console.error("[v0] Error loading genres:", error)
        // Fallback to default genres
        setGenres(["Action", "Romance", "Comedy", "Drama", "Sci-Fi", "Fantasy", "Horror", "Slice of Life"])
      } finally {
        setLoadingGenres(false)
      }
    }

    loadGenres()
  }, [])

  return (
    <div className="space-y-6 sticky top-24">
      {/* Search */}
      <div>
        <label className="text-sm font-semibold mb-3 block">Search</label>
        <Input
          placeholder="Search anime..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-card border-border"
        />
      </div>

      {/* Sort */}
      <div>
        <label className="text-sm font-semibold mb-3 block">Sort By</label>
        <div className="space-y-2">
          {(["rating", "episodes", "year"] as const).map((sort) => (
            <button
              key={sort}
              onClick={() => onSortChange(sort)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                sortBy === sort
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border hover:border-primary/50"
              }`}
            >
              <span className="capitalize">
                {sort === "rating" ? "Top Rated" : sort === "episodes" ? "Most Episodes" : "Newest"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Status Filter */}
      <div>
        <label className="text-sm font-semibold mb-3 block">Status</label>
        <div className="space-y-2">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => onStatusChange(selectedStatus === status ? null : status)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all capitalize ${
                selectedStatus === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border hover:border-primary/50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Genre Filter */}
      <div>
        <label className="text-sm font-semibold mb-3 block">Genres</label>
        <div className="space-y-2">
          {loadingGenres
            ? Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-10 bg-muted rounded animate-pulse" />)
            : genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => onGenreChange(selectedGenre === genre ? null : genre)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                    selectedGenre === genre
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border hover:border-primary/50"
                  }`}
                >
                  {genre}
                </button>
              ))}
        </div>
      </div>

      {/* Clear Filters */}
      {(selectedGenre || selectedStatus || searchQuery) && (
        <Button
          variant="outline"
          className="w-full border-primary/50 hover:bg-primary/10 bg-transparent gap-2"
          onClick={() => {
            onGenreChange(null)
            onStatusChange(null)
            onSearchChange("")
          }}
        >
          <X className="h-4 w-4" />
          Clear Filters
        </Button>
      )}
    </div>
  )
}
