import React, { useState, useEffect } from 'react';
import { PageTransition } from './components/ui/PageTransition';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/sections/AboutSection';
import { VisionSection } from './components/sections/VisionSection';
import { InvestmentPhilosophySection } from './components/sections/InvestmentPhilosophySection';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { FeaturedVenturesSection } from './components/sections/FeaturedVenturesSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { TeamSection } from './components/sections/TeamSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { InsightsSection } from './components/sections/InsightsSection';
import { FAQSection } from './components/sections/FAQSection';
import { CTASection } from './components/sections/CTASection';
import { Footer } from './components/Footer';
import { ChatDrawer } from './components/ChatDrawer';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatSubject, setChatSubject] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState<string>('story');

  const handleOpenChat = (subject?: string) => {
    setChatSubject(subject);
    setIsChatOpen(true);
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
    setChatSubject(undefined);
  };

  const handleExplore = () => {
    const section = document.getElementById('investing');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Intersection observer to track active navbar section
  useEffect(() => {
    const sectionIds = [
      'story',
      'vision',
      'investing',
      'portfolio',
      'building',
      'advisory',
      'process',
      'team',
      'insights',
      'faq',
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <PageTransition>
      <div className="relative min-h-screen bg-black text-white font-sans antialiased overflow-x-hidden selection:bg-white selection:text-black">
        {/* Navigation Bar */}
        <Navbar onStartChat={() => handleOpenChat()} activeSection={activeSection} />

        {/* Hero Section */}
        <Hero onStartChat={() => handleOpenChat()} onExplore={handleExplore} />

        {/* 01. About / Story Section */}
        <AboutSection />

        {/* 02. Vision & Philosophy */}
        <VisionSection />

        {/* 03. Investment Architecture */}
        <InvestmentPhilosophySection onStartChat={(sub) => handleOpenChat(sub)} />

        {/* 04. Active Portfolio Grid & Drawer */}
        <PortfolioSection onStartChat={(sub) => handleOpenChat(sub)} />

        {/* 05. Flagship Venture Studio */}
        <FeaturedVenturesSection onStartChat={(sub) => handleOpenChat(sub)} />

        {/* 06. Core Capabilities (Services) */}
        <ServicesSection onStartChat={(sub) => handleOpenChat(sub)} />

        {/* 07. Operational Process Protocol */}
        <ProcessSection />

        {/* 08. Leadership Council (Team) */}
        <TeamSection onStartChat={(sub) => handleOpenChat(sub)} />

        {/* 09. Founder Testimonials */}
        <TestimonialsSection />

        {/* 10. Intelligence & Research (Insights) */}
        <InsightsSection />

        {/* 11. FAQ Section */}
        <FAQSection />

        {/* 12. CTA Section */}
        <CTASection onStartChat={() => handleOpenChat()} />

        {/* 13. Footer */}
        <Footer onStartChat={() => handleOpenChat()} />

        {/* Interactive Chat Drawer / Terminal */}
        <ChatDrawer
          isOpen={isChatOpen}
          onClose={handleCloseChat}
          initialSubject={chatSubject}
        />
      </div>
    </PageTransition>
  );
}
