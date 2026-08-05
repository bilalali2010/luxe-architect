import React, { useState } from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { FAQ_ITEMS } from '../../data/mockData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <SectionContainer id="faq">
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                11 — Inquiries & Clarity
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                Frequently Answered Questions.
              </h2>
            </FadeIn>
          </div>
          <FadeIn direction="up" delay={300}>
            <p className="text-sm md:text-base text-gray-300 font-light max-w-md">
              Direct answers regarding fund structures, co-investments, and embedded venture engineering terms.
            </p>
          </FadeIn>
        </div>

        {/* FAQ Accordion List */}
        <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <FadeIn key={item.id} direction="up" delay={100 * (idx + 1)}>
                <GlassCard
                  padding="none"
                  className={`border-white/15 transition-all ${isOpen ? 'border-white/40 bg-white/5' : ''}`}
                >
                  <button
                    onClick={() => toggleFAQ(item.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono text-gray-400 uppercase">{item.category}</span>
                      <h3 className="text-lg font-medium text-white">{item.question}</h3>
                    </div>
                    <span className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white transition-transform duration-300 ${isOpen ? 'rotate-180 bg-white text-black' : ''}`}>
                      ↓
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-sm text-gray-300 font-light leading-relaxed border-t border-white/10 animate-fade-in">
                      {item.answer}
                    </div>
                  )}
                </GlassCard>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
};
