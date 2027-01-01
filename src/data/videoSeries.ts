export interface VideoSeriesContent {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  episodeNumber: number;
  duration: string;
  publishedDate: string;
}

export const videoSeriesData: VideoSeriesContent[] = [
  {
    id: "episode-1",
    title: "Introduction to Rebellious Aging",
    description: "Meet Suz and hear what got her asking who gets to decide how a woman should act at her age.",
    youtubeId: "gOiIN6jx_tM",
    episodeNumber: 1,
    duration: "12:34",
    publishedDate: "2024-01-15"
  },
  {
    id: "episode-2",
    title: "The Three Pillars of Rebellious Aging",
    description: "In this early conversation, Suz introduces three of her favorite subjects, confidence, style and health. She’s since added a fourth, gratitude.",
    youtubeId: "Gj6QCF-1uaI",
    episodeNumber: 2,
    duration: "7:36",
    publishedDate: "2024-01-22"
  },
  {
    id: "episode-3",
    title: "You're Never Too Old to Try Something New",
    description: "Break free from the limiting belief that age defines your possibilities. Discover how to embrace new adventures, learn new skills, and pursue dreams at any stage of life. Your rebellious journey is just beginning!",
    youtubeId: "lk-PF0XDJfE",
    episodeNumber: 3,
    duration: "4:42",
    publishedDate: "2024-01-29"
  },
  {
    id: "episode-4",
    title: "Live Loud: Taking Control of What's on Your Plate",
    description: "Embrace the power of living loudly and unapologetically while taking full control of what's on your plate—both literally and metaphorically. This episode explores how to make bold choices about your nutrition, your life, and your future, refusing to settle for anything less than what truly nourishes your rebellious spirit.",
    youtubeId: "1MEEGFPcn-I",
    episodeNumber: 4,
    duration: "7:59",
    publishedDate: "2024-08-12"
  }
];

export const videoSeriesInfo = {
  title: "Videos with Suz",
  subtitle: "Your guide to rebellious aging",
  description: "A pair of dancing boots still in the box. A good dog with too many tricks. A few of the things rattling around in Suz’s head."
};