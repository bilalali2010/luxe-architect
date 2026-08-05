import React, { useState } from 'react';
import { OFFICE_LOCATIONS } from '../data/mockData';

interface FooterProps {
  onStartChat: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onStartChat }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="w-full bg-black text-white border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col gap-16">
        {/* Top Grid: Brand Column + Newsletter + Quick Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <a href="#" className="text-3xl font-semibold tracking-tight text-white flex items-center gap-2">
              <span className="font-sans tracking-tighter">VEX</span>
              <span className="w-2 h-2 rounded-full bg-white"></span>
            </a>
            <p className="text-sm text-gray-300 font-light leading-relaxed max-w-sm">
              Shaping tomorrow with vision and action. We back visionaries and craft ventures that define what comes next across deep tech, quantum density, and planetary energy.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <div className="text-xs font-mono uppercase text-gray-400 mb-2">VEX Quarterly Macro Dispatch</div>
              {subscribed ? (
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-emerald-400 font-mono">
                  ✓ Dispatch subscription confirmed. Check your inbox for issue #42.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter partner email..."
                    className="bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-white/40 flex-1"
                  />
                  <button
                    type="submit"
                    className="bg-white text-black text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6 text-xs font-mono">
            <div>
              <div className="text-gray-400 uppercase mb-4 tracking-wider">Navigation</div>
              <ul className="space-y-3">
                <li><a href="#story" className="text-gray-300 hover:text-white transition-colors">01. Story</a></li>
                <li><a href="#vision" className="text-gray-300 hover:text-white transition-colors">02. Vision</a></li>
                <li><a href="#investing" className="text-gray-300 hover:text-white transition-colors">03. Investing</a></li>
                <li><a href="#portfolio" className="text-gray-300 hover:text-white transition-colors">04. Portfolio</a></li>
                <li><a href="#building" className="text-gray-300 hover:text-white transition-colors">05. Building</a></li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 uppercase mb-4 tracking-wider">Capabilities</div>
              <ul className="space-y-3">
                <li><a href="#advisory" className="text-gray-300 hover:text-white transition-colors">06. Capabilities</a></li>
                <li><a href="#process" className="text-gray-300 hover:text-white transition-colors">07. Process</a></li>
                <li><a href="#team" className="text-gray-300 hover:text-white transition-colors">08. Team</a></li>
                <li><a href="#insights" className="text-gray-300 hover:text-white transition-colors">10. Insights</a></li>
                <li><a href="#faq" className="text-gray-300 hover:text-white transition-colors">11. FAQ</a></li>
              </ul>
            </div>
          </div>

          {/* Live Status & Direct Action */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="p-6 rounded-2xl liquid-glass border border-white/15 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">Global Hub Status</span>
                <span className="flex items-center gap-2 text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Zurich HQ Online
                </span>
              </div>
              <div className="text-xs text-gray-300 font-light">
                Direct encrypted advisory terminal active for sovereign capital inquiries.
              </div>
              <button
                onClick={onStartChat}
                className="w-full bg-white/10 hover:bg-white text-white hover:text-black font-semibold text-xs py-2.5 rounded-xl border border-white/20 transition-all cursor-pointer"
              >
                Open Terminal Chat
              </button>
            </div>
          </div>
        </div>

        {/* Global Office Hubs */}
        <div className="border-t border-white/10 pt-12">
          <div className="text-xs font-mono uppercase text-gray-400 mb-6 tracking-widest">Global Sovereign Hubs</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFICE_LOCATIONS.map((office) => (
              <div key={office.city} className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs font-mono flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold text-sm">{office.city}</span>
                  <span className="text-[10px] text-gray-400">{office.timeZone}</span>
                </div>
                <div className="text-gray-400 font-sans text-xs font-light">{office.address}</div>
                <div className="text-[10px] text-gray-400">{office.coordinates}</div>
                <div className="text-gray-300 pt-1 border-t border-white/5 flex justify-between">
                  <span>{office.phone}</span>
                  <a href={`mailto:${office.email}`} className="text-gray-300 hover:text-white underline">Email</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Disclaimers */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <div>
            © 2026 VEX Capital AG. Zurich, Switzerland. All rights reserved.
          </div>

          <div className="flex flex-wrap gap-6 text-gray-400">
            <a href="#faq" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#faq" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#faq" className="hover:text-white transition-colors">FINMA Compliance</a>
            <a href="#faq" className="hover:text-white transition-colors">ESG Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
