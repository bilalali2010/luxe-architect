import React from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { PORTFOLIO_ITEMS } from '../../data/mockData';

interface FeaturedVenturesSectionProps {
  onStartChat: (subject?: string) => void;
}

export const FeaturedVenturesSection: React.FC<FeaturedVenturesSectionProps> = ({ onStartChat }) => {
  const featured = PORTFOLIO_ITEMS.slice(0, 2); // Aether Quantum and Lumina Fusion

  return (
    <SectionContainer id="building">
      <div className="flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                05 — Flagship Venture Studio
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                Deep tech ventures built inside VEX laboratories.
              </h2>
            </FadeIn>
          </div>
          <FadeIn direction="up" delay={300}>
            <p className="text-sm md:text-base text-gray-300 font-light max-w-md">
              From lab research to commercial category leadership, our venture engineering studio co-creates companies from day zero.
            </p>
          </FadeIn>
        </div>

        {/* Featured Showcase List */}
        <div className="flex flex-col gap-12">
          {featured.map((item, index) => (
            <FadeIn key={item.id} direction="up" delay={200 * (index + 1)}>
              <GlassCard padding="none" className="overflow-hidden border-white/20">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Media Banner Column */}
                  <div className={`lg:col-span-6 relative min-h-[320px] lg:min-h-[460px] ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent lg:hidden"></div>
                    <div className="absolute top-6 left-6 flex items-center gap-2">
                      <span className="px-3 py-1 rounded bg-black/80 backdrop-blur-md text-xs font-mono text-white border border-white/20">
                        {item.stage} • {item.valuation}
                      </span>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between gap-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-col gap-4">
                      <div className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                        {item.category} • VEX Co-Created
                      </div>
                      <h3 className="text-3xl lg:text-4xl font-semibold text-white tracking-tight">{item.name}</h3>
                      <p className="text-base text-gray-300 font-light leading-relaxed">
                        {item.longDescription}
                      </p>

                      {/* Stat Metrics Bar */}
                      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 font-mono text-xs">
                        {item.stats.map((st) => (
                          <div key={st.label} className="p-3 rounded-lg bg-white/5 border border-white/10">
                            <div className="text-gray-400 text-[10px] uppercase">{st.label}</div>
                            <div className="text-sm font-semibold text-white mt-0.5">{st.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <GlassButton
                        variant="solid"
                        size="md"
                        onClick={() => onStartChat(`Co-investment inquiry for ${item.name}`)}
                      >
                        Co-Invest in {item.name}
                      </GlassButton>
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
                      >
                        <span>Visit Website</span>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
};
