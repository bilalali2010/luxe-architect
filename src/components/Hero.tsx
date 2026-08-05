import React, { useEffect, useState } from 'react';
import { VideoBackground } from './ui/VideoBackground';
import { GlassButton } from './ui/GlassButton';
import { GlassCard } from './ui/GlassCard';

interface HeroProps {
  onStartChat: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartChat, onExplore }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const headingLines = [
    'Shaping tomorrow',
    'with vision and action.',
  ];

  const charDelay = 30; // 30ms
  const initialDelay = 200; // 200ms
  const duration = 500; // 500ms

  return (
    <section className="relative w-full h-screen min-h-[720px] max-h-[1080px] flex flex-col justify-between overflow-hidden bg-black text-white">
      {/* Raw Video Background without any dark, black, gradient or opacity overlays */}
      <VideoBackground
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
        className="z-0"
      />

      {/* Empty top buffer for navbar position */}
      <div className="pt-24 md:pt-32" />

      {/* Hero Content pushed to the bottom */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex-1 flex flex-col justify-end pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Column: Heading, Subheading & Action Buttons */}
          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            {/* Character-by-character animated heading */}
            <h1
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-white leading-[1.08]"
              style={{ letterSpacing: '-0.04em' }}
            >
              {headingLines.map((line, lineIndex) => {
                let previousCharsCount = 0;
                for (let i = 0; i < lineIndex; i++) {
                  previousCharsCount += headingLines[i].length;
                }

                const chars = Array.from(line);

                return (
                  <span key={lineIndex} className="block whitespace-nowrap overflow-hidden py-1">
                    {chars.map((char, charIndex) => {
                      const globalIndex = previousCharsCount + charIndex;
                      const delay = initialDelay + globalIndex * charDelay;
                      const isSpace = char === ' ';
                      const displayChar = isSpace ? '\u00A0' : char;

                      return (
                        <span
                          key={charIndex}
                          className="inline-block transition-all"
                          style={{
                            opacity: mounted ? 1 : 0,
                            transform: mounted ? 'translateX(0)' : 'translateX(-18px)',
                            transitionDuration: `${duration}ms`,
                            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                            transitionDelay: `${delay}ms`,
                          }}
                        >
                          {displayChar}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </h1>

            {/* Subheading: Fade delay 800ms, duration 1000ms */}
            <p
              className="text-lg md:text-xl lg:text-2xl text-gray-200 font-light max-w-2xl leading-relaxed"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1) 800ms, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) 800ms',
              }}
            >
              We back visionaries and craft ventures that define what comes next.
            </p>

            {/* Action Buttons: Fade delay 1200ms, duration 1000ms */}
            <div
              className="flex flex-wrap items-center gap-4 pt-2"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1) 1200ms, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) 1200ms',
              }}
            >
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
                variant="glass"
                size="lg"
                onClick={onExplore}
                href="#investing"
                as="a"
              >
                Explore Now
              </GlassButton>
            </div>
          </div>

          {/* Right Glass Card: Investing. Building. Advisory. (Fade 1400ms, duration 1000ms) */}
          <div
            className="lg:col-span-4 w-full"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1) 1400ms, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) 1400ms',
            }}
          >
            <GlassCard padding="lg" className="border-white/20 hover:border-white/40 transition-colors">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs uppercase tracking-widest text-gray-400 font-mono">Pillars of Excellence</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <h3 className="text-xl md:text-2xl font-medium text-white tracking-tight">
                  Investing. Building. Advisory.
                </h3>
                <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed">
                  Engineered capital, hands-on venture creation, and sovereign advisory tailored for radical scientific breakthroughs.
                </p>
                <div className="pt-2 grid grid-cols-3 gap-2 text-center border-t border-white/10 text-xs text-gray-300 font-mono">
                  <div className="p-2 rounded bg-white/5">
                    <div className="text-white font-semibold text-sm">$2.4B+</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">Deployed</div>
                  </div>
                  <div className="p-2 rounded bg-white/5">
                    <div className="text-white font-semibold text-sm">40+</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">Ventures</div>
                  </div>
                  <div className="p-2 rounded bg-white/5">
                    <div className="text-white font-semibold text-sm">18</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">Sovereigns</div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
