// API service for fetching anime data from otakudesu.cloud
const API_BASE_URL = "https://api.otakudesu.cloud"

export interface OtakuDesuAnime {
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
  aired?: string
  studios?: string[]
  producers?: string[]
  source?: string
  duration?: string
}

export interface OtakuDesuEpisode {
  id?: string
  episode_id?: string
  number?: number | string
  title?: string
  slug?: string
  aired?: string
  filler?: boolean
  recap?: boolean
  download_links?: DownloadLink[]
  streaming_links?: StreamingLink[]
}

export interface DownloadLink {
  quality: string
  format: string
  size?: string
  url: string
}

export interface StreamingLink {
  server: string
  url: string
}

export interface ScheduleItem {
  day: string
  anime: OtakuDesuAnime[]
}

async function fetchFromAPI<T>(endpoint: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate: 3600 },
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      console.error(`[v0] API Error: ${response.status} ${response.statusText}`)
      return null
    }

    const data = await response.json()
    return data.data || data
  } catch (error) {
    console.error(`[v0] Fetch error for ${endpoint}:`, error)
    return null
  }
}

// Fetch all anime
export async function fetchAllOtakuDesuAnime(page = 1): Promise<OtakuDesuAnime[]> {
  const data = await fetchFromAPI<OtakuDesuAnime[]>(`/anime?page=${page}`)
  return data || []
}

// Fetch ongoing anime
export async function fetchOngoingOtakuDesu(page = 1): Promise<OtakuDesuAnime[]> {
  const data = await fetchFromAPI<OtakuDesuAnime[]>(`/ongoing-anime?page=${page}`)
  return data || []
}

// Fetch completed anime
export async function fetchCompletedOtakuDesu(page = 1): Promise<OtakuDesuAnime[]> {
  const data = await fetchFromAPI<OtakuDesuAnime[]>(`/complete-anime?page=${page}`)
  return data || []
}

export async function fetchAnimeBySlug(slug: string): Promise<OtakuDesuAnime | null> {
  if (!slug) return null
  const data = await fetchFromAPI<OtakuDesuAnime>(`/anime/${encodeURIComponent(slug)}`)
  return data || null
}

export async function fetchEpisodesBySlug(slug: string): Promise<OtakuDesuEpisode[]> {
  if (!slug) return []
  const data = await fetchFromAPI<OtakuDesuEpisode[]>(`/anime/${encodeURIComponent(slug)}/episodes`)
  return data || []
}

export async function fetchEpisodeDetail(
  slug: string,
  episodeNumber: string | number,
): Promise<OtakuDesuEpisode | null> {
  if (!slug || !episodeNumber) return null
  const data = await fetchFromAPI<OtakuDesuEpisode>(`/anime/${encodeURIComponent(slug)}/episode/${episodeNumber}`)
  return data || null
}

// Fetch schedule (jadwal rilis)
export async function fetchSchedule(): Promise<ScheduleItem[]> {
  const data = await fetchFromAPI<ScheduleItem[]>(`/schedule`)
  return data || []
}

// Search anime
export async function searchOtakuDesu(keyword: string): Promise<OtakuDesuAnime[]> {
  if (!keyword) return []
  const data = await fetchFromAPI<OtakuDesuAnime[]>(`/search?q=${encodeURIComponent(keyword)}`)
  return data || []
}

// Fetch anime by genre
export async function fetchByGenre(genre: string, page = 1): Promise<OtakuDesuAnime[]> {
  if (!genre) return []
  const data = await fetchFromAPI<OtakuDesuAnime[]>(`/genre/${encodeURIComponent(genre)}?page=${page}`)
  return data || []
}

// Fetch all genres
export async function fetchGenresOtakuDesu(): Promise<string[]> {
  const data = await fetchFromAPI<string[]>(`/genres`)
  return data || []
}
