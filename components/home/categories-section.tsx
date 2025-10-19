"use client"

import { useEffect, useState } from "react"
import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { fetchGenres } from "@/lib/api-service"

export function CategoriesSection() {
  const [categories, setCategories] = useState<Array<{ name: string; count: number }>>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadGenres() {
      try {
        const genres = await fetchGenres()
        if (genres && genres.length > 0) {
          const categoryList = genres.slice(0, 8).map((genre) => ({
            name: genre.charAt(0).toUpperCase() + genre.slice(1),
            count: Math.floor(Math.random() * 200) + 50, // Placeholder count
          }))
          setCategories(categoryList)
        }
      } catch (error) {
        console.error("[v0] Error loading genres:", error)
        // Fallback to default categories
        setCategories([
          { name: "Action", count: 234 },
          { name: "Romance", count: 156 },
          { name: "Comedy", count: 189 },
          { name: "Drama", count: 201 },
          { name: "Sci-Fi", count: 98 },
          { name: "Fantasy", count: 167 },
          { name: "Horror", count: 87 },
          { name: "Slice of Life", count: 143 },
        ])
      } finally {
        setLoading(false)
      }
    }

    loadGenres()
  }, [])

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="anime-text-gradient">Browse by Category</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Explore thousands of anime across different genres and find your next favorite series.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? // Loading skeleton
              Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />
              ))
            : categories.length > 0
              ? categories.map((category) => (
                  <Link key={category.name} href={`/browse?genre=${category.name.toLowerCase()}`}>
                    <div
                      className="group relative overflow-hidden rounded-lg bg-card border border-border p-6 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-lg"
                      style={
                        {
                          "--hover-shadow": "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)",
                        } as React.CSSProperties
                      }
                      onMouseEnter={(e) => {
                        ;(e.currentTarget as HTMLElement).style.boxShadow =
                          "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)"
                      }}
                      onMouseLeave={(e) => {
                        ;(e.currentTarget as HTMLElement).style.boxShadow = ""
                      }}
                    >
                      {/* Background Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                      {/* Content */}
                      <div className="relative z-10">
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">{category.count} titles</p>
                        <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-sm font-medium">Explore</span>
                          <ChevronRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              : null}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link href="/browse">
            <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 bg-transparent">
              View All Categories
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
