import React, { useState } from 'react';
import { SectionContainer } from '../ui/SectionContainer';
import { FadeIn } from '../ui/FadeIn';
import { GlassCard } from '../ui/GlassCard';
import { PROCESS_STEPS } from '../../data/mockData';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeStepIndex];

  return (
    <SectionContainer id="process">
      <div className="flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-gray-300 uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                07 — Operational Discipline
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={150}>
              <h2 className="text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.12]">
                The VEX Venture Engineering Protocol.
              </h2>
            </FadeIn>
          </div>
          <FadeIn direction="up" delay={300}>
            <p className="text-sm md:text-base text-gray-300 font-light max-w-md">
              A 4-phase systematic execution engine designed to eliminate hardware risk, accelerate product timelines, and secure sovereign commercial contracts.
            </p>
          </FadeIn>
        </div>

        {/* Step Timeline Navigation Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStepIndex(idx)}
                className={`text-left p-5 rounded-xl transition-all cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'liquid-glass border-white/40 bg-white/10 text-white shadow-xl'
                    : 'border border-white/10 bg-black/40 text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-mono font-semibold text-white">{step.number}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-gray-300">
                    {step.timeline}
                  </span>
                </div>
                <h4 className="text-sm font-medium text-white line-clamp-1">{step.title}</h4>
                <div className="text-xs text-gray-400 font-light mt-1 line-clamp-1">{step.subtitle}</div>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-white animate-pulse"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Card */}
        <FadeIn direction="up" key={activeStep.number}>
          <GlassCard padding="xl" className="border-white/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl font-mono font-light text-gray-400">{activeStep.number}</span>
                    <span className="text-xs font-mono uppercase text-gray-400 tracking-wider">• Timeline: {activeStep.timeline}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">{activeStep.title}</h3>
                  <div className="text-sm font-mono text-gray-400 mt-1">{activeStep.subtitle}</div>
                </div>

                <p className="text-base text-gray-200 font-light leading-relaxed">
                  {activeStep.description}
                </p>

                {/* Key Activities */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-3">Core Operational Workflows</h4>
                  <div className="space-y-2.5">
                    {activeStep.keyActivities.map((act, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-200">
                        <span className="w-5 h-5 rounded-full bg-white/10 text-white flex items-center justify-center text-[10px] shrink-0 font-mono">
                          {i + 1}
                        </span>
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Deliverables Right Column */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div className="p-6 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-4">
                  <div className="text-xs font-mono uppercase text-gray-400 tracking-wider">Formal Phase Deliverables</div>
                  <div className="space-y-3">
                    {activeStep.deliverables.map((del, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm text-white">
                        <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Guarantee Banner */}
                <div className="p-6 rounded-xl border border-white/15 bg-black/50 text-xs font-mono text-gray-300 flex items-center justify-between">
                  <span>Embedded VEX Engineering Taskforce Guarantee</span>
                  <span className="text-white font-bold">100% Dedicated</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </FadeIn>
      </div>
    </SectionContainer>
  );
};
