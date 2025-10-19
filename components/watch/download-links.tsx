"use client"

import { useState } from "react"
import { Download, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { DownloadLink } from "@/lib/otakudesu-api"

interface DownloadLinksProps {
  links?: DownloadLink[]
  episodeTitle: string
}

export function DownloadLinks({ links, episodeTitle }: DownloadLinksProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (!links || links.length === 0) {
    return null
  }

  // Group links by quality
  const groupedByQuality = links.reduce(
    (acc, link) => {
      const quality = link.quality || "Unknown"
      if (!acc[quality]) {
        acc[quality] = []
      }
      acc[quality].push(link)
      return acc
    },
    {} as Record<string, DownloadLink[]>,
  )

  const handleDownload = (url: string, quality: string) => {
    window.open(url, "_blank")
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between hover:text-primary transition-colors"
      >
        <div className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          <span className="font-semibold">Download Episode</span>
        </div>
        <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="mt-4 space-y-3">
          {Object.entries(groupedByQuality).map(([quality, qualityLinks]) => (
            <div key={quality} className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{quality}</p>
              <div className="space-y-2">
                {qualityLinks.map((link, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    className="w-full justify-between border-primary/50 hover:bg-primary/10 bg-transparent text-left"
                    onClick={() => handleDownload(link.url, quality)}
                  >
                    <span className="text-sm">
                      {link.format} {link.size ? `(${link.size})` : ""}
                    </span>
                    <Download className="h-4 w-4" />
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
