"use client"

import { Navbar } from "@/components/layout/navbar"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Footer } from "@/components/layout/footer"
import { MyListHeader } from "@/components/my-list/my-list-header"
import { AnimeGrid } from "@/components/my-list/anime-grid"
import { EmptyState } from "@/components/my-list/empty-state"
import { useAuth } from "@/lib/auth-context"
import { animeData } from "@/lib/anime-data"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function MyListPage() {
  const { user, removeBookmark } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push("/login")
    } else {
      setIsLoading(false)
    }
  }, [user, router])

  if (isLoading) {
    return null
  }

  const bookmarkedAnime = animeData.filter((a) => user?.bookmarks.includes(a.id)) || []

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Header */}
        <MyListHeader />

        {/* Content */}
        {bookmarkedAnime.length === 0 ? (
          <EmptyState />
        ) : (
          <div>
            <p className="text-muted-foreground mb-6">{bookmarkedAnime.length} anime in your list</p>
            <AnimeGrid anime={bookmarkedAnime} onRemove={removeBookmark} />
          </div>
        )}
      </main>

      <Footer />
      <MobileNav />
    </div>
  )
}
