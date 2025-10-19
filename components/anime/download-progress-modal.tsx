"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface DownloadProgressModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  episodeNumber: number
  progress: number
  totalSize: string
  downloadedSize: string
  onHide: () => void
}

export function DownloadProgressModal({
  open,
  onOpenChange,
  episodeNumber,
  progress,
  totalSize,
  downloadedSize,
  onHide,
}: DownloadProgressModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm bg-card border-border" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle className="text-2xl">Download</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Status Message */}
          <div className="text-center space-y-2">
            <p className="text-foreground font-medium">Episode {episodeNumber} is still downloading...</p>
            <p className="text-sm text-muted-foreground">Please wait or hide the process</p>
          </div>

          {/* File Size Info */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {downloadedSize} / {totalSize}
            </span>
            <span className="text-primary font-semibold">{progress}%</span>
          </div>

          {/* Progress Bar */}
          <Progress value={progress} className="h-2" />

          {/* Close Button */}
          <div className="flex justify-center pt-2">
            <button onClick={() => onOpenChange(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <X className="h-6 w-6 text-muted-foreground" />
            </button>
          </div>

          {/* Hide Button */}
          <Button variant="outline" onClick={onHide} className="w-full bg-transparent">
            Hide
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
