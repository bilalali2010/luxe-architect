import React from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { TESTIMONIALS } from '../../data/mockData';

export const TestimonialsSection: React.FC = () => {
  return (
    <SectionContainer id="testimonials">
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                09 — Founder Testimonies
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                What category leaders say about VEX conviction.
              </h2>
            </FadeIn>
          </div>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <FadeIn key={t.id} direction="up" delay={150 * (idx + 1)}>
              <GlassCard padding="lg" interactive className="h-full flex flex-col justify-between group">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-mono text-emerald-400 font-semibold">{t.growthMetric}</span>
                    <span className="text-xs font-mono text-gray-400 uppercase">{t.company}</span>
                  </div>

                  <p className="text-base text-gray-200 font-light italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.author}
                    className="w-12 h-12 rounded-full object-cover border border-white/20 shrink-0"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-white">{t.author}</h4>
                    <div className="text-xs text-gray-400 font-mono">{t.title}, {t.company}</div>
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
