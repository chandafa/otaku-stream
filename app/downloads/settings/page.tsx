"use client"

import { useState } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ChevronRight, Wifi, Download, Video, Volume2, Trash2 } from "lucide-react"

export default function DownloadSettingsPage() {
  const { data: session, status } = useSession()
  const [wifiOnly, setWifiOnly] = useState(true)

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
  }

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? "bg-primary" : "bg-muted"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/downloads">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold">Download</h1>
        </div>

        {/* Settings Items */}
        <div className="space-y-2">
          {/* Wi-Fi Only */}
          <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors">
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Wi-Fi Only</span>
            </div>
            <Toggle checked={wifiOnly} onChange={() => setWifiOnly(!wifiOnly)} />
          </div>

          {/* Smart Downloads */}
          <Link
            href="#"
            className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Download className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Smart Downloads</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>

          {/* Video Quality */}
          <Link
            href="#"
            className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Video className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Video Quality</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>

          {/* Audio Quality */}
          <Link
            href="#"
            className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Audio Quality</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>

          {/* Delete All Downloads */}
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-card/50 transition-colors text-destructive font-medium">
            <Trash2 className="w-5 h-5" />
            <span>Delete All Downloads</span>
          </button>

          {/* Delete Cache */}
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-card/50 transition-colors text-destructive font-medium">
            <Trash2 className="w-5 h-5" />
            <span>Delete Cache</span>
          </button>
        </div>
      </main>
    </div>
  )
}
