"use client"

import { useState } from "react"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  User,
  Bell,
  Download,
  Shield,
  Globe,
  Moon,
  HelpCircle,
  FileText,
  LogOut,
  Settings,
  ChevronRight,
} from "lucide-react"

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const [darkMode, setDarkMode] = useState(true)

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
  }

  const menuItems = [
    { icon: User, label: "Edit Profile", href: "/profile/edit" },
    { icon: Bell, label: "Notification", href: "/profile/notification" },
    { icon: Download, label: "Download", href: "/downloads" },
    { icon: Shield, label: "Security", href: "/profile/security" },
    { icon: Globe, label: "Language", value: "English (US)", href: "/profile/language" },
    { icon: Moon, label: "Dark Mode", toggle: true, value: darkMode },
    { icon: HelpCircle, label: "Help Center", href: "/profile/help" },
    { icon: FileText, label: "Privacy Policy", href: "/profile/privacy" },
  ]

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Profile</h1>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>
        </div>

        {/* User Profile Card */}
        <Card className="bg-card border-border p-6 mb-6">
          <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16 md:w-20 md:h-20">
              <AvatarImage src={session.user.image || ""} alt={session.user.name || ""} />
              <AvatarFallback>{session.user.name?.charAt(0) || "U"}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl font-bold">{session.user.name || "User"}</h2>
              <p className="text-sm md:text-base text-muted-foreground">{session.user.email}</p>
            </div>
          </div>
        </Card>

        {/* Premium Banner */}
        <Card className="bg-card border-2 border-primary p-6 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-primary mb-1">Join Premium!</h3>
              <p className="text-sm text-muted-foreground">
                Enjoy watching Full-HD animes, without restrictions and without ads
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-primary flex-shrink-0" />
          </div>
        </Card>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon

            if (item.toggle) {
              return (
                <div
                  key={index}
                  className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      darkMode ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        darkMode ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              )
            }

            if (item.value) {
              return (
                <Link key={index} href={item.href || "#"}>
                  <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{item.value}</span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                </Link>
              )
            }

            return (
              <Link key={index} href={item.href || "#"}>
                <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-card/50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </Link>
            )
          })}

          {/* Logout Button */}
          <form
            action={async () => {
              "use server"
              await signOut({ redirectTo: "/" })
            }}
          >
            <button
              type="submit"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-destructive/10 transition-colors text-destructive font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </form>
        </div>
      </main>
      <MobileNav />
    </div>
  )
}
