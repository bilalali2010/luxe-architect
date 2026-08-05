import React, { useState, useEffect } from 'react';
import { GlassButton } from './ui/GlassButton';

interface NavbarProps {
  onStartChat: () => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onStartChat, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Story', href: '#story' },
    { label: 'Investing', href: '#investing' },
    { label: 'Building', href: '#building' },
    { label: 'Advisory', href: '#advisory' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Insights', href: '#insights' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-6 px-6 md:px-12 lg:px-16 pointer-events-none transition-all duration-300">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <nav
          className={`liquid-glass rounded-xl px-4 md:px-6 py-3.5 flex justify-between items-center transition-all duration-300 ${
            isScrolled ? 'bg-black/60 backdrop-blur-xl border-white/15 shadow-2xl shadow-black/80' : ''
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            className="text-2xl font-semibold tracking-tight text-white flex items-center gap-2 group"
          >
            <span className="font-sans tracking-tighter text-white">VEX</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white opacity-80 group-hover:scale-150 transition-transform"></span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`transition-colors duration-200 tracking-wide font-normal relative ${
                    isActive ? 'text-white font-medium' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white rounded-full"></span>
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/vex-investment-website.zip"
              download="vex-investment-website.zip"
              className="px-4 py-2 text-xs font-mono text-gray-300 hover:text-white border border-white/20 hover:border-white/40 rounded-lg transition-all flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              ZIP
            </a>
            <button
              onClick={onStartChat}
              className="bg-white text-black font-semibold rounded-lg px-6 py-2 text-sm hover:bg-gray-100 transition-all cursor-pointer shadow-sm active:scale-95"
            >
              Start a Chat
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onStartChat}
              className="bg-white text-black font-medium rounded-lg px-3.5 py-1.5 text-xs hover:bg-gray-100 transition-all"
            >
              Chat
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-white rounded-lg focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 liquid-glass rounded-xl p-6 flex flex-col gap-4 animate-fade-in pointer-events-auto">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base text-gray-200 hover:text-white py-1 transition-colors border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href="/vex-investment-website.zip"
                download="vex-investment-website.zip"
                className="w-full bg-white/10 hover:bg-white/20 text-white font-mono rounded-lg px-6 py-2.5 text-center text-xs border border-white/20 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Source ZIP
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onStartChat();
                }}
                className="w-full bg-white text-black font-semibold rounded-lg px-6 py-3 text-center text-sm"
              >
                Start a Chat
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
