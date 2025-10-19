"use client"

import type React from "react"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Plus, Check } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import Link from "next/link"

interface ReleaseCardProps {
  id: string
  title: string
  image: string
  episodes: number
  releaseTime: string
  slug: string
}

export function ReleaseCard({ id, title, image, episodes, releaseTime, slug }: ReleaseCardProps) {
  const { user, addBookmark, removeBookmark } = useAuth()
  const isInList = user?.bookmarks.includes(id) || false

  const handleToggleList = (e: React.MouseEvent) => {
    e.preventDefault()
    if (isInList) {
      removeBookmark(id)
    } else {
      addBookmark(id)
    }
  }

  return (
    <div className="flex gap-4 py-4 border-b border-border last:border-b-0">
      {/* Time indicator */}
      <div className="flex flex-col items-center gap-2 flex-shrink-0">
        <div className="w-1 h-12 bg-primary rounded-full" />
        <span className="text-xs font-semibold text-primary">{releaseTime}</span>
      </div>

      {/* Content */}
      <div className="flex gap-4 flex-1 min-w-0">
        {/* Image */}
        <Link href={`/anime/${slug}`} className="flex-shrink-0">
          <div className="relative w-24 h-32 rounded-lg overflow-hidden group cursor-pointer">
            <Image
              src={image || "/placeholder.svg"}
              alt={title}
              fill
              className="object-cover group-hover:scale-110 transition-transform"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-primary/80 flex items-center justify-center">
                <div className="w-0 h-0 border-l-4 border-l-primary-foreground border-t-3 border-t-transparent border-b-3 border-b-transparent ml-1" />
              </div>
            </div>
          </div>
        </Link>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <Link href={`/anime/${slug}`}>
              <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2">
                {title}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground">Episodes {episodes}</p>
          </div>

          {/* Button */}
          <Button
            onClick={handleToggleList}
            variant={isInList ? "outline" : "default"}
            size="sm"
            className={cn("w-fit gap-2", isInList && "border-primary text-primary hover:bg-primary/10")}
          >
            {isInList ? (
              <>
                <Check className="h-4 w-4" />
                My List
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                My List
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ")
}
