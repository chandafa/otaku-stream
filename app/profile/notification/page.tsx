"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Bell, Mail, MessageSquare } from "lucide-react"

export default function NotificationPage() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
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
          <h1 className="text-2xl md:text-3xl font-bold">Notification</h1>
        </div>

        {/* Notification Settings */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-xs text-muted-foreground">Get notified about new episodes</p>
              </div>
            </div>
            <Toggle checked={true} onChange={() => {}} />
          </div>

          <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-xs text-muted-foreground">Receive updates via email</p>
              </div>
            </div>
            <Toggle checked={true} onChange={() => {}} />
          </div>

          <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">SMS Notifications</p>
                <p className="text-xs text-muted-foreground">Get text message alerts</p>
              </div>
            </div>
            <Toggle checked={false} onChange={() => {}} />
          </div>
        </div>
      </main>
    </div>
  )
}
