"use client"

import { useState } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Search, Play, Trash2 } from "lucide-react"

// Mock downloaded episodes data
const mockDownloads = [
  {
    id: 1,
    title: "Demon Slayer: Kimetsu no Yaiba Entertainment District Arc",
    episode: "Episode 24",
    size: "246.5 MB",
    image: "/demon-slayer-episode.jpg",
  },
  {
    id: 2,
    title: "Spy x Family",
    episode: "Episode 05",
    size: "190.7 MB",
    image: "/spy-family-episode.jpg",
  },
  {
    id: 3,
    title: "One Piece",
    episode: "Episode 1080",
    size: "208.4 MB",
    image: "/one-piece-episode.jpg",
  },
  {
    id: 4,
    title: "Attack on Titan: Final Season Part 2",
    episode: "Episode 12",
    size: "225.9 MB",
    image: "/attack-on-titan-episode.jpg",
  },
  {
    id: 5,
    title: "Chainsaw Man",
    episode: "Episode 04",
    size: "273.6 MB",
    image: "/chainsaw-man-episode.jpg",
  },
  {
    id: 6,
    title: "Jujutsu Kaisen: Season 2",
    episode: "Episode 18",
    size: "255.2 MB",
    image: "/jujutsu-kaisen-episode.jpg",
  },
]

export default function DownloadsPage() {
  const { data: session, status } = useSession()
  const [downloads, setDownloads] = useState(mockDownloads)
  const [showEmpty, setShowEmpty] = useState(downloads.length === 0)

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
  }

  const handleDelete = (id: number) => {
    setDownloads(downloads.filter((d) => d.id !== id))
    if (downloads.length === 1) {
      setShowEmpty(true)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Download</h1>
          <Button variant="ghost" size="icon">
            <Search className="w-5 h-5" />
          </Button>
        </div>

        {showEmpty ? (
          // Empty State
          <div className="flex flex-col items-center justify-center py-20 md:py-32">
            <div className="mb-8">
              <svg
                className="w-32 h-32 md:w-40 md:h-40 mx-auto"
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Illustration SVG */}
                <circle cx="100" cy="80" r="50" fill="#22C55E" opacity="0.2" />
                <circle cx="100" cy="80" r="45" fill="none" stroke="#22C55E" strokeWidth="2" />
                <circle cx="85" cy="65" r="8" fill="#22C55E" />
                <circle cx="115" cy="65" r="8" fill="#22C55E" />
                <path d="M 90 90 Q 100 100 110 90" stroke="#22C55E" strokeWidth="2" fill="none" />

                {/* Play button */}
                <circle cx="140" cy="130" r="25" fill="#4B5563" />
                <polygon points="135,120 135,140 150,130" fill="#22C55E" />
              </svg>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">Your Download is Empty</h2>
            <p className="text-center text-muted-foreground mb-8">Looks like you haven't downloaded anime at all</p>
            <Link href="/browse">
              <Button className="bg-primary hover:bg-primary/90">Start Downloading</Button>
            </Link>
          </div>
        ) : (
          // Downloads List
          <div className="space-y-4">
            {downloads.map((download) => (
              <div
                key={download.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-card/50 hover:bg-card transition-colors"
              >
                <div className="relative flex-shrink-0">
                  <Avatar className="w-20 h-20 md:w-24 md:h-24">
                    <AvatarImage src={download.image || "/placeholder.svg"} alt={download.title} />
                    <AvatarFallback>{download.title.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <button className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </button>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm md:text-base truncate">{download.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">{download.episode}</p>
                  <p className="text-sm text-primary font-medium mt-1">{download.size}</p>
                </div>

                <button
                  onClick={() => handleDelete(download.id)}
                  className="flex-shrink-0 p-2 rounded-lg hover:bg-destructive/10 transition-colors text-destructive"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
      <MobileNav />
    </div>
  )
}
