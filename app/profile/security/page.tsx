"use client"

import { useState } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ChevronRight } from "lucide-react"

export default function SecurityPage() {
  const { data: session, status } = useSession()
  const [security, setSecurity] = useState({
    rememberMe: true,
    faceId: false,
    biometricId: true,
  })

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
  }

  const toggleSecurity = (key: keyof typeof security) => {
    setSecurity((prev) => ({ ...prev, [key]: !prev[key] }))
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
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold">Security</h1>
        </div>

        {/* Control Section */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Control</h2>
          <div className="space-y-2">
            <Link
              href="#"
              className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors"
            >
              <span className="font-medium">Security Alerts</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
            <Link
              href="#"
              className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors"
            >
              <span className="font-medium">Manage Devices</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
            <Link
              href="#"
              className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors"
            >
              <span className="font-medium">Manage Permission</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </div>
        </div>

        {/* Security Section */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Security</h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors">
              <span className="font-medium">Remember me</span>
              <Toggle checked={security.rememberMe} onChange={() => toggleSecurity("rememberMe")} />
            </div>
            <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors">
              <span className="font-medium">Face ID</span>
              <Toggle checked={security.faceId} onChange={() => toggleSecurity("faceId")} />
            </div>
            <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors">
              <span className="font-medium">Biometric ID</span>
              <Toggle checked={security.biometricId} onChange={() => toggleSecurity("biometricId")} />
            </div>
            <Link
              href="#"
              className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors"
            >
              <span className="font-medium">Google Authenticator</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button variant="outline" className="w-full border-border hover:bg-card/50 bg-transparent">
            Change PIN
          </Button>
          <Button variant="outline" className="w-full border-border hover:bg-card/50 bg-transparent">
            Change Password
          </Button>
        </div>
      </main>
    </div>
  )
}
