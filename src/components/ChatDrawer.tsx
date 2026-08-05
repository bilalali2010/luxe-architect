import React, { useState, useEffect, useRef } from 'react';
import { GlassButton } from './ui/GlassButton';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

export const ChatDrawer: React.FC<ChatDrawerProps> = ({
  isOpen,
  onClose,
  initialSubject,
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'schedule' | 'direct'>('chat');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: 'Co-Investment',
    notes: '',
  });
  const [submittedForm, setSubmittedForm] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Set initial welcome message
      const subjectText = initialSubject
        ? `I see you are inquiring about: "${initialSubject}". How can our team assist your mandate?`
        : 'Welcome to VEX Capital. How can our investment partners assist your mandate today?';

      setMessages([
        {
          id: 'welcome',
          sender: 'ai',
          text: subjectText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }, [isOpen, initialSubject]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    const newMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate intelligent AI Advisor response
    setTimeout(() => {
      let aiResponse = 'Thank you for your message. An investment partner from our Zurich office will review your inquiry shortly. Would you like to schedule a formal private briefing call?';

      const lower = userText.toLowerCase();
      if (lower.includes('quantum') || lower.includes('aether')) {
        aiResponse = 'Aether Quantum is currently completing their Series B syndicate. We can share the confidential executive memo under non-disclosure.';
      } else if (lower.includes('fusion') || lower.includes('energy') || lower.includes('lumina')) {
        aiResponse = 'Lumina Fusion has achieved Q > 12.4. Power Purchase Agreements are open for 2027 delivery in North America and Western Europe.';
      } else if (lower.includes('fund') || lower.includes('lp') || lower.includes('prospectus')) {
        aiResponse = 'VEX Vintage Fund IV is currently accepting institutional LPs with a minimum check size of $5M. We can schedule a video conference with Alexander Vance.';
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: aiResponse,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedForm(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xl animate-fade-in">
      {/* Drawer Overlay backdrop click */}
      <div className="flex-1 cursor-pointer" onClick={onClose} />

      {/* Main Drawer Container */}
      <div className="relative w-full max-w-lg h-full liquid-glass border-l border-white/20 flex flex-col justify-between bg-black/95 p-6 md:p-8 shadow-2xl overflow-hidden">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <div>
              <h3 className="text-lg font-semibold text-white tracking-tight">VEX Advisory Suite</h3>
              <div className="text-[11px] font-mono text-gray-400">Zurich • New York • London • Singapore</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Close Chat"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tab Selector */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/5 border border-white/10 my-4 text-xs font-mono">
          <button
            onClick={() => setActiveTab('chat')}
            className={`py-2 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'chat' ? 'bg-white text-black font-semibold' : 'text-gray-400 hover:text-white'
            }`}
          >
            Live Chat
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`py-2 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'schedule' ? 'bg-white text-black font-semibold' : 'text-gray-400 hover:text-white'
            }`}
          >
            Schedule Call
          </button>
          <button
            onClick={() => setActiveTab('direct')}
            className={`py-2 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'direct' ? 'bg-white text-black font-semibold' : 'text-gray-400 hover:text-white'
            }`}
          >
            Inquiry Form
          </button>
        </div>

        {/* Tab Content 1: Live Interactive Chat */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 my-2">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-white text-black font-normal rounded-br-none shadow-lg'
                        : 'bg-white/10 text-gray-100 border border-white/15 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-gray-400 w-fit animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                  VEX Advisor is analyzing your query...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-1.5 my-2">
              {['Co-Investment Opportunity', 'LP Fund Prospectus', 'Venture Engineering Team'].map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => {
                    setInputMessage(prompt);
                  }}
                  className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  + {prompt}
                </button>
              ))}
            </div>

            {/* Message Input Box */}
            <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-white/10">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message or inquiry..."
                className="flex-1 bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-white/40 transition-colors"
              />
              <button
                type="submit"
                className="bg-white text-black p-2.5 rounded-xl font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        )}

        {/* Tab Content 2: Schedule Call */}
        {activeTab === 'schedule' && (
          <div className="flex-1 overflow-y-auto space-y-6 py-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h4 className="text-sm font-medium text-white mb-1">Private Partner Briefing</h4>
              <p className="text-xs text-gray-300 font-light">
                30-minute confidential video briefing with a VEX Managing Partner.
              </p>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Select Time Zone</label>
              <select className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option value="CET">CET — Central European Time (Zurich)</option>
                <option value="EST">EST — Eastern Standard Time (New York)</option>
                <option value="GMT">GMT — Greenwich Mean Time (London)</option>
                <option value="SGT">SGT — Singapore Time (Singapore)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Available Windows</label>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                {['Tomorrow at 10:00 AM', 'Tomorrow at 02:30 PM', 'Thursday at 11:00 AM', 'Friday at 04:00 PM'].map((slot, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      alert(`Briefing slot "${slot}" requested. Confirmation sent to your email.`);
                      onClose();
                    }}
                    className="p-3 rounded-lg border border-white/15 bg-white/5 text-gray-200 hover:bg-white hover:text-black transition-colors text-center cursor-pointer"
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 3: Direct Form */}
        {activeTab === 'direct' && (
          <div className="flex-1 overflow-y-auto py-2">
            {submittedForm ? (
              <div className="p-8 rounded-xl bg-white/5 border border-white/10 text-center flex flex-col items-center gap-4 my-auto">
                <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center font-bold text-xl">
                  ✓
                </div>
                <h4 className="text-lg font-semibold text-white">Inquiry Received</h4>
                <p className="text-xs text-gray-300 font-light">
                  Thank you, {formData.name}. A senior partner from VEX will reach out directly to {formData.email}.
                </p>
                <button
                  onClick={() => setSubmittedForm(false)}
                  className="text-xs font-mono text-gray-400 underline hover:text-white"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-mono uppercase text-gray-400 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Lord Alexander Hamilton"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="block font-mono uppercase text-gray-400 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alexander@sovereigncapital.com"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="block font-mono uppercase text-gray-400 mb-1">Organization / Sovereign Fund</label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="e.g. Sovereign Wealth Authority"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="block font-mono uppercase text-gray-400 mb-1">Inquiry Mandate</label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none"
                  >
                    <option value="Co-Investment">Co-Investment / Venture Syndicate</option>
                    <option value="LP Fund">LP Institutional Fund Participation</option>
                    <option value="Venture Creation">Venture Engineering Studio Partnership</option>
                    <option value="Sovereign Advisory">Sovereign Advisory Mandate</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono uppercase text-gray-400 mb-1">Mandate Briefing Notes</label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Specify target check size, geographic scope, or technology focus..."
                    className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/40"
                  />
                </div>

                <GlassButton variant="solid" size="md" className="w-full mt-2">
                  Submit Confidential Inquiry
                </GlassButton>
              </form>
            )}
          </div>
        )}

        {/* Footer info inside Drawer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-gray-500">
          <span>Encrypted 256-Bit SSL Channel</span>
          <span>© VEX Capital AG</span>
        </div>
      </div>
    </div>
  );
};
