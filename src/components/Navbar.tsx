import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Sparkles, ChevronDown, ArrowUpRight } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl } from '../data/siteConfig';

export type ActiveView =
  | 'home'
  | 'hajj'
  | 'clinic'
  | 'demos'
  | 'solutions'
  | 'creative'
  | 'web'
  | 'digital-marketing'
  | 'software'
  | 'portfolio'
  | 'pricing'
  | 'about'
  | 'contact'
  | 'posters'
  | 'video-drm'
  | 'video-editing'
  | 'lucknow-seo'
  | '404';

interface NavbarProps {
  activeView: ActiveView;
  onNavigateView: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}

const PRIMARY_NAV: Array<{ id: ActiveView; label: string; url: string; badge?: string }> = [
  { id: 'home', label: 'Home', url: '/' },
  { id: 'video-editing', label: 'Video Editing', url: '/video-editing-agency-lucknow' },
  { id: 'demos', label: '57 Demos', url: '/#demos' },
  { id: 'solutions', label: 'Solutions', url: '/#solutions' },
  { id: 'hajj', label: 'Hajj & Umrah', url: '/hajj-umrah-software' },
  { id: 'clinic', label: 'Clinic Suite', url: '/clinic-management-software-lucknow' },
  { id: 'web', label: 'Web & App', url: '/#web' },
  { id: 'digital-marketing', label: 'Digital Marketing', url: '/digital-marketing' },
];

const MORE_NAV: Array<{ id: ActiveView; label: string; url: string }> = [
  { id: 'software', label: 'Software POS', url: '/#software' },
  { id: 'video-drm', label: 'Video DRM LMS', url: '/video-drm-software-lucknow' },
  { id: 'portfolio', label: 'Work & Case Studies', url: '/#portfolio' },
  { id: 'pricing', label: 'Pricing & Rate Card', url: '/#pricing' },
  { id: 'about', label: 'About & Team', url: '/#about' },
  { id: 'contact', label: 'Contact', url: '/#contact' },
  { id: 'posters', label: 'Graphic Ad Posters', url: '/posters' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeView, onNavigateView, onOpenQuote }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [istTime, setIstTime] = useState('IST Live');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        });
        setIstTime(`IST: ${formatted}`);
      } catch {
        setIstTime('IST Live');
      }
    };
    updateClock();
    const t = setInterval(updateClock, 30000);
    return () => clearInterval(t);
  }, []);

  const handleLink = (e: React.MouseEvent, id: ActiveView, url: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setMoreOpen(false);
    onNavigateView(id, url);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0a0d14]/90 backdrop-blur-xl border-b border-white/10">
      {/* Top HQ Bar — Hidden on mobile */}
      <div className="hidden lg:block border-b border-white/[0.07] bg-[#07090e]">
        <div className="max-w-[1440px] mx-auto px-4 xl:px-6 h-8 flex items-center justify-between text-[11px] text-gray-300">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>HQ: Lucknow, UP (Serving Pan-India &amp; Global)</span>
            </span>
            <span className="text-white/20">|</span>
            <span className="text-gray-400">{istTime}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${CONTACT.primaryPhoneRaw}`}
              className="hover:text-amber-400 transition-colors inline-flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-amber-400" /> Direct Call: {CONTACT.primaryPhoneDisplay}
            </a>
            <span className="text-white/20">|</span>
            <a
              href={buildWhatsAppUrl('Hello Sidra Motion, I want to discuss a project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1 font-medium"
            >
              <MessageCircle className="w-3 h-3" /> WhatsApp: {CONTACT.primaryPhoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row — Single crisp row, zero wrapping on desktop */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 xl:px-6 h-14 lg:h-16 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLink(e, 'home', '/')}
          className="inline-flex items-center gap-2 shrink-0 group"
          aria-label="Sidra Motion Home"
        >
          <img
            src="/sidra-motion-brand-logo.jpg"
            alt="Sidra Motion"
            className="h-9 w-auto rounded-lg object-contain border border-white/10"
          />
          <span className="hidden sm:inline-block font-display font-extrabold text-sm tracking-tight text-white group-hover:text-amber-400 transition-colors whitespace-nowrap">
            Sidra Motion
          </span>
        </a>

        {/* Desktop Pill Nav (Fits cleanly on 1 line with More menu for secondary items) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#10141f]/90 border border-white/15 px-1.5 py-1 shadow-[0_0_24px_rgba(245,158,11,0.08)]"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive = activeView === item.id;
            return (
              <a
                key={item.id}
                href={item.url}
                onClick={(e) => handleLink(e, item.id, item.url)}
                className={`inline-flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-sm'
                    : 'text-gray-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`hidden 2xl:inline-block text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-black/20 text-black' : 'bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}

          {/* More Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                MORE_NAV.some((m) => m.id === activeView)
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'text-gray-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>More</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <div
                onMouseLeave={() => setMoreOpen(false)}
                className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#10141f] border border-white/15 shadow-2xl py-2 z-50"
              >
                {MORE_NAV.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    onClick={(e) => handleLink(e, item.id, item.url)}
                    className={`flex items-center justify-between px-4 py-2 text-xs font-medium transition-colors ${
                      activeView === item.id
                        ? 'text-amber-400 bg-amber-500/10'
                        : 'text-gray-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right CTAs + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildWhatsAppUrl('Hello Sidra Motion, I want to discuss a project.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold whitespace-nowrap transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black text-xs font-extrabold whitespace-nowrap hover:brightness-110 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quote</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer — Scrollable with pb-24 clearance so bottom bar never clips links */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0d14]/98 border-t border-white/10 max-h-[calc(100dvh-56px)] overflow-y-auto px-4 pt-4 pb-24 space-y-2">
          {[...PRIMARY_NAV, ...MORE_NAV].map((item) => (
            <a
              key={item.id}
              href={item.url}
              onClick={(e) => handleLink(e, item.id, item.url)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeView === item.id
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/[0.04] text-gray-100 hover:bg-white/10'
              }`}
            >
              <span>{item.label}</span>
              <ArrowUpRight className="w-4 h-4 opacity-60" />
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
