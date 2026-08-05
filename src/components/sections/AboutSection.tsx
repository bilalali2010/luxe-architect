import React from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';

export const AboutSection: React.FC = () => {
  return (
    <SectionContainer id="story">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Key Metrics */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <FadeIn direction="up" delay={100}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              01 — Our Foundation
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={200}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-white tracking-tight leading-[1.15]">
              Architecting the next industrial epoch.
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={300}>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
              VEX was founded on a singular premise: incremental software is no longer sufficient to solve planetary-scale challenges. We partner with the small fraction of founders attempting the impossible in physics, biology, and computational density.
            </p>
          </FadeIn>

          {/* Key Metrics Grid */}
          <FadeIn direction="up" delay={400}>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <div className="text-3xl lg:text-4xl font-semibold text-white font-sans tracking-tight">$2.4B+</div>
                <div className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-wider">AUM Deployed</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-semibold text-white font-sans tracking-tight">85%</div>
                <div className="text-xs text-gray-400 font-mono mt-1 uppercase tracking-wider">Deep Tech Allocation</div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Narrative Glass Cards */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <FadeIn direction="up" delay={200}>
            <GlassCard padding="lg" interactive className="group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2 tracking-tight">Radical Physics First</h3>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    We evaluate ventures by first principles rather than market sentiment. When fundamental laws of physics permit, engineering obstacles can be conquered through capital and conviction.
                  </p>
                </div>
              </div>
            </GlassCard>
          </FadeIn>

          <FadeIn direction="up" delay={350}>
            <GlassCard padding="lg" interactive className="group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2 tracking-tight">Embedded Venture Engineering</h3>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    Passive capital is an artifact of the past. Our dedicated taskforce of system architects, regulatory counsel, and talent scouts deploy directly inside our portfolio engineering divisions.
                  </p>
                </div>
              </div>
            </GlassCard>
          </FadeIn>

          <FadeIn direction="up" delay={500}>
            <GlassCard padding="lg" interactive className="group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V7.879a2 2 0 00-.586-1.414l-2.121-2.121A2 2 0 0015.879 3.8H14a2 2 0 00-2 2v.1" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2 tracking-tight">Sovereign Strategic Highways</h3>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    We bridge breakthrough commercial ventures with sovereign wealth funds and national defense procurement channels across Europe, North America, and Asia Pacific.
                  </p>
                </div>
              </div>
            </GlassCard>
          </FadeIn>
        </div>
      </div>
    </SectionContainer>
  );
};
