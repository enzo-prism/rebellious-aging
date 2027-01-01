'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Search, ExternalLink } from "lucide-react";
import { AnimatedHamburger } from '@/components/ui/animated-hamburger';
import { MobileMenuSection } from '@/components/ui/mobile-menu-section';
import { MobileNavItem } from '@/components/ui/mobile-nav-item';
import { FacebookGroupButton } from '@/components/common/FacebookGroupCta';
import { SUBSTACK_URL } from '@/lib/constants';
import { SearchDialog } from '@/components/search/SearchDialog';

const getLinkBase = (path: string) => path.split('?')[0];
const isActivePath = (pathname: string, target: string) => {
  const base = getLinkBase(target);
  if (base === '/') {
    return pathname === '/';
  }
  return pathname === base || pathname.startsWith(`${base}/`);
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const mobileSearchRef = useRef<HTMLButtonElement>(null);
  const desktopSearchRef = useRef<HTMLButtonElement>(null);
  const handleSearchOpenChange = useCallback((open: boolean) => {
    setIsSearchOpen(open);
    if (open) setIsMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => { if (desktop.matches) setIsMobileMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  return (
    <header data-section="header"
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 shadow-sm backdrop-blur-sm py-3' : 'bg-white/95 border-b border-border/60 py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label="Rebellious Aging home">
          <span className="relative shrink-0">
            <img 
              src="/logos/header-mark.webp"
              width={144}
              height={144}
              alt=""
              className="h-10 w-10 rounded-lg object-contain sm:h-12 sm:w-12"
            />
            {/* Seasonal layer: hidden unless <html data-ra-season> is set (src/seasonal.css). */}
            <span aria-hidden="true" className="ra-season-only ra-art ra-art-hat ra-logo-hat pointer-events-none" />
          </span>
          <span className="text-base font-bold leading-tight tracking-tight text-teal sm:text-lg">Rebellious<br className="sm:hidden" /> Aging</span>
        </Link>

        <DialogPrimitive.Root open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <div className="ml-auto flex items-center gap-2 xl:hidden">
          <Button ref={mobileSearchRef} variant="ghost" className="h-11 w-11 px-3 text-teal sm:w-auto" aria-label="Open search" onClick={() => handleSearchOpenChange(true)}>
            <Search className="h-5 w-5 sm:mr-2" aria-hidden="true" /><span className="hidden sm:inline">Search</span>
          </Button>
          <DialogPrimitive.Trigger asChild>
            <AnimatedHamburger isOpen={isMobileMenuOpen} />
          </DialogPrimitive.Trigger>
          </div>

        <nav aria-label="Main navigation" className="hidden xl:flex items-center space-x-1">
          <Link 
            href="/" 
            aria-current={isActivePath(pathname, "/") ? "page" : undefined}
            className={`nav-link ${isActivePath(pathname, '/') ? 'active-nav-link' : ''}`}
          >
            Home
          </Link>
          <Link 
            href="/blog" 
            aria-current={isActivePath(pathname, "/blog") ? "page" : undefined}
            className={`nav-link ${isActivePath(pathname, '/blog') ? 'active-nav-link' : ''}`}
          >
            Blog
          </Link>
          <Link
            href="/recipes"
            aria-current={isActivePath(pathname, "/recipes") ? "page" : undefined}
            className={`nav-link ${isActivePath(pathname, '/recipes') ? 'active-nav-link' : ''}`}
          >
            Recipes
          </Link>
          <Link
            href="/guides"
            aria-current={isActivePath(pathname, "/guides") ? "page" : undefined}
            className={`nav-link ${isActivePath(pathname, '/guides') ? 'active-nav-link' : ''}`}
          >
            Free Guides
          </Link>
          <FacebookGroupButton variant="nav" size="sm" showArrow={false} className="ml-1">
            Facebook Group
          </FacebookGroupButton>

          <DropdownMenu>
            <DropdownMenuTrigger className="nav-link inline-flex items-center">
              More <ChevronDown className="ml-1 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-60 bg-background border shadow-md z-[9999] min-w-[240px]">
              <DropdownMenuLabel className="px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Discover
              </DropdownMenuLabel>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/our-story" className="w-full flex items-center gap-2 px-3 py-2">
                  📖 Our Story
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/welcome-letter" className="w-full flex items-center gap-2 px-3 py-2">
                  💌 Welcome Letter
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/live-loud-hat" className="w-full flex items-center gap-2 px-3 py-2">
                  🧢 Our Hats
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/events" className="w-full flex items-center gap-2 px-3 py-2">
                  📅 Community Events
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/speaking-events" className="w-full flex items-center gap-2 px-3 py-2">
                  🎤 Speaking Events
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/dr-seuss" className="w-full flex items-center gap-2 px-3 py-2">
                  📚 Dr. Seuss &amp; Aging
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/the-talk" className="w-full flex items-center gap-2 px-3 py-2">
                  🎥 Watch: The Talk
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="px-3 pt-2 pb-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Pillars
              </DropdownMenuLabel>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/pillars/confidence" className="w-full flex items-center gap-2 px-3 py-2">
                  🌟 Confidence
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/pillars/style" className="w-full flex items-center gap-2 px-3 py-2">
                  👗 Style
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/pillars/health" className="w-full flex items-center gap-2 px-3 py-2">
                  🌱 Health
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/pillars/gratitude" className="w-full flex items-center gap-2 px-3 py-2">
                  💖 Gratitude
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="px-3 pt-2 pb-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Nutrition (WFPB)
              </DropdownMenuLabel>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/guides" className="w-full flex items-center gap-2 px-3 py-2">
                  📗 Free Booklets &amp; Guides
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/nutrition?tab=what-is-wfpb" className="w-full flex items-center gap-2 px-3 py-2">
                  🌱 What is WFPB?
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/pillars/health/nutrition-guide" className="w-full flex items-center gap-2 px-3 py-2">
                  🥗 Nutrition Guide
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/pillars/health/resource-guide" className="w-full flex items-center gap-2 px-3 py-2">
                  📚 Resource Guide
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/nutrition?tab=benefits" className="w-full flex items-center gap-2 px-3 py-2">
                  💪 Benefits
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/nutrition?tab=protocol" className="w-full flex items-center gap-2 px-3 py-2">
                  ❤️ Dr. Esselstyn&apos;s Protocol
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/nutrition?tab=dr-campbell" className="w-full flex items-center gap-2 px-3 py-2">
                  👨‍🔬 Dr. T. Colin Campbell
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/nutrition?tab=foods" className="w-full flex items-center gap-2 px-3 py-2">
                  🍎 Why &amp; How
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/recipes-for-a-better-summer" className="w-full flex items-center gap-2 px-3 py-2">
                  ☀️ Better Summer Recipes
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/retirement" className="w-full flex items-center gap-2 px-3 py-2">
                  Life after retirement
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/video-series" className="w-full flex items-center gap-2 px-3 py-2">
                  🎥 Video Series
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-accent focus:text-accent-foreground">
                <Link href="/contact" className="w-full flex items-center gap-2 px-3 py-2">
                  📧 Contact
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button
            ref={desktopSearchRef}
            variant="outline"
            size="sm"
            className="border-teal text-teal hover:bg-teal hover:text-white hidden xl:inline-flex"
            onClick={() => handleSearchOpenChange(true)}
          >
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-coral text-white hover:bg-coral-dark hidden xl:inline-flex"
          >
            <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
              Substack
              <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </Button>

        </nav>

          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="xl:hidden fixed inset-0 z-[9997] bg-black/45 backdrop-blur-[1px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0" />
            <DialogPrimitive.Content
              className="xl:hidden fixed inset-y-0 right-0 z-[9998] flex h-[100dvh] w-[min(92vw,28rem)] flex-col overflow-hidden border-l bg-background shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right"
              onCloseAutoFocus={(event) => {
                if (window.matchMedia("(min-width: 1280px)").matches) {
                  event.preventDefault();
                  desktopSearchRef.current?.focus();
                } else if (isSearchOpen) {
                  event.preventDefault();
                }
              }}
            >
              <DialogPrimitive.Title className="sr-only">Mobile menu</DialogPrimitive.Title>
              <DialogPrimitive.Description className="sr-only">
                Navigate to another section of Rebellious Aging.
              </DialogPrimitive.Description>
              <div className="flex h-20 shrink-0 items-center justify-between border-b px-4">
                <span className="font-semibold text-foreground">Menu</span>
                <DialogPrimitive.Close asChild>
                  <AnimatedHamburger isOpen />
                </DialogPrimitive.Close>
              </div>
              <nav aria-label="Mobile navigation" className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
                <MobileNavItem
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  icon="🏠"
                >
                  Home
                </MobileNavItem>
                <FacebookGroupButton
                  variant="soft"
                  size="md"
                  showArrow={false}
                  className="mx-3 my-2 justify-start rounded-xl border-[#0866ff]/25 px-4"
                  onNavigateSuccess={() => setIsMobileMenuOpen(false)}
                  onNavigateFailure={() => setIsMobileMenuOpen(false)}
                >
                  Facebook Group
                </FacebookGroupButton>
                <MobileNavItem
                  to="/blog"
                  onClick={() => setIsMobileMenuOpen(false)}
                  icon="📝"
                >
                  Blog
                </MobileNavItem>
                <MobileNavItem
                  to="/recipes"
                  onClick={() => setIsMobileMenuOpen(false)}
                  icon="🍽️"
                >
                  Recipes
                </MobileNavItem>
                <MobileNavItem
                  to="/guides"
                  onClick={() => setIsMobileMenuOpen(false)}
                  icon="📗"
                >
                  Free Guides
                </MobileNavItem>
                <MobileNavItem
                  onClick={() => {
                    handleSearchOpenChange(true);
                    setIsMobileMenuOpen(false);
                  }}
                  icon="🔍"
                >
                  Search
                </MobileNavItem>
                <MobileNavItem
                  href={SUBSTACK_URL}
                  onClick={() => setIsMobileMenuOpen(false)}
                  icon="📬"
                >
                  Substack
                </MobileNavItem>
                <MobileMenuSection
                  title="More"
                  icon="➕"
                  defaultOpen={false}
                  onItemClick={() => setIsMobileMenuOpen(false)}
                  items={[
                    { to: '/our-story', label: 'Our Story', icon: '📖' },
                    { to: '/welcome-letter', label: 'Welcome Letter', icon: '💌' },
                    { to: '/live-loud-hat', label: 'Our Hats', icon: '🧢' },
                    { to: '/events', label: 'Community Events', icon: '📅' },
                    { to: '/speaking-events', label: 'Speaking Events', icon: '🎤' },
                    { to: '/dr-seuss', label: 'Dr. Seuss & Aging', icon: '📚' },
                    { to: '/the-talk', label: 'Watch: The Talk', icon: '🎥' },
                    { to: '/pillars/confidence', label: 'Pillars: Confidence', icon: '🌟' },
                    { to: '/pillars/style', label: 'Pillars: Style', icon: '👗' },
                    { to: '/pillars/health', label: 'Pillars: Health', icon: '🌱' },
                    { to: '/pillars/gratitude', label: 'Pillars: Gratitude', icon: '💖' },
                    { to: '/guides', label: 'Free Booklets & Guides', icon: '📗' },
                    { to: '/nutrition?tab=what-is-wfpb', label: 'Nutrition: What is WFPB?', icon: '🌱' },
                    { to: '/pillars/health/nutrition-guide', label: 'Nutrition: Guide', icon: '🥗' },
                    { to: '/pillars/health/resource-guide', label: 'Nutrition: Resource Guide', icon: '📚' },
                    { to: '/nutrition?tab=benefits', label: 'Nutrition: Benefits', icon: '💪' },
                    { to: '/nutrition?tab=protocol', label: "Nutrition: Dr. Esselstyn's Protocol", icon: '❤️' },
                    { to: '/nutrition?tab=dr-campbell', label: 'Nutrition: Dr. T. Colin Campbell', icon: '👨‍🔬' },
                    { to: '/nutrition?tab=foods', label: 'Nutrition: Why & How', icon: '🍎' },
                    { to: '/recipes-for-a-better-summer', label: 'Better Summer Recipes', icon: '☀️' },
                    { to: '/retirement', label: 'Life after retirement', icon: '🌱' },
                    { to: '/video-series', label: 'Video Series', icon: '🎥' },
                    { to: '/contact', label: 'Contact', icon: '📧' },
                  ]}
                />
              </nav>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
      </div>
      <SearchDialog open={isSearchOpen} onOpenChange={handleSearchOpenChange} onRestoreFocus={() => {
        const target = window.matchMedia("(min-width: 1280px)").matches ? desktopSearchRef.current : mobileSearchRef.current;
        target?.focus();
      }} />
    </header>
  );
};

export default Header;
