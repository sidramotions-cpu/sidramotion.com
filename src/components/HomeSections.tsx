import React, { useState } from 'react';
import {
  Play,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Film,
  Terminal,
  FolderOpen,
  CheckCircle,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Send,
  Star,
} from 'lucide-react';
import {
  HERO_STATS,
  VERIFIED_DIRECTORIES,
  STUDIO_FOLDERS,
  PILLARS_DATA,
  TESTIMONIALS_DATA,
} from '../data/studioData';
import { CONTACT, buildWhatsAppUrl } from '../data/siteConfig';
import { ActiveView } from './Navbar';

export const HeroSection: React.FC<{
  onExploreDemos: () => void;
  onWatchShowreel: () => void;
  onStartProject: () => void;
}> = ({ onExploreDemos, onWatchShowreel, onStartProject }) => {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14 pb-16 border-b border-white/10">
      {/* Subtle Background Banner Image */}
      <picture className="pointer-events-none absolute inset-0 opacity-25">
        <source media="(max-width: 767px)" srcSet="/images/hero-banner-sidra-mob.webp" />
        <img
          src="/images/hero-banner-sidra.webp"
          alt="Sidra Motion — Software, Digital & Creative Studio"
          className="w-full h-full object-cover object-center"
        />
      </picture>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0d14]/70 via-[#0a0d14]/85 to-[#0a0d14]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Headline Block — Always opacity:1, zero animation stalling */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-gold text-[11px] font-bold tracking-wider uppercase text-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>PREMIER SOFTWARE COMPANY &amp; VIDEO STUDIO IN LUCKNOW</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-white leading-[1.08]">
            We Turn Ideas Into{' '}
            <span className="text-gradient-gold">Digital Experiences.</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Sidra Motion builds enterprise-grade software, high-conversion websites, and cinematic commercial video productions for ambitious businesses across Lucknow and globally.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onExploreDemos}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-extrabold text-sm shadow-lg shadow-amber-500/25 hover:brightness-110 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Explore 50+ Demos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onWatchShowreel}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl glass-panel text-white font-bold text-sm hover:bg-white/10 transition-all"
            >
              <Play className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Watch Showreel</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-amber-300">4K</span>
            </button>
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-950/50 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Start Project</span>
            </button>
          </div>
        </div>

        {/* Film Timeline HUD Widget */}
        <div className="max-w-5xl mx-auto rounded-2xl glass-panel border border-white/15 p-4 sm:p-5 space-y-3 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gray-400 border-b border-white/10 pb-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-amber-400 font-bold">TIMELINE: MASTER_SEQUENCE_01</span>
              <span>•</span>
              <span>RES: 3840 × 2160 (ProRes 422 HQ)</span>
            </div>
            <span className="px-2.5 py-0.5 rounded bg-black/50 border border-amber-500/30 text-amber-300">
              TC: 00:05:58:12
            </span>
          </div>

          <div className="relative space-y-2 text-xs font-mono">
            <div className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-gray-400">V1 REEL</span>
              <div className="flex-1 rounded-lg bg-amber-500/15 border border-amber-500/30 px-3 py-2 text-amber-200 truncate">
                Clip 01: Udaipur Royal Heritage 4K (Log to Rec.709 Color Transform)
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-gray-400">V2 VFX</span>
              <div className="flex-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 px-3 py-2 text-cyan-200 truncate">
                Layer 02: 3D Kinetic Typography &amp; Logo Reveal Node
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-gray-400">A1 SCORE</span>
              <div className="flex-1 rounded-lg bg-purple-500/15 border border-purple-500/30 px-3 py-2 text-purple-200 truncate">
                Track 01: Classical Orchestral Symphony (-14 LUFS Integrated)
              </div>
            </div>
          </div>
        </div>

        {/* 4 Stat Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {HERO_STATS.map((s) => (
            <div key={s.label} className="rounded-2xl glass-panel p-5 text-center space-y-1">
              <div className={`font-display text-3xl sm:text-4xl font-black ${s.accent}`}>{s.value}</div>
              <div className="text-sm font-bold text-white">{s.label}</div>
              <div className="text-xs text-gray-400">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Verified Directories Marquee */}
        <div className="pt-2 space-y-3">
          <p className="text-center text-[11px] font-bold uppercase tracking-widest text-gray-400">
            Verified &amp; Listed Across Major Business Directories &amp; Platforms
          </p>
          <div className="overflow-hidden border-y border-white/10 py-3">
            <div className="animate-marquee gap-6">
              {[...VERIFIED_DIRECTORIES, ...VERIFIED_DIRECTORIES].map((dir, idx) => (
                <div
                  key={`${dir.name}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 shrink-0"
                >
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold flex items-center justify-center">
                    {dir.short}
                  </span>
                  <div className="text-left leading-tight">
                    <div className="text-xs font-bold text-white">{dir.name}</div>
                    <div className="text-[10px] text-gray-400">{dir.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const TwoWingsSection: React.FC<{
  onNavigateView: (view: ActiveView, url?: string) => void;
  onOpenQuote: (subject?: string) => void;
}> = ({ onNavigateView, onOpenQuote }) => {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-gold text-xs font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="w-3.5 h-3.5" /> Dual Core Architecture
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            Two Major Business <span className="text-gradient-gold">Wings</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300">
            Sidra Motion uniquely combines cinematic visual storytelling with rigorous software engineering. A single powerhouse studio delivering creative production and enterprise technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Wing 01 */}
          <div className="rounded-3xl glass-panel border border-amber-500/30 p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Film className="w-5 h-5" />
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  WING 01: CREATIVE
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Creative &amp; Video Solutions
              </h3>
              <p className="text-sm font-semibold text-amber-400">
                High-impact video editing, commercial advertisements, and YouTube motion graphics.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                We craft retention-engineered videos that capture attention, build brand prestige, and boost engagement. From 4K commercial ads to viral Instagram reels and narrative podcasts.
              </p>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                  Production Capabilities:
                </div>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs text-gray-200">
                  {[
                    'High-Retention YouTube Editing',
                    'Viral Instagram Reels & Shorts',
                    'Cinematic Color Grading (DaVinci)',
                    '3D Motion Graphics & VFX',
                    'Commercial Brand Films',
                    'Podcast Curation & Multi-Cam',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigateView('creative', '/#creative')}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-colors"
              >
                View Creative Services
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote('Video Production & Editing')}
                className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-colors"
              >
                Get Video Quote
              </button>
            </div>
          </div>

          {/* Wing 02 */}
          <div className="rounded-3xl glass-panel border border-cyan-500/30 p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  WING 02: TECHNOLOGY
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Business Digital Solutions
              </h3>
              <p className="text-sm font-semibold text-cyan-400">
                End-to-end software, custom ERPs, and conversion-focused modern websites.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                We engineer scalable business management software, clinic queue tokens, retail POS billing, and lightning-fast websites engineered to automate operations and maximize revenue.
              </p>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                  Engineering Capabilities:
                </div>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs text-gray-200">
                  {[
                    'Custom Business ERP Systems',
                    'Clinic & Healthcare Software (ClinicMate)',
                    'Retail POS & Multi-Counter Billing',
                    'High-Performance Modern Websites',
                    'Native iOS & Android Applications',
                    'Automated WhatsApp Workflows',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigateView('solutions', '/#solutions')}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm transition-colors"
              >
                Explore Business Solutions
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote('Custom Software & ERP')}
                className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-colors"
              >
                Get Software Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FoldersSection: React.FC<{
  onNavigateView: (view: ActiveView, url?: string) => void;
}> = ({ onNavigateView }) => {
  return (
    <section className="py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Studio Directory</span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
              Dedicated <span className="text-gradient-gold">Folders &amp; Services</span>
            </h2>
            <p className="text-sm text-gray-300">
              Explore our core disciplines. Every folder contains specialized tools, interactive previews, and ready-to-deploy frameworks tailored for growth.
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full glass-panel text-xs font-mono text-amber-300 self-start">
            TOTAL DIRECTORIES: 07 MODULES
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STUDIO_FOLDERS.map((folder) => (
            <div
              key={folder.code}
              className="rounded-2xl glass-panel p-6 flex flex-col justify-between space-y-5 hover:border-amber-500/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="inline-flex items-center gap-1.5 text-amber-400 font-bold">
                    <FolderOpen className="w-3.5 h-3.5" /> {folder.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                    {folder.badge}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-white">{folder.title}</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{folder.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {folder.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-white/5 text-[11px] text-gray-300 border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <span className="text-xs font-semibold text-emerald-400">{folder.metric}</span>
                <button
                  type="button"
                  onClick={() => onNavigateView(folder.targetTab as ActiveView, `/#${folder.targetTab}`)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300"
                >
                  <span>{folder.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const MetricsSection: React.FC = () => {
  return (
    <section className="py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Studio Production Metrics</span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Verified Velocity &amp; <span className="text-gradient-cyan">Data Insights</span>
          </h2>
          <p className="text-sm text-gray-300">
            Every statistic on our platform is grounded in real, audited project deliverables and verified business deployments across Lucknow and global markets.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { val: '99%', title: 'Client Retention Rate', sub: 'Proven Ongoing Support', color: 'text-emerald-400' },
            { val: '95%', title: 'Lighthouse Performance', sub: 'Near-Instant Web Speed', color: 'text-cyan-400' },
            { val: '100%', title: 'Authentic Review Policy', sub: 'Zero Fake Testimonials', color: 'text-amber-400' },
            { val: '98%', title: 'On-Time Project Delivery', sub: '48hr to 5-Day Delivery', color: 'text-orange-400' },
          ].map((m) => (
            <div key={m.title} className="rounded-2xl glass-panel p-5 text-center space-y-1">
              <div className={`font-display text-3xl sm:text-4xl font-black ${m.color}`}>{m.val}</div>
              <div className="text-sm font-bold text-white">{m.title}</div>
              <div className="text-xs text-gray-400">{m.sub}</div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl glass-panel p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-extrabold text-white">Studio Output Volume &amp; Production Scale</h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Measured by completed commercial deliverables &amp; live active systems
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {[
              { val: '200+', label: 'Video Projects' },
              { val: '150+', label: 'Color Grades' },
              { val: '57', label: 'Industry Demos' },
              { val: '45+', label: 'Web & Apps' },
              { val: '10', label: 'Core Solutions' },
            ].map((v) => (
              <div key={v.label} className="text-center px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="font-display text-xl font-black text-amber-400">{v.val}</div>
                <div className="text-[11px] text-gray-300">{v.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const PillarsSection: React.FC = () => {
  return (
    <section className="py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">The Sidra Advantage</span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Why Businesses Choose <span className="text-gradient-gold">Sidra Motion</span>
          </h2>
          <p className="text-sm text-gray-300">
            Ten foundational pillars that set our studio apart from freelance editors, outsourced agencies, and generic software resellers.
          </p>
        </div>

        {/* Balanced 2x5 Grid on desktop (no orphan 10th card, fixed PILLAR 10 numbering) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PILLARS_DATA.map((p) => (
            <div key={p.number} className="rounded-2xl glass-panel p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  PILLAR {p.number}
                </span>
                <h3 className="text-sm font-extrabold text-white leading-snug">{p.title}</h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection: React.FC<{
  onOpenQuote: (subject?: string) => void;
}> = ({ onOpenQuote }) => {
  return (
    <section className="py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Client Feedback &amp; Verifications
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Client Feedback &amp; Verified Experiences
          </h2>
          <p className="text-sm text-gray-300">
            Sidra Motion maintains a strict authentic review policy. Real client feedback and verified project reviews are updated directly from authenticated client sign-off records.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((t) => (
            <div key={t.author} className="rounded-2xl glass-panel p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-200 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              </div>
              <div className="pt-3 border-t border-white/10 space-y-0.5">
                <div className="text-sm font-bold text-white">{t.author}</div>
                <div className="text-xs text-gray-400">{t.role}</div>
                <div className="text-[11px] font-semibold text-amber-400 pt-1">Project: {t.project}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl glass-panel-gold p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-white">Are You a Current or Former Sidra Motion Client?</h3>
            <p className="text-xs text-gray-300 mt-0.5">
              We welcome honest client reviews. Your feedback helps our engineering and post-production suites continually refine our craft.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote('Client Feedback Submission')}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs whitespace-nowrap transition-colors"
          >
            Submit Client Feedback
          </button>
        </div>
      </div>
    </section>
  );
};

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Video Editing & Motion Graphics');
  const [budget, setBudget] = useState('₹10,000 - ₹25,000 (Pro Website / Complete Edits)');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello Sidra Motion,\nFull Name: ${name}\nPhone/WhatsApp: ${phone}\nEmail: ${email || 'N/A'}\nService Category: ${category}\nEstimated Budget: ${budget}\nProject Details: ${details || 'Requesting consultation.'}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Direct Studio Access</span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Ready to Scale Your Content &amp; <span className="text-gradient-gold">Digital Systems?</span>
          </h2>
          <p className="text-sm text-gray-300">
            Whether you need a full enterprise ERP, a retail counter billing solution, or a cinematic commercial film, Sidra Motion delivers unmatched excellence. Speak directly with our lead technologists.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Channels */}
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-white">Direct Communication Channels</h3>
            <a
              href={buildWhatsAppUrl('Hello Sidra Motion, I want to discuss a project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl glass-panel p-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                WHATSAPP &amp; PRIMARY CALL
              </div>
              <div className="text-xl font-extrabold text-white mt-1 inline-flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-400" /> {CONTACT.primaryPhoneDisplay}
              </div>
              <div className="text-xs text-gray-400 mt-1">Fastest response for project scoping</div>
            </a>

            <a
              href={`tel:${CONTACT.primaryPhoneRaw}`}
              className="block rounded-2xl glass-panel p-5 hover:border-amber-500/40 transition-colors"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">DIRECT CALL ONLY</div>
              <div className="text-xl font-extrabold text-white mt-1 inline-flex items-center gap-2">
                <Phone className="w-5 h-5 text-amber-400" /> {CONTACT.primaryPhoneDisplay}
              </div>
              <div className="text-xs text-gray-400 mt-1">Direct line to studio manager</div>
            </a>

            <div className="rounded-2xl glass-panel p-5 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">OFFICIAL STUDIO EMAILS</div>
              <div className="flex flex-wrap gap-3 text-sm font-semibold text-white pt-1">
                {CONTACT.emails.map((em) => (
                  <a key={em} href={`mailto:${em}`} className="inline-flex items-center gap-1.5 hover:text-cyan-300">
                    <Mail className="w-4 h-4 text-cyan-400" /> {em}
                  </a>
                ))}
              </div>
            </div>

            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl glass-panel p-5 hover:border-rose-500/40 transition-colors"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-rose-400">HEADQUARTERS LOCATION</div>
              <div className="text-sm font-bold text-white mt-1 inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-400" /> {CONTACT.locationDisplay}
              </div>
              <div className="text-xs text-amber-400 mt-1">View on Google Maps →</div>
            </a>
          </div>

          {/* Quote Form */}
          <form onSubmit={handleSubmit} className="rounded-3xl glass-panel-gold p-6 sm:p-8 space-y-4">
            <div>
              <h3 className="text-xl font-extrabold text-white">Start Your Project &amp; Request a Quote</h3>
              <p className="text-xs text-gray-300 mt-1">
                Fill in your requirements below. Our lead team will review your brief and reply within 2 hours.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
            <div className="text-sm">
              <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address (Optional)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Service Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl bg-[#0a0d14] border border-white/15 px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400"
                >
                  <option>Video Editing &amp; Motion Graphics</option>
                  <option>Instagram Reels &amp; YouTube Podcasts</option>
                  <option>Custom Business ERP &amp; Software</option>
                  <option>ClinicMate Healthcare Software</option>
                  <option>Retail POS &amp; Billing Counter</option>
                  <option>Professional Website Development</option>
                  <option>Mobile App Development</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Estimated Budget Range</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-xl bg-[#0a0d14] border border-white/15 px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400"
                >
                  <option>Under ₹10,000 (Starter Website / Reel Batch)</option>
                  <option>₹10,000 - ₹25,000 (Pro Website / Complete Edits)</option>
                  <option>₹25,000 - ₹50,000 (Full POS / Enterprise Portal)</option>
                  <option>₹50,000+ (Custom Enterprise ERP / 4K Campaign)</option>
                </select>
              </div>
            </div>
            <div className="text-sm">
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Project Details / Specific Workflows Needed
              </label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-extrabold text-sm hover:brightness-110 transition-all"
            >
              <Send className="w-4 h-4" /> Send Project Brief &amp; Open WhatsApp
            </button>
            <p className="text-center text-[11px] text-gray-400">Zero Spam. 100% Confidential Client Information.</p>
          </form>
        </div>
      </div>
    </section>
  );
};
