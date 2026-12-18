import React, { useState, useMemo } from 'react';
import {
  CheckCircle,
  MessageCircle,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Search,
  ArrowRight,
  Phone,
  Home,
} from 'lucide-react';
import dmRaw from '../data/dmCategories.json';
import { SEO_CHECKLIST_PHASES } from '../data/seoChecklist';
import { SeoPageConfig, SEO_PAGE_MAP, getViewForSeoPage } from '../data/seoPages';
import { CONTACT, buildWhatsAppUrl } from '../data/siteConfig';
import { VIDEO_PIPELINE } from '../data/studioData';
import { ActiveView } from '../components/Navbar';

const RelatedServicesSection: React.FC<{
  page?: SeoPageConfig;
  onNavigateView?: (view: ActiveView, url?: string) => void;
}> = ({ page, onNavigateView }) => {
  const slugs = page?.relatedSlugs;
  if (!slugs || slugs.length === 0) return null;
  const items = slugs
    .map((s) => SEO_PAGE_MAP.get(s))
    .filter((p): p is SeoPageConfig => Boolean(p));
  if (items.length === 0) return null;

  return (
    <div className="rounded-3xl glass-panel p-6 sm:p-7 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
            Explore Related Solutions
          </span>
          <h2 className="font-display text-lg sm:text-xl font-black text-white">
            Connected Services by Sidra Motion Lucknow
          </h2>
        </div>
        <span className="text-xs text-gray-400">Direct In-House Studio &amp; Engineering Team</span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((rel) => (
          <a
            key={rel.slug}
            href={rel.slug}
            onClick={(e) => {
              if (!onNavigateView) return;
              e.preventDefault();
              onNavigateView(getViewForSeoPage(rel), rel.slug);
            }}
            className="rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-amber-400/40 p-4 flex flex-col justify-between gap-2 transition-colors"
          >
            <div className="space-y-1">
              <div className="text-sm font-extrabold text-white">{rel.footerLabel}</div>
              <p className="text-xs text-gray-400 line-clamp-2">{rel.description}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400">
              View Details <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

const RouteFaqsGrid: React.FC<{ page?: SeoPageConfig; heading: string }> = ({ page, heading }) => {
  const faqs = page?.faqs;
  if (!faqs || faqs.length === 0) return null;
  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl font-black text-white text-center">{heading}</h2>
      <div className={`grid gap-4 ${faqs.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {faqs.map((faq) => (
          <div key={faq.q} className="rounded-2xl glass-panel p-5 space-y-2">
            <h3 className="text-sm font-bold text-white">{faq.q}</h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

interface DmCategory {
  id: string;
  itemCount: number;
  items: Array<{ name: string; desc: string }>;
}

const DM_CATEGORIES = dmRaw as DmCategory[];

const DM_META: Record<string, { num: string; label: string; summary: string }> = {
  seo: {
    num: '01',
    label: 'SEARCH ENGINE OPTIMIZATION (SEO)',
    summary: 'End-to-end organic search growth across local, e-commerce, technical, and enterprise websites.',
  },
  sem: {
    num: '02',
    label: 'SEARCH ENGINE MARKETING (SEM)',
    summary: 'High-intent paid search, shopping, display, video, and Performance Max campaigns.',
  },
  smm: {
    num: '03',
    label: 'SOCIAL MEDIA MARKETING (SMM)',
    summary: 'Full-funnel social growth, paid social ads, and daily community management across major platforms.',
  },
  'content-marketing': {
    num: '04',
    label: 'CONTENT MARKETING',
    summary: 'Authority-building blogs, conversion copywriting, visual infographics, e-books, and video assets.',
  },
  'email-marketing': {
    num: '05',
    label: 'EMAIL MARKETING',
    summary: 'Automated lifecycle sequences, newsletters, and high-converting promotional email campaigns.',
  },
  'affiliate-marketing': {
    num: '06',
    label: 'AFFILIATE MARKETING',
    summary: 'Performance-driven partner networks, referral systems, and commission-based acquisition.',
  },
  'influencer-marketing': {
    num: '07',
    label: 'INFLUENCER MARKETING',
    summary: 'Authentic creator collaborations, sponsored content, and targeted brand awareness campaigns.',
  },
  'mobile-marketing': {
    num: '08',
    label: 'MOBILE MARKETING',
    summary: 'Direct customer engagement via WhatsApp, SMS, app store growth, and push notifications.',
  },
  'video-marketing': {
    num: '09',
    label: 'VIDEO MARKETING',
    summary: 'High-retention Reels, YouTube Shorts, video ads, and full commercial video production.',
  },
  orm: {
    num: '10',
    label: 'ONLINE REPUTATION MANAGEMENT (ORM)',
    summary: 'Protect and elevate brand trust through Google review growth, monitoring, and feedback workflows.',
  },
  cro: {
    num: '11',
    label: 'CONVERSION RATE OPTIMIZATION (CRO)',
    summary: 'Turn existing traffic into leads and sales with A/B testing, UX tuning, and CTA optimization.',
  },
  'analytics-automation': {
    num: '12',
    label: 'WEB ANALYTICS & MARKETING AUTOMATION',
    summary: 'Accurate GA4 & GTM tracking, Search Console insights, and automated ROI reporting.',
  },
};

export const HajUmrahPage: React.FC<{
  page?: SeoPageConfig;
  onNavigateView?: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}> = ({ page, onNavigateView, onOpenQuote }) => {
  const bundleMsg =
    'Assalamu Alaikum Sidra Motion, I want the ₹14,999/year Haj & Umrah Software + Website + Mobile App bundle.';
  const gallery = [
    { src: '/images/haj-umrah/kaaba-makkah.jpg', title: 'Makkah & Kaaba Gallery', sub: 'Included in Agency Website' },
    { src: '/images/haj-umrah/masjid-nabawi.jpg', title: 'Madinah Masjid-e-Nabawi', sub: '5-Day Hotel & Ziyarat View' },
    { src: '/images/haj-umrah/masjid-quba.jpg', title: 'Masjid Quba Ziyarat', sub: 'Guided Tour Showcase' },
    { src: '/images/haj-umrah/jabal-rahmah.jpg', title: 'Hajj & Arafat Portal', sub: 'Bakrid / Hajj 2027 Packages' },
  ];

  return (
    <div className="py-12 sm:py-16 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-panel-gold text-xs font-bold text-amber-300">
            <Sparkles className="w-3.5 h-3.5" /> Complete Hajj &amp; Umrah Travel Agency Digital Suite
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            Haj &amp; Umrah Software, <span className="text-gradient-gold">Website &amp; Mobile Manager App</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Built specifically for Indian Hajj &amp; Umrah travel agencies, tour operators, and Kafila organizers. Manage pilgrims, passport &amp; ID records, package pricing, WhatsApp payment reminders, Makkah–Madinah hotel rooms, QR passes, A-to-Z expenses, and staff tasks in one unified system.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(bundleMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Get Full Bundle (WhatsApp: {CONTACT.primaryPhoneDisplay})
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote('Haj & Umrah ₹14,999/Year All-In-One Plan')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-colors"
            >
              Book Live Demo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ₹14,999 Plan Card */}
        <div className="max-w-4xl mx-auto rounded-3xl glass-panel-gold p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-xs font-extrabold uppercase">
              1 YEAR ALL-IN-ONE PLAN
            </span>
            <span className="text-xs font-bold text-emerald-400">3 Months SEO FREE</span>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl sm:text-5xl font-black text-amber-400">₹14,999</span>
              <span className="text-sm text-gray-300">/ 1 Year</span>
            </div>
            <p className="text-xs text-gray-300 mt-1">Everything your Hajj &amp; Umrah agency needs to launch and scale online.</p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-200">
            {[
              'Haj & Umrah Admin ERP Software: 70+ Zayreen directory, Passport/Aadhaar vault, ₹1,50,000+ package billing, balance tracking & 1-click WhatsApp reminders.',
              'Custom Animated Agency Website: Mobile-friendly Hajj & Umrah website with Kaaba, Madinah & Ziyarat photo galleries, schedules & WhatsApp seat booking.',
              'Staff Mobile Manager App: Single unified mobile app with unique Staff User IDs, self-set passwords, task dispatch & Maulana/caretaker schedules.',
              'Official Business Email (1 Year): Professional domain email (e.g. info@youragency.com) for airline bookings, hotel confirmations & embassy correspondence.',
              '3 Months FREE Website SEO: Targeted Google SEO for "Umrah package", "Hajj tour", "Lucknow Umrah Kafila", and local travel agency keywords.',
              `24/7 Setup, Training & Support: Complete onboarding, custom branding, and dedicated WhatsApp helpline on ${CONTACT.primaryPhoneDisplay}.`,
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 bg-white/[0.03] border border-white/10 rounded-xl p-3.5">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3 Live Platforms */}
        <div className="space-y-5">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Live Interactive Demos</span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">
              3 Connected Platforms Included in One Package
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: '1. Haj & Umrah Admin Software',
                desc: 'Complete agency ERP for 70+ Zayreen lists, passport & Aadhaar records, ₹1,50,000+ package billing, WhatsApp balance reminders, QR ID cards, Makkah–Madinah rooms, and A-to-Z Kharch Parcha.',
                cta: 'Open Live Software',
                url: 'https://hajumra-manager.vercel.app',
              },
              {
                title: '2. Custom Agency Website',
                desc: 'Mobile-friendly, animated website (demo: Lucknow Umrah Kafila) featuring Kaaba, Masjid-e-Nabawi & Ziyarat photo galleries, departure/return schedules, package pricing, and direct WhatsApp booking.',
                cta: 'Open Live Website',
                url: 'https://lucknow-umrah-kafila.vercel.app',
              },
              {
                title: '3. Staff Mobile Manager App',
                desc: 'Unified mobile app for tour caretakers, Maulana, bus & hotel managers. Login with admin-issued User IDs (e.g. QADIR-01), self-created passwords, live task updates, and salary tracking.',
                cta: 'Open Mobile Manager App',
                url: 'https://hajumra-manager.vercel.app/?app=manager',
              },
            ].map((p) => (
              <div key={p.title} className="rounded-2xl glass-panel p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-white">{p.title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">{p.desc}</p>
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition-colors"
                >
                  <span>{p.cta}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Ziyarat Gallery Images */}
        <div className="space-y-5">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Visual Showcase &amp; Ziyarat Portal</span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">
              Website Gallery &amp; Platform Previews
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {gallery.map((g) => (
              <div key={g.src} className="rounded-2xl glass-panel overflow-hidden">
                <img src={g.src} alt={g.title} className="w-full h-48 object-cover" />
                <div className="p-3.5">
                  <div className="text-sm font-bold text-white">{g.title}</div>
                  <div className="text-xs text-amber-300 mt-0.5">{g.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Guide */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Complete Guide — Hajj &amp; Umrah Software, Website &amp; SEO
          </span>
          <h2 className="font-display text-2xl font-black text-white">
            Best Hajj &amp; Umrah Management Software, Umrah Website &amp; Travel Agency ERP in India (2026–2027)
          </h2>
          <div className="grid md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-white font-bold">1. Zayreen Management, Payment Ledger &amp; WhatsApp Reminders</h3>
              <p>
                Organize every Kafila batch—December Umrah, Ramzan Umrah, or Hajj 2027—in one searchable dashboard. Track total package cost, paid installments, remaining balance (Baaki), and send pre-filled WhatsApp payment reminders in one click.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-white font-bold">2. Privacy-First Makkah &amp; Madinah Room Allocation &amp; QR Passes</h3>
              <p>
                Enforce Husband-Wife Suites, Family Rooms, Ladies Only, and Gents Only allocations. Generate printable Zayreen QR Identity Cards with photo, passport number, room numbers, and helpline ({CONTACT.primaryPhoneDisplay}).
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-white font-bold">3. A-to-Z Kharch Parcha, Maulana Role &amp; Staff Mobile App</h3>
              <p>
                Log every small and large expense with Expected vs Actual comparison, airline/hotel/bus payables, and staff salary ledgers while giving Maulana and caretakers dedicated Mobile Manager App logins.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-white font-bold">4. Custom Website + Business Email + 3 Months FREE SEO (₹14,999/Year)</h3>
              <p>
                Launch your animated Umrah &amp; Hajj agency website, official business email, and 3 months of targeted Google SEO so pilgrims searching for Umrah packages find your agency first.
              </p>
            </div>
          </div>
          <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
            <span className="text-xs text-gray-300">
              Ready for 2026–2027 Umrah &amp; Hajj Seasons • Support: {CONTACT.primaryPhoneDisplay}
            </span>
            <a
              href={buildWhatsAppUrl(bundleMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Order ₹14,999/Year Plan on WhatsApp
            </a>
          </div>
        </div>

        <RouteFaqsGrid page={page} heading="Frequently Asked Questions — Hajj &amp; Umrah Software" />
        <RelatedServicesSection page={page} onNavigateView={onNavigateView} />
      </div>
    </div>
  );
};

export const ClinicSuitePage: React.FC<{
  page?: SeoPageConfig;
  onNavigateView?: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}> = ({ page, onNavigateView, onOpenQuote }) => {
  const bundleMsg =
    'Assalamu Alaikum Sidra Motion, I want the ₹14,999/year Clinic Suite Pro (Doctor Website + Reception Android + Doctor Desktop + Pharmacy Desktop + 3 Months SEO + Free Email) bundle.';

  return (
    <div className="py-12 sm:py-16 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-panel-gold text-xs font-bold text-amber-300">
            Clinic Management Software in Lucknow — Clinic Suite Pro &amp; ClinicMate OPD
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            Clinic Management Software Lucknow:{' '}
            <span className="text-gradient-cyan">ClinicMate OPD, Reception App &amp; Pharmacy</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Built specifically for clinics, polyclinics, and family physicians in Lucknow and across India. Connect your Doctor Public Website, Receptionist Android App, Doctor Prescription Desktop, and Pharmacy Billing Desktop in one seamless real-time system — with 3 Months FREE SEO and 1 Year FREE Professional Email.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(bundleMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Get Full Bundle (WhatsApp: {CONTACT.primaryPhoneDisplay})
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote('Clinic Suite Pro ₹14,999/Year Bundle')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-colors"
            >
              Book Live Demo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ₹14,999 Plan */}
        <div className="max-w-4xl mx-auto rounded-3xl glass-panel-gold p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-xs font-extrabold uppercase">
              1 YEAR ALL-IN-ONE PLAN
            </span>
            <span className="text-xs font-bold text-emerald-400">3 Months SEO + Email FREE</span>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl sm:text-5xl font-black text-amber-400">₹14,999</span>
              <span className="text-sm text-gray-300">/ 1 Year</span>
            </div>
            <p className="text-xs text-gray-300 mt-1">
              Complete 4-platform clinic software + website + 3 months SEO + 1 professional email free.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-200">
            {[
              '1. Doctor Public Website (Light Medical Theme): Complete doctor biodata, seasonal diseases & treatments, AI online checkup & lab advisor, medicines guide, diet, prevention & Gharelu Nuskhe.',
              '2. Receptionist Android Mobile App: Quick patient intake (Name, Phone, DOB, Weight, Height, Complaint) with auto-token numbering & loud 3-pulse Beep + Warning when Doctor calls next.',
              '3. Doctor Desktop Software: Live patient queue, Next Patient alert trigger, 22+ pre-loaded medicines, 18+ lab tests (Jaanch) checklist & 1-click WhatsApp prescription.',
              '4. Pharmacy Desktop Billing Software: Real-time incoming prescriptions with pre-loaded medicine prices + Doctor consultation fee, Cash/UPI/Card billing & live Paid sync to Doctor.',
              '3 Months FREE Website SEO: Targeted Google local SEO for "best doctor near me", "family clinic", "online checkup", and your city healthcare keywords.',
              '1 Official Professional Email (1 Year FREE): Custom domain email (e.g. doctor@yourclinic.com) included free for 1 full year for lab tie-ups, hospitals & patient reports.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 bg-white/[0.03] border border-white/10 rounded-xl p-3.5">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4 Connected Live Demos */}
        <div className="space-y-5">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">4 Connected Live Demos</span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">
              Explore All 4 Live Clinic Platforms
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: '1. Doctor Public Website',
                desc: 'Bright light-theme website with Doctor Biodata, Seasonal Diseases, AI Online Checkup, Medicines Guide, Diet & Gharelu Nuskhe.',
                cta: 'Open Doctor Website',
                url: 'https://clinic-suite-pro-website.vercel.app',
              },
              {
                title: '2. Reception Android App',
                desc: 'Patient Name, Phone, DOB, Weight, Height & Complaint entry with loud Beep + Flashing Warning when Doctor calls next.',
                cta: 'Open Reception App',
                url: 'https://clinic-suite-pro-by-sidra-motion.vercel.app/?app=reception',
              },
              {
                title: '3. Doctor Desktop Software',
                desc: 'Call Next Patient button, 22+ Medicines & 18+ Lab Tests tick-list, and 1-click send to Patient WhatsApp & Pharmacy.',
                cta: 'Open Doctor Desktop',
                url: 'https://clinic-suite-pro-by-sidra-motion.vercel.app/?app=doctor',
              },
              {
                title: '4. Pharmacy Desktop Software',
                desc: 'Receives Doctor Rx in real-time with pre-loaded prices + Doctor Fee. Collects bill & updates Doctor’s screen as Paid.',
                cta: 'Open Pharmacy Desktop',
                url: 'https://clinic-suite-pro-by-sidra-motion.vercel.app/?app=pharmacy',
              },
            ].map((demo) => (
              <div key={demo.title} className="rounded-2xl glass-panel p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-extrabold text-white">{demo.title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">{demo.desc}</p>
                </div>
                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs transition-colors"
                >
                  <span>{demo.cta}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Capabilities */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Reception-to-Doctor Real-Time Beep Alert',
              desc: 'As soon as the Receptionist enters patient details on her Android phone, the patient appears on the Doctor Desktop. Clicking "Next Patient" plays a loud beep & flashing alert on Reception.',
            },
            {
              title: '22+ Medicines & 18+ Lab Tests Tick-List',
              desc: 'Doctors do not need to type long prescriptions. Simply tick from pre-loaded medicines (with dosage & qty) and common lab tests (CBC, LFT, KFT, Sugar, X-Ray, ECG).',
            },
            {
              title: '1-Click WhatsApp Digital Prescription',
              desc: 'Clicking Send opens WhatsApp with the complete formatted prescription for the patient AND simultaneously dispatches the Rx to the Pharmacy Desktop.',
            },
            {
              title: 'Automated Pharmacy + Doctor Fee Billing',
              desc: 'Pharmacy sees prescribed medicines with pre-loaded prices + Doctor Fee = Grand Total. Clicking Collect & Submit marks the prescription Paid on the Doctor Desktop.',
            },
            {
              title: 'AI Online Checkup & Seasonal Disease Guide',
              desc: 'Your public Doctor Website engages patients 24/7 with seasonal disease guides (Monsoon, Summer, Winter), AI symptom-to-lab checkup, and WhatsApp booking.',
            },
            {
              title: 'Complete Setup, Training & 1-Year Support',
              desc: `Full clinic branding, domain email setup, 3 months SEO growth, and dedicated WhatsApp support on ${CONTACT.primaryPhoneDisplay}.`,
            },
          ].map((cap) => (
            <div key={cap.title} className="rounded-2xl glass-panel p-5 space-y-2">
              <h3 className="text-sm font-extrabold text-amber-300">{cap.title}</h3>
              <p className="text-xs text-gray-300 leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>

        <RouteFaqsGrid page={page} heading="Frequently Asked Questions — Clinic Management Software Lucknow" />
        <RelatedServicesSection page={page} onNavigateView={onNavigateView} />
      </div>
    </div>
  );
};

export const DigitalMarketingPage: React.FC<{
  page?: SeoPageConfig;
  onNavigateView?: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}> = ({ page, onNavigateView, onOpenQuote }) => {
  const [filterTab, setFilterTab] = useState<'all' | 'dm' | 'seo'>('all');
  const [query, setQuery] = useState('');

  const filteredDm = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DM_CATEGORIES.map((cat) => {
      const meta = DM_META[cat.id];
      const items = !q
        ? cat.items
        : cat.items.filter(
            (i) =>
              i.name.toLowerCase().includes(q) ||
              i.desc.toLowerCase().includes(q) ||
              meta.label.toLowerCase().includes(q)
          );
      return { ...cat, meta, items };
    }).filter((c) => c.items.length > 0);
  }, [query]);

  const filteredSeo = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEO_CHECKLIST_PHASES.map((p) => {
      const items = !q
        ? p.items
        : p.items.filter((i) => i.toLowerCase().includes(q) || p.title.toLowerCase().includes(q));
      return { ...p, items };
    }).filter((p) => p.items.length > 0);
  }, [query]);

  return (
    <div className="py-12 sm:py-16 space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Hero — FIXED: always opacity:1 on desktop and mobile */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-panel-gold text-xs font-bold text-amber-300">
            Digital Marketing &amp; SEO Company in Lucknow
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            <span className="text-gradient-gold">Digital Marketing &amp; SEO Company in Lucknow</span>{' '}
            <span className="block text-white text-xl sm:text-2xl font-extrabold mt-2">
              Complete 12-Phase SEO Checklist, Local GMB Ranking &amp; Paid Growth
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Sidra Motion is a full-stack SEO company &amp; digital marketing agency in Lucknow covering On-Page, Technical &amp; Local Google Business Profile SEO, Google Ads, Meta Ads, and content growth. Browse 76 services and our 160-step SEO checklist below.
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-xs font-bold">
            <span className="px-3 py-1 rounded-full glass-panel text-amber-300">12 Core Categories (76 Services)</span>
            <span className="px-3 py-1 rounded-full glass-panel text-cyan-300">12-Phase SEO Checklist (160 Deliverables)</span>
            <span className="px-3 py-1 rounded-full glass-panel text-emerald-300">Direct WhatsApp Per Service</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl('Hello Sidra Motion, I want the complete Digital Marketing & SEO package.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp for Complete Package
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote('Digital Marketing & Complete SEO')}
              className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-colors"
            >
              Request Custom Quote
            </button>
          </div>
        </div>

        {/* Filter & Search Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-y border-white/10 py-4">
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { id: 'all', label: 'All (236)' },
              { id: 'dm', label: '12 Digital Marketing Services (76)' },
              { id: 'seo', label: 'Complete SEO Work Checklist (A–L)' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilterTab(t.id as 'all' | 'dm' | 'seo')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  filterTab === t.id ? 'bg-amber-500 text-black' : 'glass-panel text-gray-200 hover:bg-white/10'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter 236 services & tasks..."
              className="w-full rounded-xl bg-[#10141f] border border-white/15 pl-9 pr-3 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Section 1: 12 Digital Marketing Categories */}
        {(filterTab === 'all' || filterTab === 'dm') && (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">12 Core Disciplines</span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">
                Digital Marketing – Complete Service
              </h2>
            </div>

            <div className="space-y-6">
              {filteredDm.map((cat) => (
                <div key={cat.id} className="rounded-3xl glass-panel p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-xs font-mono font-bold text-amber-400">{cat.meta.num}</span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">{cat.meta.label}</h3>
                      <p className="text-xs text-gray-300 mt-0.5">{cat.meta.summary}</p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(`Hello Sidra Motion, I need full ${cat.meta.label} services.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp: Full {cat.meta.num}
                    </a>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {cat.items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col justify-between space-y-2.5"
                      >
                        <div>
                          <h4 className="text-sm font-bold text-white">{item.name}</h4>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
                        </div>
                        <a
                          href={buildWhatsAppUrl(`Hello Sidra Motion, I want "${item.name}" under ${cat.meta.label}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300"
                        >
                          <MessageCircle className="w-3 h-3" /> WhatsApp →
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 2: 12-Phase SEO Checklist (A–L, 160 Deliverables) */}
        {(filterTab === 'all' || filterTab === 'seo') && (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                A to L Execution Framework
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">
                Complete SEO Work Checklist
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 mt-1">
                Every technical, on-page, off-page, local, content, e-commerce, and reporting task we execute — with direct WhatsApp inquiry on each item.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredSeo.map((phase) => (
                <div key={phase.code} className="rounded-2xl glass-panel p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-mono text-xs font-black flex items-center justify-center">
                          {phase.code}
                        </span>
                        <h3 className="text-base font-extrabold text-white">{phase.title}</h3>
                        <span className="text-[11px] font-mono text-gray-400">({phase.items.length} items)</span>
                      </div>
                      <p className="text-xs text-gray-300 mt-1.5">{phase.description}</p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {phase.items.map((item) => (
                      <a
                        key={item}
                        href={buildWhatsAppUrl(`Hello Sidra Motion, I need "${item}" (${phase.title}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-white/10 border border-white/10 text-xs text-gray-200 transition-colors"
                      >
                        <span className="flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </span>
                        <MessageCircle className="w-3 h-3 text-emerald-400 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <RouteFaqsGrid page={page} heading="Frequently Asked Questions — SEO &amp; Digital Marketing in Lucknow" />
        <RelatedServicesSection page={page} onNavigateView={onNavigateView} />
      </div>
    </div>
  );
};

export const VideoDrmPage: React.FC<{
  page: SeoPageConfig;
  onNavigateView?: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}> = ({ page, onNavigateView, onOpenQuote }) => {
  const isOfflineRoute = page.slug === '/offline-encrypted-video-classes-lucknow';

  const features = isOfflineRoute
    ? [
        {
          title: 'Pendrive & SD-Card MP4 Encryption',
          desc: 'Convert standard MP4 lectures into encrypted packages playable from pendrives, memory cards, or local storage with zero internet required.',
        },
        {
          title: '1-Device USB & Hardware Binding',
          desc: 'Lock every student activation license key to a single Windows PC or Android smartphone motherboard ID to eliminate piracy sharing.',
        },
        {
          title: 'Offline Expiry Date & Batch Control',
          desc: 'Set course validity timers (30/90/365 days) that enforce expiration cleanly even when student laptops remain disconnected.',
        },
        {
          title: 'OBS & Screen-Recorder Blackout',
          desc: 'Blocks OBS, Bandicam, Xbox Game Bar, Android recorders, and HDMI capture screenshots with hardware display affinity.',
        },
        {
          title: 'Floating Student Phone Watermark',
          desc: 'Overlays enrolled student mobile numbers and batch IDs across offline video frames to trace phone camera leaks.',
        },
        {
          title: 'Coaching Center White-Label Branding',
          desc: 'Launch under your own Lucknow institute logo, custom activation portal, and bulk license generator in 3–5 days.',
        },
      ]
    : [
        {
          title: 'Multi-DRM (Widevine & FairPlay) + AES-256',
          desc: 'Protect online streaming courses across Android, iOS, and Web browsers so browser extensions and downloaders cannot grab videos.',
        },
        {
          title: 'Online Coaching LMS & Batch Portal',
          desc: 'Complete branded coaching institute app & web portal with chapter organization, PDF notes, MCQ tests, and automated batch enrolment.',
        },
        {
          title: 'Screen Recording & Screenshot Block',
          desc: 'OS-level protection (FLAG_SECURE on Android & display affinity on Windows) blacks out screen capture tools immediately.',
        },
        {
          title: '1-Device Login & Concurrent Stream Lock',
          desc: 'Prevent student ID sharing by restricting active playback to 1 registered device at a time.',
        },
        {
          title: 'Dynamic Student Watermark',
          desc: 'Displays student name, phone number, and timestamp floating over the stream to deter mobile camera recording.',
        },
        {
          title: 'Affordable Lucknow Studio Pricing',
          desc: 'Zero steep per-GB CDN DRM markups—transparent flat packages from ₹14,999 with direct Lucknow & Pan-India support.',
        },
      ];

  const packages = [
    {
      name: 'Offline Encrypted Player',
      sub: 'Pendrive / Offline App Video Protection',
      price: '₹14,999',
      popular: isOfflineRoute,
      bullets: [
        'AES-256 Video Encryption Tool for Teachers',
        'Windows / Android Offline Secure Player',
        '1-Device Hardware Lock & Expiry Date',
        'Dynamic Student Phone Watermark',
        'Screen-Recording & Screenshot Blocking',
      ],
    },
    {
      name: 'Coaching LMS + Video DRM',
      sub: 'Online + Offline Encrypted Classes Suite',
      price: '₹29,999',
      popular: !isOfflineRoute,
      bullets: [
        'Branded Coaching Website & Student Portal',
        'Online HLS / DRM Streaming + Offline Mode',
        'Batch, Subject & PDF Notes Management',
        'Razorpay / UPI Fee Collection & Auto Access',
        'WhatsApp Enrollment & Expiry Alerts',
      ],
    },
    {
      name: 'Enterprise Multi-DRM Platform',
      sub: 'Widevine / FairPlay Grade Custom App',
      price: '₹54,999+',
      popular: false,
      bullets: [
        'Android, iOS & Web Student Apps',
        'Multi-DRM (Widevine / FairPlay) Integration',
        'Live Classes + Recorded Encrypted Library',
        'Anti-Piracy Analytics & Concurrent Stream Limit',
        'Dedicated Cloud Hosting & Priority Support',
      ],
    },
  ];

  const faqs =
    page.faqs && page.faqs.length > 0
      ? page.faqs
      : [
          {
            q: 'Can students download or screen-record our encrypted video classes?',
            a: 'No. Videos stay encrypted and play only inside your authorized player with screen-recording blocking, device binding, and dynamic student watermarks.',
          },
        ];

  return (
    <div className="py-12 sm:py-16 space-y-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-panel-gold text-xs font-bold text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5" /> {page.eyebrow}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">{page.h1}</h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{page.intro}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(`Hello Sidra Motion, I want a demo & pricing for ${page.h1}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp for Live DRM Demo
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote(page.h1)}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-colors"
            >
              Get Custom Quote
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl glass-panel p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h2 className="text-base font-extrabold text-white">{f.title}</h2>
                <p className="text-xs text-gray-300 leading-relaxed">{f.desc}</p>
              </div>
              <a
                href={buildWhatsAppUrl(`Hello Sidra Motion, I want info on ${f.title} for Video DRM.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Inquiry →
              </a>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-3xl p-6 flex flex-col justify-between space-y-5 ${
                pkg.popular ? 'glass-panel-gold border-amber-400/60' : 'glass-panel'
              }`}
            >
              <div className="space-y-3">
                {pkg.popular && (
                  <span className="inline-block px-3 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-extrabold uppercase">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-extrabold text-white">{pkg.name}</h3>
                <p className="text-xs text-gray-400">{pkg.sub}</p>
                <div className="font-display text-3xl font-black text-amber-400">{pkg.price}</div>
                <ul className="space-y-2 text-xs text-gray-200">
                  {pkg.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote(`${pkg.name} (${pkg.price})`)}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-colors"
              >
                Select {pkg.name}
              </button>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          <h2 className="font-display text-2xl font-black text-white text-center mb-4">
            {isOfflineRoute
              ? 'Offline Encrypted Video & Pendrive Classes FAQs'
              : 'Video DRM Software & Coaching LMS FAQs'}
          </h2>
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl glass-panel p-5 space-y-1.5">
              <h3 className="text-sm font-bold text-white">{f.q}</h3>
              <p className="text-xs text-gray-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <RelatedServicesSection page={page} onNavigateView={onNavigateView} />
      </div>
    </div>
  );
};

export const PostersPage: React.FC<{ onOpenQuote: (subject?: string) => void }> = ({ onOpenQuote }) => {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-panel-gold text-xs font-bold text-amber-300">
            <Sparkles className="w-3.5 h-3.5" /> Professional Graphic Design Suite
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white">
            Sidra Motion Ad Posters
          </h1>
          <p className="text-sm text-gray-300">
            Built strictly with clean vector shapes, crisp typography, transparent pricing cards &amp; zero clutter. Ready for Instagram, Facebook &amp; WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Poster 1 */}
          <div className="rounded-3xl bg-gradient-to-br from-[#161b29] to-[#0a0d14] border border-amber-500/40 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>Poster 1 • Instagram &amp; FB (1:1)</span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-black font-bold text-[10px]">
                  Popular Choice
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <img src="/logo.png" alt="Sidra Motion Logo" className="w-10 h-10 rounded-xl object-contain bg-black p-1" />
                <div>
                  <div className="text-sm font-black text-white">SIDRA MOTION</div>
                  <div className="text-[11px] text-amber-400">Motion With Purpose</div>
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-amber-400">High-Retention Editing</div>
                <h2 className="font-display text-2xl font-black text-white mt-1">INSTAGRAM REELS &amp; SHORTS EDITING</h2>
              </div>
              <div className="rounded-2xl bg-amber-500/15 border border-amber-500/30 p-4 text-center">
                <div className="text-xs text-amber-200">Starting @</div>
                <div className="font-display text-3xl font-black text-amber-400">₹499 / video · ₹799 / reel</div>
              </div>
              <ul className="space-y-2 text-xs text-gray-200">
                <li>• Fast Retention Cuts</li>
                <li>• Dynamic Kinetic Subtitles</li>
                <li>• Trending Foley SFX</li>
                <li>• 24–48 HR Delivery</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote('Instagram Reels & Shorts Editing')}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs"
            >
              ORDER NOW ({CONTACT.primaryPhoneDisplay})
            </button>
          </div>

          {/* Poster 2 */}
          <div className="rounded-3xl bg-gradient-to-br from-[#101829] to-[#0a0d14] border border-cyan-500/40 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>Poster 2 • Web Dev Packages (1:1)</span>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-[10px]">
                  48-Hour Launch
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <img src="/logo.png" alt="Sidra Motion Logo" className="w-10 h-10 rounded-xl object-contain bg-black p-1" />
                <div>
                  <div className="text-sm font-black text-white">SIDRA MOTION</div>
                  <div className="text-[11px] text-cyan-400">Web Studio</div>
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-cyan-400">Get Your Business Online</div>
                <h2 className="font-display text-2xl font-black text-white mt-1">WEBSITE DEVELOPMENT PACKAGES</h2>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="rounded-xl bg-white/5 p-3 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-white">Basic Website</div>
                    <div className="text-gray-400">Responsive 1–3 Pages + WhatsApp</div>
                  </div>
                  <div className="font-black text-amber-400">₹4,999</div>
                </div>
                <div className="rounded-xl bg-amber-500/15 border border-amber-500/40 p-3 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-white">Pro Website (Most Popular)</div>
                    <div className="text-gray-300">Up to 5 Pages + SEO + Maps</div>
                  </div>
                  <div className="font-black text-amber-400">₹12,499</div>
                </div>
                <div className="rounded-xl bg-white/5 p-3 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-white">Business Premium</div>
                    <div className="text-gray-400">Custom Multi-Page + CMS + Schema</div>
                  </div>
                  <div className="font-black text-cyan-400">₹24,999</div>
                </div>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl('Hello Sidra Motion, I want to build my website!')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs text-center"
            >
              BUILD MY SITE ({CONTACT.primaryPhoneDisplay})
            </a>
          </div>

          {/* Poster 3 */}
          <div className="rounded-3xl bg-gradient-to-br from-[#19131d] to-[#0a0d14] border border-purple-500/40 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="text-xs text-gray-400">Poster 3 • WhatsApp Status &amp; Story (9:16)</div>
              <div className="flex items-center gap-2.5">
                <img src="/logo.png" alt="Sidra Motion Logo" className="w-10 h-10 rounded-xl object-contain bg-black p-1" />
                <div>
                  <div className="text-sm font-black text-white">OFFICIAL STUDIO RATE CARD</div>
                  <div className="text-[11px] text-purple-300">Fixed Rates • High Quality</div>
                </div>
              </div>
              <div className="space-y-2 text-xs">
                {[
                  ['Basic Video Editing', '₹499 / video'],
                  ['Instagram Reels / Shorts', '₹799 / reel'],
                  ['Motion Graphics', '₹1,499 / scene'],
                  ['Premium Editing & VFX', '₹2,499 / min'],
                  ['YouTube Thumbnails', '₹299 / thumb'],
                  ['Website Development', '₹4,999 / project'],
                ].map(([n, p]) => (
                  <div key={n} className="flex justify-between items-center rounded-xl bg-white/5 px-3 py-2.5">
                    <span className="font-bold text-white">{n}</span>
                    <span className="font-black text-amber-400">{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <a
              href={buildWhatsAppUrl('Hello Sidra Motion, I saw your Studio Rate Card and want to book a service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs text-center"
            >
              CHAT NOW ({CONTACT.primaryPhoneDisplay})
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LucknowSeoPage: React.FC<{
  page: SeoPageConfig;
  onNavigateView: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}> = ({ page, onNavigateView, onOpenQuote }) => {
  return (
    <div className="py-12 sm:py-16 space-y-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Unique Hero — Single H1 per route, zero duplicate SPA dump */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-panel-gold text-xs font-bold text-amber-300">
            {page.eyebrow}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">{page.h1}</h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{page.intro}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(`Hello Sidra Motion, I want a consultation & quote for ${page.h1}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Direct ({CONTACT.primaryPhoneDisplay})
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote(page.h1)}
              className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-colors"
            >
              Request Custom Proposal
            </button>
          </div>
        </div>

        {/* Pricing & Timeline Summary */}
        {(page.startingPrice || page.deliveryTime) && (
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-2xl glass-panel p-5">
              <div className="text-xs uppercase tracking-wider text-gray-400 font-bold">Typical Investment</div>
              <div className="font-display text-2xl font-black text-amber-400 mt-1">{page.startingPrice}</div>
            </div>
            <div className="rounded-2xl glass-panel p-5">
              <div className="text-xs uppercase tracking-wider text-gray-400 font-bold">Turnaround Time</div>
              <div className="font-display text-2xl font-black text-cyan-400 mt-1">{page.deliveryTime}</div>
            </div>
            <div className="rounded-2xl glass-panel p-5">
              <div className="text-xs uppercase tracking-wider text-gray-400 font-bold">Direct Support</div>
              <div className="font-display text-lg font-black text-emerald-400 mt-1 inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4" /> {CONTACT.primaryPhoneDisplay}
              </div>
              <div className="text-xs text-gray-400">Lucknow, UP • Pan-India &amp; Global</div>
            </div>
          </div>
        )}

        {/* Deliverables + Use Cases */}
        <div className="grid md:grid-cols-2 gap-6">
          {page.highlights && (
            <div className="rounded-3xl glass-panel p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-xl font-black text-white">What We Deliver for {page.h1}</h2>
              <ul className="space-y-2.5 text-sm text-gray-200">
                {page.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {page.useCases && (
            <div className="rounded-3xl glass-panel p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-xl font-black text-white">Ideal Lucknow &amp; Regional Use Cases</h2>
              <ul className="space-y-2.5 text-sm text-gray-200">
                {page.useCases.map((u) => (
                  <li key={u} className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateView(page.ctaTab || 'demos', `/#${page.ctaTab || 'demos'}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs"
                >
                  Explore Interactive Demos <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateView('pricing', '/#pricing')}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs"
                >
                  View Full Pricing
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Route-Specific FAQs */}
        <RouteFaqsGrid page={page} heading={`Frequently Asked Questions — ${page.h1}`} />

        {/* Service Coverage & Local Trust Strip */}
        <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-5 text-xs sm:text-sm text-gray-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="font-bold text-amber-300">Service Coverage:</span>{' '}
            Gomti Nagar, Hazratganj, Aliganj, Indira Nagar, Alambagh, Charbagh &amp; Barabanki (Lucknow, UP) — plus Pan-India &amp; global remote execution.
          </div>
          <span className="font-mono text-xs text-emerald-400 shrink-0">Direct Studio: {CONTACT.primaryPhoneDisplay}</span>
        </div>

        <RelatedServicesSection page={page} onNavigateView={onNavigateView} />
      </div>
    </div>
  );
};

export const VideoEditingAgencyPage: React.FC<{
  page: SeoPageConfig;
  onNavigateView?: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}> = ({ page, onNavigateView, onOpenQuote }) => {
  const editingServices = [
    {
      name: 'Instagram Reels & YouTube Shorts',
      format: '9:16 Vertical',
      details: 'Fast hook cuts, animated captions/subtitles, sound effects & color polish',
    },
    {
      name: 'YouTube Long-Form & Podcasts',
      format: '16:9 Landscape',
      details: 'Talking-head pacing, multi-cam switching, vocal cleanup & B-roll/motion graphics',
    },
    {
      name: 'Commercial Brand & Ad Edits',
      format: '16:9 / 9:16 / 1:1',
      details: 'Product showcase edits, ad creatives, title cards & music mastering',
    },
    {
      name: 'DaVinci Resolve Color Grading',
      format: 'Log / Rec.709',
      details: 'Log profile balancing (S-Log, C-Log, ProRes), skin-tone matching & consistent look',
    },
    {
      name: 'Motion Graphics & Thumbnails',
      format: 'After Effects / PS',
      details: 'Logo reveals, kinetic lower thirds, explainer callouts & YouTube thumbnails',
    },
  ];

  return (
    <div className="py-12 sm:py-16 space-y-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-panel-gold text-xs font-bold text-amber-300">
            {page.eyebrow}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            {page.h1}
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{page.intro}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl('Hello Sidra Motion, I want a quote for video editing in Lucknow / remote.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Video Brief ({CONTACT.primaryPhoneDisplay})
            </a>
            <a
              href={`tel:${CONTACT.primaryPhoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl glass-panel hover:bg-white/10 text-white font-bold text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" /> Call Studio
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote('Video Editing Agency Lucknow')}
              className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-colors"
            >
              Send Edit Brief
            </button>
          </div>
        </div>

        {/* Real Local Studio Showreel */}
        <div className="rounded-3xl glass-panel-gold p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Real Studio Sample</span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white mt-0.5">
                Watch Sidra Motion Studio Showreel
              </h2>
            </div>
            <a
              href={buildWhatsAppUrl('Hello Sidra Motion, please share real client video editing samples matching my industry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shrink-0"
            >
              <MessageCircle className="w-4 h-4" /> Request Niche Samples on WhatsApp
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden bg-black border border-white/10 aspect-video">
            <video
              controls
              preload="metadata"
              poster="/images/hero-studio-bg.jpg"
              className="w-full h-full object-contain"
              src="/videos/video-02-showreel.mp4"
            >
              Your browser does not support HTML5 video playback.
            </video>
          </div>
          <p className="text-xs text-gray-300">
            Have a specific category in mind (brand ads, doctor explainers, real estate walkthroughs, or YouTube talking-head reels)? Message us on WhatsApp and we will share matching real edits directly.
          </p>
        </div>

        {/* Video Editing Services */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-white text-center">
            Video Editing Services We Deliver
          </h2>
          <div className="overflow-x-auto rounded-2xl glass-panel border border-white/10">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/5 text-amber-300 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Service</th>
                  <th className="px-5 py-3.5">Formats</th>
                  <th className="px-5 py-3.5">What Is Included</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-gray-200">
                {editingServices.map((s) => (
                  <tr key={s.name} className="hover:bg-white/[0.03]">
                    <td className="px-5 py-3.5 font-bold text-white">{s.name}</td>
                    <td className="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">{s.format}</td>
                    <td className="px-5 py-3.5 text-gray-300">{s.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5-Stage Process */}
        <div className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-white text-center">
            How Our 5-Stage Editing Process Works
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {VIDEO_PIPELINE.map((stage) => (
              <div key={stage.step} className="rounded-2xl glass-panel p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-400">{stage.step}</span>
                <h3 className="text-base font-extrabold text-white">{stage.title}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Transparent Quote Card (No Unverified Numbers) */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Custom Project &amp; Monthly Quotes</span>
            <h2 className="font-display text-2xl font-black text-white">
              Get Exact Video Editing Pricing for Your Footage
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Rates depend on video duration, edit complexity (basic cuts vs. heavy motion graphics/color grading), and monthly reel volume. Send your Google Drive / WeTransfer link or brief on WhatsApp to confirm pricing and timeline before editing begins.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hello Sidra Motion, please send your video editing pricing for my project.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm shrink-0"
          >
            <MessageCircle className="w-4 h-4" /> Get Custom Quote
          </a>
        </div>

        {/* Route FAQs */}
        <RouteFaqsGrid page={page} heading="Frequently Asked Questions — Video Editing in Lucknow" />

        <RelatedServicesSection page={page} onNavigateView={onNavigateView} />
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  return (
    <div className="py-24 px-4 text-center max-w-xl mx-auto space-y-5">
      <div className="inline-block px-4 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 font-mono text-xs font-bold">
        HTTP 404 • PAGE NOT FOUND
      </div>
      <h1 className="font-display text-4xl sm:text-5xl font-black text-white">Page Not Found</h1>
      <p className="text-sm text-gray-300 leading-relaxed">
        The URL you requested does not exist on Sidra Motion. Return to our homepage to explore our video editing studio, 57 software demos, or website services.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm"
        >
          <Home className="w-4 h-4" /> Back to Homepage
        </a>
        <a
          href={buildWhatsAppUrl('Hello Sidra Motion, I could not find a page on sidramotion.com.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp Support
        </a>
      </div>
    </div>
  );
};
