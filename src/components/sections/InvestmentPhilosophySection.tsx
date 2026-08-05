import React, { useState } from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { STRATEGY_TIERS } from '../../data/mockData';

interface InvestmentPhilosophySectionProps {
  onStartChat: () => void;
}

export const InvestmentPhilosophySection: React.FC<InvestmentPhilosophySectionProps> = ({ onStartChat }) => {
  const [selectedTier, setSelectedTier] = useState(STRATEGY_TIERS[0].id);

  const activeTier = STRATEGY_TIERS.find((t) => t.id === selectedTier) || STRATEGY_TIERS[0];

  return (
    <SectionContainer id="investing">
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                03 — Investment Architecture
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                High-conviction capital structured for multi-generational returns.
              </h2>
            </FadeIn>
          </div>
          <div className="lg:col-span-5">
            <FadeIn direction="up" delay={300}>
              <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
                We reject high-volume spray-and-pray venture formulas. VEX limits portfolio selection to 6-8 lead investments per fund cycle, backing each with follow-on reserves up to $100M.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Interactive Strategy Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Strategy Tier Buttons */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {STRATEGY_TIERS.map((tier) => {
              const isSelected = tier.id === selectedTier;
              return (
                <button
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`text-left p-6 rounded-xl transition-all cursor-pointer ${
                    isSelected
                      ? 'liquid-glass border-white/40 bg-white/10 text-white shadow-xl'
                      : 'border border-white/10 bg-black/40 text-gray-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400">{tier.allocation}</span>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-white"></span>}
                  </div>
                  <h3 className="text-xl font-medium text-white mb-1">{tier.name}</h3>
                  <div className="text-xs text-gray-400 font-mono">Check Size: {tier.checkSize}</div>
                </button>
              );
            })}
          </div>

          {/* Right Tier Detail Display */}
          <div className="lg:col-span-8">
            <GlassCard padding="xl" className="border-white/20">
              <div className="flex flex-col gap-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Active Fund Structure</span>
                    <h3 className="text-2xl md:text-3xl font-medium text-white mt-1">{activeTier.name}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Target Return Benchmark</span>
                    <div className="text-xl font-semibold text-white font-mono">{activeTier.targetReturns}</div>
                  </div>
                </div>

                <p className="text-base md:text-lg text-gray-200 font-light leading-relaxed">
                  {activeTier.description}
                </p>

                {/* Focus Areas Pills */}
                <div>
                  <div className="text-xs font-mono uppercase text-gray-400 mb-3 tracking-wider">Primary Core Categories</div>
                  <div className="flex flex-wrap gap-2">
                    {activeTier.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tier Metadata Grid */}
                <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-white/5 border border-white/10 text-center font-mono text-xs">
                  <div>
                    <div className="text-gray-400">Horizon</div>
                    <div className="text-white font-semibold text-sm mt-1">{activeTier.horizon}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Avg Check</div>
                    <div className="text-white font-semibold text-sm mt-1">{activeTier.checkSize}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Fund Reserve</div>
                    <div className="text-white font-semibold text-sm mt-1">{activeTier.allocation}</div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Institutional LP inquiries open for 2026 Vintage</span>
                  <GlassButton variant="solid" size="md" onClick={onStartChat}>
                    Request Prospectus
                  </GlassButton>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
};
