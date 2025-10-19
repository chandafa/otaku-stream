"use client"

import { useState } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Check } from "lucide-react"

export default function LanguagePage() {
  const { data: session, status } = useSession()
  const [selectedLanguage, setSelectedLanguage] = useState("en-US")

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
  }

  const languages = [
    { code: "en-US", name: "English (US)" },
    { code: "en-GB", name: "English (UK)" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
    { code: "de-DE", name: "German" },
    { code: "ja-JP", name: "Japanese" },
    { code: "zh-CN", name: "Chinese (Simplified)" },
    { code: "ko-KR", name: "Korean" },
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
          <h1 className="text-2xl md:text-3xl font-bold">Language</h1>
        </div>

        {/* Language List */}
        <div className="space-y-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors text-left"
            >
              <span className="font-medium">{lang.name}</span>
              {selectedLanguage === lang.code && <Check className="w-5 h-5 text-primary" />}
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}
