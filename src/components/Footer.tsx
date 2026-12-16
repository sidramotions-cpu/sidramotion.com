import React from 'react';
import { Phone, MessageCircle, FolderOpen, Sparkles, MapPin, Mail, ArrowUpRight } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl } from '../data/siteConfig';
import { SEO_PAGES } from '../data/seoPages';
import { ActiveView } from './Navbar';

interface FooterProps {
  onNavigateView: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}

const STUDIO_DISCIPLINES: Array<{ label: string; view: ActiveView; url: string }> = [
  { label: 'Home', view: 'home', url: '/' },
  { label: 'Hajj & Umrah Software', view: 'hajj', url: '/hajj-umrah-software' },
  { label: 'Clinic Suite Pro', view: 'clinic', url: '/clinic-management-software-lucknow' },
  { label: '57 Demos', view: 'demos', url: '/#demos' },
  { label: 'Solutions', view: 'solutions', url: '/#solutions' },
  { label: 'Video Editing Agency', view: 'video-editing', url: '/video-editing-agency-lucknow' },
  { label: 'Web & App', view: 'web', url: '/#web' },
  { label: 'Digital Marketing', view: 'digital-marketing', url: '/digital-marketing' },
  { label: 'Software POS', view: 'software', url: '/#software' },
  { label: 'Work', view: 'portfolio', url: '/#portfolio' },
  { label: 'Pricing', view: 'pricing', url: '/#pricing' },
  { label: 'About & Team', view: 'about', url: '/#about' },
  { label: 'Contact', view: 'contact', url: '/#contact' },
  { label: 'Graphic Ad Posters', view: 'posters', url: '/posters' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigateView }) => {
  const seoLinks = SEO_PAGES.filter((p) => p.slug !== '/' && p.slug !== '/posters');

  return (
    <footer className="border-t border-white/10 bg-[#07090e] text-gray-300 pt-14 pb-24 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Summary */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateView('home', '/');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <img src="/logo-clean.png" alt="Sidra Motion" className="h-10 w-auto object-contain" />
              <span className="font-display font-extrabold text-base text-white">Sidra Motion</span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed">
              Enterprise software company &amp; creative media studio building custom web apps, POS solutions, and commercial 4K video productions in Lucknow, India.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {CONTACT.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-amber-500/20 border border-white/10 text-xs text-gray-300 hover:text-amber-300 transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Studio Disciplines */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">Studio Disciplines</h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
              {STUDIO_DISCIPLINES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateView(item.view, item.url);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Flagship Solutions */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">Flagship Solutions</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="/clinic-management-software-lucknow"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('clinic', '/clinic-management-software-lucknow');
                  }}
                  className="hover:text-white transition-colors"
                >
                  ClinicMate Hospital &amp; Clinic ERP
                </a>
              </li>
              <li>
                <a
                  href="/hajj-umrah-software"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('hajj', '/hajj-umrah-software');
                  }}
                  className="hover:text-white transition-colors"
                >
                  KarwanMate Hajj/Umrah ERP
                </a>
              </li>
              <li>
                <a
                  href="/video-drm-software-lucknow"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('video-drm', '/video-drm-software-lucknow');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Video DRM &amp; Encrypted LMS
                </a>
              </li>
              <li>
                <a
                  href="/#solutions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('solutions', '/#solutions');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Mobile Shop Retail POS
                </a>
              </li>
              <li>
                <a
                  href="/#solutions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('solutions', '/#solutions');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Law Chamber Management
                </a>
              </li>
              <li>
                <a
                  href="/#solutions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('solutions', '/#solutions');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Restaurant KOT &amp; Bakery Store
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">Direct Contact</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href={buildWhatsAppUrl('Hello Sidra Motion, I want to discuss a project.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> {CONTACT.primaryPhoneDisplay} (WhatsApp)
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT.primaryPhoneRaw}`} className="inline-flex items-center gap-2 text-amber-300 hover:text-amber-200">
                  <Phone className="w-3.5 h-3.5" /> {CONTACT.primaryPhoneDisplay} (Call)
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.emails[0]}`} className="inline-flex items-center gap-2 hover:text-white">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" /> {CONTACT.emails[0]}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-white"
                >
                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>{CONTACT.locationDisplay} (View on Google Maps)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Lucknow & Global Service Pages — clean wrap without mobile truncation */}
        <div className="pt-8 border-t border-white/10">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">
            Lucknow &amp; Global Service Pages
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2 text-xs">
            {seoLinks.map((p) => (
              <a
                key={p.slug}
                href={p.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateView(
                    p.kind === 'digital-marketing'
                      ? 'digital-marketing'
                      : p.kind === 'video-editing'
                      ? 'video-editing'
                      : p.kind === 'hajj-umrah'
                      ? 'hajj'
                      : p.kind === 'video-drm'
                      ? 'video-drm'
                      : p.slug === '/clinic-management-software-lucknow'
                      ? 'clinic'
                      : 'lucknow-seo',
                    p.slug
                  );
                }}
                className="text-gray-400 hover:text-amber-300 transition-colors inline-flex items-center gap-1 py-0.5 leading-snug"
              >
                <span>{p.footerLabel}</span>
                <ArrowUpRight className="w-3 h-3 opacity-40 shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright Row — Fixed single period + extra bottom clearance */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <div>© 2026 Sidra Motion. All Rights Reserved. Motion With Purpose.</div>
          <div>
            Lucknow, Uttar Pradesh, India • Owner &amp; Lead: {CONTACT.founder}
          </div>
        </div>
      </div>
    </footer>
  );
};

export const FloatingContact: React.FC<{
  onOpenDemos: () => void;
  onOpenQuote: () => void;
}> = ({ onOpenDemos, onOpenQuote }) => {
  return (
    <>
      {/* Desktop Floating WhatsApp Button (positioned cleanly above footer clearance) */}
      <div className="hidden lg:flex fixed bottom-5 right-5 z-40 items-center gap-2">
        <a
          href={buildWhatsAppUrl('Hello Sidra Motion, I want to discuss a project.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/60 border border-emerald-400/30 transition-all hover:scale-105"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0a0d14]/95 backdrop-blur-xl border-t border-white/15 px-2 py-2">
        <div className="grid grid-cols-4 gap-1.5 max-w-md mx-auto">
          <a
            href={`tel:${CONTACT.primaryPhoneRaw}`}
            className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-white/5 text-amber-300 text-[11px] font-semibold"
          >
            <Phone className="w-4 h-4 mb-0.5" />
            <span>Call</span>
          </a>
          <a
            href={buildWhatsAppUrl('Hello Sidra Motion, I want to discuss a project.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-emerald-600/90 text-white text-[11px] font-semibold"
          >
            <MessageCircle className="w-4 h-4 mb-0.5" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onOpenDemos}
            className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-white/5 text-cyan-300 text-[11px] font-semibold"
          >
            <FolderOpen className="w-4 h-4 mb-0.5" />
            <span>57 Demos</span>
          </button>
          <button
            type="button"
            onClick={onOpenQuote}
            className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[11px] font-extrabold"
          >
            <Sparkles className="w-4 h-4 mb-0.5" />
            <span>Quote</span>
          </button>
        </div>
      </div>
    </>
  );
};
