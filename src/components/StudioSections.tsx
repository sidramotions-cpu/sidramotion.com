import React, { useState, useMemo } from 'react';
import {
  CheckCircle,
  Play,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Cpu,
  Layers,
  Globe,
  Smartphone,
  Terminal,
  ChevronDown,
  Sliders,
} from 'lucide-react';
import {
  SOLUTIONS_DATA,
  PORTFOLIO_DATA,
  TEAM_MEMBERS,
  PROCESS_LIFECYCLE,
  VIDEO_PIPELINE,
  SOFTWARE_PIPELINE,
  FAQS_DATA,
  WEBSITE_PACKAGES,
  RATE_CARD_ITEMS,
  ESTIMATOR_ITEMS,
  PortfolioItem,
} from '../data/studioData';
import { CONTACT, buildWhatsAppUrl } from '../data/siteConfig';

export const SolutionsSection: React.FC<{
  mode: 'solutions' | 'software';
  standalone?: boolean;
  onOpenQuote: (subject?: string) => void;
}> = ({ mode, standalone = false, onOpenQuote }) => {
  const [selectedId, setSelectedId] = useState(SOLUTIONS_DATA[0].id);
  const activeSolution = SOLUTIONS_DATA.find((s) => s.id === selectedId) || SOLUTIONS_DATA[0];
  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section id={mode} className="py-14 sm:py-16 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-gold text-xs font-bold uppercase tracking-wider text-amber-300">
            <Terminal className="w-3.5 h-3.5" />
            {mode === 'software'
              ? 'Turnkey Business Software & Retail POS Systems'
              : '10 Industry-Ready Turnkey Platforms'}
          </span>
          <HeadingTag className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            {mode === 'software' ? (
              <>
                Software POS &amp; Business Systems{' '}
                <span className="text-gradient-gold">Built for Physical Stores &amp; Clinics</span>
              </>
            ) : (
              <>
                10 Dedicated Business{' '}
                <span className="text-gradient-gold">Solutions</span>
              </>
            )}
          </HeadingTag>
          <p className="text-sm sm:text-base text-gray-300">
            {mode === 'software'
              ? 'Eliminate manual registers, untracked stock, and lost customer histories. Sidra Motion engineers custom billing software, clinic queue tokens, and enterprise ERPs designed for physical businesses across Lucknow and India.'
              : 'Pre-engineered for physical retail stores, healthcare clinics, hotels, and legal chambers. Eliminate manual paper registers and untracked sales with unified software + website platforms.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenQuote(activeSolution.name)}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-colors"
            >
              Request Live POS Demo
            </button>
            <a
              href={buildWhatsAppUrl(`Hello Sidra Motion, I want a live demo for ${activeSolution.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Direct Inquiry
            </a>
          </div>
        </div>

        {/* Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {SOLUTIONS_DATA.map((s) => {
            const active = s.id === activeSolution.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={`text-left p-3.5 rounded-2xl border transition-all ${
                  active
                    ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-400 text-white shadow-md'
                    : 'glass-panel border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                <div className="text-[10px] uppercase tracking-wider text-amber-400 font-bold">{s.category}</div>
                <div className="text-xs font-extrabold mt-1 leading-snug">{s.name}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Solution Detail Card */}
        <div className="rounded-3xl glass-panel border border-white/15 p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/50">
              <img
                src={activeSolution.image}
                alt={activeSolution.name}
                className="w-full h-64 sm:h-72 object-cover"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeSolution.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">Key Business Benefits</div>
              <ul className="space-y-1.5 text-xs text-gray-200">
                {activeSolution.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {activeSolution.category}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white mt-1">{activeSolution.name}</h3>
              <p className="text-sm font-medium text-amber-200 mt-2">{activeSolution.tagline}</p>
              <p className="text-sm text-gray-300 mt-2 leading-relaxed">{activeSolution.summary}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {activeSolution.softwareTitle}
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-200">
                  {activeSolution.softwareFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  {activeSolution.webTitle}
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-200">
                  {activeSolution.webFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(`Hello Sidra Motion, I want details and a live demo of ${activeSolution.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> {activeSolution.ctaText}
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote(activeSolution.name)}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-colors"
              >
                Request Custom Package
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mission-Critical POS Capabilities & Packages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Operational Architecture</span>
          <h2 className="font-display text-3xl font-black text-white">Mission-Critical POS Capabilities</h2>
          <p className="text-sm text-gray-300">
            Hardware compatibility guaranteed: thermal printers (80mm &amp; 58mm), barcode scanners, electronic cash drawers, customer-facing dual displays, and cloud sync.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Dual IMEI & Serial Tracking',
              sub: 'Retail Smartphone & Electronics Architecture',
              desc: 'Track purchase vendor, inward batch, dual IMEI numbers, warranty expiry, and customer invoice in a single search.',
            },
            {
              title: 'Kitchen Order Ticket (KOT) & Split Billing',
              sub: 'High-Speed Food & Restaurant Touch Counters',
              desc: 'Zero-latency thermal KOT printing directly to the kitchen display, table reservations, and split payment calculation.',
            },
            {
              title: 'Clinic Queue Tokens & Rx Pad',
              sub: 'Healthcare, Dental & Polyclinic Management',
              desc: 'Automated OPD queue tokens on TV screens, digital Rx pad with medicine auto-complete, and WhatsApp appointment reminders.',
            },
            {
              title: 'Multi-Branch Cloud Sync',
              sub: 'Centrally Managed Real-Time Inventory',
              desc: 'Live inventory transfer between branches, unified accounting ledgers, and centralized owner dashboards accessible on mobile.',
            },
          ].map((cap) => (
            <div key={cap.title} className="rounded-2xl glass-panel p-5 space-y-2">
              <div className="text-xs font-bold text-amber-400">{cap.sub}</div>
              <h3 className="text-base font-extrabold text-white">{cap.title}</h3>
              <p className="text-xs text-gray-300 leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>

        {/* Software & POS Packages */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: 'Single Counter Retail POS',
              sub: 'Complete Counter Billing Software',
              price: '₹24,999',
              popular: false,
              features: [
                'High-Speed Thermal Barcode Billing',
                'Customer Database & Inward Stock Register',
                'Daily Cash, UPI & Card Reconciliation',
                'GST Ready Sales & Tax Reports',
                'Free Thermal Printer & Barcode Scanner Setup',
                'Lifetime Offline Database + 1 Year Cloud Backup',
              ],
              cta: 'Deploy Single Counter Retail POS',
            },
            {
              name: 'Clinic & Hospital ERP',
              sub: 'Complete Healthcare Practice Suite',
              price: '₹42,000',
              popular: true,
              features: [
                'Patient Registration & OPD Token System',
                'Doctor Prescription Pad & Medicine Database',
                'Bed Occupancy & IPD Discharge Billing',
                'Pathology Lab Report Integration',
                'Automated WhatsApp Patient Visit Reminders',
                'Multi-Doctor Scheduling & Revenue Split',
              ],
              cta: 'Deploy Clinic & Hospital ERP',
            },
            {
              name: 'Multi-Branch Enterprise ERP',
              sub: 'Custom Multi-Outlet Business Engine',
              price: '₹75,000+',
              popular: false,
              features: [
                'Central Head Office Inventory Control',
                'Inter-Store Stock Movement & Dispatch',
                'Role-Based Employee Permissions & Audit Logs',
                'Live Executive Mobile Phone Dashboard',
                'Direct WhatsApp Order & Invoice Dispatch API',
                'Dedicated SLA Cloud Hosting & On-Site Setup',
              ],
              cta: 'Deploy Multi-Branch Enterprise ERP',
            },
          ].map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-3xl p-6 flex flex-col justify-between space-y-5 ${
                pkg.popular ? 'glass-panel-gold border-amber-400/60' : 'glass-panel'
              }`}
            >
              <div className="space-y-3">
                {pkg.popular && (
                  <span className="inline-block px-3 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-extrabold uppercase tracking-wider">
                    Most Demanded
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-extrabold text-white">{pkg.name}</h3>
                  <p className="text-xs text-gray-400">{pkg.sub}</p>
                </div>
                <div className="font-display text-3xl font-black text-amber-400">{pkg.price}</div>
                <ul className="space-y-2 text-xs text-gray-200 pt-2">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote(`${pkg.name} (${pkg.price})`)}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-colors"
              >
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const VideoStudioSection: React.FC<{
  standalone?: boolean;
  onPlayVideo: (url: string, title: string) => void;
  onOpenQuote: (subject?: string) => void;
  onSelectProject: (p: PortfolioItem) => void;
}> = ({ standalone = false, onPlayVideo, onOpenQuote, onSelectProject }) => {
  const HeadingTag = standalone ? 'h1' : 'h2';
  const disciplines = [
    {
      title: 'YouTube Retention Editing',
      sub: 'Pacing engineered for 65%+ average viewer retention',
      desc: 'Documentary deep dives, talking head podcast master cuts, and educational video essays. Custom 2.5D photo parallax, sound design, and retention graphs.',
      bullets: ['Bespoke 2.5D Archival Parallax', 'Micro-SFX & Sub-Bass Risers', 'Non-linear Story Pacing', 'Custom CTR-Optimized Thumbnails'],
    },
    {
      title: 'Viral Instagram Reels & Shorts',
      sub: '9:16 high-velocity social media content',
      desc: 'Sub-second hook animation, dynamic kinetic typography, speed ramp transitions, and punchy audio drops designed to trigger algorithmic distribution.',
      bullets: ['Frame 1 Hook Visuals', 'Kinetic Animated Typography', 'Beat-Synchronized Speed Ramps', 'ProRes 422 4K 60fps Masters'],
    },
    {
      title: 'Commercial TVC & Brand Films',
      sub: 'Broadcast-grade cinematic corporate storytelling',
      desc: 'Television commercials, fashion lookbooks, and luxury real estate walkthroughs filmed on RED/Arri and mastered for high-end international broadcast.',
      bullets: ['Anamorphic 2.39:1 Mastering', 'Executive Voiceover Cleanups', 'Aerospace Blueprint Motion VFX', 'Rec.709 & HDR Deliverables'],
    },
    {
      title: 'Cinematic Color Grading (DaVinci)',
      sub: 'Specialized film emulation & tonal balancing',
      desc: 'Transforming flat Log profiles (Arri Log-C, Sony S-Log3, Canon Log, BMD Film) into rich, Kodak 2383-inspired film stock looks with skin tone preservation.',
      bullets: ['Dual 10-Bit Color Scopes', 'Natural Bridal Skin Tone Balance', 'Night Neon Teal & Ember Palette', 'Split-Tone Highlight Roll-Off'],
    },
    {
      title: '3D Motion Graphics & CGI Reveal',
      sub: 'Cinema 4D & After Effects visual wizardry',
      desc: 'Photorealistic 3D product animations, exploded mechanical views, luxury gold fluid simulations, and kinetic 3D title idents for brand launches.',
      bullets: ['Octane/Redshift 3D Rendering', 'Fluid & Particle Dynamics', 'Exploded Mechanical Assemblies', 'Alpha Transparency ProRes 4444'],
    },
    {
      title: 'Studio Podcasts & Multi-Cam Curation',
      sub: 'Multi-camera studio podcast editing with 24hr turnaround',
      desc: 'Full season editing of multi-camera podcasts with conversational rhythm matching, acoustic de-reverberation, live quote overlays, and 10 viral shorts per episode.',
      bullets: ['3-Camera Multi-Cam Switching', 'Acoustic De-Reverberation SFX', 'Chapter Cards & Graphic Quotes', '24-Hour Expedited Turnaround'],
    },
  ];

  const featuredReels = PORTFOLIO_DATA.slice(0, 6);

  return (
    <section id="creative" className="py-14 sm:py-16 space-y-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-gold text-xs font-bold uppercase tracking-wider text-amber-300">
            Creative Video Production &amp; Post-Production Suite
          </span>
          {/* FIXED: Always opacity:1 so "Cinematic Video Production" is never invisible! */}
          <HeadingTag className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            <span className="text-gradient-gold">Cinematic Video Production</span>{' '}
            <span className="block text-white text-2xl sm:text-3xl font-extrabold mt-2">
              Color Grading, Viral Reels &amp; 4K Commercials
            </span>
          </HeadingTag>
          <p className="text-sm sm:text-base text-gray-300">
            Sidra Motion crafts retention-engineered videos for ambitious creators, corporate brands, and high-growth businesses. From 60-second viral reels to feature-length documentaries and 4K commercial ad campaigns.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onPlayVideo('/videos/video-02-showreel.mp4', 'Sidra Motion 4K Studio Showreel')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm transition-colors"
            >
              <Play className="w-4 h-4 fill-black" /> Watch 4K Studio Showreel
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote('Video Production & Post-Production')}
              className="px-5 py-3 rounded-xl glass-panel hover:bg-white/10 text-white font-bold text-sm transition-colors"
            >
              Book Video Production
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {disciplines.map((d) => (
            <div key={d.title} className="rounded-2xl glass-panel p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <h3 className="text-lg font-extrabold text-white">{d.title}</h3>
                <p className="text-xs font-semibold text-amber-400">{d.sub}</p>
                <p className="text-xs text-gray-300 leading-relaxed">{d.desc}</p>
                <ul className="space-y-1.5 text-xs text-gray-200 pt-1">
                  {d.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote(d.title)}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-black border border-white/15 text-amber-300 font-bold text-xs transition-colors"
              >
                Order {d.title}
              </button>
            </div>
          ))}
        </div>

        {/* Showcase Grid */}
        <div className="space-y-5">
          <h3 className="font-display text-2xl font-black text-white">Commercial Films &amp; Reels</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredReels.map((item) => (
              <div key={item.id} className="rounded-2xl glass-panel overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative aspect-video bg-black group">
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => onPlayVideo(item.videoUrl, item.title)}
                      aria-label={`Play ${item.title}`}
                      className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-amber-500/90 hover:bg-amber-400 text-black flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                    >
                      <Play className="w-5 h-5 fill-black ml-0.5" />
                    </button>
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/75 text-[11px] font-bold text-amber-300">
                      {item.category}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-[11px] font-mono text-white">
                      {item.duration}
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="text-[11px] text-gray-400">CLIENT: {item.client} • {item.year}</div>
                    <h4 className="text-base font-extrabold text-white">{item.title}</h4>
                    <p className="text-xs text-gray-300 line-clamp-2">{item.description}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(item)}
                    className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white"
                  >
                    View Case Study
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const WebAppSection: React.FC<{
  standalone?: boolean;
  onOpenQuote: (subject?: string) => void;
}> = ({ standalone = false, onOpenQuote }) => {
  const HeadingTag = standalone ? 'h1' : 'h2';
  const disciplines = [
    {
      icon: Globe,
      title: 'High-Performance Next.js Websites',
      sub: 'Lighthouse 95+ Score, Instant Hydration & Zero Lag',
      desc: 'Modern enterprise websites built with Next.js 15, React 19, and Tailwind CSS. Fully optimized for Core Web Vitals, local Lucknow SEO, and global search engines.',
      bullets: ['Lighthouse 95+ Core Web Vitals', 'Static Site Generation (SSG) & SSR', 'Dynamic WhatsApp Lead Routing', 'Schema.org SEO Structured Data'],
    },
    {
      icon: Layers,
      title: 'Custom Corporate & SaaS Portals',
      sub: 'Scalable cloud infrastructure with real-time dashboards',
      desc: 'Role-based management portals, employee task diaries, confidential document vaults, and customer self-service accounts with biometric or OTP login.',
      bullets: ['Role-Based Access Control (RBAC)', 'Real-time PostgreSQL / Supabase sync', 'Automated PDF Invoice Generation', 'Encrypted Client Document Vaults'],
    },
    {
      icon: Cpu,
      title: 'Modern E-Commerce Storefronts',
      sub: 'Zero-commission direct sales and multi-currency checkouts',
      desc: 'Tailor-made online stores for bakeries, garment boutiques, smartphone retailers, and electronics wholesalers. UPI, Razorpay, Cash on Delivery, and instant WhatsApp receipts.',
      bullets: ['Instant UPI & Card Gateways', 'Live Stock & Batch Inventory', 'Automated Order WhatsApp Alerts', 'Custom Product Variant Builders'],
    },
    {
      icon: Smartphone,
      title: 'Progressive Web Apps (PWA) & Mobile',
      sub: 'App-store quality experience running in the browser',
      desc: 'Installable mobile web apps that work offline, support push notifications, load in under 1 second, and give customers seamless mobile shopping without app store download barriers.',
      bullets: ['Add-to-Homescreen PWA Install', 'Offline Cache & Sync Engine', 'Push Notification Messaging', 'Sub-Second Native Touch Feel'],
    },
  ];

  const webPackages = [
    {
      name: 'Fast-Track Website',
      sub: 'Rapid 48-Hour Business Launch',
      price: '₹14,999',
      popular: false,
      features: [
        '5-Page High-Conversion React Website',
        'Mobile-First Responsive Architecture',
        'Direct WhatsApp & Click-to-Call Buttons',
        'Local SEO & Google My Business Integration',
        '1 Year Cloud Hosting & Domain Setup',
        '48-Hour Guaranteed Delivery',
      ],
    },
    {
      name: 'Business E-Commerce Store',
      sub: 'Complete Online Storefront & Inventory',
      price: '₹34,999',
      popular: true,
      features: [
        'Up to 100 Products with Variants',
        'Razorpay, UPI & Cash on Delivery Gateways',
        'Automated WhatsApp Customer Order Alerts',
        'Live Inventory & Stock Counter Dashboard',
        'Discount Coupons & Delivery Pin Validator',
        'Technical SEO & Social Share Preview Cards',
      ],
    },
    {
      name: 'Custom SaaS & Cloud Web App',
      sub: 'Tailored Enterprise Web Architecture',
      price: '₹65,000+',
      popular: false,
      features: [
        'Custom Database & API Architecture',
        'Multi-User RBAC & Admin Permissions',
        'Real-time Reports & Interactive Data Visuals',
        'Automated Invoice & PDF Bill Generators',
        'Third-Party CRM / WhatsApp API Hooks',
        'Dedicated 99.9% Uptime Cloud Infrastructure',
      ],
    },
  ];

  return (
    <section id="web" className="py-14 sm:py-16 space-y-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel text-xs font-bold uppercase tracking-wider text-cyan-300">
            Next-Gen Web &amp; Application Engineering Wing
          </span>
          <HeadingTag className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            <span className="text-gradient-cyan">Modern Web &amp; App Development</span>{' '}
            <span className="block text-white text-2xl sm:text-3xl font-extrabold mt-2">
              Next.js, High-Speed E-Commerce &amp; Cloud Apps
            </span>
          </HeadingTag>
          <p className="text-sm sm:text-base text-gray-300">
            We build ultra-fast, visually extraordinary web applications and high-conversion e-commerce storefronts engineered to convert visitors into paying clients.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenQuote('Website / Web App Development')}
              className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-sm transition-colors"
            >
              Build Your Website / App
            </button>
            <a
              href={buildWhatsAppUrl('Hello Sidra Motion, I want to discuss website or app development.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Discuss Requirements
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {disciplines.map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.title} className="rounded-2xl glass-panel p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">{d.title}</h3>
                  <p className="text-xs font-semibold text-cyan-400">{d.sub}</p>
                  <p className="text-xs text-gray-300 leading-relaxed">{d.desc}</p>
                  <ul className="space-y-1.5 text-xs text-gray-200 pt-1">
                    {d.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuote(d.title)}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-cyan-500 hover:text-black border border-white/15 text-cyan-300 font-bold text-xs transition-colors"
                >
                  Inquire for {d.title}
                </button>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {webPackages.map((pkg) => (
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
                <div>
                  <h3 className="text-xl font-extrabold text-white">{pkg.name}</h3>
                  <p className="text-xs text-gray-400">{pkg.sub}</p>
                </div>
                <div className="font-display text-3xl font-black text-cyan-400">{pkg.price}</div>
                <ul className="space-y-2 text-xs text-gray-200 pt-2">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote(`${pkg.name} (${pkg.price})`)}
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs transition-colors"
              >
                Select {pkg.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const PortfolioSection: React.FC<{
  standalone?: boolean;
  onSelectProject: (p: PortfolioItem) => void;
  onPlayVideo: (url: string, title: string) => void;
}> = ({ standalone = false, onSelectProject, onPlayVideo }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Commercial', 'Wedding', 'YouTube', 'Reels', 'Corporate', 'Podcast', 'Real Estate', 'Motion Graphics'];

  const items = useMemo(() => {
    if (filter === 'All') return PORTFOLIO_DATA;
    return PORTFOLIO_DATA.filter((i) => i.category === filter);
  }, [filter]);

  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section id="portfolio" className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Verified Client Showcase</span>
          <HeadingTag className="font-display text-3xl sm:text-5xl font-black text-white">
            Featured Portfolio &amp; <span className="text-gradient-gold">Work</span>
          </HeadingTag>
          <p className="text-sm text-gray-300">
            Real client productions, cinematic color grading, and custom software systems delivered for enterprise brands, medical institutions, and high-growth startups.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                filter === cat
                  ? 'bg-amber-500 text-black'
                  : 'glass-panel text-gray-300 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl glass-panel overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative aspect-video bg-black group">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => onPlayVideo(item.videoUrl, item.title)}
                    aria-label={`Play ${item.title}`}
                    className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-amber-500/90 hover:bg-amber-400 text-black flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                  >
                    <Play className="w-5 h-5 fill-black ml-0.5" />
                  </button>
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/80 text-[11px] font-bold text-amber-300">
                    {item.category}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-[11px] font-mono text-white">
                    {item.duration}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-[11px] text-gray-400">
                    CLIENT: {item.client} • {item.year}
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">{item.description}</p>
                  <ul className="space-y-1 text-[11px] text-gray-300 pt-1">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-5 pb-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition-colors"
                >
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const PricingAndFaqSection: React.FC<{
  standalone?: boolean;
  onOpenQuote: (subject?: string) => void;
}> = ({ standalone = false, onOpenQuote }) => {
  const [tab, setTab] = useState<'packages' | 'ratecard' | 'estimator'>('packages');
  const [selectedEstId, setSelectedEstId] = useState('reels');
  const [qty, setQty] = useState(5);
  const [faqCategory, setFaqCategory] = useState<string>('all');
  const [openFaq, setOpenFaq] = useState<string>('01');

  const selectedEstItem = ESTIMATOR_ITEMS.find((e) => e.id === selectedEstId) || ESTIMATOR_ITEMS[0];
  const estimatedTotal = selectedEstItem.unitPrice * qty;

  const filteredFaqs = useMemo(() => {
    if (faqCategory === 'all') return FAQS_DATA;
    return FAQS_DATA.filter((f) => f.category === faqCategory);
  }, [faqCategory]);

  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section id="pricing" className="py-14 sm:py-16 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">100% Transparent Investment</span>
          <HeadingTag className="font-display text-3xl sm:text-5xl font-black text-white">
            Transparent Pricing &amp; <span className="text-gradient-gold">Studio Rate Card</span>
          </HeadingTag>
          <p className="text-sm text-gray-300">
            Zero hidden costs. Fixed deliverables, guaranteed turnaround times, and production-grade deliverables for businesses in Lucknow and global clients.
          </p>
        </div>

        {/* Sub-tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { id: 'packages', label: 'Website Packages' },
            { id: 'ratecard', label: 'Official Rate Card' },
            { id: 'estimator', label: 'Cost Estimator' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as 'packages' | 'ratecard' | 'estimator')}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                tab === t.id
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-black'
                  : 'glass-panel text-gray-200 hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'packages' && (
          <div className="grid md:grid-cols-3 gap-6">
            {WEBSITE_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-3xl p-6 flex flex-col justify-between space-y-5 ${
                  pkg.popular ? 'glass-panel-gold border-amber-400/60' : 'glass-panel'
                }`}
              >
                <div className="space-y-3">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-white/10 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                    {pkg.tier}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-3xl font-black text-amber-400">{pkg.price}</span>
                    <span className="text-xs text-gray-400">{pkg.unit}</span>
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 pt-2">
                    Included Deliverables:
                  </div>
                  <ul className="space-y-2 text-xs text-gray-200">
                    {pkg.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuote(`${pkg.name} (${pkg.price})`)}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-colors"
                >
                  Choose {pkg.name}
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'ratecard' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RATE_CARD_ITEMS.map((item) => (
              <div key={item.name} className="rounded-2xl glass-panel p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400">FIXED BASE RATE</div>
                  <h3 className="text-lg font-extrabold text-white">{item.name}</h3>
                  <p className="text-xs text-gray-300">{item.desc}</p>
                  <div className="font-display text-2xl font-black text-emerald-400 pt-1">{item.price}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuote(`${item.name} (${item.price})`)}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition-colors"
                >
                  Book Service
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'estimator' && (
          <div className="max-w-2xl mx-auto rounded-3xl glass-panel-gold p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-white inline-flex items-center gap-2">
                <Sliders className="w-5 h-5 text-amber-400" /> Interactive Project Cost Calculator
              </h3>
              <p className="text-xs text-gray-300 mt-1">Select your deliverables to get an immediate ballpark estimate</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ESTIMATOR_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedEstId(item.id)}
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                    selectedEstId === item.id
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-white/5 text-gray-200 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div>{item.name}</div>
                  <div className="text-[11px] opacity-80 mt-0.5">₹{item.unitPrice.toLocaleString('en-IN')} / unit</div>
                </button>
              ))}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-300">Estimated Quantity / Batches:</span>
                <span className="text-amber-300">{qty} Units</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/15">
              <div>
                <div className="text-xs text-gray-400">Estimated Total:</div>
                <div className="font-display text-3xl font-black text-emerald-400">
                  ₹{estimatedTotal.toLocaleString('en-IN')}*
                </div>
                <div className="text-[10px] text-gray-400">*Final quote subject to custom brief</div>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `Hello Sidra Motion, I used your Cost Estimator for ${qty}x ${selectedEstItem.name} (Est: ₹${estimatedTotal.toLocaleString(
                    'en-IN'
                  )}). Let's confirm details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Confirm Estimate on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {/* FAQs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Got Questions?</span>
          <h2 className="font-display text-3xl font-black text-white">Frequently Asked Questions</h2>
          <p className="text-sm text-gray-300">
            Everything you need to know about our video post-production turnaround, custom software architectures, and transparent pricing.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {['all', 'video', 'software', 'web', 'pricing', 'general'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFaqCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize ${
                faqCategory === cat ? 'bg-amber-500 text-black' : 'glass-panel text-gray-300 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaq === faq.number;
            return (
              <div key={faq.number} className="rounded-2xl glass-panel overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? '' : faq.number)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-amber-400">{faq.number}.</span>
                    <span className="text-sm font-bold text-white">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-300 space-y-3 border-t border-white/10">
                    <p className="leading-relaxed">{faq.answer}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                        CATEGORY: {faq.badge}
                      </span>
                      <a
                        href={buildWhatsAppUrl(`Hello Sidra Motion, I have a question regarding: ${faq.question}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> Ask detailed question on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const TeamAndProcessSection: React.FC<{
  standalone?: boolean;
  onOpenQuote: (subject?: string) => void;
}> = ({ standalone = false, onOpenQuote }) => {
  const [processTab, setProcessTab] = useState<'lifecycle' | 'video' | 'software'>('lifecycle');
  const HeadingTag = standalone ? 'h1' : 'h2';
  const founder = TEAM_MEMBERS[0];
  const restTeam = TEAM_MEMBERS.slice(1);

  return (
    <section id="about" className="py-14 sm:py-16 space-y-16">
      {/* Team */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Creative &amp; Technical Leadership
          </span>
          <HeadingTag className="font-display text-3xl sm:text-5xl font-black text-white">
            Meet {CONTACT.founder} &amp; The <span className="text-gradient-gold">Creative Leadership</span>
          </HeadingTag>
          <p className="text-sm text-gray-300">
            Sidra Motion is powered by seasoned cinematographers, full-stack software architects, and client success consultants working directly with you. No outsourced layers, no middleman markups.
          </p>
        </div>

        {/* Founder Spotlight */}
        <div className="rounded-3xl glass-panel-gold p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4">
            <img
              src={founder.image}
              alt={founder.name}
              className="w-full h-72 object-cover rounded-2xl border border-amber-500/30"
            />
          </div>
          <div className="md:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-[10px] font-extrabold uppercase">
                {founder.role}
              </span>
              {founder.badge && (
                <span className="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-[10px] font-bold uppercase">
                  {founder.badge}
                </span>
              )}
            </div>
            <h3 className="font-display text-3xl font-black text-white">{founder.name}</h3>
            <p className="text-sm font-semibold text-amber-300">
              Architecting Creative Cinema &amp; Enterprise Software
            </p>
            <p className="text-sm text-gray-200 leading-relaxed">{founder.bio}</p>
            <div className="flex flex-wrap gap-2">
              {founder.focus.map((f) => (
                <span key={f} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-200">
                  {f}
                </span>
              ))}
            </div>
            {founder.stack && (
              <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-cyan-300">
                {founder.stack.map((st) => (
                  <span key={st} className="px-2.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                    {st}
                  </span>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={buildWhatsAppUrl('Hello Anwar, I want to discuss a creative or software project with Sidra Motion.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Discuss With Anwar on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote('Founder Consultation')}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition-colors"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {restTeam.map((m) => (
            <div key={m.name} className="rounded-2xl glass-panel overflow-hidden flex flex-col">
              <img src={m.image} alt={m.name} className="w-full h-52 object-cover" />
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">{m.role}</div>
                  <h4 className="text-base font-extrabold text-white">{m.name}</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{m.bio}</p>
                </div>
                <div className="pt-2 border-t border-white/10 space-y-1">
                  {m.focus.map((f) => (
                    <div key={f} className="text-[11px] text-gray-400 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-amber-400 shrink-0" /> {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Methodical Execution</span>
          <h2 className="font-display text-3xl font-black text-white">Studio Workflows &amp; Process Flows</h2>
          <p className="text-sm text-gray-300">
            Predictable milestones, rigorous testing, and transparent progress updates from initial scoping to live deployment.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {[
            { id: 'lifecycle', label: '7-Step Studio Lifecycle' },
            { id: 'video', label: 'Video Pipeline' },
            { id: 'software', label: 'Software Engineering' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setProcessTab(t.id as 'lifecycle' | 'video' | 'software')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                processTab === t.id ? 'bg-amber-500 text-black' : 'glass-panel text-gray-200 hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {processTab === 'lifecycle' &&
            PROCESS_LIFECYCLE.map((s) => (
              <div key={s.step} className="rounded-2xl glass-panel p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-400">STEP {s.step}</span>
                <h3 className="text-base font-extrabold text-white">{s.name}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          {processTab === 'video' &&
            VIDEO_PIPELINE.map((s) => (
              <div key={s.step} className="rounded-2xl glass-panel p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-400">{s.step}</span>
                <h3 className="text-base font-extrabold text-white">{s.title}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          {processTab === 'software' &&
            SOFTWARE_PIPELINE.map((s) => (
              <div key={s.step} className="rounded-2xl glass-panel p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-cyan-400">{s.step}</span>
                <h3 className="text-base font-extrabold text-white">{s.title}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};
