import type { HomeBlogCard } from './blogListing';
import { featuredVideo, suzVideos, videoPath } from './suzVideos';

export const openingQuestion = 'What are you making room for this year?';

export const getConversationStarters = (story?: HomeBlogCard) => ({
  introduction: 'Start with one of Suz’s stories, then pull up a chair. Member names, stories, and conversations stay inside the group.',
  highlights: [
    ...(story ? [{
      title: story.id === 'give-your-dream-a-january' ? openingQuestion : 'What did Suz’s latest story bring to mind?',
      description: story.excerpt,
      href: '/blog/' + story.id,
      label: 'Read ' + story.title,
    }] : []),
    ...[featuredVideo, suzVideos[0]].map(video => ({
      title: video.question,
      description: video.description,
      href: videoPath(video),
      label: 'Watch ' + video.title,
    })),
  ],
});
