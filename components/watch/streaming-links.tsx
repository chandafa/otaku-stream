"use client"

import { useState } from "react"
import { Play, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { StreamingLink } from "@/lib/otakudesu-api"

interface StreamingLinksProps {
  links?: StreamingLink[]
  episodeTitle: string
}

export function StreamingLinks({ links, episodeTitle }: StreamingLinksProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [selectedServer, setSelectedServer] = useState<StreamingLink | null>(links?.[0] || null)

  if (!links || links.length === 0) {
    return null
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between hover:text-primary transition-colors"
      >
        <div className="flex items-center gap-2">
          <Play className="h-5 w-5" />
          <span className="font-semibold">Streaming Servers</span>
        </div>
        <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="mt-4 space-y-4">
          {/* Server Selection */}
          <div className="grid grid-cols-2 gap-2">
            {links.map((link, idx) => (
              <Button
                key={idx}
                variant={selectedServer?.server === link.server ? "default" : "outline"}
                className={`text-sm ${
                  selectedServer?.server === link.server
                    ? "bg-primary hover:bg-primary/90"
                    : "border-primary/50 hover:bg-primary/10 bg-transparent"
                }`}
                onClick={() => setSelectedServer(link)}
              >
                {link.server}
              </Button>
            ))}
          </div>

          {/* Watch Button */}
          {selectedServer && (
            <Button
              className="w-full bg-primary hover:bg-primary/90 gap-2 shadow-lg"
              style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
              onClick={() => window.open(selectedServer.url, "_blank")}
            >
              <Play className="h-4 w-4" />
              Watch on {selectedServer.server}
            </Button>
          )}

          <p className="text-xs text-muted-foreground text-center">
            Click a server to watch {episodeTitle} on that platform
          </p>
        </div>
      )}
    </div>
  )
}
