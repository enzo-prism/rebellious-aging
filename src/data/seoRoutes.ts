import { siteMetadata } from '../lib/siteMetadata';
import { suzVideos, videoImage, videoPath } from './suzVideos';
import { plantBasedTalk } from './plantBasedTalk';

export interface SeoRouteConfig {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  image?: string;
  noindex?: boolean;
}

export const seoRoutes: SeoRouteConfig[] = [
  {
    path: '/',
    title: 'Rebellious Aging | Age Boldly, Live Loudly',
    description:
      'Join Suz and women of all ages for honest stories about starting over, finding your style and trying something new. Pull up a chair. We saved you a seat.',
  },
  {
    path: '/our-story',
    title: 'Meet Suz & the Rebellious Aging Story',
    image: siteMetadata.author.image,
    description:
      'Meet Suzanne “Suz” Meinhardt, founder of Rebellious Aging. Read her story, from a vintage poster to a community where women of all ages are welcome.',
  },
  {
    path: '/welcome-letter',
    title: 'A Welcome from Suz',
    description:
      'A heartfelt welcome from Suz inviting women to join a bold movement centered on community, plant-strong nourishment, and confidence.',
  },
  {
    path: '/speaking-events',
    title: 'Speaking Events with Suz',
    description:
      "Explore Suz's talks, community presentations, and future speaking appearances as Rebellious Aging keeps growing.",
  },
  {
    path: '/retirement',
    title: 'Life After Retirement | Finding Purpose with Suz',
    description: 'What do you miss about work? What are you happy to leave behind? Explore Suz’s stories about identity, friendship and trying something new after retirement.',
    image: '/videos/vVUSrHxsnKA.webp',
  },
  {
    path: '/events',
    title: 'Community Events',
    description:
      'Tell Suz when you could join a free Zoom conversation and what you’d like to discuss. Look for dates in the private Facebook group.',
  },
  {
    path: '/dr-seuss',
    title: 'Dr. Seuss & Rebellious Aging',
    description:
      "Explore why Dr. Seuss's You're Only Old Once! resonates with Rebellious Aging through humor, healthcare satire, resilience, and Suz's Santa Cruz reading.",
    ogType: 'article',
  },
  {
    path: '/starter-kit',
    title: 'Rebellious Aging Starter Kit',
    description:
      'A gentle starter kit to begin with Nibble, Wiggle, Dazzle, and Gratefulness in the Rebellious Aging journey.',
  },
  {
    path: '/nutrition',
    title: 'What Is WFPB? Whole-Food, Plant-Based Eating for Beginners',
    description:
      'Explore the what, why, and how of Whole-Food, Plant-Based (WFPB) living with protocols, benefits, recipes, and expert-backed guidance.',
  },
  {
    path: '/pillars/health/nutrition-guide',
    title: 'Whole-Food, Plant-Based Nutrition Guide',
    description:
      'Dive into what to eat, what to crowd out, and how to read labels like a rebel with a printable WFPB roadmap for rebellious agers.',
  },
  {
    path: '/pillars/health/resource-guide',
    title: 'Plant-Based Books, Films & Resources',
    description:
      'A curated library of documentaries, books, cookbooks, websites, and talks to explore WFPB living at your own pace.',
  },
  {
    path: '/team',
    title: 'Meet the Rebellious Aging Team',
    description:
      'Meet the collaborators and creatives bringing the Rebellious Aging vision to life through photography, storytelling, and design.',
  },
  {
    path: '/contact',
    title: 'Contact Suz',
    description:
      'Reach out to Suz for plant-based guidance, speaking inquiries, or personalized support on your rebellious aging journey.',
  },
  {
    path: '/live-loud-hat',
    title: 'Rebellious Aging Hats: Live Loud! & the R',
    description:
      'See both Rebellious Aging hats, Live Loud! in green script and the R with its butterfly, then ask Suz for one from the next small batch.',
    image: '/hats/rebellious-aging-hats-og.jpg',
  },
  {
    path: '/facebook-group',
    title: 'Rebellious Aging Facebook Community',
    description:
      'Join the private Rebellious Aging Facebook group for daily inspiration, accountability, and plant-strong conversation.',
  },
  {
    path: '/video-series',
    title: 'Aging Boldly: Videos with Suz',
    description:
      'Watch Suz try line dancing at 84, talk about retirement and personal style, and spend time with Gabe. Read along with the transcripts.',
  },
  {
    path: '/wall-of-love',
    title: 'Wall of Love | Kind Words from the Rebellious Aging Community',
    description:
      'A wall of love for Suz: real comments from the Rebellious Aging community on TikTok and YouTube, celebrating confidence, courage, and aging boldly.',
  },
  {
    path: '/blog',
    title: 'Stories by Suz | Retirement, Style & Plant-Based Living',
    description:
      'Read Suz’s stories about finding purpose after retirement, dressing like yourself, eating more plants and making room for joy.',
  },
  {
    path: '/recipes',
    title: 'Whole-Food, Plant-Based Recipes',
    description:
      'Browse plant-powered recipes from quick weeknight meals to celebratory favorites, built for vibrant, rebellious aging.',
  },
  {
    path: '/recipes-for-a-better-summer',
    title: 'Recipes for a Better Summer',
    description:
      'Original summer recipe and event links from the T. Colin Campbell Center for Nutrition Studies, curated for Rebellious Aging readers.',
    ogType: 'article',
    image:
      'https://mcusercontent.com/51aa734ea43ee2d8487939510/images/71890411-4e18-397c-d89e-4a0d65471159.jpg',
  },
  {
    path: '/the-talk',
    title: 'The Talk with Suz | Plant-Based Guides, Books & Films',
    description:
      'Watch Suz\'s talk on whole-food, plant-based living and rebellious aging, then get the free guides, recommended books, and documentaries she shares.',
    ogType: 'article',
    image: plantBasedTalk.image,
  },
  ...suzVideos.map(video => ({
    path: videoPath(video),
    title: video.title,
    image: videoImage(video),
    description: video.description,
  })),
  {
    path: plantBasedTalk.path,
    title: plantBasedTalk.title,
    description: plantBasedTalk.description,
    image: plantBasedTalk.image,
  },
  {
    path: '/guides',
    title: 'Free Plant-Based Booklets & Guides',
    description:
      'Explore free plant-based guides from the Esselstyn Family Foundation and Center for Nutrition Studies, plus Suz’s four-page starter.',
  },
  {
    path: '/search',
    title: 'Search',
    description:
      'Search pillars, nutrition guides, blog posts, and videos to find exactly what you need on Rebellious Aging.',
    noindex: true,
  },
  {
    path: '/404',
    title: 'Page Not Found',
    description:
      'This page has gone rogue. Head back to the pillars, blog, or nutrition guide to keep aging rebelliously.',
    noindex: true,
  },
  {
    path: '/pillars/confidence',
    title: 'Confidence & Reinvention with Suz',
    description:
      'Find small ways to build confidence with Suz, from taking a first dance class to challenging the voice that tells you it’s too late.',
  },
  {
    path: '/pillars/style',
    title: 'Personal Style at Any Age',
    image: '/style/suz-pink-hat-denim-jacket.webp',
    description:
      'Express signature style with playful guidance, curated resources, and the Rebellious Aging style checklist.',
  },
  {
    path: '/pillars/health',
    title: 'Healthy Aging & Plant-Based Living',
    description:
      'Fuel longevity with Whole-Food, Plant-Based foundations, nutrition tools, and a daily health checklist.',
  },
  {
    path: '/pillars/gratitude',
    title: 'Gratitude & Purpose with Suz',
    description:
      'Discover how gratitude becomes a rebellious daily practice that fuels joy, resilience, and purpose in every season of life.',
  },
];

export const getSeoRouteByPath = (path: string) =>
  seoRoutes.find((route) => route.path === path);
