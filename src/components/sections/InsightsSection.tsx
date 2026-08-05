import React, { useState } from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { INSIGHT_ARTICLES } from '../../data/mockData';
import { InsightArticle } from '../../types';

export const InsightsSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  return (
    <SectionContainer id="insights">
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                10 — Intelligence & Research
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                VEX Research & Technology Papers.
              </h2>
            </FadeIn>
          </div>
          <FadeIn direction="up" delay={300}>
            <p className="text-sm md:text-base text-gray-300 font-light max-w-md">
              In-depth research and strategic analysis published by our partners and scientific council.
            </p>
          </FadeIn>
        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {INSIGHT_ARTICLES.map((article, idx) => (
            <FadeIn key={article.id} direction="up" delay={150 * (idx + 1)}>
              <GlassCard
                padding="lg"
                interactive
                onClick={() => setSelectedArticle(article)}
                className="h-full flex flex-col justify-between group border-white/15"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 border-b border-white/10 pb-3">
                    <span className="text-emerald-400 font-medium">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-xl font-medium text-white group-hover:translate-x-1 transition-transform tracking-tight leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
                  <div>
                    <span className="text-white">{article.author}</span>
                    <span className="block text-[10px] text-gray-400">{article.date}</span>
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform text-white font-bold">Read Paper →</span>
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>

        {/* Article Reader Modal */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-xl animate-fade-in">
            <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto liquid-glass rounded-2xl p-6 md:p-12 border border-white/20 shadow-2xl">
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Close article"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex flex-col gap-8 pr-4">
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono text-gray-400 mb-3">
                    <span className="px-2.5 py-1 rounded bg-white/10 text-white font-semibold">{selectedArticle.category}</span>
                    <span>{selectedArticle.date}</span>
                    <span>• {selectedArticle.readTime}</span>
                  </div>
                  <h2 className="text-2xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
                    {selectedArticle.title}
                  </h2>
                  <div className="mt-4 pt-4 border-t border-white/10 text-xs font-mono text-gray-300">
                    By <span className="text-white font-semibold">{selectedArticle.author}</span> ({selectedArticle.authorRole})
                  </div>
                </div>

                {/* Article Content Paragraphs */}
                <div className="space-y-4 text-base text-gray-200 font-light leading-relaxed">
                  {selectedArticle.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {/* Key Takeaways Box */}
                <div className="p-6 rounded-xl bg-white/5 border border-white/15">
                  <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-3">Strategic Takeaways</h4>
                  <ul className="space-y-2 text-sm text-gray-200 font-light">
                    {selectedArticle.keyTakeaways.map((kt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{kt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex justify-between items-center text-xs font-mono border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {selectedArticle.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-white/5 text-gray-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <GlassButton variant="solid" size="sm" onClick={() => setSelectedArticle(null)}>
                    Close Reader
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
