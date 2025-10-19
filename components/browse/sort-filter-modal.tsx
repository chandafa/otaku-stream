"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

interface SortFilterModalProps {
  isOpen: boolean
  onClose: () => void
  onApply: (filters: FilterState) => void
}

export interface FilterState {
  sort: "popularity" | "latest"
  category: "episode" | "movie" | "all"
  region: string[]
  genres: string[]
  year: string[]
}

export function SortFilterModal({ isOpen, onClose, onApply }: SortFilterModalProps) {
  const [filters, setFilters] = useState<FilterState>({
    sort: "popularity",
    category: "all",
    region: [],
    genres: [],
    year: [],
  })

  const handleApply = () => {
    onApply(filters)
    onClose()
  }

  const handleReset = () => {
    setFilters({
      sort: "popularity",
      category: "all",
      region: [],
      genres: [],
      year: [],
    })
  }

  const toggleRegion = (region: string) => {
    setFilters((prev) => ({
      ...prev,
      region: prev.region.includes(region) ? prev.region.filter((r) => r !== region) : [...prev.region, region],
    }))
  }

  const toggleGenre = (genre: string) => {
    setFilters((prev) => ({
      ...prev,
      genres: prev.genres.includes(genre) ? prev.genres.filter((g) => g !== genre) : [...prev.genres, genre],
    }))
  }

  const toggleYear = (year: string) => {
    setFilters((prev) => ({
      ...prev,
      year: prev.year.includes(year) ? prev.year.filter((y) => y !== year) : [...prev.year, year],
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden">
      <div className="fixed inset-x-0 bottom-0 z-50 bg-background rounded-t-2xl border-t border-border max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={onClose} className="h-10 w-10">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h2 className="text-lg font-bold">Sort & Filter</h2>
          <div className="w-10" />
        </div>

        {/* Content */}
        <div className="px-4 py-6 space-y-8">
          {/* Sort */}
          <div>
            <h3 className="text-lg font-bold mb-4">Sort</h3>
            <div className="flex gap-3">
              <Button
                variant={filters.sort === "popularity" ? "default" : "outline"}
                className={cn(
                  "flex-1 rounded-full",
                  filters.sort === "popularity"
                    ? "bg-primary hover:bg-primary/90"
                    : "border-primary text-primary hover:bg-primary/10",
                )}
                onClick={() => setFilters((prev) => ({ ...prev, sort: "popularity" }))}
              >
                Popularity
              </Button>
              <Button
                variant={filters.sort === "latest" ? "default" : "outline"}
                className={cn(
                  "flex-1 rounded-full",
                  filters.sort === "latest"
                    ? "bg-primary hover:bg-primary/90"
                    : "border-primary text-primary hover:bg-primary/10",
                )}
                onClick={() => setFilters((prev) => ({ ...prev, sort: "latest" }))}
              >
                Latest Release
              </Button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">Categories</h3>
            <div className="flex gap-3">
              {["Episode", "Movie"].map((cat) => (
                <Button
                  key={cat}
                  variant={filters.category === cat.toLowerCase() ? "default" : "outline"}
                  className={cn(
                    "flex-1 rounded-full",
                    filters.category === cat.toLowerCase()
                      ? "bg-primary hover:bg-primary/90"
                      : "border-primary text-primary hover:bg-primary/10",
                  )}
                  onClick={() => setFilters((prev) => ({ ...prev, category: cat.toLowerCase() as any }))}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Region */}
          <div>
            <h3 className="text-lg font-bold mb-4">Region</h3>
            <div className="flex flex-wrap gap-3">
              {["All", "Japan", "Chinese", "Others"].map((region) => (
                <Button
                  key={region}
                  variant={filters.region.includes(region) ? "default" : "outline"}
                  className={cn(
                    "rounded-full",
                    filters.region.includes(region)
                      ? "bg-primary hover:bg-primary/90"
                      : "border-primary text-primary hover:bg-primary/10",
                  )}
                  onClick={() => toggleRegion(region)}
                >
                  {region}
                </Button>
              ))}
            </div>
          </div>

          {/* Genre */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Genre</h3>
              <button className="text-primary text-sm hover:underline">See all</button>
            </div>
            <div className="flex flex-wrap gap-3">
              {["All", "Action", "Slice of Life", "Magic", "Sci-Fi", "Mystery", "Comedy", "Romance", "Drama"].map(
                (genre) => (
                  <Button
                    key={genre}
                    variant={filters.genres.includes(genre) ? "default" : "outline"}
                    className={cn(
                      "rounded-full",
                      filters.genres.includes(genre)
                        ? "bg-primary hover:bg-primary/90"
                        : "border-primary text-primary hover:bg-primary/10",
                    )}
                    onClick={() => toggleGenre(genre)}
                  >
                    {genre}
                  </Button>
                ),
              )}
            </div>
          </div>

          {/* Release Year */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Release Year</h3>
              <button className="text-primary text-sm hover:underline">See all</button>
            </div>
            <div className="flex flex-wrap gap-3">
              {["All", "2022", "2021"].map((year) => (
                <Button
                  key={year}
                  variant={filters.year.includes(year) ? "default" : "outline"}
                  className={cn(
                    "rounded-full",
                    filters.year.includes(year)
                      ? "bg-primary hover:bg-primary/90"
                      : "border-primary text-primary hover:bg-primary/10",
                  )}
                  onClick={() => toggleYear(year)}
                >
                  {year}
                </Button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pb-4">
            <Button
              variant="outline"
              className="flex-1 border-muted-foreground text-muted-foreground hover:bg-muted bg-transparent"
              onClick={handleReset}
            >
              Reset
            </Button>
            <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={handleApply}>
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
