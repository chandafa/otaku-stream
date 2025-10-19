"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Check, Crown } from "lucide-react"

export default function PremiumPage() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div className="min-h-screen bg-background" />
  }

  if (!session?.user) {
    redirect("/login")
  }

  const plans = [
    {
      name: "Monthly",
      price: "$9.99",
      period: "/month",
      features: ["Watch all you want. Ad-free.", "Allows streaming of 4K.", "Video & Audio Quality is Better."],
    },
    {
      name: "Yearly",
      price: "$99.99",
      period: "/year",
      features: ["Watch all you want. Ad-free.", "Allows streaming of 4K.", "Video & Audio Quality is Better."],
    },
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
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Subscribe to Premium</h1>
            <p className="text-sm text-muted-foreground">
              Enjoy watching Full-HD animes, without restrictions and without ads
            </p>
          </div>
        </div>

        {/* Plans */}
        <div className="space-y-4">
          {plans.map((plan, index) => (
            <Card key={index} className="bg-card border-2 border-primary p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold">{plan.price}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.period}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4 mb-4">
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90">Subscribe Now</Button>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
