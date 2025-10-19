export interface Anime {
  id: string
  title: string
  image: string
  rating: number
  genre: string[]
  status: "ongoing" | "completed"
  episodes: number
  synopsis: string
  year: number
}

export interface Episode {
  id: string
  number: number
  title: string
  duration: number
  aired: string
  description: string
}

export const animeData: Anime[] = [
  {
    id: "1",
    title: "Attack on Titan",
    image: "/anime-poster.jpg",
    rating: 9.0,
    genre: ["Action", "Dark Fantasy", "Supernatural"],
    status: "completed",
    episodes: 139,
    synopsis: "Humanity fights for survival against giant humanoid creatures called Titans.",
    year: 2013,
  },
  {
    id: "2",
    title: "Demon Slayer",
    image: "/anime-poster.jpg",
    rating: 8.8,
    genre: ["Action", "Supernatural", "Adventure"],
    status: "ongoing",
    episodes: 55,
    synopsis: "A young man joins the Demon Slayer Corps to save his sister from a demon curse.",
    year: 2019,
  },
  {
    id: "3",
    title: "Jujutsu Kaisen",
    image: "/anime-poster.jpg",
    rating: 8.7,
    genre: ["Action", "Supernatural", "School"],
    status: "ongoing",
    episodes: 47,
    synopsis: "A high schooler swallows a cursed finger and joins a secret organization of jujutsu sorcerers.",
    year: 2020,
  },
  {
    id: "4",
    title: "Steins;Gate",
    image: "/anime-poster.jpg",
    rating: 9.1,
    genre: ["Sci-Fi", "Thriller", "Drama"],
    status: "completed",
    episodes: 24,
    synopsis: "A group of friends discover they can send messages to the past, altering the timeline.",
    year: 2011,
  },
  {
    id: "5",
    title: "Death Note",
    image: "/anime-poster.jpg",
    rating: 8.6,
    genre: ["Psychological", "Thriller", "Supernatural"],
    status: "completed",
    episodes: 37,
    synopsis: "A teenager finds a notebook that kills anyone whose name is written in it.",
    year: 2006,
  },
  {
    id: "6",
    title: "Naruto Shippuden",
    image: "/anime-poster.jpg",
    rating: 8.3,
    genre: ["Action", "Adventure", "Ninja"],
    status: "completed",
    episodes: 500,
    synopsis: "A ninja seeks recognition and dreams of becoming the strongest leader of his village.",
    year: 2007,
  },
]

export const episodeData: Record<string, Episode[]> = {
  "1": [
    {
      id: "1-1",
      number: 1,
      title: "To Your 2,000 Years in the Future",
      duration: 24,
      aired: "2013-04-07",
      description: "Humanity has been devastated by the sudden appearance of Titans.",
    },
    {
      id: "1-2",
      number: 2,
      title: "That Day: The Fall of Shiganshina, Part 1",
      duration: 24,
      aired: "2013-04-14",
      description: "The Colossal Titan appears and destroys the outer wall.",
    },
    {
      id: "1-3",
      number: 3,
      title: "That Day: The Fall of Shiganshina, Part 2",
      duration: 24,
      aired: "2013-04-21",
      description: "Eren witnesses the destruction and vows revenge.",
    },
  ],
  "2": [
    {
      id: "2-1",
      number: 1,
      title: "Cruelty",
      duration: 23,
      aired: "2019-04-06",
      description: "Tanjiro returns home to find his family slaughtered by demons.",
    },
    {
      id: "2-2",
      number: 2,
      title: "Trainer Sakonji Urokodaki",
      duration: 23,
      aired: "2019-04-13",
      description: "Tanjiro begins his training to become a demon slayer.",
    },
  ],
}
