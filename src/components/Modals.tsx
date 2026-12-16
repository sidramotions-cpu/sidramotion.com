import React, { useState, useEffect } from 'react';
import { X, Play, CheckCircle, MessageCircle, ExternalLink, Sparkles, Send } from 'lucide-react';
import { PortfolioItem } from '../data/studioData';
import { CONTACT, buildWhatsAppUrl } from '../data/siteConfig';
import { trackConversion } from '../data/analytics';

export interface DemoItem {
  id: string;
  index: number;
  name: string;
  hindiName: string;
  category: string;
  categoryEnglish: string;
  badge: string;
  tagline: string;
  description: string;
  features: string[];
  deliverables: string[];
  sampleStats: {
    label1: string;
    value1: string;
    label2: string;
    value2: string;
    label3: string;
    value3: string;
  };
}

const LIVE_DEMO_URLS: Record<string, Array<{ label: string; url: string }>> = {
  'meal-factory': [{ label: 'Open Live Meal Factory ERP', url: 'https://rama-meal-system-1.onrender.com/' }],
  'doctor-clinic': [
    { label: 'Polyclinic Website', url: 'https://awadh-polyclinic-lucknow.surge.sh/' },
    { label: 'Admin Portal', url: 'https://awadh-polyclinic-lucknow.surge.sh/admin' },
    { label: 'Mobile App', url: 'https://awadh-polyclinic-lucknow.surge.sh/mobile-app' },
  ],
  'dental-clinic': [
    { label: 'Dental Website', url: 'https://awadh-dental-lucknow.surge.sh/' },
    { label: 'Admin Portal', url: 'https://awadh-dental-lucknow.surge.sh/admin' },
  ],
  'eye-clinic': [
    { label: 'Netralaya Website', url: 'https://awadh-netralaya-lucknow.surge.sh/' },
    { label: 'Admin Portal', url: 'https://awadh-netralaya-lucknow.surge.sh/admin' },
  ],
};

export const VideoModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
}> = ({ isOpen, onClose, videoUrl, title }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 backdrop-blur-md p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-[#10141f] border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Play className="w-4 h-4 text-amber-400" />
            <span>{title || 'Sidra Motion 4K Showreel'}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close video player"
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="aspect-video bg-black">
          <video src={videoUrl} controls autoPlay playsInline className="w-full h-full object-contain" />
        </div>
      </div>
    </div>
  );
};

export const ProjectDetailModal: React.FC<{
  project: PortfolioItem | null;
  onClose: () => void;
  onPlayVideo: (url: string, title: string) => void;
  onOpenInquiry: (subject: string) => void;
}> = ({ project, onClose, onPlayVideo, onOpenInquiry }) => {
  if (!project) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#10141f] border border-white/15 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video bg-black">
          <img
            src={project.thumbnail || '/images/hero-studio-bg.jpg'}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            onClick={() => onPlayVideo(project.videoUrl, project.title)}
            className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center shadow-xl transition-transform hover:scale-105"
            aria-label="Play project preview"
          >
            <Play className="w-7 h-7 fill-black ml-0.5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
              {project.category}
            </span>
            <span className="text-gray-400">Duration: {project.duration}</span>
            <span className="text-gray-400">• {project.client} ({project.year})</span>
          </div>
          <h3 className="text-2xl font-extrabold text-white">{project.title}</h3>
          <p className="text-sm text-gray-300 leading-relaxed">{project.description}</p>
          <ul className="space-y-2 pt-1">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-gray-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-3 border-t border-white/10">
            <button
              onClick={() => onPlayVideo(project.videoUrl, project.title)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-colors"
            >
              <Play className="w-4 h-4 fill-black" /> Watch Preview
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenInquiry(project.title);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Request Similar Production
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const BusinessDemoModal: React.FC<{
  demo: DemoItem | null;
  onClose: () => void;
  onOpenInquiry: (subject: string) => void;
}> = ({ demo, onClose, onOpenInquiry }) => {
  if (!demo) return null;
  const liveUrls = LIVE_DEMO_URLS[demo.id] || [];
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#10141f] border border-amber-500/30 p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                {demo.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {demo.badge}
              </span>
            </div>
            <h3 className="text-2xl font-extrabold text-white">{demo.name}</h3>
            {demo.hindiName && <p className="text-xs text-amber-300/90 mt-0.5">{demo.hindiName}</p>}
          </div>
          <button
            onClick={onClose}
            aria-label="Close demo preview"
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm font-medium text-amber-200">{demo.tagline}</p>
        <p className="text-sm text-gray-300 leading-relaxed">{demo.description}</p>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: demo.sampleStats.label1, value: demo.sampleStats.value1 },
            { label: demo.sampleStats.label2, value: demo.sampleStats.value2 },
            { label: demo.sampleStats.label3, value: demo.sampleStats.value3 },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[11px] uppercase tracking-wider text-gray-400">{stat.label}</div>
              <div className="text-sm font-bold text-white mt-1">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">Core Modules</h4>
            <ul className="space-y-1.5 text-xs text-gray-200">
              {demo.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2.5">Included Deliverables</h4>
            <ul className="space-y-1.5 text-xs text-gray-200">
              {demo.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {liveUrls.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {liveUrls.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" /> {l.label}
              </a>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
          <a
            href={buildWhatsAppUrl(`Hello Sidra Motion, I tested the "${demo.name}" prototype and want a live walkthrough & quote.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> Book Live Demo on WhatsApp
          </a>
          <button
            onClick={() => {
              onClose();
              onOpenInquiry(demo.name);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-colors"
          >
            Request Custom Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export const ProjectInquiryModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
}> = ({ isOpen, onClose, defaultSubject }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultSubject || 'Custom Business ERP & Software');
  const [budget, setBudget] = useState('₹10,000 - ₹25,000 (Pro Website / Complete Edits)');
  const [details, setDetails] = useState('');

  useEffect(() => {
    if (defaultSubject) setService(defaultSubject);
  }, [defaultSubject]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackConversion('form_submit', `quote_modal:${service}`);
    const msg = `Hello Sidra Motion,\nName: ${name || 'Client'}\nPhone: ${phone || 'Not provided'}\nProject/Service: ${service}\nBudget: ${budget}\nDetails: ${details || 'Requesting consultation & quote.'}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#10141f] border border-amber-500/30 p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Direct Studio Quote</span>
            <h3 className="text-xl font-extrabold text-white">Start Your Project</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close quote modal"
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Your Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Anwar / Business Name"
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Phone / WhatsApp *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Service / Package</label>
            <input
              type="text"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-400"
            />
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
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Project Details</label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tell us your goals, timeline, or industry..."
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-400"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold hover:brightness-110 transition-all"
          >
            <Send className="w-4 h-4" /> Send Brief on WhatsApp ({CONTACT.primaryPhoneDisplay})
          </button>
        </form>
      </div>
    </div>
  );
};
