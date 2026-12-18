import React, { useState, useEffect } from 'react';
import { Navbar, ActiveView } from './components/Navbar';
import { Footer, FloatingContact } from './components/Footer';
import {
  HeroSection,
  TwoWingsSection,
  FoldersSection,
  MetricsSection,
  PillarsSection,
  TestimonialsSection,
  ContactSection,
} from './components/HomeSections';
import { IndustryDemosGrid } from './components/IndustryDemosGrid';
import {
  SolutionsSection,
  VideoStudioSection,
  WebAppSection,
  PortfolioSection,
  PricingAndFaqSection,
  TeamAndProcessSection,
} from './components/StudioSections';
import {
  HajUmrahPage,
  ClinicSuitePage,
  DigitalMarketingPage,
  VideoDrmPage,
  VideoEditingAgencyPage,
  PostersPage,
  LucknowSeoPage,
  NotFoundPage,
} from './pages/SpecialPages';
import {
  VideoModal,
  ProjectDetailModal,
  BusinessDemoModal,
  ProjectInquiryModal,
  DemoItem,
} from './components/Modals';
import { SEO_PAGE_MAP, normalizePathname, SeoPageConfig } from './data/seoPages';
import { PortfolioItem } from './data/studioData';
import { SITE_URL } from './data/siteConfig';
import { trackConversion } from './data/analytics';

function resolveInitialState(pathname: string, hash: string): { view: ActiveView; slug: string } {
  const clean = normalizePathname(pathname);
  if (clean === '/') {
    const h = hash.replace(/^#/, '');
    if (h === 'demos' || h === 'solutions' || h === 'creative' || h === 'web' || h === 'software' || h === 'portfolio' || h === 'pricing' || h === 'about' || h === 'contact') {
      return { view: h, slug: '/' };
    }
    return { view: 'home', slug: '/' };
  }
  const matched = SEO_PAGE_MAP.get(clean);
  if (!matched) {
    return { view: '404', slug: clean };
  }
  if (matched.kind === 'digital-marketing') return { view: 'digital-marketing', slug: clean };
  if (matched.kind === 'hajj-umrah') return { view: 'hajj', slug: clean };
  if (matched.kind === 'posters') return { view: 'posters', slug: clean };
  if (matched.kind === 'video-drm') return { view: 'video-drm', slug: clean };
  if (matched.kind === 'video-editing') return { view: 'video-editing', slug: clean };
  if (clean === '/clinic-management-software-lucknow') return { view: 'clinic', slug: clean };
  return { view: 'lucknow-seo', slug: clean };
}

function updateHeadMeta(title: string, description: string, canonicalUrl: string) {
  if (typeof document === 'undefined') return;
  document.title = title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', description);
  const canonEl = document.querySelector('link[rel="canonical"]');
  if (canonEl) canonEl.setAttribute('href', canonicalUrl);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
}

export function App({ initialPath = '/', initialHash = '' }: { initialPath?: string; initialHash?: string }) {
  const initial = resolveInitialState(initialPath, initialHash);
  const [activeView, setActiveView] = useState<ActiveView>(initial.view);
  const [currentSlug, setCurrentSlug] = useState<string>(initial.slug);

  // Modals
  const [videoModal, setVideoModal] = useState<{ open: boolean; url: string; title: string }>({
    open: false,
    url: '',
    title: '',
  });
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [selectedDemo, setSelectedDemo] = useState<DemoItem | null>(null);
  const [quoteModal, setQuoteModal] = useState<{ open: boolean; subject?: string }>({ open: false });

  // Lenis smooth scrolling on browser only
  useEffect(() => {
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let rafId = 0;
    let mounted = true;
    import('lenis')
      .then(({ default: Lenis }) => {
        if (!mounted) return;
        lenis = new Lenis({ duration: 1.05, smoothWheel: true });
        const raf = (time: number) => {
          lenis?.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      })
      .catch(() => {});
    return () => {
      mounted = false;
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  // Global GA4 conversion listener for WhatsApp and Call links
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.includes('wa.me/')) {
        trackConversion('whatsapp_click', anchor.textContent?.trim() || 'whatsapp_link');
      } else if (href.startsWith('tel:')) {
        trackConversion('phone_click', anchor.textContent?.trim() || 'phone_link');
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // Browser back/forward navigation
  useEffect(() => {
    const onPop = () => {
      const next = resolveInitialState(window.location.pathname, window.location.hash);
      setActiveView(next.view);
      setCurrentSlug(next.slug);
      const seo = SEO_PAGE_MAP.get(next.slug);
      if (seo) {
        updateHeadMeta(seo.title, seo.description, `${SITE_URL}${seo.slug === '/' ? '/' : seo.slug}`);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const handleNavigateView = (view: ActiveView, url?: string) => {
    const targetUrl = url || '/';
    const [pathPart, hashPart] = targetUrl.split('#');
    const cleanPath = normalizePathname(pathPart || '/');

    if (typeof window !== 'undefined') {
      const nextHref = hashPart ? `/#${hashPart}` : cleanPath;
      if (window.location.pathname + window.location.hash !== nextHref) {
        window.history.pushState({}, '', nextHref);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setActiveView(view);
    setCurrentSlug(cleanPath);

    const seo = SEO_PAGE_MAP.get(cleanPath);
    if (seo) {
      updateHeadMeta(seo.title, seo.description, `${SITE_URL}${seo.slug === '/' ? '/' : seo.slug}`);
    } else if (view === '404') {
      updateHeadMeta('404 Page Not Found | Sidra Motion', 'The requested page could not be found.', `${SITE_URL}/404`);
    }
  };

  const activeSeoPage: SeoPageConfig | undefined = SEO_PAGE_MAP.get(currentSlug);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0d14] text-[#f3f4f6]">
      <Navbar
        activeView={activeView}
        onNavigateView={handleNavigateView}
        onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
      />

      <main className="flex-1 w-full">
        {activeView === 'home' && (
          <>
            <HeroSection
              onExploreDemos={() => handleNavigateView('demos', '/#demos')}
              onWatchShowreel={() =>
                setVideoModal({ open: true, url: '/videos/video-02-showreel.mp4', title: 'Sidra Motion 4K Studio Showreel' })
              }
              onStartProject={() => setQuoteModal({ open: true })}
            />
            <TwoWingsSection
              onNavigateView={handleNavigateView}
              onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
            />
            <FoldersSection onNavigateView={handleNavigateView} />
            <MetricsSection />
            <PillarsSection />
            <TestimonialsSection onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })} />
            <ContactSection />
          </>
        )}

        {activeView === 'demos' && (
          <IndustryDemosGrid
            standalone
            onSelectDemo={(d) => setSelectedDemo(d)}
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
          />
        )}

        {(activeView === 'solutions' || activeView === 'software') && (
          <SolutionsSection
            mode={activeView}
            standalone
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
          />
        )}

        {activeView === 'creative' && (
          <VideoStudioSection
            standalone
            onPlayVideo={(url, title) => setVideoModal({ open: true, url, title })}
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
            onSelectProject={(p) => setSelectedProject(p)}
          />
        )}

        {activeView === 'web' && (
          <WebAppSection standalone onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })} />
        )}

        {activeView === 'portfolio' && (
          <PortfolioSection
            standalone
            onSelectProject={(p) => setSelectedProject(p)}
            onPlayVideo={(url, title) => setVideoModal({ open: true, url, title })}
          />
        )}

        {activeView === 'pricing' && (
          <PricingAndFaqSection standalone onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })} />
        )}

        {activeView === 'about' && (
          <TeamAndProcessSection standalone onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })} />
        )}

        {activeView === 'contact' && (
          <div className="pt-6">
            <div className="max-w-4xl mx-auto px-4 text-center pt-6">
              <h1 className="font-display text-3xl sm:text-5xl font-black text-white">
                Contact Sidra Motion Studio
              </h1>
            </div>
            <ContactSection />
          </div>
        )}

        {activeView === 'hajj' && (
          <HajUmrahPage
            page={activeSeoPage}
            onNavigateView={handleNavigateView}
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
          />
        )}

        {activeView === 'clinic' && (
          <ClinicSuitePage
            page={activeSeoPage}
            onNavigateView={handleNavigateView}
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
          />
        )}

        {activeView === 'digital-marketing' && (
          <DigitalMarketingPage
            page={activeSeoPage}
            onNavigateView={handleNavigateView}
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
          />
        )}

        {activeView === 'video-drm' && activeSeoPage && (
          <VideoDrmPage
            page={activeSeoPage}
            onNavigateView={handleNavigateView}
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
          />
        )}

        {activeView === 'video-editing' && activeSeoPage && (
          <VideoEditingAgencyPage
            page={activeSeoPage}
            onNavigateView={handleNavigateView}
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
          />
        )}

        {activeView === 'posters' && (
          <PostersPage onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })} />
        )}

        {activeView === 'lucknow-seo' && activeSeoPage && (
          <LucknowSeoPage
            page={activeSeoPage}
            onNavigateView={handleNavigateView}
            onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
          />
        )}

        {activeView === '404' && <NotFoundPage onGoHome={() => handleNavigateView('home', '/')} />}
      </main>

      <Footer
        onNavigateView={handleNavigateView}
        onOpenQuote={(subj) => setQuoteModal({ open: true, subject: subj })}
      />

      <FloatingContact
        onOpenDemos={() => handleNavigateView('demos', '/#demos')}
        onOpenQuote={() => setQuoteModal({ open: true })}
      />

      <VideoModal
        isOpen={videoModal.open}
        onClose={() => setVideoModal({ open: false, url: '', title: '' })}
        videoUrl={videoModal.url}
        title={videoModal.title}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlayVideo={(url, title) => setVideoModal({ open: true, url, title })}
        onOpenInquiry={(subj) => setQuoteModal({ open: true, subject: subj })}
      />

      <BusinessDemoModal
        demo={selectedDemo}
        onClose={() => setSelectedDemo(null)}
        onOpenInquiry={(subj) => setQuoteModal({ open: true, subject: subj })}
      />

      <ProjectInquiryModal
        isOpen={quoteModal.open}
        onClose={() => setQuoteModal({ open: false })}
        defaultSubject={quoteModal.subject}
      />
    </div>
  );
}

export default App;
