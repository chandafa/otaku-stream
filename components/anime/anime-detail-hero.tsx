"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Play, Bookmark, Share2, BookmarkCheck } from "lucide-react"
import type { Anime } from "@/lib/anime-data"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

interface AnimeDetailHeroProps {
  anime: Anime
}

export function AnimeDetailHero({ anime }: AnimeDetailHeroProps) {
  const { user, addBookmark, removeBookmark, isBookmarked } = useAuth()
  const bookmarked = isBookmarked(anime.id)

  const handleBookmarkToggle = () => {
    if (bookmarked) {
      removeBookmark(anime.id)
    } else {
      addBookmark(anime.id)
    }
  }

  return (
    <section className="relative py-12 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Poster */}
          <div className="md:col-span-1">
            <div
              className="relative h-96 rounded-lg overflow-hidden shadow-lg"
              style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
            >
              <Image src={anime.image || "/placeholder.svg"} alt={anime.title} fill className="object-cover" />
            </div>
          </div>

          {/* Info */}
          <div className="md:col-span-2 space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{anime.title}</h1>
              <div className="flex gap-4 items-center">
                <div className="flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full">
                  <span className="text-2xl font-bold text-primary">{anime.rating}</span>
                  <span className="text-sm text-muted-foreground">/10</span>
                </div>
                <span className="text-sm px-3 py-2 rounded-full bg-muted text-muted-foreground capitalize">
                  {anime.status}
                </span>
              </div>
            </div>

            {/* Synopsis */}
            <div>
              <h2 className="text-lg font-semibold mb-3">Synopsis</h2>
              <p className="text-muted-foreground leading-relaxed">{anime.synopsis}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">{anime.episodes}</p>
                <p className="text-sm text-muted-foreground">Episodes</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">{anime.year}</p>
                <p className="text-sm text-muted-foreground">Year</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary">{anime.genre.length}</p>
                <p className="text-sm text-muted-foreground">Genres</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Link href={`/watch/${anime.id}/1`}>
                <Button
                  size="lg"
                  className="gap-2 bg-primary hover:bg-primary/90 shadow-lg"
                  style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
                >
                  <Play className="h-5 w-5" />
                  Watch Now
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary/50 hover:bg-primary/10 bg-transparent"
                onClick={handleBookmarkToggle}
              >
                {bookmarked ? (
                  <>
                    <BookmarkCheck className="h-5 w-5" />
                    Bookmarked
                  </>
                ) : (
                  <>
                    <Bookmark className="h-5 w-5" />
                    Bookmark
                  </>
                )}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary/50 hover:bg-primary/10 bg-transparent"
              >
                <Share2 className="h-5 w-5" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
