import React from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';

interface CTASectionProps {
  onStartChat: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onStartChat }) => {
  return (
    <SectionContainer id="cta" hasBorderTop={true}>
      <GlassCard padding="xl" className="border-white/20 relative overflow-hidden">
        {/* Subtle background glow element */}
        <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-8 py-8 lg:py-12">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              12 — Initiate Dialogue
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={150}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-[1.08]" style={{ letterSpacing: '-0.04em' }}>
              The future belongs to those who build it first.
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={300}>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed max-w-2xl">
              Whether you are architecting a deep physics breakthrough or allocating sovereign capital for multi-generational growth, initiate dialogue with our senior partners.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={450}>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <GlassButton
                variant="solid"
                size="lg"
                onClick={onStartChat}
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                }
              >
                Start a Chat
              </GlassButton>

              <GlassButton
                variant="outline"
                size="lg"
                onClick={onStartChat}
              >
                Request Confidential Briefing
              </GlassButton>
            </div>
          </FadeIn>
        </div>
      </GlassCard>
    </SectionContainer>
  );
};
