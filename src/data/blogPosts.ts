import {
  isBlogPostVisible,
  type BlogVisibilityContext,
} from '../lib/blogSchedule';
import type { BlogListingCard, HomeBlogCard, LatestBlogCard } from './blogListing';
import { siteMetadata } from '../lib/siteMetadata';
import { blogSeoById } from './blogSeo';

export interface BlogPostMetadata {
  id: string;
  blogNumber: number;
  title: string;
  seoTitle?: string;
  excerpt: string;
  date: string;
  dateSort: Date;
  readTime: string;
  seoDescription?: string;
  /**
   * When true the post is gated behind a password. It is still listed in the
   * public blog index (shown grayed out with a "Private" lock badge) and is
   * reachable by direct link, but it is kept out of the sitemap, the on-site
   * search index, and search-engine indexing until the reader unlocks it.
   */
  gated?: boolean;
  /**
   * For gated previews: the day the post goes public. Surfaced as a
   * "Releasing …" label on the blog index card and the password gate.
   */
  releaseDate?: Date;
}

// Parsed from ISO date-only strings (UTC midnight), so format in UTC to keep the
// weekday/day from drifting in timezones behind UTC.
export const formatBlogReleaseDate = (date: Date) =>
  new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);

export const getBlogReleaseLabel = (post: BlogPostMetadata) =>
  post.releaseDate ? formatBlogReleaseDate(post.releaseDate) : undefined;

export const getBlogShareImage = (post: BlogPostMetadata) =>
  post.gated ? siteMetadata.defaultSocialImage : `/notes/${post.id}.png`;

export const getBlogPostSeoTitle = (post: BlogPostMetadata) =>
  blogSeoById[post.id]?.seoTitle?.trim() || post.seoTitle?.trim() || post.title;

export const getBlogPostSeoDescription = (post: BlogPostMetadata) =>
  blogSeoById[post.id]?.seoDescription?.trim() || post.seoDescription?.trim() || post.excerpt;

export const blogPosts: BlogPostMetadata[] = [
  {
    id: 'rebellious-guide-what-is-on-your-plate',
    title: 'The Rebellious Guide (What is on Your Plate)',
    excerpt: 'Let\'s set the table for something deliciously different. I am excited to talk with you about something that has transformed my life - the Whole Food Plant Based (WFPB) lifestyle.',
    date: '1/1/2025',
    dateSort: new Date('2025-01-01'),
    readTime: '8 min read',
    blogNumber: 1
  },
  {
    id: 'the-road-to-success-8-thoughts',
    title: 'The Road to Success: 8 Thoughts',
    excerpt: 'Eight powerful principles that pave the way to success: from hard work and patience to self-confidence and focus. Discover the mindset shifts that transform ordinary into extraordinary.',
    date: '1/2/2025',
    dateSort: new Date('2025-01-02'),
    readTime: '3 min read',
    blogNumber: 2
  },
  {
    id: 'wfpb-lifestyle-guide',
    title: 'A Quick Introduction and Guide to a Whole-Food Plant-Based (WFPB) Lifestyle',
    excerpt: 'The WFPB lifestyle is NOT a diet. It is a lifestyle which promotes better health, greater energy, and a deeper connection with the way humans chose to nourish themselves.',
    date: '1/3/2025',
    dateSort: new Date('2025-01-03'),
    readTime: '12 min read',
    blogNumber: 3
  },
  {
    id: 'a-love-letter-to-my-closet',
    title: 'A Love Letter to My Closet',
    excerpt: 'There was a time I dressed to impress. Now? I dress to express. My closet is no longer a holding pen for solid black.',
    date: '1/4/2025',
    dateSort: new Date('2025-01-04'),
    readTime: '10 min read',
    blogNumber: 4
  },
  {
    id: 'blueberries-and-wrinkles',
    title: 'Blueberries and Wrinkles, The Day I Knew I was Old.',
    excerpt: 'One bowl of wild blueberries, a casual walk out the door, and a bold little truth tucked into the confident grooves around my mouth—that was the day I knew I had crossed into "old" and the moment my rebellion revved up.',
    date: '1/5/2025',
    dateSort: new Date('2025-01-05'),
    readTime: '6 min read',
    blogNumber: 5
  },
  {
    id: 'gratitude-rebellious-soul',
    title: 'Gratitude and the Rebellious Soul',
    excerpt: 'Exploring the transformative power of gratitude in our journey toward rebellious aging. Discover how appreciation and thankfulness can reshape our perspective on life, aging, and personal growth.',
    date: '1/6/2025',
    dateSort: new Date('2025-01-06'),
    readTime: '15 min read',
    blogNumber: 6
  },
  {
    id: 'art-of-thriving-aging-expert',
    title: 'The Art of Thriving. What an Ageing Expert Wants You to Know',
    excerpt: 'Inspired by Dr. Kerry Burnight\'s wisdom on aging, this blog explores the concept of "joyspan" - living with connection, purpose, and soul-deep contentment that makes aging feel like a privilege.',
    date: '1/7/2025',
    dateSort: new Date('2025-01-07'),
    readTime: '12 min read',
    blogNumber: 7
  },
  {
    id: 'shop-window-aging-gracefully',
    title: 'What a Shop Window Taught Me About Aging Gracefully',
    excerpt: 'Who knew a shop window could deliver a life lesson? One early morning glance stopped me in my tracks and got me thinking about posture, presence, and how we carry ourselves through the years.',
    date: '1/8/2025',
    dateSort: new Date('2025-01-08'),
    readTime: '10 min read',
    blogNumber: 8
  },
  {
    id: 'set-record-straight-wfpb',
    title: 'It\'s Time to Set the Record Straight Regarding a Whole Food Plant Based Lifestyle',
    excerpt: 'Let\'s be honest. When you mention to other humans that you are eating mostly plants, the reactions range from curious to downright skeptical. Time to clear the air and debunk the myths.',
    date: '1/9/2025',
    dateSort: new Date('2025-01-09'),
    readTime: '8 min read',
    blogNumber: 9
  },
  {
    id: 'limiting-beliefs-not-boss',
    title: 'Shhh…That Voice in Your Head is Not the Boss of You',
    excerpt: 'Let\'s get one thing straight. Those whispers in your head saying you are too old, too late, not stylish enough, they are NOT the truth. They are old scripts, hand-me-down fears, and quite frankly, they are BORING!',
    date: '1/10/2025',
    dateSort: new Date('2025-01-10'),
    readTime: '9 min read',
    blogNumber: 10
  },
  {
    id: 'what-is-behind-limiting-beliefs',
    title: 'What is Behind Limiting Beliefs?',
    excerpt: 'The voices that taunt us, saying things like you are too old, or you are not enough, or you\'ll fail, are not a mystical curse. Here\'s the science behind it.',
    date: '1/11/2025',
    dateSort: new Date('2025-01-11'),
    readTime: '7 min read',
    blogNumber: 11
  },
  {
    id: 'wearing-who-you-are-style-rebellion',
    title: 'Wearing Who You Are, A Style Rebellion',
    excerpt: 'When it comes to aging and fashion, society hands us a beige cardigan and whispers "please, just fade away." Well thanks, but no thank you. Here at Rebellious Aging, we don\'t tone it down. WE TURN IT UP.',
    date: '1/12/2025',
    dateSort: new Date('2025-01-12'),
    readTime: '9 min read',
    blogNumber: 12
  },
  {
    id: 'the-new-classic-timeless-style',
    title: 'The New Classic, Timeless Style with a Rebellious Twist',
    excerpt: 'Fashion legends like Coco Chanel, Christian Dior, and Yves Saint Laurent gave the world timeless rules for elegance. As rebels we just give these rules a wink and twist them into something uniquely ours.',
    date: '1/14/2025',
    dateSort: new Date('2025-01-14'),
    readTime: '12 min read',
    blogNumber: 14
  },
  {
    id: 'bold-sassy-truth-wfpb',
    title: 'The Bold, Sassy Truth About a Whole Food Plant Based Lifestyle',
    excerpt: 'Who says aging gracefully has to be slow and quiet? Not me. I believe in aging rebelliously. With a plate full of vibrant colors, flavors, and life giving nutrients. A WFPB lifestyle isn\'t just about "rabbit food."',
    date: '1/13/2025',
    dateSort: new Date('2025-01-13'),
    readTime: '10 min read',
    blogNumber: 13
  },
  {
    id: 'wfpb-lifestyle-book-recommendations',
    title: 'WFPB Lifestyle Book Recommendations',
    excerpt: 'A comprehensive collection of essential books from leading plant-based nutrition experts and doctors to guide your whole food plant-based journey.',
    date: '1/15/2025',
    dateSort: new Date('2025-01-15'),
    readTime: '15 min read',
    blogNumber: 15
  },
  {
    id: 'boundaries-love-language',
    title: 'Are Boundaries a Love Language of Sorts?',
    excerpt: 'The Summer of 2025 has been one long crash course in awkward situations. Some mine, some borrowed from others, but all pointing to one glaring truth, I NEED BOUNDARIES.',
    date: '1/16/2025',
    dateSort: new Date('2025-01-16'),
    readTime: '12 min read',
    blogNumber: 16
  },
  {
    id: 'ditch-the-sweet-stuff',
    title: 'Ditch the Sweet Stuff',
    excerpt: 'Let\'s be honest, sugar is seductive. There is no upside to sugar. It sneaks into your morning coffee, whispers from your cookie jar, and struts through the grocery store in shiny packaging.',
    date: '1/17/2025',
    dateSort: new Date('2025-01-17'),
    readTime: '10 min read',
    blogNumber: 17
  },
  {
    id: 'eat-the-olive-not-the-oil',
    title: 'Eat the Olive, Not the Oil',
    excerpt: 'Oil has a shiny reputation. Olive oil, avocado oil, coconut oil—sure, they are marketed as “healthy fats,” but the truth is oil is oil and even the “best” versions are still calorie-dense, nutrient-poor processed foods.',
    date: '1/18/2025',
    dateSort: new Date('2025-01-18'),
    readTime: '11 min read',
    blogNumber: 18
  },
  {
    id: 'less-salt-more-sparkle',
    title: 'Less Salt, More Sparkle',
    excerpt: 'Let\'s be honest: salt has been riding high on its reputation as the magic dust that makes food taste better. Very fancy marketing, but let\'s cut through the hype, Salt is Salt.',
    date: '1/19/2025',
    dateSort: new Date('2025-01-19'),
    readTime: '12 min read',
    blogNumber: 19
  },
  {
    id: 'critical-thinking-secret-weapon-rebellious-aging',
    title: 'Critical Thinking: Your Secret Weapon for Rebellious Aging',
    excerpt: 'Critical Thinking is the rebel\'s power move. It is the ability to pause, question, and separate truth from noise. So instead of blindly accepting what you are told, ask: What\'s the evidence? Who benefits if I believe this? That is where the freedom and sparkle live.',
    date: '1/20/2025',
    dateSort: new Date('2025-01-20'),
    readTime: '10 min read',
    blogNumber: 20
  },
  {
    id: 'ultra-processed-trap-eat-whole-live-whole',
    title: 'The Ultra-Processed Trap: Eat Whole, Live Whole',
    excerpt: 'Did you know that more than HALF of the average American diet comes from ultra-processed food? 70-73% of the U.S. food supply is classified as ultra-processed. Discover why choosing whole foods over factory formulations is your path to vibrant health.',
    date: '1/21/2025',
    dateSort: new Date('2025-01-21'),
    readTime: '12 min read',
    blogNumber: 21
  },
  {
    id: 'if-not-now-when-new-beginnings',
    title: 'If Not Now, When? New Beginnings are up to YOU',
    excerpt: 'Have you ever scrolled through your feed when a phrase suddenly grabs you by the collar? "If not now, when?" stopped me cold. How many women are quietly living on autopilot? Rebellious Aging is about refusing to settle for bland.',
    date: '1/22/2025',
    dateSort: new Date('2025-01-22'),
    readTime: '8 min read',
    blogNumber: 22
  },
  {
    id: 'optimal-aging-colleen-murphy',
    title: 'Optimal Aging: As Seen Through the Lens of Princeton Professor Colleen Murphy',
    excerpt: 'A conversation between journalist Paul Von Zielbauer and Princeton Professor Colleen Murphy distilled the science of aging into practical, myth-busting tips. Exercise is NOT optional, sleep is your overnight cleaning crew, and food myths debunked.',
    date: '1/23/2025',
    dateSort: new Date('2025-01-23'),
    readTime: '10 min read',
    blogNumber: 23
  },
  {
    id: 'calorie-density-secret-seals-deal',
    title: 'Calorie Density: The Secret That Seals the Deal',
    excerpt: 'Managing weight doesn\'t have to be an uphill climb. When you choose the right foods, your body naturally regulates weight. The key is calorie density - the number of calories in a given weight of food. Plants hold the secret to eating until satisfied without overeating.',
    date: '1/24/2025',
    dateSort: new Date('2025-01-24'),
    readTime: '9 min read',
    blogNumber: 24
  },
  {
    id: 'join-rebellious-aging-facebook-group',
    title: 'Let\'s Continue the Conversation: Join The PRIVATE, Rebellious Aging Facebook Group',
    excerpt: 'Step into a private Facebook community where women gather to share stories, support, and the courage to live vibrantly while eating powerfully, living loudly, and aging boldly.',
    date: '1/25/2025',
    dateSort: new Date('2025-01-25'),
    readTime: '5 min read',
    blogNumber: 25
  },
  {
    id: 'strength-and-balance-for-the-win',
    title: 'Strength and Balance for the Win!',
    excerpt: 'As we age, movement becomes about confidence, balance, and extending our health span; strength and steady footing keep us vibrant.',
    date: '1/26/2025',
    dateSort: new Date('2025-01-26'),
    readTime: '9 min read',
    blogNumber: 26
  },
  {
    id: 'style-still-counts-make-it-yours-at-every-age',
    title: 'Style Still Counts, Make it Yours at Every Age',
    excerpt: 'Refuse invisibility: curate a wardrobe that loves you back, shop with intention, and let personal style shine brighter with every decade.',
    date: '1/27/2025',
    dateSort: new Date('2025-01-27'),
    readTime: '8 min read',
    blogNumber: 27,
    seoDescription: 'Style has no expiration date - declutter with purpose, invest in flattering pieces, and embrace elegance that reflects your rebellious spirit.'
  },
  {
    id: 'following-the-science-and-your-common-sense',
    title: 'Following the Science (and Your Common Sense)',
    excerpt: 'Science evolves, gurus shout, and agendas creep in—here’s how Suz navigates the noise by trusting evidence, curiosity, and a WFPB lifestyle that has stood the test of decades.',
    date: '1/28/2025',
    dateSort: new Date('2025-01-28'),
    readTime: '6 min read',
    blogNumber: 28,
    seoDescription: 'Cut through nutrition confusion with curiosity, credible mentors like Dr. Campbell and Dr. Esselstyn, and your own common sense.'
  },
  {
    id: 'graceful-maybe-rebellious-definitely',
    title: 'Graceful? Maybe. Rebellious? Definitely.',
    excerpt: 'Inspired by Farley Ledgerwood’s reminder that aging isn’t fading, Suz shares six habits to drop after 60 so you can move, nourish, feel, and say yes to yourself with a rebellious glow.',
    date: '1/29/2025',
    dateSort: new Date('2025-01-29'),
    readTime: '7 min read',
    blogNumber: 30,
    seoDescription: 'Let go of optional movement, 25-year-old eating, people pleasing, comparisons, bottled emotions, and grudges so your next decades feel bold, conscious, and sparkling.'
  },
  {
    id: 'how-the-food-supply-stacks-the-deck-against-you',
    title: 'How the Food Supply Stacks the Deck Against You!',
    excerpt: 'Nutrition scientist Kevin Hall, PhD, explains why today’s ultra-processed food environment makes overeating effortless, and why compassion plus strategy—not shame—belongs at the center of the conversation.',
    date: '1/30/2025',
    dateSort: new Date('2025-01-30'),
    readTime: '6 min read',
    blogNumber: 29,
    seoDescription: 'Shift from self-blame to awareness as UPFs, engineered calories, and system-level incentives fuel weight gain—and learn small steps to reclaim agency.'
  },
  {
    id: 'losing-weight-without-losing-your-sparkle',
    title: 'Losing Weight Without Losing Your Sparkle',
    excerpt: 'Weight loss does not have to dim your joy. A Whole Food Plant Based lifestyle lets you trade restriction for color, freedom, and sparkle while the science quietly supports lasting results.',
    date: '1/31/2025',
    dateSort: new Date('2025-01-31'),
    readTime: '9 min read',
    blogNumber: 31,
    seoDescription: 'Discover how a Whole Food Plant Based lifestyle delivers natural weight loss, steady energy, and confidence without calorie counting or deprivation.'
  },
  {
    id: 'retirement-fade-or-focus',
    title: 'Retirement! Fade or Focus',
    excerpt: 'Retirement can feel exhilarating and disorienting at the same time. Let’s map the emotional landscape, prepare beyond finances, and enter this new chapter with curiosity, structure, and sparkle.',
    date: '2/1/2025',
    dateSort: new Date('2025-02-01'),
    readTime: '9 min read',
    blogNumber: 32,
    seoDescription: 'Learn how to prepare emotionally, mentally, and practically for retirement so you trade fading away for focused reinvention, connection, and purpose.'
  },
  {
    id: 'plants-do-not-disappoint',
    title: 'Plants Do NOT Disappoint',
    excerpt: 'Plants show up honest, vibrant, and nourishing—invite them onto your plate to restore energy without conditions.',
    date: '2/2/2025',
    dateSort: new Date('2025-02-02'),
    readTime: '6 min read',
    blogNumber: 33,
    seoDescription: 'Why whole, unprocessed plants never disappoint and how welcoming more of them into your kitchen sparks honest nourishment at any age.'
  },
  {
    id: 'motion-is-not-negotiable',
    title: 'Motion is Not Negotiable',
    excerpt: 'Movement is essential self-care—here’s how Suz keeps showing up with walking, strength, balance, and playful consistency.',
    date: '2/3/2025',
    dateSort: new Date('2025-02-03'),
    readTime: '8 min read',
    blogNumber: 34,
    seoDescription: 'Discover why motion stays non-negotiable for Suz and how simple, steady routines keep bodies strong, sharp, and joyful at any age.'
  },
  {
    id: 'lifestyle-medicine-six-pillars',
    title: 'Lifestyle Medicine: The Six Pillars',
    excerpt: 'Lifestyle Medicine offers six evidence-backed pillars—food, movement, sleep, stress, connection, and low-risk choices—to help you age rebelliously.',
    date: '2/4/2025',
    dateSort: new Date('2025-02-04'),
    readTime: '10 min read',
    blogNumber: 35,
    seoDescription: 'Explore the six Lifestyle Medicine pillars from ACLM and how simple daily habits power food-as-medicine, movement, rest, calm, community, and safer choices.'
  },
  {
    id: 'balancing-act-why-practicing-balance-helps-you-stay-balanced',
    title: 'Balancing Act: Why Practicing Balance Helps You Stay Balanced',
    excerpt: 'Balance supports freedom, confidence, and every move you make. A few playful minutes of practice can help you feel steadier at any age.',
    date: '2/5/2025',
    dateSort: new Date('2025-02-05'),
    readTime: '3 min read',
    blogNumber: 36,
    seoDescription: 'Learn why balance changes with age and try simple daily exercises that build steadiness, mobility, confidence, and freedom.'
  },
  {
    id: 'seven-day-balance-challenge',
    title: '7 Day Balance Challenge',
    excerpt: 'Seven bite-sized daily balance drills to boost confidence, stability, and freedom in one focused week.',
    date: '2/6/2025',
    dateSort: new Date('2025-02-06'),
    readTime: '4 min read',
    blogNumber: 37,
    seoDescription: 'Follow Suz’s 7-day balance challenge—stand, walk, shift, and steady yourself with simple daily drills for lifelong stability.'
  },
  {
    id: 'the-pleasure-trap-why-it-is-not-your-fault',
    title: 'The Pleasure Trap (Why it is NOT Your Fault)',
    excerpt: 'Discover Dr. Doug Lisle’s framework for understanding why modern food, sedentary defaults, and endless stimulation hijack biology—and how to step out of the trap.',
    date: '2/7/2025',
    dateSort: new Date('2025-02-07'),
    readTime: '7 min read',
    blogNumber: 38,
    seoDescription: 'Learn how The Pleasure Trap explains cravings, why willpower isn’t broken, and how whole foods plus gentle routines reset biology at any age.'
  },
  {
    id: 'b12-the-little-vitamin-with-a-big-job',
    title: 'B12, The Little Vitamin With A Big Job',
    excerpt: 'Why vitamin B12 is essential for energy, cognition, nerves, and emotional resilience—and how smart supplementation keeps rebels thriving past 50.',
    date: '2/8/2025',
    dateSort: new Date('2025-02-08'),
    readTime: '8 min read',
    blogNumber: 39,
    seoDescription: 'Dr. Greger’s B12 guidance explained: spot deficiency signs, choose cyanocobalamin, and test smarter so aging boldly never runs on empty.'
  },
  {
    id: 'the-secret-strength-of-rest-days-why-pausing-makes-you-powerful',
    title: 'The Secret Strength of Rest Days, Why Pausing Makes You Powerful',
    excerpt: 'Rest does not mean you are slacking. Strategic recovery helps muscles repair, prevents injury, and keeps movement joyful after 55.',
    date: '2/9/2025',
    dateSort: new Date('2025-02-09'),
    readTime: '3 min read',
    blogNumber: 40,
    seoDescription: 'Discover why rest days build strength, support recovery, prevent injury, and keep exercise sustainable and motivating after 55.'
  },
  {
    id: 'the-secret-strength-of-rest-days',
    title: 'The Secret Strength of Rest Days and Why Pausing Makes You Powerful',
    excerpt:
      'Rest does not mean you are slacking. It means you are being smart. These strategic pauses keep strength, hormones, coordination, and motivation on your side.',
    date: '2/23/2026',
    dateSort: new Date('2026-02-23'),
    readTime: '5 min read',
    blogNumber: 59,
    seoDescription:
      'The truth that can feel counterintuitive: rest is not quitting. Learn how intentional pauses help women stay stronger, healthier, and more motivated.'
  },
  {
    id: 'the-15-second-shock-why-food-matters',
    title: 'The 15 Second Shock, Why Food Matters',
    excerpt: 'A jarring 15-second cancer statistic is a wake-up call to crowd out ultra-processed foods with colorful plants, movement, and intention.',
    date: '2/10/2025',
    dateSort: new Date('2025-02-10'),
    readTime: '7 min read',
    blogNumber: 41,
    seoDescription: 'Every 15 seconds a new cancer diagnosis lands - here is why food, movement, and choosing whole plants give you influence over your health span.'
  },
  {
    id: 'the-quiet-magic-of-consistency',
    title: 'The Quiet Magic of Consistency',
    excerpt: 'Consistency is the quiet hero that transforms health, confidence, and style through small daily actions after 55.',
    date: '2/11/2025',
    dateSort: new Date('2025-02-11'),
    readTime: '9 min read',
    blogNumber: 42,
    seoDescription: 'Discover how small, repeated choices around plants, movement, style, and self-compassion create rebellious results after 55.'
  },
  {
    id: 'the-weekend-epiphany-why-resting-is-the-new-rebellion',
    title: 'The Weekend Epiphany, Why Resting is the New Rebellion',
    excerpt: 'A quiet Saturday wake-up call turned weekends into sacred time for joy, softness, and honoring what truly nourishes you.',
    date: '2/12/2025',
    dateSort: new Date('2025-02-12'),
    readTime: '10 min read',
    blogNumber: 43,
    seoDescription: 'Reclaim weekends as rebellion—listen to your body, set boundaries with rest, and let joy-filled pauses fuel a vibrant life.'
  },
  {
    id: 'thanksgiving-recipes-plantstrong-favorites',
    title: 'Thanksgiving Recipes',
    excerpt: 'Suz shares her plantstrong Thanksgiving lineup—garlicky mashed potatoes, mushroom gravy, sweet potato casserole, super salad, pumpkin pie tart, stuffing, and cornbread.',
    date: '2/13/2025',
    dateSort: new Date('2025-02-13'),
    readTime: '14 min read',
    blogNumber: 44,
    seoDescription: 'Plantstrong Thanksgiving favorites with Ann Esselstyn’s mashed potatoes and gravy, sweet potato casserole, super salad, pumpkin pie tart, stuffing, and corn muffins.'
  },
  {
    id: 'when-joy-and-sorrow-share-a-seat-at-the-table',
    title: 'When Joy and Sorrow Share a Seat at the Table',
    excerpt: 'Holidays can hold belly laughs and tears at once—let joy and grief sit together so love keeps flowing.',
    date: '2/14/2025',
    dateSort: new Date('2025-02-14'),
    readTime: '7 min read',
    blogNumber: 45,
    seoDescription: 'Suz reflects on holidays after loss, how tears are love in motion, and why joy and sorrow can share space without canceling each other out.'
  },
  {
    id: 'passing-the-baton-thanksgiving-reflection',
    title: 'Passing the Baton, A Thanksgiving Reflection',
    excerpt: 'After 61 years of hosting, Suz hands the Thanksgiving baton to her daughter—honoring legacy, joy, and the evolution of family traditions.',
    date: '2/15/2025',
    dateSort: new Date('2025-02-15'),
    readTime: '9 min read',
    blogNumber: 46,
    seoDescription: 'Suz reflects on passing the Thanksgiving hosting legacy to her daughter, embracing change while keeping gratitude and warmth at the heart of the holiday.'
  },
  {
    id: 'time-is-calling-are-you-listening',
    title: 'Time is Calling. Are You Listening?',
    excerpt: 'Feeling the finiteness of time can be a clarifying gift—align your choices with what matters, and live with intentional joy and boldness.',
    date: '2/16/2025',
    dateSort: new Date('2025-02-16'),
    readTime: '6 min read',
    blogNumber: 47,
    seoDescription: 'Suz invites rebels to honor time as a teacher—choose joy, use your voice, invest in health, and align daily actions with what matters most.'
  },
  {
    id: 'the-original-rebellious-ager-diane-keaton',
    title: 'The Original Rebellious Ager, Diane Keaton',
    excerpt: 'Diane Keaton turned a personal uniform into power. Here are the style lessons she teaches about confidence, tailoring, humor, and standing out unapologetically.',
    date: '2/17/2025',
    dateSort: new Date('2025-02-17'),
    readTime: '7 min read',
    blogNumber: 48,
    seoDescription: 'Learn Diane Keaton’s rebel style playbook—signature looks, bold accessories, sharp tailoring, and humor—so you can own your lane at any age.'
  },
  {
    id: 'a-rebellious-aging-guide-to-dressing-like-you-mean-it',
    title: 'A Rebellious Aging Guide to Dressing Like YOU Mean It',
    excerpt: 'Claim your right to be seen—dress with color, signature pieces, and unapologetic confidence that feels like you.',
    date: '2/18/2025',
    dateSort: new Date('2025-02-18'),
    readTime: '6 min read',
    blogNumber: 49,
    seoDescription:
      'A rebellious aging style manifesto: wear what makes your soul hum, refuse invisibility, and blend comfort with bold expression without apology.'
  },
  {
    id: 'when-the-voice-gets-loud-limiting-beliefs',
    title: 'When the Voice Gets Loud/ A Rebellious Aging Reflection on Limiting Beliefs',
    excerpt: 'Even at 83.5, the old whispers try to shrink us. Here is how to answer them with courage, action, and self-compassion.',
    date: '2/19/2025',
    dateSort: new Date('2025-02-19'),
    readTime: '8 min read',
    blogNumber: 50,
    seoDescription:
      'Limiting beliefs shout loudly at any age—learn how to move before fear freezes you, borrow courage from Brene Brown and Mel Robbins, and choose new thoughts.'
  },
  {
    id: 'beginning-again-gentle-reminder-year-ahead',
    title: 'Beginning Again. A Gentle Reminder for the Year Ahead',
    excerpt:
      'January arrives boldly, but the most rebellious start may be a gentle one—listening inward, moving with care, and coming home to yourself.',
    date: '1/1/2026',
    dateSort: new Date('2026-01-01'),
    readTime: '6 min read',
    blogNumber: 51,
    seoDescription:
      'A gentle rebellion for the new year: begin without hustle, listen inward, and treat aging as a relationship with time, not a race.'
  },
  {
    id: 'meet-enzo-collaboration-across-generations',
    title: 'Meet Enzo: A Collaboration Across Generations',
    excerpt:
      'Meet Enzo Sison, the creative partner helping bring Rebellious Aging to life, and the cross-generational collaboration behind it.',
    date: '1/2/2026',
    dateSort: new Date('2026-01-02'),
    readTime: '4 min read',
    blogNumber: 52,
    seoDescription:
      'Meet Enzo Sison and the cross-generational partnership that turns Rebellious Aging ideas into grounded, meaningful work.'
  },
  {
    id: 'protein-panic-are-we-really-not-getting-enough',
    title: 'The Protein Panic: Are We Really Not Getting Enough?',
    excerpt:
      'Protein panic is everywhere, but deficiency is rare in the U.S. A balanced, calorie-adequate diet meets protein needs without hype.',
    date: '1/3/2026',
    dateSort: new Date('2026-01-03'),
    readTime: '7 min read',
    blogNumber: 53,
    seoDescription:
      'The protein panic is overblown. Most adults already meet protein needs, especially with a balanced, calorie-adequate plant-forward diet.'
  },
  {
    id: 'unapologetic-style-2026-stop-asking-permission',
    title: 'Unapologetic Style: What If 2026 is the Year You Stop Asking Permission',
    excerpt:
      '2026 is the year to stop asking permission and start expressing yourself through bold, confident style and intentional choices.',
    date: '1/4/2026',
    dateSort: new Date('2026-01-04'),
    readTime: '6 min read',
    blogNumber: 54,
    seoDescription:
      'Unapologetic style for 2026: stop asking permission, embrace color, confident statements, and fashion that matches your inner energy.'
  },
  {
    id: 'i-dont-need-to-be-perfect-i-just-need-to-keep-going',
    title: 'I Don’t Need to be Perfect. I Just Need to Keep Going',
    excerpt:
      'Perfection is a trap that keeps us stuck. Real confidence is built by showing up, staying present through discomfort, and taking the next step anyway.',
    date: '2/1/2026',
    dateSort: new Date('2026-02-01'),
    readTime: '6 min read',
    blogNumber: 55,
    seoDescription:
      'A rebellious reminder that confidence does not require perfection—just the courage to keep going, stay with yourself, and take one honest step at a time.'
  },
  {
    id: 'thrifting-as-a-quiet-act-of-rebellion',
    title: 'Thrifting as a Quiet Act of Rebellion',
    excerpt:
      'In a world that pushes faster and newer, thrifting invites intention, creativity, and individuality over excess.',
    date: '2/20/2026',
    dateSort: new Date('2026-02-20'),
    readTime: '5 min read',
    blogNumber: 56,
    seoDescription:
      'Thrifting is a thoughtful style rebellion that values story, craftsmanship, sustainability, and intentional choices over fast fashion pressure.'
  },
  {
    id: 'aging-myths-self-doubt-oatmeal-lessons',
    title: 'Aging Myths, Self Doubt and Oatmeal: Lessons From an Offhand Comment',
    excerpt:
      'One careless comment sparked self-doubt, but the deeper lesson was clear: vet your sources and do not hand over your confidence.',
    date: '2/21/2026',
    dateSort: new Date('2026-02-21'),
    readTime: '6 min read',
    blogNumber: 57,
    seoDescription:
      'A reminder to challenge nutrition myths, trust credible evidence, and protect your confidence from random opinions and fear-based noise.'
  },
  {
    id: 'what-happens-to-vegetables-after-harvest',
    title: 'What Happens to Vegetables After Harvest? After You Chop Them?',
    excerpt:
      'Fresh matters, but not perfectly fresh: learn how storage, temperature, chopping, and cooking affect nutrients in real life.',
    date: '2/22/2026',
    dateSort: new Date('2026-02-22'),
    readTime: '7 min read',
    blogNumber: 58,
    seoDescription:
      'How nutrient retention really works after harvest: what declines quickly, what stays stable, and practical ways to keep vegetables nourishing.'
  },
  {
    id: 'prime-not-past-it-refuse-invisibility',
    title: 'Prime, Not Past It',
    excerpt:
      'Here are 10 style moves that say you are in your prime, not past it—intentional, alive, and unapologetically visible.',
    date: '2/23/2026',
    dateSort: new Date('2026-02-23'),
    readTime: '5 min read',
    blogNumber: 60,
    seoDescription:
      'A practical 10-point style guide to look intentional and alive at every age: structure, color, fit, editing, posture, and presence.'
  },
  {
    id: 'what-stayed-with-me-after-livelong-womens-conference',
    title: 'What Stayed With Me After the Livelong Women’s Conference',
    excerpt:
      'Suz reflects on evidence-based women’s health, movement, food, connection, source-vetting, and becoming the CEO of your own health.',
    date: '4/2026',
    dateSort: new Date('2026-04-18'),
    readTime: '5 min read',
    blogNumber: 61,
    seoDescription:
      'Suz reflects on the Livelong Women’s Conference, source-vetting, movement, food, connection, and becoming CEO of your own health.'
  },
  {
    id: 'fashion-vs-style-at-this-stage-of-life',
    title: 'My Reflections About Fashion vs. Style at This Stage of Life',
    excerpt:
      'Fashion asks women to keep up, but style asks something deeper: do I feel like myself in this?',
    date: '5/2026',
    dateSort: new Date('2026-05-17'),
    readTime: '3 min read',
    blogNumber: 62,
    seoDescription:
      'Suz reflects on fashion versus style after 55, self-permission, visibility, confidence, and dressing in alignment with who you are now.'
  },
  {
    id: 'what-even-is-my-style-anymore',
    title: 'What Even is My Style Anymore?',
    excerpt:
      'A practical closet reflection for uncovering your personal style through favorite pieces, patterns, feeling words, and alignment.',
    date: '5/2026',
    dateSort: new Date('2026-05-17T01:00:00'),
    readTime: '3 min read',
    blogNumber: 63,
    seoDescription:
      'Use Suz’s five-step style exercise to rediscover what feels authentic, energized, visible, and aligned at this stage of life.'
  },
  {
    id: 'balance-is-a-practice-not-a-test',
    title: 'Balance is a Practice, Not a Test',
    excerpt:
      'Balance is not something you either have or do not have. It is a skill you can build slowly, intentionally, and confidently.',
    date: '5/2026',
    dateSort: new Date('2026-05-18'),
    readTime: '4 min read',
    blogNumber: 64,
    seoDescription:
      'Learn why balance improves with practice, how slow movement builds mastery, and five simple balance exercises for confident aging.'
  },
  {
    id: 'retirement-freedom-or-identity-crisis',
    title: 'Retirement: Freedom or a Full-Time Identity Crisis?',
    excerpt:
      'Retirement is not just a financial milestone. It is a redesign of routine, identity, purpose, contribution, and possibility.',
    date: '5/2026',
    dateSort: new Date('2026-05-18T01:00:00'),
    readTime: '4 min read',
    blogNumber: 65,
    seoDescription:
      'Suz explores retirement as emotional preparation, identity redesign, purpose, contribution, and one of life’s richest seasons.'
  },
  {
    id: 'the-cage-was-never-locked',
    title: 'The Cage Was Never Locked',
    excerpt:
      'What if the door to confidence, visibility, and becoming was open all along? Suz reflects on imposter syndrome, self-permission, and stepping through.',
    date: '5/2026',
    dateSort: new Date('2026-05-20'),
    readTime: '5 min read',
    blogNumber: 66,
    seoDescription:
      'Suz reflects on imposter syndrome, self-permission, visibility, and the freeing realization that the cage was never locked.'
  },
  {
    id: 'signs-you-are-beginning-to-uncage',
    title: 'Signs You Are Beginning to Uncage',
    excerpt:
      'Uncaging often begins quietly: asking what you want, becoming honest with yourself, protecting peace, and remembering you are not done becoming.',
    date: '5/2026',
    dateSort: new Date('2026-05-22'),
    readTime: '4 min read',
    blogNumber: 67,
    seoDescription:
      'Recognize the subtle signs of uncaging, from asking what you want to protecting your peace and seeing aging as an unfolding.'
  },
  {
    id: 'an-uncaged-woman-is-not-always-comfortable',
    title: 'An Uncaged Woman is Not Always Comfortable',
    excerpt:
      'Uncaging can feel awkward, sketchy, and new. Suz reframes discomfort as a sign of growth instead of a reason to shrink back.',
    date: '5/2026',
    dateSort: new Date('2026-05-22T01:00:00'),
    readTime: '3 min read',
    blogNumber: 68,
    seoDescription:
      'Suz explores why uncaging is not always comfortable, and how fear, visibility, and newness can become signs of growth.'
  },
  {
    id: 'women-are-not-men',
    title: 'Women Are NOT Men',
    excerpt:
      'After the Livelong Women’s Conference, Suz reflects on why women deserve research, symptom standards, dosing, and healthcare conversations that truly include them.',
    date: '5/2026',
    dateSort: new Date('2026-05-23'),
    readTime: '4 min read',
    blogNumber: 69,
    seoDescription:
      'Suz reflects on women’s health, medical research, self-advocacy, and why women deserve healthcare standards that truly reflect their bodies.'
  },
  {
    id: 'the-accidental-blogger',
    title: 'The Accidental Blogger',
    excerpt:
      'Suz never planned to become a blogger. One uncomfortable door at a time, writing became the path that helped her uncage her own voice.',
    date: '5/2026',
    dateSort: new Date('2026-05-24'),
    readTime: '5 min read',
    blogNumber: 70,
    seoDescription:
      'Suz shares how caregiving, learning, volunteering, coaching, and writing led her to become an accidental blogger and find her voice.'
  },
  {
    id: 'the-class-you-cannot-take',
    title: 'The Class You Cannot Take',
    excerpt:
      'Suz reflects on the lesson no class can teach: at some point, preparation has to become courage, experience, and beginning before you feel ready.',
    date: '6/2026',
    dateSort: new Date('2026-06-02'),
    readTime: '3 min read',
    blogNumber: 71,
    seoDescription:
      'Suz reflects on courage, experience, self-belief, and why some of life’s most important lessons only arrive after you begin.'
  },
  {
    id: 'the-superpower-i-did-not-know-i-had',
    title: 'The Superpower I Did Not Know I Had',
    excerpt:
      'Suz reflects on six years of showing up one class, book, meeting, conversation, and blog at a time, and the quiet evidence that consistency builds.',
    date: '6/2026',
    dateSort: new Date('2026-06-03'),
    readTime: '4 min read',
    blogNumber: 72,
    seoDescription:
      'Suz reflects on six years of showing up, building confidence through evidence, and discovering consistency as a quiet superpower.'
  },
  {
    id: 'consistency-the-superpower-nobody-talks-about',
    title: 'Consistency, The Superpower Nobody Talks About',
    excerpt:
      'Consistency may not be flashy, but Suz sees it as the force behind momentum, growth, and staying in the game one ordinary day at a time.',
    date: '6/2026',
    dateSort: new Date('2026-06-03T01:00:00'),
    readTime: '3 min read',
    blogNumber: 73,
    seoDescription:
      'Suz explores why consistency, not perfection or speed, is the quiet superpower that builds momentum and changes everything over time.'
  },
  {
    id: 'what-if-superpowers-are-real',
    title: 'What If Superpowers Are Real?',
    excerpt:
      'Suz wonders whether ordinary-seeming gifts like consistency, curiosity, listening, and kindness may be the real superpowers hiding in plain sight.',
    date: '6/2026',
    dateSort: new Date('2026-06-23'),
    readTime: '4 min read',
    blogNumber: 74,
    seoDescription:
      'Suz reflects on human superpowers, why natural gifts are easy to overlook, and how noticing them can help us honor and share what makes us uniquely useful.'
  },
  {
    id: 'how-do-you-discover-your-superpower',
    title: 'How Do You Discover Your Superpower?',
    excerpt:
      'Suz follows the clues to discovering a superpower: what others ask from you, what feels easy, what has always been there, and what makes time disappear.',
    date: '6/2026',
    dateSort: new Date('2026-06-25'),
    readTime: '3 min read',
    blogNumber: 75,
    seoDescription:
      'Suz shares practical clues for discovering your superpower by noticing patterns, ease, lifelong roles, outside feedback, and the activities that energize you.'
  },
  {
    id: 'the-problem-with-superpowers',
    title: 'The Problem With Superpowers',
    excerpt:
      'Suz challenges the idea that superpowers have to be flashy, singular, effortless, famous, or profitable, and reminds us that gifts count when they help someone.',
    date: '6/2026',
    dateSort: new Date('2026-06-30'),
    readTime: '3 min read',
    blogNumber: 76,
    seoDescription:
      'Suz explores why superpowers do not have to be big, singular, effortless, famous, or profitable to make a meaningful difference.'
  },
  {
    id: 'do-superpowers-change',
    title: 'Do Superpowers Change?',
    excerpt:
      'Suz reflects on curiosity, reinvention, and aging, wondering whether superpowers change or simply reveal the steady core that has always been there.',
    date: '7/2026',
    dateSort: new Date('2026-07-02'),
    readTime: '2 min read',
    blogNumber: 77,
    seoDescription:
      'Suz reflects on whether superpowers change with age, or whether the same core gifts simply express themselves through different seasons of life.'
  },
  {
    id: 'the-superpower-epilogue',
    title: 'The Superpower Epilogue',
    excerpt:
      'Suz closes the superpower series with a quieter discovery: the search was less about finding one gift and more about coming home to herself.',
    date: '7/2026',
    dateSort: new Date('2026-07-07'),
    readTime: '2 min read',
    blogNumber: 78,
    seoDescription:
      'Suz closes the superpower series by reframing the search as becoming, self-recognition, and collecting evidence of who she has become.'
  },
  {
    id: 'is-being-ferociously-independent-a-good-thing',
    title: 'Is Being Ferociously Independent a Good Thing?',
    excerpt:
      'Suz questions whether fierce independence always serves us, and whether accepting help can be wisdom instead of weakness.',
    date: '7/2026',
    dateSort: new Date('2026-07-07T01:00:00'),
    readTime: '3 min read',
    blogNumber: 79,
    seoDescription:
      'Suz reflects on fierce independence, accepting help, and the wisdom of letting others experience the joy of being useful.'
  },
  {
    id: 'the-gift-i-almost-forgot-to-accept',
    title: 'The Gift I Almost Forgot to Accept',
    excerpt:
      'After offering help to a friend, Suz sees independence from the other side and realizes accepting help can be a gift of connection.',
    date: '7/2026',
    dateSort: new Date('2026-07-07T02:00:00'),
    readTime: '3 min read',
    blogNumber: 80,
    seoDescription:
      'Suz reflects on help, independence, friendship, and why accepting kindness can give someone else the joy of being useful.'

  },
  {
    id: 'the-day-my-ankles-stole-the-show',
    title: 'The Day My Ankles Stole the Show',
    excerpt:
      'Suz arrives at a Father’s Day gathering expecting her rose satin skirt to shine, only to find six inches of self-tanned ankle stealing the spotlight.',
    date: '7/7/2026',
    dateSort: new Date('2026-07-07T03:00:00'),
    readTime: '4 min read',
    blogNumber: 81,
    seoDescription:
      'Suz shares a funny Father’s Day style story about confidence, self-tanner, being noticed in unexpected ways, and choosing to be fully yourself at any age.'
  },
  {
    id: 'curiosity-is-the-courage-to-let-your-life-surprise-you',
    title: 'Curiosity is the Courage to Let Your Life Surprise You',
    excerpt:
      'Suz discovers that curiosity comes before confidence and invites us to trade certainty for the courage to explore what might happen next.',
    date: '7/14/2026',
    dateSort: new Date('2026-07-14T01:00:00'),
    readTime: '2 min read',
    blogNumber: 82,
    seoDescription:
      'Suz reflects on curiosity, courage, confidence, and why giving life permission to surprise us can open the door to meaningful change.'
  },
  {
    id: 'the-power-of-the-pivot',
    title: 'The Power of the Pivot',
    excerpt:
      'Curiosity opens the door, but a pivot takes us through it. Suz reframes changing direction as wisdom, attention, and growth rather than failure.',
    date: '7/14/2026',
    dateSort: new Date('2026-07-14T02:00:00'),
    readTime: '3 min read',
    blogNumber: 83,
    seoDescription:
      'Suz explores the power of pivoting, paying attention, and changing direction when new possibilities fit better than the original plan.'
  },
  {
    id: 'looking-back',
    title: 'Looking Back',
    excerpt:
      'Looking back, Suz sees that life’s detours, decisions, and unexpected turns were not wasted—they were quietly shaping who she was becoming.',
    date: '7/14/2026',
    dateSort: new Date('2026-07-14T03:00:00'),
    readTime: '3 min read',
    blogNumber: 84,
    seoDescription:
      'Suz reflects on life in reverse and how curiosity, pivots, detours, and unexpected turns reveal the story of who we are becoming.'
  },
  {
    id: 'when-science-finally-caught-up-with-my-birthdays',
    title: 'When Science Finally Caught Up With My Birthdays',
    excerpt:
      'Suz reflects on the physical seasons of aging, the science behind sudden biological shifts, and greeting each new chapter with curiosity.',
    date: '7/17/2026',
    dateSort: new Date('2026-07-17'),
    readTime: '4 min read',
    blogNumber: 85,
    seoDescription:
      'Suz reflects on birthdays, the physical seasons of aging, research into biological turning points, and choosing to greet change with curiosity.'
  },
  {
    id: 'awareness-must-precede-action',
    title: 'Awareness Must Precede Action',
    excerpt:
      'Suz explores the small pause between impulse and action, where awareness makes wiser choices and meaningful change possible.',
    date: '7/26/2026',
    dateSort: new Date('2026-07-26T01:00:00'),
    readTime: '2 min read',
    blogNumber: 86,
    seoDescription:
      'Suz reflects on awareness, autopilot, everyday choices, and why meaningful change begins by noticing before taking action.'
  },
  {
    id: 'five-seconds',
    title: 'Five Seconds',
    excerpt:
      'Suz shares how a five-second countdown helped her move before doubt, fear, and hesitation could take over.',
    date: '7/26/2026',
    dateSort: new Date('2026-07-26T02:00:00'),
    readTime: '3 min read',
    blogNumber: 87,
    seoDescription:
      'Suz shares how the 5 Second Rule helped her act through fear, begin blogging, build Rebellious Aging, and make tiny moments of courage count.'
  },
  {
    id: 'nobody-is-thinking-about-you-as-much-as-you-think-they-are',
    title: 'Nobody is Thinking About You (As Much As You Think They Are)',
    excerpt:
      'Suz lets go of imagined opinions and discovers the freedom to ask what she thinks, wants, and believes about her own life.',
    date: '7/26/2026',
    dateSort: new Date('2026-07-26T03:00:00'),
    readTime: '3 min read',
    blogNumber: 88,
    seoDescription:
      'Suz reflects on fear of judgment, imagined opinions, authenticity, and the freedom that comes from thinking for yourself.'
  },
  {
    id: 'and-just-like-that',
    title: 'And Just Like That…',
    excerpt:
      'Suz reflects on the quiet accumulation of ordinary choices, moments, and acts of courage that shape a life over time.',
    date: '7/29/2026',
    dateSort: new Date('2026-07-29'),
    readTime: '3 min read',
    blogNumber: 89,
    seoDescription:
      'Suz reflects on how confidence, health, relationships, and courage grow through small ordinary moments rather than sudden transformation.'
  },
  {
    id: 'the-signature-that-started-talking',
    title: 'The Signature That Started Talking',
    excerpt:
      'A changing signature inspires Suz to practice her handwriting, pay closer attention, and stay connected to her remarkable mind.',
    date: '7/30/2026',
    dateSort: new Date('2026-07-30T01:00:00'),
    readTime: '4 min read',
    blogNumber: 90,
    seoDescription:
      'Suz turns daily handwriting practice into an exercise in awareness, curiosity, and staying connected to her mind as she ages.'
  },
  {
    id: 'nobody-applauds-the-roots',
    title: 'Nobody Applauds the Roots',
    excerpt:
      'Suz compares new projects and personal growth to a garden, where the most important work happens quietly beneath the surface.',
    date: '7/30/2026',
    dateSort: new Date('2026-07-30T02:00:00'),
    readTime: '4 min read',
    blogNumber: 91,
    seoDescription:
      'Suz reflects on patience, consistency, quiet progress, and why unseen roots matter when growing a project, dream, or new life chapter.'
  },
  {
    id: 'become-her-first',
    title: 'Become "HER" First',
    excerpt:
      'Suz invites women in transition to stop hunting for the next job and start becoming the person they want to be.',
    date: '8/10/2026',
    dateSort: new Date('2026-08-10'),
    readTime: '3 min read',
    blogNumber: 92,
    seoDescription:
      'Suz reflects on career transitions, identity, and why asking who you want to become is more powerful than asking what to do next.'
  },
  {
    id: 'awareness-is-the-work',
    title: 'Awareness is the Work',
    excerpt:
      'Suz follows up on becoming her first with ten areas of noticing, so awareness can come before the next decision.',
    date: '8/14/2026',
    dateSort: new Date('2026-08-14'),
    readTime: '5 min read',
    blogNumber: 93,
    seoDescription:
      'Suz invites women in transition to slow down, meet themselves, and use ten areas of awareness before deciding what comes next.'
  },
  {
    id: 'the-front-is-marketing-the-back-is-information',
    title: 'The Front is Marketing. The Back is Information.',
    excerpt:
      'Suz turns a no-sugar chocolate label around and explains why the front of a package is marketing while the back holds the information we need.',
    date: '8/30/2026',
    dateSort: new Date('2026-08-30T01:00:00'),
    readTime: '4 min read',
    blogNumber: 94,
    seoDescription:
      'Suz explores health halos, hidden sweeteners, ingredient lists, and why informed food choices begin by turning the package around.'
  },
  {
    id: 'the-ship-hasnt-sailed',
    title: 'The Ship Hasn’t Sailed',
    excerpt:
      'Suz challenges the stories behind “too late” and invites us to see today’s abilities as a starting point rather than a final verdict.',
    date: '8/30/2026',
    dateSort: new Date('2026-08-30T02:00:00'),
    readTime: '3 min read',
    blogNumber: 95,
    seoDescription:
      'Suz reflects on strength, modification, beginning again, and why the ship may still be waiting at the dock.'
  },
  {
    id: 'keep-the-truth-change-the-route',
    title: 'Keep the Truth. Change the Route.',
    excerpt:
      'Suz reframes a thoughtful pivot as awareness in action: keep the message, purpose, or destination that matters and find a better route.',
    date: '8/30/2026',
    dateSort: new Date('2026-08-30T03:00:00'),
    readTime: '4 min read',
    blogNumber: 96,
    seoDescription:
      'Suz explores how changing our words, pace, format, or direction can protect what matters without abandoning the goal.'
  },
  {
    id: 'when-the-door-cracks-open',
    title: 'When the Door Cracks Open',
    excerpt:
      'Suz shares how one quote and Enzo’s encouragement helped her walk through fear into websites, videos, blogs, and new beginnings at 83.',
    date: '8/30/2026',
    dateSort: new Date('2026-08-30T04:00:00'),
    readTime: '5 min read',
    blogNumber: 97,
    seoDescription:
      'Suz reflects on fear, courage, becoming, and the doors that opened when she stopped waiting to feel fearless.'
  },
  {
    id: 'the-stories-we-tell-ourselves',
    title: 'The Stories We Tell Ourselves',
    excerpt:
      'Suz asks us to notice the old stories that sound like facts, understand what they protected, and question what they may now be costing us.',
    date: '8/31/2026',
    dateSort: new Date('2026-08-31T01:00:00'),
    readTime: '5 min read',
    blogNumber: 98,
    seoDescription:
      'Suz explores limiting stories, protection, confinement, and the awareness that can loosen the bars around our possibilities.'
  },
  {
    id: 'you-are-still-holding-the-pen',
    title: 'You Are Still Holding The Pen',
    excerpt:
      'Suz moves from awareness to action, showing how a fuller truth and one small piece of evidence can begin rewriting an old story.',
    date: '8/31/2026',
    dateSort: new Date('2026-08-31T02:00:00'),
    readTime: '4 min read',
    blogNumber: 99,
    seoDescription:
      'Suz offers questions and small actions for replacing limiting narratives with fuller truths, one new piece of evidence at a time.'
  },
  {
    id: 'a-marker-beside-the-road',
    title: 'A Marker Beside The Road',
    excerpt:
      'At Blog 100, Suz pauses to honor the distance traveled, the small steps that accumulated, and the becoming that continues beyond the marker.',
    date: '8/31/2026',
    dateSort: new Date('2026-08-31T03:00:00'),
    readTime: '3 min read',
    blogNumber: 100,
    seoDescription:
      'Suz celebrates 100 blogs as a marker beside the road, proof that beginning, curiosity, consistency, and small steps can build a life.'
  },
  {
    id: 'stuck-is-a-place-not-an-identity',
    title: 'Stuck is a Place Not an Identity',
    excerpt:
      'Suz explores what feeling stuck may really be telling us, and why one small, honest step is enough to press the restart button.',
    date: '9/18/2026',
    dateSort: new Date('2026-09-18T04:00:00'),
    readTime: '5 min read',
    blogNumber: 101,
    seoDescription:
      'Suz reframes stuckness as a place, not an identity, with honest questions and one small step to begin again.'
  },
  {
    id: 'hard-is-not-the-same-as-impossible',
    title: 'Hard is NOT the Same as Impossible',
    excerpt:
      'Suz writes that hard is not the same as impossible, and that the challenges we choose can build courage, confidence, and resilience.',
    date: '9/18/2026',
    dateSort: new Date('2026-09-18T05:00:00'),
    readTime: '4 min read',
    blogNumber: 102,
    seoDescription:
      'Suz explores choosing hard things on purpose, and why courage, confidence, and resilience are built by facing what feels difficult.'
  },
  {
    id: 'i-forgot-how-to-weekend',
    title: 'I Forgot How to Weekend',
    excerpt:
      'Suz notices she forgot how to weekend, and begins reclaiming a little time for rest after years of caregiving, rebuilding, and becoming.',
    date: '9/19/2026',
    dateSort: new Date('2026-09-19T04:00:00'),
    readTime: '5 min read',
    blogNumber: 103,
    seoDescription:
      'Suz reflects on powering through caregiving and reinvention, then learning to protect a little time for simply being.'
  },
  {
    id: 'the-power-of-doing-nothing',
    title: 'The Power of Doing Nothing',
    excerpt:
      'After reclaiming her weekend, Suz tries something radical: actually doing nothing, and wonders whether rest is where life catches up with us.',
    date: '9/23/2026',
    dateSort: new Date('2026-09-23T04:00:00'),
    readTime: '4 min read',
    blogNumber: 104,
    seoDescription:
      'Suz explores the guilt and discomfort of doing nothing, and why rest, white space, and unproductive moments may be part of being fully alive.'
  },
  {
    id: 'you-are-not-lost-you-are-between-identities',
    title: 'You Are Not Lost, You Are Between Identities',
    excerpt:
      'When familiar roles loosen or disappear, Suz suggests we may not be lost at all, just between who we have been and who we are becoming.',
    date: '9/23/2026',
    dateSort: new Date('2026-09-23T05:00:00'),
    readTime: '4 min read',
    blogNumber: 105,
    seoDescription:
      'Suz reframes life transitions as the space between identities, a workshop for curiosity and experimentation rather than a waiting room.'
  },
  {
    id: 'dont-trip-over-what-is-behind-you',
    title: 'Don’t Trip Over What Is Behind You',
    excerpt:
      'Suz writes that the past deserves to be acknowledged, but not unlimited authority over what happens next. Take the lesson. Leave the luggage.',
    date: '9/24/2026',
    dateSort: new Date('2026-09-24T04:00:00'),
    readTime: '2 min read',
    blogNumber: 106,
    seoDescription:
      'Suz explores the difference between remembering the past and dragging it behind us, and how to keep the lesson while leaving the weight.'
  },
  {
    id: 'birthing-your-authentic-self',
    title: "Birthing Your Authentic Self",
    excerpt: "Suz invites us to let our outward choices align with our inner values, giving our authentic selves room, courage, and time to emerge.",
    date: '9/29/2026',
    dateSort: new Date('2026-09-29T04:00:00'),
    readTime: '2 min read',
    blogNumber: 107,
    seoDescription: "Suz explores authenticity, honest choices, and aligning your life with your values rather than the expectations of others."
  },
  {
    id: 'failure-is-an-experience-not-an-identity',
    title: "Failure Is An Experience, Not an Identity",
    excerpt: "Suz separates a failed attempt from a person’s worth, asking what we can repair, learn, release, or try next.",
    date: '9/29/2026',
    dateSort: new Date('2026-09-29T05:00:00'),
    readTime: '3 min read',
    blogNumber: 108,
    seoDescription: "Suz reflects on failure, setbacks, self-worth, and how honest questions can help us decide whether to persist, pivot, pause, or let go."
  },
  {
    id: 'the-fence-has-a-gate',
    title: "The Fence Has A Gate!",
    excerpt: "Suz pictures boundaries as a fence with a gate she controls, reminding us that caring for others does not require erasing ourselves.",
    date: '9/29/2026',
    dateSort: new Date('2026-09-29T06:00:00'),
    readTime: '3 min read',
    blogNumber: 109,
    seoDescription: "Suz explores personal boundaries, protecting commitments to yourself, and opening the gate with love, generosity, and intention."
  },
  {
    id: 'a-boundary-is-not-an-argument',
    title: 'A Boundary is NOT An Argument',
    excerpt: 'Suz writes that a boundary defines our own participation, not another person’s choices, and that surprise or discomfort does not turn it into an argument.',
    date: '10/16/2026',
    dateSort: new Date('2026-10-16T04:00:00'),
    readTime: '3 min read',
    blogNumber: 110,
    seoDescription: 'Suz explores why a boundary is a decision, not a debate, and why other people’s surprise does not create an obligation to defend it.'
  },
  {
    id: 'are-your-boundaries-protecting-your-peace-or-protecting-your-fear',
    title: 'Are Your Boundaries Protecting Your Peace or Protecting Your Fear?',
    excerpt: 'Suz wonders whether a no is protecting peace or protecting fear, and reminds us that a boundary gate can close and also open.',
    date: '10/16/2026',
    dateSort: new Date('2026-10-16T05:00:00'),
    readTime: '2 min read',
    blogNumber: 111,
    seoDescription: 'Suz asks whether a boundary is protecting your peace or your fear, and how to keep a gate that can close or open as you grow.'
  },
  {
    id: 'enough-according-to-whom',
    title: 'Enough. According to Whom?',
    excerpt: 'Suz sits with the wish “I wish you enough,” and asks who decides when we have done enough, or when we ourselves are enough.',
    date: '10/16/2026',
    dateSort: new Date('2026-10-16T06:00:00'),
    readTime: '3 min read',
    blogNumber: 112,
    seoDescription: 'Suz reflects on the meaning of enough, who decides it, and how to let what you did today count without putting yourself on trial.'
  },
  {
    id: 'weekending-confusion',
    title: "Weekending Confusion",
    excerpt: "Suz wonders whether moving her books and computer to the couch counts as weekending, and experiments with the freedom to stop.",
    date: '10/16/2026',
    dateSort: new Date('2026-10-16T20:00:00Z'),
    readTime: '2 min read',
    blogNumber: 113,
    seoDescription: "Suz explores the difference between enjoying her work and feeling free to stop, leaving room for weekends without making rest another assignment."
  },
  {
    id: 'the-power-of-keeping-quiet',
    title: "The Power of Keeping Quiet",
    excerpt: "Suz considers giving a new idea a little privacy to grow, while noticing when quiet becomes a comfortable hiding place.",
    date: '10/16/2026',
    dateSort: new Date('2026-10-16T20:00:00Z'),
    readTime: '2 min read',
    blogNumber: 114,
    seoDescription: "Suz reflects on protecting a new idea, listening to your own voice, and choosing when to invite a thoughtful conversation."
  },
  {
    id: 'is-this-worth-sharing',
    title: "Is This Worth Sharing?",
    excerpt: "Suz asks what makes an ordinary observation worth sharing, and how a little care can give someone else a place to begin reflecting.",
    date: '10/16/2026',
    dateSort: new Date('2026-10-16T20:00:00Z'),
    readTime: '2 min read',
    blogNumber: 115,
    seoDescription: "Suz explores sharing ordinary observations with honesty and care, respecting other people’s stories, and giving a thoughtful message a chance."
  },
  {
    id: 'why-does-my-no-need-a-footnote',
    title: 'Why Does My “NO” Need a Footnote?',
    excerpt: 'Suz notices that no is a very small word until she says it, and that once said it suddenly needs an explanation, a reassuring smile, and possibly even a character witness.',
    date: '10/18/2026',
    dateSort: new Date('2026-10-18T07:00:00.000Z'),
    readTime: '2 min read',
    blogNumber: 116,
    seoDescription: 'Suz explores why her no turns into an application for approval, and why her own permission can be enough.'
  },
  {
    id: 'how-eating-plants-uncomplicated-my-life',
    title: 'How Eating Plants Uncomplicated My Life',
    excerpt: 'Suz writes that people imagine a whole-food, plant-based diet must be complicated, but eating plants has actually uncomplicated her life, improved her health, and benefited the planet and the animals.',
    date: '10/19/2026',
    dateSort: new Date('2026-10-19T07:00:00.000Z'),
    readTime: '3 min read',
    blogNumber: 117,
    seoDescription: 'Suz shares how eating plants close to their natural state simplified grocery trips, meals, and cleanup, leaving more time for everything else at 84.'
  },
  {
    id: 'am-i-listening-or-just-waiting-for-my-turn',
    title: 'Am I Listening, or Just Waiting For My Turn?',
    excerpt: 'Suz wonders whether she is listening or just preparing an excellent response, and asks whether she has actually heard the person speaking to her.',
    date: '10/20/2026',
    dateSort: new Date('2026-10-20T07:00:00.000Z'),
    readTime: '2 min read',
    blogNumber: 118,
    seoDescription: 'Suz practices a small pause, asks better questions, and resists the urge to fix everything before she has understood.'
  },
  {
    id: 'what-does-it-mean-to-be-authentic',
    title: 'What Does it Mean to Be Authentic?',
    excerpt: 'Suz reflects on authenticity as being real, honest, and unembellished, while leaving room to keep learning and changing.',
    date: '10/28/2026',
    dateSort: new Date('2026-10-28T07:00:00.000Z'),
    readTime: '3 min read',
    blogNumber: 119,
    seoDescription: 'Suz explores what it means to be authentic at 84: less pretending, more noticing, and the freedom to be who she is today.'
  },
  {
    id: 'is-longevity-having-a-misinformation-moment',
    title: 'Is Longevity Having a Misinformation Moment?',
    excerpt: 'Suz asks how to distinguish longevity promises from good evidence, and invites us to stay curious and vet our sources.',
    date: '10/28/2026',
    dateSort: new Date('2026-10-28T07:00:00.000Z'),
    readTime: '3 min read',
    blogNumber: 120,
    seoDescription: 'Suz reflects on longevity claims, personal stories, scientific evidence, and the questions she asks before being convinced.'
  },
  {
    id: 'nobody-knows-they-are-taking-your-test',
    title: 'Nobody Knows They Are Taking Your Test',
    excerpt: 'Suz reflects on unspoken expectations in friendship, and invites us to retire the secret scorecard and ask for what we need.',
    date: '10/28/2026',
    dateSort: new Date('2026-10-28T07:00:00.000Z'),
    readTime: '1 min read',
    blogNumber: 121,
    seoDescription: 'Suz explores letting go of relationship scorekeeping, speaking up when something matters, and giving because you mean it.'
  },
  {
    id: "a-little-rebellion-on-purpose",
    title: "A Little Rebellion on Purpose",
    excerpt: "Suz proposes a little rebellion on purpose: trying something new, noticing what we want, and giving our own voice a chance.",
    date: '11/8/2026',
    dateSort: new Date('2026-11-08T08:00:00.000Z'),
    readTime: '2 min read',
    blogNumber: 122,
    seoDescription: "Suz reflects on small choices, quiet rebellions, and the freedom to try something new at 84."
  },
  {
    id: "5-classy-ways-to-rebel-against-aging",
    title: "5 Classy Ways to Rebel Against Aging",
    excerpt: "From wearing the good earrings to being a beginner in public, Suz shares five classy ways to make aging your own.",
    date: '11/8/2026',
    dateSort: new Date('2026-11-08T08:00:00.000Z'),
    readTime: '2 min read',
    blogNumber: 123,
    seoDescription: "Suz shares five ways to rebel against aging: wear what you love, keep learning, accept compliments, say no, and speak up."
  },
  {
    id: 'just-because-we-can-create-it-should-we-eat-it',
    title: "Just Because We Can Create It, Should We Eat It?",
    excerpt: "A clever package can make dinner sound virtuous. Suz reflects on convenience, whole foods, and noticing what makes us reach for something.",
    date: '11/8/2026',
    dateSort: new Date('2026-11-08T08:00:00.000Z'),
    readTime: '2 min read',
    blogNumber: 124,
    seoDescription: "Suz reflects on food packaging, plant-based labels, convenience, and the question of whether we want the food or the story on the package."
  },
  {
    id: 'this-time-next-year',
    title: "This Time Next Year",
    excerpt: "At 84, Suz reflects on the things worth keeping, the possibilities worth trying, and a small nudge for the year ahead.",
    date: '11/8/2026',
    dateSort: new Date('2026-11-08T08:00:00.000Z'),
    readTime: '3 min read',
    blogNumber: 125,
    seoDescription: "Suz reflects on failure, gratitude, and trying something new at 84, with a year-end question about what we might be glad we finally tried."
  },
  {
    id: 'what-i-am-taking-with-me',
    title: "What I Am Taking With Me",
    excerpt: "Three questions to ask before you plan your new year.",
    date: '12/10/2026',
    dateSort: new Date('2026-12-10T08:00:00.000Z'),
    readTime: '2 min read',
    blogNumber: 126,
    seoDescription: "Three questions to ask before you plan your new year."
  },
  {
    id: 'give-your-dream-a-january',
    title: "Give Your Dream a January",
    excerpt: "Pick one thing to make room for, and start there.",
    date: '12/25/2026',
    dateSort: new Date('2026-12-25T08:00:00.000Z'),
    readTime: '2 min read',
    blogNumber: 127,
    seoDescription: "Pick one thing to make room for, and start there."
  }
];

export const getBlogPublishedDate = (post: BlogPostMetadata) => {
  const parts = post.date.split('/');
  // Month-only archives have no verified publication day. Do not invent one.
  if (parts.length !== 3) return undefined;
  const [month, day, year] = parts;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

export const getBlogPostById = (id: string) => blogPosts.find((post) => post.id === id);

export const isGatedBlogPost = (post: BlogPostMetadata) => post.gated === true;

export const isVisibleBlogPost = (
  post: BlogPostMetadata,
  context?: BlogVisibilityContext
) => isBlogPostVisible(post.date, context);

/**
 * Posts that may appear on this deploy: every post on Vercel preview / local
 * dev / unit tests, and only already-published posts on production.
 */
export const getVisibleBlogPosts = (context?: BlogVisibilityContext) =>
  blogPosts.filter((post) => isVisibleBlogPost(post, context));

/**
 * Posts safe to expose to machines (sitemap, on-site search index, llms.txt).
 * Excludes password-gated posts so their bodies are not indexed, and excludes
 * unpublished posts on production. The blog index still lists gated posts
 * (with a lock badge) via getBlogPostsByDateDesc.
 */
export const getPublicBlogPosts = (context?: BlogVisibilityContext) =>
  getVisibleBlogPosts(context).filter((post) => !isGatedBlogPost(post));

export const getNextBlogPost = (blogNumber: number, context?: BlogVisibilityContext) => {
  const current = blogPosts.find((post) => post.blogNumber === blogNumber);
  const includeGated = isGatedBlogPost(current ?? ({} as BlogPostMetadata));

  // Keep navigation within the same visibility: public posts never link to a
  // gated post, and a gated post can chain to the next gated post. Scheduled
  // posts stay out of next/prev on production until their publish instant.
  return getVisibleBlogPosts(context)
    .filter((post) => post.blogNumber > blogNumber && isGatedBlogPost(post) === includeGated)
    .sort((a, b) => a.blogNumber - b.blogNumber)[0];
};

// Homepage surfaces (hero "Latest" badge, latest-blogs carousel) link straight
// to a post, so they only feature publicly readable posts.
export const getSortedBlogPosts = (context?: BlogVisibilityContext) =>
  getPublicBlogPosts(context).sort((a, b) => a.blogNumber - b.blogNumber);

// The blog index lists every visible post, including gated ones (rendered
// grayed out with a lock badge); the password is enforced on the post page.
export const getBlogPostsByDateDesc = (context?: BlogVisibilityContext) =>
  [...getVisibleBlogPosts(context)].sort((a, b) => {
    const timeDiff = b.dateSort.getTime() - a.dateSort.getTime();
    if (timeDiff !== 0) {
      return timeDiff;
    }
    return b.blogNumber - a.blogNumber;
  });

export const toBlogListingCard = (post: BlogPostMetadata): BlogListingCard => ({
  id: post.id,
  blogNumber: post.blogNumber,
  title: post.title,
  excerpt: post.excerpt,
  date: post.date,
  dateSortIso: post.dateSort.toISOString(),
  readTime: post.readTime,
  gated: post.gated,
  releaseLabel: getBlogReleaseLabel(post),
});

export const toHomeBlogCard = (post: BlogPostMetadata): HomeBlogCard => ({
  id: post.id,
  blogNumber: post.blogNumber,
  title: post.title,
  excerpt: post.excerpt,
  readTime: post.readTime,
});

export const toLatestBlogCard = (post: BlogPostMetadata): LatestBlogCard => ({
  id: post.id,
  blogNumber: post.blogNumber,
});

export const getBlogListingCards = (context?: BlogVisibilityContext) =>
  getBlogPostsByDateDesc(context).map(toBlogListingCard);

export const getHomeBlogCards = (context?: BlogVisibilityContext) =>
  getSortedBlogPosts(context).slice(-3).reverse().map(toHomeBlogCard);

export const getLatestBlogCard = (context?: BlogVisibilityContext) => {
  const posts = getSortedBlogPosts(context);
  const latest = posts[posts.length - 1];
  return latest ? toLatestBlogCard(latest) : undefined;
};
