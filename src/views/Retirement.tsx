import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageShareButton from '@/components/share/PageShareButton';
import PageTopUtilityRow from '@/components/share/PageTopUtilityRow';
import { FacebookGroupButton } from '@/components/common/FacebookGroupCta';

const stories = [
  {
    title: 'Who am I without my job title?',
    text: 'You meet someone at a party. They ask, “What do you do?” For years you had an answer ready. What would you like to tell them now?',
    href: '/blog/retirement-freedom-or-identity-crisis',
    label: 'Read about retirement and identity',
  },
  {
    title: 'What will I do on Monday?',
    text: 'Make two lists. What will you miss about work? What are you absolutely delighted to leave behind? If you’ll miss the people, put a lunch date on the calendar.',
    href: '/blog/retirement-fade-or-focus',
    label: 'Read Retirement! Fade or Focus',
  },
  {
    title: 'What if I’m the oldest one there?',
    text: 'At 84, Suz went line dancing. The boots stayed in the box. The important question after that first class was, “Would I like to do this again?”',
    href: '/video-series/give-it-a-tuesday',
    label: 'Watch Give It a Tuesday',
  },
];

export default function Retirement() {
  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <PageTopUtilityRow><PageShareButton /></PageTopUtilityRow>
      <p className="mb-3 font-semibold text-teal">Life after retirement</p>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">What are you retiring to?</h1>
      <p className="my-5 max-w-3xl text-xl leading-relaxed text-gray-700">
        The first morning he was retired, a man Suz knew asked his wife what they were going to do.
        She had plans. He didn’t. By the time she got home, he’d rearranged the kitchen cupboards.
      </p>
      <Link href="/video-series/retirement-needs-something-to-move-toward" className="inline-flex min-h-11 items-center gap-2 font-semibold text-teal underline underline-offset-4">
        Let Suz tell you the rest <ArrowRight size={18} aria-hidden="true" />
      </Link>
      <div className="my-8 grid gap-5 md:grid-cols-3">
        {stories.map(story => (
          <Link key={story.href} href={story.href} className="group flex flex-col rounded-2xl border border-teal/20 p-6 hover:border-teal">
            <h2 className="text-2xl font-bold">{story.title}</h2>
            <p className="my-4 flex-1 leading-relaxed text-gray-700">{story.text}</p>
            <span className="font-semibold text-teal group-hover:underline">{story.label}</span>
          </Link>
        ))}
      </div>
      <section className="rounded-2xl bg-[#f5f9f8] p-6 sm:p-8">
        <h2 className="text-2xl font-bold">What do you look forward to when you wake up?</h2>
        <p className="mb-5 mt-3 text-lg leading-relaxed">If you’re still figuring that out, pull up a chair. You’ll be in good company.</p>
        <FacebookGroupButton>Join the Facebook group</FacebookGroupButton>
      </section>
    </article>
  );
}
