"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      {/* Empty State Illustration */}
      <div className="mb-8 relative w-48 h-48">
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Stacked papers/folders */}
          <g>
            {/* Back paper */}
            <rect x="40" y="80" width="100" height="90" rx="8" fill="none" stroke="#404040" strokeWidth="2" />
            {/* Middle paper */}
            <rect x="50" y="70" width="100" height="90" rx="8" fill="none" stroke="#505050" strokeWidth="2" />
            {/* Front paper */}
            <rect x="60" y="60" width="100" height="90" rx="8" fill="none" stroke="#606060" strokeWidth="2" />

            {/* Green bookmarks */}
            <g>
              {/* First bookmark */}
              <rect x="130" y="35" width="20" height="35" rx="4" fill="#22C55E" />
              <circle cx="140" cy="32" r="4" fill="#22C55E" stroke="#1a1a1a" strokeWidth="1" />

              {/* Second bookmark */}
              <rect x="110" y="50" width="20" height="35" rx="4" fill="#22C55E" />
              <circle cx="120" cy="47" r="4" fill="#22C55E" stroke="#1a1a1a" strokeWidth="1" />
            </g>
          </g>
        </svg>
      </div>

      {/* Text Content */}
      <div className="text-center space-y-3 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-primary">Your List is Empty</h2>
        <p className="text-muted-foreground text-base md:text-lg">
          It seems that you haven't added any anime to the list
        </p>
      </div>

      {/* CTA Button */}
      <Link href="/browse">
        <Button
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-base"
          style={{ boxShadow: "0 0 20px rgba(34, 197, 94, 0.5)" }}
        >
          Browse Anime
        </Button>
      </Link>
    </div>
  )
}
