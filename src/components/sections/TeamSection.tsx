import React, { useState } from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { TEAM_MEMBERS } from '../../data/mockData';
import { TeamMember } from '../../types';

interface TeamSectionProps {
  onStartChat: (subject?: string) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onStartChat }) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <SectionContainer id="team">
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                08 — Leadership Council
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                Veterans in high physics, venture creation, and sovereign capital.
              </h2>
            </FadeIn>
          </div>
          <FadeIn direction="up" delay={300}>
            <p className="text-sm md:text-base text-gray-300 font-light max-w-md">
              Our partners combine technical rigors with decades of experience guiding unicorns from initial prototype to global public listings.
            </p>
          </FadeIn>
        </div>

        {/* Team Member Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <FadeIn key={member.id} direction="up" delay={120 * (idx + 1)}>
              <GlassCard
                padding="none"
                interactive
                onClick={() => setSelectedMember(member)}
                className="group h-full flex flex-col overflow-hidden border-white/15"
              >
                <div className="relative h-72 w-full overflow-hidden bg-white/5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <h3 className="text-xl font-medium text-white group-hover:translate-x-1 transition-transform">
                      {member.name}
                    </h3>
                    <div className="text-xs font-mono text-gray-400 mt-0.5">{member.role}</div>
                  </div>

                  <div className="pt-3 border-t border-white/10 text-xs text-gray-300 font-light line-clamp-2">
                    "{member.quote}"
                  </div>
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>

        {/* Team Member Bio Modal */}
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-xl animate-fade-in">
            <div className="relative w-full max-w-2xl liquid-glass rounded-2xl p-6 md:p-10 border border-white/20 shadow-2xl">
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Close bio"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-xl object-cover border border-white/20 shrink-0"
                />
                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{selectedMember.name}</h3>
                    <div className="text-sm font-mono text-gray-400">{selectedMember.role}</div>
                  </div>
                  <p className="text-sm text-gray-200 font-light leading-relaxed">
                    {selectedMember.bio}
                  </p>
                  <div>
                    <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Focus Domains</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMember.focus.map((f) => (
                        <span key={f} className="px-2.5 py-1 rounded bg-white/10 text-xs font-mono text-white">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        const name = selectedMember.name;
                        setSelectedMember(null);
                        onStartChat(`Meeting request with ${name}`);
                      }}
                      className="bg-white text-black font-semibold px-4 py-2 rounded-lg text-xs hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      Request Meeting with {selectedMember.name.split(' ')[0]}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionContainer>
  );
};
