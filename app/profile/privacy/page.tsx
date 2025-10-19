"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function PrivacyPage() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
  }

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
          <h1 className="text-2xl md:text-3xl font-bold">Privacy Policy</h1>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <h2 className="text-xl font-bold mb-4">Privacy Policy</h2>
          <p className="text-muted-foreground mb-4">
            This Privacy Policy describes how OtakuStream collects, uses, and shares your personal information.
          </p>

          <h3 className="text-lg font-bold mb-2">Information We Collect</h3>
          <p className="text-muted-foreground mb-4">
            We collect information you provide directly to us, such as when you create an account, subscribe to our
            service, or contact us for support.
          </p>

          <h3 className="text-lg font-bold mb-2">How We Use Your Information</h3>
          <p className="text-muted-foreground mb-4">
            We use the information we collect to provide, maintain, and improve our services, process transactions, and
            send you technical notices and support messages.
          </p>

          <h3 className="text-lg font-bold mb-2">Data Security</h3>
          <p className="text-muted-foreground">
            We implement appropriate technical and organizational measures to protect your personal information against
            unauthorized access, alteration, disclosure, or destruction.
          </p>
        </div>
      </main>
    </div>
  )
}
