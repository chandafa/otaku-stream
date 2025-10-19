// API service for fetching anime data from sankavollerei.com
const API_BASE_URL = "https://www.sankavollerei.com/anime"

export interface AnimeResponse {
  status: boolean
  message: string
  data: AnimeItem[]
}

export interface AnimeItem {
  id?: string
  title: string
  slug: string
  image: string
  rating?: number | string
  genres?: string[]
  status?: string
  episodes?: number | string
  synopsis?: string
  year?: number | string
  type?: string
  score?: number
  scored_by?: number
  members?: number
}

export interface AnimeDetailResponse {
  status: boolean
  message: string
  data: AnimeDetail
}

export interface AnimeDetail extends AnimeItem {
  episodes_list?: Episode[]
  background?: string
  aired?: string
  studios?: string[]
  producers?: string[]
}

export interface Episode {
  id?: string
  episode_id?: string
  number?: number | string
  title?: string
  slug?: string
  aired?: string
  filler?: boolean
  recap?: boolean
}

export interface SearchResponse {
  status: boolean
  message: string
  data: AnimeItem[]
}

// Fetch all anime from the unlimited endpoint
export async function fetchAllAnime(limit = 50): Promise<AnimeItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/unlimited`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) throw new Error("Failed to fetch anime")

    const data = await response.json()
    const animeList = data.data || data

    if (Array.isArray(animeList)) {
      return animeList.slice(0, limit)
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching all anime:", error)
    return []
  }
}

// Fetch home page anime (featured, trending, etc.)
export async function fetchHomeAnime(): Promise<AnimeItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/home`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) throw new Error("Failed to fetch home anime")

    const data = await response.json()

    // Extract anime from home data (featured, trending, etc.)
    const allAnime: AnimeItem[] = []
    if (data.data) {
      // Handle featured anime
      if (data.data.featured && Array.isArray(data.data.featured)) {
        allAnime.push(...data.data.featured)
      }
      // Handle trending anime
      if (data.data.trending && Array.isArray(data.data.trending)) {
        allAnime.push(...data.data.trending)
      }
      // Handle ongoing anime
      if (data.data.ongoing && Array.isArray(data.data.ongoing)) {
        allAnime.push(...data.data.ongoing)
      }
    }

    return allAnime.length > 0 ? allAnime : []
  } catch (error) {
    console.error("[v0] Error fetching home anime:", error)
    return []
  }
}

// Fetch ongoing anime
export async function fetchOngoingAnime(page = 1): Promise<AnimeItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/ongoing-anime?page=${page}`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) throw new Error("Failed to fetch ongoing anime")

    const data = await response.json()
    const animeList = data.data || data

    if (Array.isArray(animeList)) {
      return animeList
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching ongoing anime:", error)
    return []
  }
}

// Fetch completed anime
export async function fetchCompletedAnime(page = 1): Promise<AnimeItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/complete-anime/${page}`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) throw new Error("Failed to fetch completed anime")

    const data = await response.json()
    const animeList = data.data || data

    if (Array.isArray(animeList)) {
      return animeList
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching completed anime:", error)
    return []
  }
}

// Fetch anime by genre
export async function fetchAnimeByGenre(genre: string, page = 1): Promise<AnimeItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/genre/${encodeURIComponent(genre)}?page=${page}`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) throw new Error("Failed to fetch anime by genre")

    const data = await response.json()
    const animeList = data.data || data

    if (Array.isArray(animeList)) {
      return animeList
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching anime by genre:", error)
    return []
  }
}

// Fetch all genres
export async function fetchGenres(): Promise<string[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/genre`, {
      next: { revalidate: 86400 },
    })

    if (!response.ok) throw new Error("Failed to fetch genres")

    const data = await response.json()
    const genreList = data.data || data

    if (Array.isArray(genreList)) {
      return genreList.map((g: any) => g.slug || g.name || g)
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching genres:", error)
    return []
  }
}

// Search anime by keyword
export async function searchAnime(keyword: string): Promise<AnimeItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/search/${encodeURIComponent(keyword)}`, {
      next: { revalidate: 1800 },
    })

    if (!response.ok) throw new Error("Failed to search anime")

    const data = await response.json()
    const animeList = data.data || data

    if (Array.isArray(animeList)) {
      return animeList
    }
    return []
  } catch (error) {
    console.error("[v0] Error searching anime:", error)
    return []
  }
}

// Fetch anime detail by slug
export async function fetchAnimeDetail(slug: string): Promise<AnimeDetail | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/anime/${encodeURIComponent(slug)}`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) throw new Error("Failed to fetch anime detail")

    const data = await response.json()
    const animeDetail = data.data || data

    if (animeDetail) {
      return animeDetail
    }
    return null
  } catch (error) {
    console.error("[v0] Error fetching anime detail:", error)
    return null
  }
}

// Fetch episode detail
export async function fetchEpisodeDetail(slug: string): Promise<Episode | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/episode/${encodeURIComponent(slug)}`, {
      next: { revalidate: 1800 },
    })

    if (!response.ok) throw new Error("Failed to fetch episode detail")

    const data = await response.json()
    const episodes = data.data || data

    if (Array.isArray(episodes) && episodes.length > 0) {
      return episodes[0]
    }
    return null
  } catch (error) {
    console.error("[v0] Error fetching episode detail:", error)
    return null
  }
}

// Fetch latest anime for new episode releases
export async function fetchLatestAnime(page = 1): Promise<AnimeItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/schedule`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) throw new Error("Failed to fetch latest anime")

    const data = await response.json()
    const scheduleData = data.data || data

    // Extract anime from schedule
    if (Array.isArray(scheduleData)) {
      const allAnime: AnimeItem[] = []
      scheduleData.forEach((day: any) => {
        if (day.anime && Array.isArray(day.anime)) {
          allAnime.push(...day.anime)
        }
      })
      return allAnime
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching latest anime:", error)
    return []
  }
}

// Fetch top anime for top hits
export async function fetchTopAnime(limit = 10): Promise<AnimeItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/anime/home`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) throw new Error("Failed to fetch top anime")

    const data = await response.json()

    // Extract featured/trending anime from home data
    let animeList: AnimeItem[] = []
    if (data.data) {
      if (data.data.featured && Array.isArray(data.data.featured)) {
        animeList = data.data.featured
      } else if (data.data.trending && Array.isArray(data.data.trending)) {
        animeList = data.data.trending
      }
    }

    if (Array.isArray(animeList)) {
      return animeList.slice(0, limit)
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching top anime:", error)
    return []
  }
}

// Convert API anime item to our Anime interface
export function convertToAnime(item: AnimeItem): any {
  return {
    id: item.slug || item.id || Math.random().toString(),
    slug: item.slug || "",
    title: item.title || "Unknown",
    image: item.image || "/anime-poster.jpg",
    rating: typeof item.rating === "string" ? Number.parseFloat(item.rating) : item.rating || 0,
    genre: Array.isArray(item.genres) ? item.genres : item.type ? [item.type] : [],
    status: item.status?.toLowerCase().includes("ongoing") ? "ongoing" : "completed",
    episodes: typeof item.episodes === "string" ? Number.parseInt(item.episodes) : item.episodes || 0,
    synopsis: item.synopsis || "No synopsis available",
    year: typeof item.year === "string" ? Number.parseInt(item.year) : item.year || new Date().getFullYear(),
    country: "Japan",
  }
}
