"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ChevronRight } from "lucide-react"

export default function HelpPage() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
  }

  const helpItems = [
    { title: "Getting Started", description: "Learn how to use OtakuStream" },
    { title: "Account & Billing", description: "Manage your account and subscription" },
    { title: "Playback Issues", description: "Troubleshoot video playback problems" },
    { title: "Downloads", description: "Help with downloading anime" },
    { title: "Contact Support", description: "Get in touch with our support team" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold">Help Center</h1>
        </div>

        {/* Help Items */}
        <div className="space-y-2">
          {helpItems.map((item, index) => (
            <Link key={index} href="#" className="block">
              <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
