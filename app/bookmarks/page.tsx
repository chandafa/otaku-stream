"use client"

import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { animeData } from "@/lib/anime-data"
import Link from "next/link"
import Image from "next/image"
import { Star, Play, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function BookmarksPage() {
  const { user, removeBookmark } = useAuth()
  const router = useRouter()

  if (!user) {
    router.push("/login")
    return null
  }

  const bookmarkedAnime = animeData.filter((a) => user.bookmarks.includes(a.id))

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">
              <span className="anime-text-gradient">My Bookmarks</span>
            </h1>
            <p className="text-muted-foreground">{bookmarkedAnime.length} anime saved to your collection</p>
          </div>

          {/* Bookmarks Grid */}
          {bookmarkedAnime.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-center">
                <h3 className="text-2xl font-semibold mb-2">No bookmarks yet</h3>
                <p className="text-muted-foreground mb-6">Start bookmarking anime to save them for later</p>
                <Link href="/browse">
                  <Button
                    className="bg-primary hover:bg-primary/90 shadow-lg"
                    style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
                  >
                    Browse Anime
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarkedAnime.map((anime) => (
                <div key={anime.id} className="anime-card group">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                    <Image
                      src={anime.image || "/placeholder.svg"}
                      alt={anime.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-2">
                      <Link href={`/watch/${anime.id}/1`}>
                        <Button
                          size="icon"
                          className="rounded-full bg-primary hover:bg-primary/90 shadow-lg"
                          style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
                        >
                          <Play className="h-6 w-6" />
                        </Button>
                      </Link>
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-full border-destructive/50 hover:bg-destructive/10 bg-transparent"
                        onClick={() => removeBookmark(anime.id)}
                      >
                        <Trash2 className="h-6 w-6 text-destructive" />
                      </Button>
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-background/80 backdrop-blur px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-semibold">{anime.rating}</span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                      {anime.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{anime.synopsis}</p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-muted-foreground">{anime.episodes} Episodes</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                        {anime.status === "ongoing" ? "Ongoing" : "Completed"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
