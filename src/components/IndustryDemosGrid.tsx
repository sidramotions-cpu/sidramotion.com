import React, { useState, useMemo } from 'react';
import { Search, FolderOpen, CheckCircle, Eye, Sparkles } from 'lucide-react';
import demosRaw from '../data/demosData.json';
import { DemoItem } from './Modals';

const ALL_DEMOS = demosRaw as DemoItem[];

const FOLDER_ORDER = [
  'Healthcare',
  'Retail & POS',
  'Food & Dining',
  'Services',
  'Education',
  'Automotive & Real Estate',
  'Industrial & Trade',
];

const FOLDER_LABELS: Record<string, string> = {
  Healthcare: 'Healthcare & Clinics',
  'Retail & POS': 'Retail & Barcode POS',
  'Food & Dining': 'Food & Dining',
  Services: 'Services & Real Estate',
  Education: 'Education & Coaching',
  'Automotive & Real Estate': 'Automotive & Travel',
  'Industrial & Trade': 'Industrial & Trade',
};

export const IndustryDemosGrid: React.FC<{
  onSelectDemo: (demo: DemoItem) => void;
  onOpenQuote: (subject?: string) => void;
  standalone?: boolean;
}> = ({ onSelectDemo, onOpenQuote, standalone = false }) => {
  const [selectedFolder, setSelectedFolder] = useState<string>('Healthcare');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllInFolder, setShowAllInFolder] = useState<boolean>(false);

  const folderCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const d of ALL_DEMOS) {
      map.set(d.categoryEnglish, (map.get(d.categoryEnglish) || 0) + 1);
    }
    return map;
  }, []);

  const availableFolders = useMemo(() => {
    const keys = Array.from(folderCounts.keys());
    return keys.sort((a, b) => {
      const ia = FOLDER_ORDER.indexOf(a);
      const ib = FOLDER_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }, [folderCounts]);

  const activeFolder = availableFolders.includes(selectedFolder) ? selectedFolder : availableFolders[0];

  const filteredDemos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return ALL_DEMOS.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.tagline.toLowerCase().includes(q) ||
          d.categoryEnglish.toLowerCase().includes(q) ||
          d.features.some((f) => f.toLowerCase().includes(q))
      );
    }
    return ALL_DEMOS.filter((d) => d.categoryEnglish === activeFolder);
  }, [activeFolder, searchQuery]);

  const visibleDemos = searchQuery.trim() || showAllInFolder ? filteredDemos : filteredDemos.slice(0, 6);

  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section id="demos" className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-gold text-xs font-bold uppercase tracking-wider text-amber-300">
            <FolderOpen className="w-3.5 h-3.5" /> Interactive Folder Vault
          </span>
          <HeadingTag className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            50+ Live Industry <span className="text-gradient-gold">Demos</span>
          </HeadingTag>
          <p className="text-sm sm:text-base text-gray-300">
            Organized into {availableFolders.length} dedicated industry folders ({ALL_DEMOS.length} interactive prototypes). Click any folder or search to test modules and deploy a pre-built solution for your business.
          </p>
        </div>

        {/* Search Input */}
        <div className="max-w-xl mx-auto relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 57 demos (e.g. Clinic, Bakery, Mobile Shop, Hajj, Real Estate, Meal Factory)..."
            className="w-full rounded-2xl bg-[#10141f] border border-white/15 pl-11 pr-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        {/* Folder Tabs — Cleanly wrapped (NO horizontal clipping!) */}
        {!searchQuery.trim() && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {availableFolders.map((folder) => {
              const isSelected = folder === activeFolder;
              const count = folderCounts.get(folder) || 0;
              return (
                <button
                  key={folder}
                  type="button"
                  onClick={() => {
                    setSelectedFolder(folder);
                    setShowAllInFolder(false);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-md'
                      : 'glass-panel text-gray-200 hover:bg-white/10'
                  }`}
                >
                  <span>{FOLDER_LABELS[folder] || folder}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                      isSelected ? 'bg-black/20 text-black' : 'bg-white/10 text-amber-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Folder Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="text-sm font-bold text-white">
            {searchQuery.trim()
              ? `Search Results (${filteredDemos.length} Prototypes)`
              : `Folder: ${FOLDER_LABELS[activeFolder] || activeFolder} (${filteredDemos.length} Prototypes)`}
          </div>
          {!searchQuery.trim() && filteredDemos.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAllInFolder((v) => !v)}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 self-start sm:self-auto"
            >
              {showAllInFolder ? 'Show Top 6' : `View All ${filteredDemos.length} in this Folder`}
            </button>
          )}
        </div>

        {/* Demo Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleDemos.map((demo) => (
            <div
              key={demo.id}
              className="rounded-2xl glass-panel p-5 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">
                    {demo.categoryEnglish}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
                    {demo.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{demo.name}</h3>
                  {demo.hindiName && <p className="text-xs text-amber-300/80 mt-0.5">{demo.hindiName}</p>}
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  <span className="text-white font-semibold">{demo.tagline}</span> • {demo.description}
                </p>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {demo.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                  {demo.features.length > 3 && (
                    <li className="text-[11px] text-amber-400 font-semibold pl-5">
                      +{demo.features.length - 3} more modules
                    </li>
                  )}
                </ul>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-gray-400">{demo.sampleStats.label1}</div>
                  <div className="text-xs font-bold text-cyan-300">{demo.sampleStats.value1}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDemo(demo)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-extrabold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" /> Test Demo
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl glass-panel-gold p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-extrabold text-white">Need a custom prototype for your industry?</div>
              <div className="text-xs text-gray-300">We customize any of these 57 workflows to your counter operations within 48 hours.</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote('Custom Industry Software Demo')}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs whitespace-nowrap transition-colors"
          >
            Request Custom Prototype
          </button>
        </div>
      </div>
    </section>
  );
};
