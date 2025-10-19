"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function WelcomePage() {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Welcome to OtakuStream",
      description: "The best streaming anime app of the century to entertain you every day",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2_Dark_welcome%20screen-5CU9gm59xqntChgQ9LUHHsUhxb6eGS.png",
    },
    {
      title: "Unlimited Anime",
      description: "Watch thousands of anime series and movies in high quality",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2_Dark_welcome%20screen-5CU9gm59xqntChgQ9LUHHsUhxb6eGS.png",
    },
    {
      title: "Your Favorites",
      description: "Save your favorite anime and continue watching anytime",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2_Dark_welcome%20screen-5CU9gm59xqntChgQ9LUHHsUhxb6eGS.png",
    },
  ]

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      router.push("/onboarding/lets-you-in")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md flex flex-col items-center gap-8">
        {/* Carousel Image */}
        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-card border border-border">
          <Image
            src={slides[currentSlide].image || "/placeholder.svg"}
            alt={slides[currentSlide].title}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-bold text-white">{slides[currentSlide].title}</h1>
          <p className="text-base text-muted-foreground">{slides[currentSlide].description}</p>
        </div>

        {/* Pagination Dots */}
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? "bg-green-500 w-6" : "bg-muted"
              }`}
            />
          ))}
        </div>

        {/* CTA Button */}
        <Button
          onClick={handleNext}
          className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-6 rounded-full text-base"
        >
          {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
        </Button>
      </div>
    </div>
  )
}
