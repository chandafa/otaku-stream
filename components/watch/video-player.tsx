"use client"

import { useState, useRef } from "react"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  AlertCircle,
  SkipBack,
  SkipForward,
  Lock,
  Subtitles,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { OtakuDesuEpisode, OtakuDesuAnime } from "@/lib/otakudesu-api"

interface VideoPlayerProps {
  anime: OtakuDesuAnime | { id: string; title: string; image: string }
  episode: OtakuDesuEpisode | { number: number; title: string; image: string }
}

export function VideoPlayer({ anime, episode }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [selectedStreamingLink, setSelectedStreamingLink] = useState<string | null>(
    ("streaming_links" in episode && episode.streaming_links?.[0]?.url) || null,
  )
  const videoRef = useRef<HTMLVideoElement>(null)
  const controlsTimeoutRef = useRef<NodeJS.Timeout>()

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen()
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100)
    }
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
    }
  }

  const handleMouseMove = () => {
    setShowControls(true)
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current)
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000)
    }
  }

  const formatTime = (seconds: number) => {
    if (!seconds) return "0:00"
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const videoSource = selectedStreamingLink || "/sample-video.mp4"
  const hasStreamingLinks =
    "streaming_links" in episode && episode.streaming_links && episode.streaming_links.length > 0

  return (
    <div
      className="relative w-full bg-black rounded-lg overflow-hidden group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full aspect-video bg-black"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        crossOrigin="anonymous"
      >
        <source src={videoSource} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Controls Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent transition-opacity duration-300 flex flex-col justify-between p-4 md:p-6 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold text-sm md:text-base">{anime.title}</h3>
            <p className="text-xs md:text-sm text-gray-300">
              Episode {"number" in episode ? episode.number : 1}: {episode.title}
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 h-10 w-10">
              <Zap className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 h-10 w-10">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="space-y-3">
          {/* Progress Bar */}
          <div className="w-full bg-gray-600 rounded-full h-1 cursor-pointer hover:h-2 transition-all group/progress">
            <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${progress}%` }} />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity"
              style={{ left: `${progress}%` }}
            />
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1 md:gap-2">
              {/* Lock Button */}
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 h-10 w-10">
                <Lock className="h-5 w-5" />
              </Button>

              {/* Volume Button */}
              <Button
                size="icon"
                variant="ghost"
                className="text-white hover:bg-white/20 h-10 w-10"
                onClick={handleMute}
              >
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </Button>

              {/* Subtitles Button */}
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 h-10 w-10">
                <Subtitles className="h-5 w-5" />
              </Button>

              {/* Skip Back Button */}
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 h-10 w-10">
                <SkipBack className="h-5 w-5" />
              </Button>

              {/* Play/Pause Button */}
              <Button
                size="icon"
                variant="ghost"
                className="text-white hover:bg-white/20 h-10 w-10"
                onClick={handlePlayPause}
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>

              {/* Skip Forward Button */}
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 h-10 w-10">
                <SkipForward className="h-5 w-5" />
              </Button>

              {/* Time Display */}
              <span className="text-xs md:text-sm text-white whitespace-nowrap ml-2">
                {formatTime(videoRef.current?.currentTime || 0)} / {formatTime(duration)}
              </span>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1 md:gap-2">
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 h-10 w-10">
                <Settings className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="text-white hover:bg-white/20 h-10 w-10"
                onClick={handleFullscreen}
              >
                <Maximize className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Play Button Overlay */}
      {!isPlaying && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors cursor-pointer"
          onClick={handlePlayPause}
        >
          <Button
            size="lg"
            className="rounded-full bg-primary hover:bg-primary/90 h-16 w-16 md:h-20 md:w-20 shadow-lg"
            style={{
              boxShadow: "0 0 20px rgba(34, 197, 94, 0.5), 0 0 40px rgba(34, 197, 94, 0.3)",
            }}
            onClick={handlePlayPause}
          >
            <Play className="h-8 w-8 md:h-10 md:w-10" />
          </Button>
        </div>
      )}

      {/* No Streaming Links Warning */}
      {!hasStreamingLinks && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-center space-y-3">
            <AlertCircle className="h-12 w-12 text-yellow-400 mx-auto" />
            <p className="text-white font-semibold">No streaming links available</p>
            <p className="text-gray-300 text-sm">Check the streaming servers section below</p>
          </div>
        </div>
      )}
    </div>
  )
}
