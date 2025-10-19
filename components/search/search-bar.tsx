"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"
import { useRouter } from "next/navigation"

interface SearchBarProps {
  initialQuery?: string
  onSearch?: (query: string) => void
}

export function SearchBar({ initialQuery = "", onSearch }: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery)
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
      onSearch?.(query)
    }
  }

  const handleClear = () => {
    setQuery("")
    onSearch?.("")
  }

  return (
    <form onSubmit={handleSearch} className="space-y-4">
      <div className="relative">
        <div className="relative flex items-center">
          <Input
            type="text"
            placeholder="Search anime by title, genre, or description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-card border-border pl-12 pr-12 py-6 text-lg"
          />
          <Search className="absolute left-4 h-5 w-5 text-muted-foreground pointer-events-none" />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-4 p-1 hover:bg-muted rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-4">
        <Button
          type="submit"
          size="lg"
          className="bg-primary hover:bg-primary/90 gap-2 shadow-lg"
          style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
        >
          <Search className="h-5 w-5" />
          Search
        </Button>
      </div>
    </form>
  )
}
