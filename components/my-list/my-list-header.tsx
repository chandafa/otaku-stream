"use client"

import { Search } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function MyListHeader() {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        {/* Logo */}
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <div className="w-5 h-5 bg-primary rounded-sm transform -rotate-45" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold">My List</h1>
      </div>

      {/* Search Button */}
      <Link href="/search">
        <Button variant="ghost" size="icon" className="hover:text-primary">
          <Search className="h-6 w-6" />
        </Button>
      </Link>
    </div>
  )
}
