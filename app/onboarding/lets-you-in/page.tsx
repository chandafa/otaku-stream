"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function LetsYouInPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSocialSignIn = async (provider: string) => {
    setIsLoading(true)
    setError("")
    try {
      await signIn(provider, { redirectTo: "/dashboard" })
    } catch (err) {
      setError(`${provider} sign in failed`)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      <div className="absolute top-6 left-6">
        <button onClick={() => router.back()} className="text-white hover:text-green-500 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      <div className="w-full max-w-md flex flex-col items-center gap-8">
        {/* Illustration */}
        <div className="relative w-48 h-48">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3_Dark_lets%20you%20in-7mtEoU6umsctDPlvUJFLz5RE6JySZL.png"
            alt="Let's you in"
            fill
            className="object-contain"
          />
        </div>

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Let's you in</h1>
        </div>

        {/* Error Message */}
        {error && (
          <div className="w-full bg-destructive/20 border border-destructive/50 rounded-lg p-3 text-sm text-destructive text-center">
            {error}
          </div>
        )}

        {/* Social Sign In Buttons */}
        <div className="w-full space-y-3">
          <Button
            onClick={() => handleSocialSignIn("facebook")}
            disabled={isLoading}
            className="w-full bg-transparent border border-border hover:bg-card/50 text-white py-6 rounded-lg font-medium flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Continue with Facebook
          </Button>

          <Button
            onClick={() => handleSocialSignIn("google")}
            disabled={isLoading}
            className="w-full bg-transparent border border-border hover:bg-card/50 text-white py-6 rounded-lg font-medium flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </Button>

          <Button
            onClick={() => handleSocialSignIn("apple")}
            disabled={isLoading}
            className="w-full bg-transparent border border-border hover:bg-card/50 text-white py-6 rounded-lg font-medium flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.05 13.5c-.91 2.92.11 5.64 1.82 7.07.88.73 1.84 1.07 2.96 1.07.23 0 .47-.02.72-.07 1.3-.25 2.74-1.01 3.6-2.23.86-1.22 1.08-2.84.58-4.25-.5-1.42-1.86-2.67-3.3-2.95-1.44-.28-3.09.27-3.83 1.37-.37.55-.6 1.23-.55 1.99zm-11.08-5.05c-.91-.04-1.78.23-2.43.78-.65.55-1.04 1.3-1.04 2.15 0 .85.39 1.6 1.04 2.15.65.55 1.52.82 2.43.78 1.06-.04 2.06-.5 2.77-1.27.71-.77 1.14-1.76 1.14-2.66 0-.9-.43-1.89-1.14-2.66-.71-.77-1.71-1.23-2.77-1.27zm11.08 5.05c-.91-.04-1.78.23-2.43.78-.65.55-1.04 1.3-1.04 2.15 0 .85.39 1.6 1.04 2.15.65.55 1.52.82 2.43.78 1.06-.04 2.06-.5 2.77-1.27.71-.77 1.14-1.76 1.14-2.66 0-.9-.43-1.89-1.14-2.66-.71-.77-1.71-1.23-2.77-1.27z" />
            </svg>
            Continue with Apple
          </Button>
        </div>

        {/* Divider */}
        <div className="w-full flex items-center gap-4">
          <div className="flex-1 h-px bg-border" />
          <span className="text-muted-foreground text-sm">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Password Sign In */}
        <Button
          onClick={() => router.push("/login")}
          className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-6 rounded-full text-base"
        >
          Sign in with password
        </Button>

        {/* Sign Up Link */}
        <div className="text-center text-sm">
          <span className="text-muted-foreground">Don't have an account? </span>
          <Link href="/signup" className="text-green-500 hover:text-green-400 font-medium">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  )
}
