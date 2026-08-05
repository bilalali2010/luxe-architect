import React from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { SERVICE_CAPABILITIES } from '../../data/mockData';

interface ServicesSectionProps {
  onStartChat: (subject?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onStartChat }) => {
  return (
    <SectionContainer id="advisory">
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-12">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                06 — Core Capabilities
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                Investing. Venture Building. Sovereign Advisory.
              </h2>
            </FadeIn>
          </div>
          <div className="lg:col-span-5">
            <FadeIn direction="up" delay={300}>
              <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
                Three synergistic business pillars structured to evaluate, build, and scale transformative global technology platforms.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Capabilities 3 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICE_CAPABILITIES.map((cap, idx) => (
            <FadeIn key={cap.id} direction="up" delay={150 * (idx + 1)}>
              <GlassCard padding="lg" interactive className="h-full flex flex-col justify-between group">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-2xl font-mono font-light text-gray-400">{cap.number}</span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/5 text-gray-300 border border-white/10 uppercase">
                      Pillar {cap.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-white tracking-tight mb-1">{cap.title}</h3>
                    <div className="text-xs font-mono text-gray-400 mb-4">{cap.subtitle}</div>
                    <p className="text-sm text-gray-300 font-light leading-relaxed mb-6">
                      {cap.description}
                    </p>

                    {/* Features list */}
                    <ul className="space-y-3 text-xs text-gray-300 font-light">
                      {cap.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span className="text-white font-bold shrink-0">•</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-white/10 flex flex-col gap-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center font-mono">
                    <div className="text-xl font-bold text-white">{cap.metric.value}</div>
                    <div className="text-[10px] text-gray-400 uppercase mt-0.5">{cap.metric.label}</div>
                  </div>

                  <GlassButton
                    variant="glass"
                    size="sm"
                    className="w-full"
                    onClick={() => onStartChat(`Inquiry regarding ${cap.title}`)}
                  >
                    Engage {cap.title}
                  </GlassButton>
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
};
