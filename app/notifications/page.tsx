"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MoreVertical } from "lucide-react"
import { MobileNav } from "@/components/layout/mobile-nav"

// Mock notification data
const mockNotifications = [
  {
    id: 1,
    title: "One Piece",
    subtitle: "Episodes 1080\",```tsx file=\"app/notifications/page.tsx"\
"use client"
\
import { useState } from "react"\
import Link from "next/link"\
import Image from "next/image"\
import { Button } from "@/components/ui/button"\
import { ArrowLeft, MoreVertical } from 'lucide-react'\
import { MobileNav } from "@/components/layout/mobile-nav"

// Mock notification data\
const mockNotifications = [
  {
    id: 1,
    title: "One Piece",
    subtitle: "Episodes 1080",
    status: "Update",
    image: "/one-piece-anime.jpg",
    date: "12/20/2024",
  },
  {
    id: 2,
    title: "Jujutsu Kaisen Season 2",
    subtitle: "Episodes 10",
    status: "Update",
    image: "/jujutsu-kaisen-anime.jpg",
    date: "12/18/2024",
  },
  {
    id: 3,
    title: "Dragon Ball Super: Super Hero",
    subtitle: "New Release",
    status: "New Release",
    image: "/dragon-ball-super-anime.jpg",
    date: "12/17/2024",
  },
  {
    id: 4,
    title: "The Rising of The Shield Hero: Sea...",
    subtitle: "Episodes 20",
    status: "Update",
    image: "/shield-hero-anime.jpg",
    date: "12/15/2024",
  },
  {
    id: 5,
    title: "Idol Bu Show Movie",
    subtitle: "New Release",
    status: "New Release",
    image: "/idol-anime.jpg",
    date: "12/14/2024",
  },
  {
    id: 6,
    title: "Date a Live Season IV",
    subtitle: "Episodes 12",
    status: "Update",
    image: "/date-a-live-anime.jpg",
    date: "12/12/2024",
  },
]
\
export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Notification</h1>
          </div>
          <Button variant="ghost" size="icon" className="h-10 w-10">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="space-y-4">
          {mockNotifications.map((notification) => (
            <div key={notification.id} className="flex gap-4 pb-4 border-b border-border last:border-b-0">
              {/* Poster */}
              <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={notification.image || "/placeholder.svg"}
                  alt={notification.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <h3 className="font-semibold text-base">{notification.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{notification.subtitle}</p>
                  <p className={`text-xs font-semibold mt-2 ${
                    notification.status === "Update" ? "text-primary" : "text-primary"
                  }`}>
                    {notification.status}
                  </p>
                </div>
              </div>

              {/* Date */}
              <div className="text-right flex flex-col justify-between py-1">
                <p className="text-xs text-muted-foreground">{notification.date}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <MobileNav />
    </div>
  )
}\
