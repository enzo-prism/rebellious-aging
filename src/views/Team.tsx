import React from 'react';
import Link from 'next/link';
import ConnectCTA from '@/components/common/ConnectCTA';
import Seo from '@/components/seo/Seo';
import PageShareButton from '@/components/share/PageShareButton';
import PageTopUtilityRow from '@/components/share/PageTopUtilityRow';
import { getSeoRouteByPath } from '@/data/seoRoutes';

const Team = () => {
  const seoConfig = getSeoRouteByPath('/team');

  return (
    <div className="min-h-screen bg-background">
      {seoConfig && (
        <Seo
          title={seoConfig.title}
          description={seoConfig.description}
          canonicalPath={seoConfig.path}
        />
      )}
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 pt-6 sm:pb-16 sm:pt-10 lg:pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <PageTopUtilityRow className="mb-8">
            <PageShareButton />
          </PageTopUtilityRow>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Team
          </h1>
          <p className="text-lg text-gray-700">Meet the photographers behind Rebellious Aging and <Link href="/our-story#suz" className="text-teal underline">get to know Suz</Link>.</p>
        </div>
      </section>
      
      {/* Team Members Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            
            {/* Photographer */}
            <div className="text-center space-y-6">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-teal/20 to-teal/10 flex items-center justify-center">
                <span className="text-4xl">📸</span>
              </div>
              <div>
                <h2 className="text-3xl font-light mb-2 text-foreground">
                  Quinn Meinhardt
                </h2>
                <p className="text-muted-foreground font-light text-lg">
                  Photographer
                </p>
              </div>
            </div>
            
            {/* Photo Credits */}
            <div className="text-center space-y-6">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-teal/20 to-teal/10 flex items-center justify-center">
                <span className="text-4xl">📷</span>
              </div>
              <div>
                <h2 className="text-3xl font-light mb-2 text-foreground">
                  Carson Schultz
                </h2>
                <p className="text-muted-foreground font-light text-lg">
                  Photographer
                </p>
              </div>
            </div>
            
            
          </div>
        </div>
      </section>
      
      <ConnectCTA />
    </div>
  );
};

export default Team;
