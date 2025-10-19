"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function SplashPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate splash screen duration
    const timer = setTimeout(() => {
      router.push("/onboarding/welcome")
    }, 2000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
      <div className="flex flex-col items-center justify-center gap-12">
        {/* Logo */}
        <div className="relative w-24 h-24">
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
            {/* Green "A" logo */}
            <path
              d="M 30 70 L 50 20 L 70 70 M 40 50 L 60 50"
              stroke="#00ff00"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Center circle */}
            <circle cx="50" cy="60" r="6" fill="#00ff00" />
          </svg>
        </div>

        {/* Loading animation dots */}
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-green-500"
              style={{
                animation: `pulse 1.5s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  )
}
