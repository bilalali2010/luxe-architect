# VEX — Ultra-Premium Modern Investment Company

VEX is a luxury, minimal, and cinematic digital platform engineered for a high-end modern investment firm. Built with React 18, TypeScript, and Tailwind CSS, featuring bespoke liquid glass visual effects, character-by-character typography animations, and raw video backdrop optics.

---

## 🚀 Key Features

- **Pixel-Perfect Hero Section**:
  - Full-screen high-definition video background (zero dark overlay/gradient dimming, raw footage display).
  - Character-by-character split delay animation for the primary display headline: *"Shaping tomorrow with vision and action."*
  - Liquid glass navigation bar and action cards.
- **Liquid Glass Design Engine**:
  - Custom CSS `.liquid-glass` implementation featuring backdrop blur, luminosity blending, gradient mask border reflections, and inner inset highlights.
- **Interactive Portfolio & Venture Studio**:
  - Category-based filter tabs (Quantum & Compute, Energy & Bio, AI & Autonomous, Space & Next-Gen).
  - Interactive portfolio item modal with valuation, stage, key milestones, leadership info, and co-investment inquiry actions.
- **Interactive Advisory Terminal ("Start a Chat")**:
  - Multi-function slide-out drawer supporting Live AI Advisor chat, partner briefing call scheduling, and confidential inquiry submission.
- **Comprehensive Institutional Sections**:
  1. Our Story & Foundation (Metrics & First Principles)
  2. Strategic Vision (2030 Global Frontiers)
  3. Investment Architecture & Strategy Tiers (Foundation, Scale, Sovereign Funds)
  4. Active Portfolio (Filterable Grid & Venture Drawer)
  5. Flagship Venture Engineering Studio (Aether Quantum & Lumina Fusion spotlight)
  6. Core Capabilities (Strategic Capital, Venture Building, Sovereign Advisory)
  7. Venture Protocol (4-Stage Operational Blueprint)
  8. Leadership Council (Partner Bios & Direct Meeting Requests)
  9. Founder Testimonials & Growth Metrics
  10. Intelligence & Research (Deep Tech Article Reader Modal)
  11. Frequently Answered Questions (Accordion UI)
  12. Direct Dialogue CTA & Global Office Hubs (Zurich HQ, New York, London, Singapore)

---

## 🛠️ Tech Stack & Constraints

- **Framework**: React 18 + Vite
- **Language**: TypeScript (Strict Type Safety)
- **Styling**: Tailwind CSS + Custom CSS (`/src/index.css`)
- **Animation Strategy**: Native CSS animations, `IntersectionObserver`, `requestAnimationFrame`, CSS Transforms & Opacities (Zero external animation heavyweights like GSAP, Framer Motion, or Three.js).
- **Typography**: Inter (`font-sans`), dynamic letter-spacing tracking (`-0.04em`).

---

## 💻 Getting Started

### Installation

```bash
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

The app will be accessible at `http://localhost:3000`.

### Production Build

Build the optimized static assets:

```bash
npm run build
```

### Preview Production Build

Preview the built production application:

```bash
npm run preview
```

---

## 📂 Project Structure

```text
/
├── index.html                   # Entry HTML with Inter typography preconnect links
├── metadata.json                # App metadata and permissions
├── package.json                 # Project dependencies & scripts
├── src/
│   ├── App.tsx                  # Core Application Root & Section Scroll Tracking
│   ├── main.tsx                 # React DOM Mount Entry Point
│   ├── index.css                # Global Tailwind CSS & Liquid Glass Styles
│   ├── types.ts                 # TypeScript Interfaces & Types
│   ├── components/
│   │   ├── Navbar.tsx           # Liquid Glass Fixed Navigation Bar
│   │   ├── Hero.tsx             # Raw Video Hero & Character Animation Headline
│   │   ├── ChatDrawer.tsx       # Advisory Suite Drawer & Live Chat Terminal
│   │   ├── Footer.tsx           # Institutional Footer & Global Hub Addresses
│   │   ├── ui/                  # Reusable UI Primitives
│   │   │   ├── AnimatedHeading.tsx  # Character-level Split Animated Heading
│   │   │   ├── FadeIn.tsx           # IntersectionObserver Slide-Fade Wrapper
│   │   │   ├── GlassButton.tsx      # Liquid Glass & Solid Action Buttons
│   │   │   ├── GlassCard.tsx        # Reusable Liquid Glass Card Container
│   │   │   ├── PageTransition.tsx   # Smooth Mount Page Transition
│   │   │   ├── SectionContainer.tsx # Standardized Spacing & Boundary Wrapper
│   │   │   └── VideoBackground.tsx  # Raw Autoplay Loop Background Video
│   │   └── sections/            # Institutional Page Sections
│   │       ├── AboutSection.tsx
│   │       ├── VisionSection.tsx
│   │       ├── InvestmentPhilosophySection.tsx
│   │       ├── PortfolioSection.tsx
│   │       ├── FeaturedVenturesSection.tsx
│   │       ├── ServicesSection.tsx
│   │       ├── ProcessSection.tsx
│   │       ├── TeamSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       ├── InsightsSection.tsx
│   │       ├── FAQSection.tsx
│   │       └── CTASection.tsx
│   ├── data/
│   │   └── mockData.ts          # Institutional Portfolio, Team & Research Dataset
│   └── hooks/
│       └── useIntersectionObserver.ts # Native IntersectionObserver Hook
├── tsconfig.json
└── vite.config.ts
```

---

## ⚙️ Customization

1. **Portfolio & Team Updates**: Edit `src/data/mockData.ts` to add or modify ventures, team members, insight papers, or office locations.
2. **Liquid Glass Adjustments**: Tweak `.liquid-glass` backdrop blur or gradient stroke colors in `src/index.css`.
3. **Hero Video**: Update `src/components/Hero.tsx` video URL if a custom hero video stream is preferred.

---

## 📦 Deployment

The project builds standard static files in `dist/`. Deploy directly to any static hosting service (Cloud Run, Vercel, Netlify, AWS S3 / CloudFront, or Cloudflare Pages):

```bash
npm run build
```

---

*© 2026 VEX Capital AG. All rights reserved.*
