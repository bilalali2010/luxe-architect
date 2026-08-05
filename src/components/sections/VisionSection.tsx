import React from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';

export const VisionSection: React.FC = () => {
  const visionPillars = [
    {
      code: '01 / SPECTRUM',
      title: 'Decentralized Baseload Power',
      desc: 'Transitioning planetary energy infrastructure to clean fusion and high-density geothermal systems with zero carbon output.',
      tag: 'Energy Security',
    },
    {
      code: '02 / SPECTRUM',
      title: 'Topological Quantum Coherence',
      desc: 'Building ambient room-temperature quantum computing clusters capable of solving complex molecular and cryptographic states.',
      tag: 'Compute Density',
    },
    {
      code: '03 / SPECTRUM',
      title: 'Embodied Physical Intelligence',
      desc: 'Deploying tactile humanoid robotics and spatial edge models into hazardous industrial environments to protect human life.',
      tag: 'Autonomous Robotics',
    },
    {
      code: '04 / SPECTRUM',
      title: 'Off-World Orbital Transport',
      desc: 'Constructing propellant-free electromagnetic momentum tether logistics linking Earth orbit to deep-space research.',
      tag: 'Aerospace Systems',
    },
  ];

  return (
    <SectionContainer id="vision">
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                02 — Strategic Vision
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                Four frontiers defining the 2030 global horizon.
              </h2>
            </FadeIn>
          </div>
          <FadeIn direction="up" delay={300}>
            <p className="text-sm md:text-base text-gray-400 font-light max-w-md">
              We allocate sovereign capital into categories where technical moats are defensible against commoditization for decades.
            </p>
          </FadeIn>
        </div>

        {/* 4 Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visionPillars.map((pillar, idx) => (
            <FadeIn key={pillar.title} direction="up" delay={150 * (idx + 1)}>
              <GlassCard padding="lg" interactive className="h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-gray-400 tracking-wider uppercase">{pillar.code}</span>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl font-medium text-white mb-3 tracking-tight group-hover:translate-x-1 transition-transform">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-8 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400 group-hover:text-white transition-colors">
                  <span>Target Horizon: 2026-2035</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
};
