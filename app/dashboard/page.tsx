import { auth } from "next-auth"
import { signOut } from "next-auth/actions"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { LogOut, Bookmark, Settings } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-2">
              <span className="anime-text-gradient">Welcome, {session.user.name || session.user.email}</span>
            </h1>
            <p className="text-muted-foreground">Manage your OtakuStream account and preferences</p>
          </div>

          {/* User Info Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-card border-border p-6 col-span-1 md:col-span-2">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold mb-4">Account Information</h2>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{session.user.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-medium">{session.user.name || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Account Type</p>
                      <p className="font-medium">Premium Member</p>
                    </div>
                  </div>
                </div>
                {session.user.image && (
                  <img
                    src={session.user.image || "/placeholder.svg"}
                    alt={session.user.name || "User"}
                    className="w-20 h-20 rounded-full border-2 border-primary"
                  />
                )}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-card border-border p-6">
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link href="/bookmarks" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-border hover:bg-card/50 bg-transparent"
                  >
                    <Bookmark className="w-4 h-4 mr-2" />
                    My Bookmarks
                  </Button>
                </Link>
                <Link href="/dashboard/settings" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-border hover:bg-card/50 bg-transparent"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-card border-border p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">12</div>
              <p className="text-muted-foreground">Bookmarked Anime</p>
            </Card>
            <Card className="bg-card border-border p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">45</div>
              <p className="text-muted-foreground">Episodes Watched</p>
            </Card>
            <Card className="bg-card border-border p-6 text-center">
              <div className="text-3xl font-bold text-secondary mb-2">8</div>
              <p className="text-muted-foreground">Completed Series</p>
            </Card>
          </div>

          {/* Logout Button */}
          <div className="flex justify-center">
            <form
              action={async () => {
                "use server"
                await signOut({ redirectTo: "/" })
              }}
            >
              <Button
                type="submit"
                variant="outline"
                className="border-destructive/50 hover:bg-destructive/10 text-destructive bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
