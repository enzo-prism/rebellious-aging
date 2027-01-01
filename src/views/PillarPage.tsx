
import React from 'react';
import Link from 'next/link';
import { pillarContent } from '@/data/pillarContent';
import PillarHero from '@/components/pillar/PillarHero';
import GallerySection from '@/components/pillar/GallerySection';
import ChecklistCTA from '@/components/pillar/ChecklistCTA';
import ConnectCTA from '@/components/common/ConnectCTA';
import Seo from '@/components/seo/Seo';
import GratitudePillar from '@/components/pillar/GratitudePillar';
import { Button } from '@/components/ui/button';

interface PillarPageProps {
  pillarId: string;
}

const PillarPage = ({ pillarId }: PillarPageProps) => {

  const pillarRelatedLinks: Record<string, {
    badge: string;
    title: string;
    description: string;
    links: Array<{ to: string; label: string }>;
  }> = {
    confidence: {
      badge: 'Keep exploring',
      title: 'Finding your feet after retirement',
      description: 'What do you miss about work? What are you delighted to leave behind? Start with those two lists.',
      links: [
        { to: '/retirement', label: 'Explore life after retirement' },
        { to: '/blog/retirement-freedom-or-identity-crisis', label: 'Who am I after retirement?' },
        { to: '/blog/retirement-fade-or-focus', label: 'Retirement, fade or focus?' },
        { to: '/video-series/retirement-needs-something-to-move-toward', label: 'Watch Suz on life after work' },
        { to: '/video-series/confidence-wearing-high-heels', label: 'Watch Confidence Wearing High Heels' },
        { to: '/blog/limiting-beliefs-not-boss', label: 'Read “Shhh… That Voice Is Not the Boss”' }
      ]
    },
    style: {
      badge: 'Looking for inspiration?',
      title: 'What in my closet still feels like me?',
      description: 'Take out the one thing you’d buy again in a heartbeat. Is it the color? The way it fits? Or the memory that goes with it?',
      links: [
        { to: '/blog/what-even-is-my-style-anymore', label: 'Try the five-step closet exercise' },
        { to: '/blog/fashion-vs-style-at-this-stage-of-life', label: 'Fashion vs. style' },
        { to: '/blog/thrifting-as-a-quiet-act-of-rebellion', label: 'Go thrifting with Suz' },
        { to: '/blog/unapologetic-style-2026-stop-asking-permission', label: 'Read Unapologetic Style' },
        { to: '/video-series/two-pairs-of-pink-flats', label: 'Watch Two Pairs of Pink Flats' },
        { to: '/blog/the-new-classic-timeless-style', label: 'Read “The New Classic”' },
        { to: '/live-loud-hat', label: 'Request a Rebellious Aging hat' }
      ]
    }
  };

  if (pillarId === 'gratitude') {
    return <GratitudePillar />;
  }
  
  if (!pillarId || !pillarContent[pillarId]) {
    return (
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-3xl font-bold mb-6">Pillar Not Found</h1>
        <p>The pillar you're looking for doesn't exist.</p>
      </div>
    );
  }

  const content = pillarContent[pillarId];
  const canonicalPath = `/pillars/${pillarId}`;

  return (
    <div>
      <Seo
        title={content.title}
        description={content.description}
        canonicalPath={canonicalPath}
      />
      <PillarHero content={content} />


      {pillarId === 'health' && (
        <div className="container mx-auto px-4 py-12">
          <div className="bg-gradient-to-r from-teal/10 to-white border border-teal/20 rounded-3xl p-8 flex flex-col lg:flex-row gap-6 items-start justify-between">
            <div>
              <p className="uppercase text-xs tracking-[0.3em] text-teal font-semibold">Deeper Dive</p>
              <h2 className="text-3xl font-bold mt-2 mb-4">Whole-Food, Plant-Based Guide</h2>
              <p className="text-gray-700 max-w-2xl">
                Explore exactly what to pile on your plate, what to crowd out, and how to shop, label-read, and stay sparkly as you embrace
                WFPB living. Then browse the resource guide for documentaries, books, and talks to keep the momentum going.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild>
                <Link href="/pillars/health/nutrition-guide">Read the Guide</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/pillars/health/resource-guide">Explore Resources</Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {pillarId && pillarId !== 'health' && pillarRelatedLinks[pillarId] && (
        <div className="container mx-auto px-4 py-12">
          <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8">
            <p className="uppercase text-xs tracking-[0.3em] text-teal font-semibold">{pillarRelatedLinks[pillarId].badge}</p>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mt-2">
              <div>
                <h2 className="text-3xl font-bold mb-3">{pillarRelatedLinks[pillarId].title}</h2>
                <p className="text-gray-700">{pillarRelatedLinks[pillarId].description}</p>
              </div>
              <div className="flex min-w-0 flex-col flex-wrap gap-3 sm:flex-row lg:max-w-[60%]">
                {pillarRelatedLinks[pillarId].links.map((item) => (
                  <Button key={item.to} asChild variant="outline" className="h-auto whitespace-normal text-center">
                    <Link href={item.to}>{item.label}</Link>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <GallerySection content={content} />
      <ChecklistCTA content={content} />
      
      <ConnectCTA />
    </div>
  );
};

export default PillarPage;
