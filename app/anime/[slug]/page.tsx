import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { fetchAnimeBySlug, fetchEpisodesBySlug } from "@/lib/otakudesu-api"
import { AnimeDetailHero } from "@/components/anime/anime-detail-hero"
import { EpisodeList } from "@/components/anime/episode-list"
import { RelatedAnime } from "@/components/anime/related-anime"

interface AnimePageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: AnimePageProps) {
  const anime = await fetchAnimeBySlug(params.slug)

  if (!anime) {
    return {
      title: "Anime Not Found",
      description: "The anime you're looking for doesn't exist",
    }
  }

  return {
    title: `${anime.title} - OtakuStream`,
    description: anime.synopsis || `Watch ${anime.title} on OtakuStream`,
    openGraph: {
      title: anime.title,
      description: anime.synopsis,
      images: [anime.image],
    },
  }
}

export default async function AnimePage({ params }: AnimePageProps) {
  const [anime, episodes] = await Promise.all([fetchAnimeBySlug(params.slug), fetchEpisodesBySlug(params.slug)])

  if (!anime) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <AnimeDetailHero anime={anime} />
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <EpisodeList episodes={episodes} animeSlug={params.slug} />
            </div>
            <div>
              <RelatedAnime currentAnimeSlug={params.slug} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
