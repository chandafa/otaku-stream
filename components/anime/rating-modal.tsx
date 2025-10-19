"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

interface RatingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRating: number
  totalRatings: number
  ratingDistribution: Record<number, number>
  onSubmitRating: (rating: number) => void
}

export function RatingModal({
  open,
  onOpenChange,
  currentRating,
  totalRatings,
  ratingDistribution,
  onSubmitRating,
}: RatingModalProps) {
  const [selectedRating, setSelectedRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)

  const handleSubmit = () => {
    if (selectedRating > 0) {
      onSubmitRating(selectedRating)
      setSelectedRating(0)
      onOpenChange(false)
    }
  }

  const handleCancel = () => {
    setSelectedRating(0)
    onOpenChange(false)
  }

  // Calculate max count for percentage calculation
  const maxCount = Math.max(...Object.values(ratingDistribution), 1)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">Give Rating</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Current Rating Display */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-foreground">{currentRating.toFixed(1)}</span>
              <span className="text-muted-foreground">/10</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < Math.round(currentRating / 2) ? "fill-primary text-primary" : "text-muted-foreground"}`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-2">({totalRatings.toLocaleString()} users)</span>
            </div>
          </div>

          {/* Rating Distribution Bars */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="text-sm font-medium w-4">{rating}</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{
                      width: `${((ratingDistribution[rating] || 0) / maxCount) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Star Rating Selector */}
          <div className="flex justify-center gap-2 py-4">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onMouseEnter={() => setHoveredRating(rating)}
                onMouseLeave={() => setHoveredRating(0)}
                onClick={() => setSelectedRating(rating)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`h-12 w-12 ${
                    (hoveredRating || selectedRating) >= rating ? "fill-primary text-primary" : "text-muted-foreground"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <DialogFooter className="gap-3 sm:gap-3">
          <Button variant="outline" onClick={handleCancel} className="flex-1 bg-transparent">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={selectedRating === 0}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Submit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
