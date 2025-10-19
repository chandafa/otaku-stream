import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { fetchAnimeBySlug, fetchEpisodeDetail, fetchEpisodesBySlug } from "@/lib/otakudesu-api"
import { VideoPlayer } from "@/components/watch/video-player"
import { EpisodeNavigation } from "@/components/watch/episode-navigation"
import { WatchSidebar } from "@/components/watch/watch-sidebar"
import { DownloadLinks } from "@/components/watch/download-links"
import { StreamingLinks } from "@/components/watch/streaming-links"

interface WatchPageProps {
  params: {
    slug: string
    episode: string
  }
}

export async function generateMetadata({ params }: WatchPageProps) {
  const anime = await fetchAnimeBySlug(params.slug)

  if (!anime) {
    return {
      title: "Episode Not Found",
    }
  }

  return {
    title: `${anime.title} - Episode ${params.episode} - OtakuStream`,
    description: `Watch ${anime.title} Episode ${params.episode}`,
  }
}

export default async function WatchPage({ params }: WatchPageProps) {
  const [anime, episode, episodes] = await Promise.all([
    fetchAnimeBySlug(params.slug),
    fetchEpisodeDetail(params.slug, params.episode),
    fetchEpisodesBySlug(params.slug),
  ])

  if (!anime || !episode) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <VideoPlayer episode={episode} anime={anime} />
              <StreamingLinks links={episode.streaming_links} episodeTitle={episode.title || ""} />
              <DownloadLinks links={episode.download_links} episodeTitle={episode.title || ""} />
              <EpisodeNavigation
                animeSlug={params.slug}
                currentEpisode={Number(params.episode)}
                totalEpisodes={Number(anime.episodes) || 0}
              />
            </div>
            <div>
              <WatchSidebar
                animeSlug={params.slug}
                currentEpisode={Number(params.episode)}
                episodes={episodes}
                animeTitle={anime.title}
                totalEpisodes={Number(anime.episodes) || 0}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
