import React, { useState } from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { PORTFOLIO_ITEMS } from '../../data/mockData';
import { PortfolioItem, CategoryType } from '../../types';

interface PortfolioSectionProps {
  onStartChat: (subject?: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onStartChat }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const categories: CategoryType[] = [
    'All',
    'Quantum & Compute',
    'Energy & Bio',
    'AI & Autonomous',
    'Space & Next-Gen',
  ];

  const filteredItems = activeCategory === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <SectionContainer id="portfolio">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                04 — Active Portfolio
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                Category-defining ventures in high physics.
              </h2>
            </FadeIn>
          </div>

          <FadeIn direction="up" delay={300}>
            <p className="text-sm md:text-base text-gray-300 font-light max-w-md">
              Selected spotlight of portfolio companies backed by VEX high-conviction capital and venture engineering.
            </p>
          </FadeIn>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-black font-semibold shadow-lg'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <FadeIn key={item.id} direction="up" delay={100 * (idx + 1)}>
              <GlassCard
                padding="none"
                interactive
                onClick={() => setSelectedItem(item)}
                className="group h-full flex flex-col justify-between overflow-hidden border-white/15"
              >
                {/* Image header */}
                <div className="relative h-48 w-full overflow-hidden bg-white/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <span className="px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[11px] font-mono text-white border border-white/20">
                      {item.stage}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[11px] font-mono text-gray-300 border border-white/20">
                      {item.valuation}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                  <div>
                    <div className="text-[11px] font-mono text-gray-400 uppercase tracking-widest mb-1">
                      {item.category} • {item.location}
                    </div>
                    <h3 className="text-xl font-medium text-white group-hover:translate-x-1 transition-transform">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-300 font-light leading-relaxed mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Highlights Stat Badge */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-400">{item.stats[0].label}:</span>
                    <span className="text-white font-semibold">{item.stats[0].value}</span>
                  </div>
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>

        {/* Portfolio Detail Modal */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-xl animate-fade-in">
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto liquid-glass rounded-2xl p-6 md:p-10 border border-white/20 shadow-2xl">
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Close details"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex flex-col gap-8">
                {/* Modal Header */}
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-b border-white/10 pb-6 pr-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 rounded bg-white/10 text-xs font-mono text-white border border-white/20">
                        {selectedItem.stage}
                      </span>
                      <span className="text-xs font-mono text-gray-400">{selectedItem.category}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">{selectedItem.name}</h2>
                    <p className="text-sm text-gray-300 mt-1 font-light">{selectedItem.pitch}</p>
                  </div>

                  <div className="text-left md:text-right font-mono">
                    <div className="text-xs text-gray-400 uppercase">Current Valuation</div>
                    <div className="text-2xl font-semibold text-white">{selectedItem.valuation}</div>
                  </div>
                </div>

                {/* Hero Banner Image inside Modal */}
                <div className="relative h-64 md:h-80 w-full rounded-xl overflow-hidden border border-white/10">
                  <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-xs font-mono text-gray-300">
                    <span>Headquarters: {selectedItem.location}</span>
                    <span>VEX Entry: {selectedItem.year}</span>
                  </div>
                </div>

                {/* Long Description */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-2">Venture Overview</h4>
                  <p className="text-sm md:text-base text-gray-200 font-light leading-relaxed">
                    {selectedItem.longDescription}
                  </p>
                </div>

                {/* Key Stats Grid */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-3">Key Performance Benchmarks</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {selectedItem.stats.map((st) => (
                      <div key={st.label} className="p-4 rounded-xl bg-white/5 border border-white/10 font-mono">
                        <div className="text-xs text-gray-400">{st.label}</div>
                        <div className="text-xl font-semibold text-white mt-1">{st.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Highlights */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-3">Key Milestones & Co-Investment</h4>
                  <ul className="space-y-2 text-sm text-gray-300 font-light">
                    {selectedItem.keyHighlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-white font-bold">•</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Founder Info */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-mono text-gray-400 uppercase">Leadership</div>
                    <div className="text-sm font-medium text-white">{selectedItem.founder}</div>
                    <div className="text-xs text-gray-300">{selectedItem.founderTitle}</div>
                  </div>
                  <GlassButton
                    variant="solid"
                    size="sm"
                    onClick={() => {
                      const name = selectedItem.name;
                      setSelectedItem(null);
                      onStartChat(`Inquiry regarding ${name}`);
                    }}
                  >
                    Inquire About Investment
                  </GlassButton>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionContainer>
  );
};
