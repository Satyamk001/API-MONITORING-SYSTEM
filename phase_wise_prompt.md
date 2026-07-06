# APIScope — Phase-Wise AI Prompts (OWLPI-Inspired Design)

## React + TypeScript + Vite + Tailwind CSS + Framer Motion

> **Design Reference:** Warm off-white background, heavy condensed uppercase
> typography, orange accent, blue cursor dot, thin-border flat cards,
> technical monospace labels, split-panel layouts. Light theme throughout.
>
> **How to use:** Run each prompt sequentially in the same conversation thread.
> Paste the Phase 0 context block at the top of every new prompt.
> Never combine phases — each must fit within the model's output window.

---

## PHASE 0 — CONTEXT BLOCK
>
> Paste this verbatim at the top of every subsequent prompt.

```
PROJECT: APIScope — API Monitoring & Event Intelligence Platform
STACK: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion
PHASE: 1 (Public Marketing Website)
DESIGN LANGUAGE: Light, editorial, infrastructure-technical. Reference: OWLPI.

DESIGN TOKENS:
  Background:       #f0ede8   (warm cream, NOT white)
  Surface:          #ffffff
  Surface Alt:      #f7f4f0   (slightly off-white for inset panels)
  Border:           #e2ddd8   (warm light gray)
  Border Strong:    #c8c4be
  Accent Orange:    #e84a2d   (primary accent — buttons, labels, dots, active states)
  Accent Blue:      #007AFF   (cursor dot ONLY)
  Text Primary:     #1a1a1a   (near-black)
  Text Secondary:   #6b6b60   (warm medium gray — alternate headline lines)
  Text Muted:       #9a9896   (captions, sublabels, monospace tags)
  Dark Panel:       #141414   (code blocks / terminal panels)
  Dark Panel Text:  #e0e0d8
  Font Display:     'Barlow Condensed', sans-serif (weight 800, uppercase)
  Font Body:        'Inter', sans-serif
  Font Mono:        'JetBrains Mono', monospace (technical labels, code)

SECTION LABEL PATTERN (used on EVERY section):
  <div class="section-label">
    <span class="orange-rule" />   ← 24px wide, 2px tall, bg-accent
    <span class="mono-text">01 // SECTION NAME</span>
  </div>
  Style: flex items-center gap-3, text-xs font-mono uppercase tracking-widest
         text-accent, mb-6

FOLDER STRUCTURE:
  src/
  ├── app/
  ├── pages/          → LandingPage.tsx
  ├── components/
  │   ├── layout/     → Navbar, Footer
  │   ├── marketing/  → Section-specific components
  │   ├── shared/     → Button, Card, Badge, SectionLabel, CodePanel
  │   ├── animations/ → CursorDot, RevealWrapper
  │   └── diagrams/   → HeroDiagram, LifecyclePanels, IntegrationLayout
  ├── hooks/
  ├── constants/
  ├── types/
  └── utils/

FUTURE ROUTES: /dashboard, /events, /analytics, /billing, /docs

CURSOR BEHAVIOR: A solid blue circle (#007AFF), 10px diameter,
  follows cursor with slight lag. NOT a glow. NOT a ring.
  Framer Motion spring: stiffness 500, damping 28.
  Disappears at page edges. Always on top (z-index 9999).
```

---

## PHASE 1 — Project Scaffold & Design System

```
[PASTE PHASE 0 CONTEXT BLOCK HERE]

--- TASK: PHASE 1 — Project Scaffold & Design System ---

Generate the project foundation. No page content yet.
Output only what is listed below.

──────────────────────────────────────────
1. CONFIG FILES
──────────────────────────────────────────

vite.config.ts
  - React plugin
  - Path alias @ → src/

tsconfig.json
  - strict: true
  - paths matching vite aliases

tailwind.config.ts
  - Extend colors with ALL tokens from context block
    as: background, surface, 'surface-alt', border,
    'border-strong', accent, 'accent-blue',
    'text-primary', 'text-secondary', 'text-muted',
    'dark-panel', 'dark-panel-text'
  - fontFamily:
      display: ['Barlow Condensed', 'sans-serif']
      sans:    ['Inter', 'sans-serif']
      mono:    ['JetBrains Mono', 'monospace']
  - Custom boxShadow:
      'card-hover': '0 4px 24px rgba(0,0,0,0.08)'
      'panel':      'inset 0 0 0 1px rgba(0,0,0,0.06)'
  - No custom blur utilities needed (no glassmorphism)

index.css
  - Import Barlow Condensed (weights 700, 800) from Google Fonts
  - Import Inter (weights 400, 500, 600) from Google Fonts
  - Import JetBrains Mono (weight 400) from Google Fonts
  - CSS custom prop: --cursor-x: 0px; --cursor-y: 0px;
  - Base body: background-color: #f0ede8; color: #1a1a1a;
  - ::selection: background #e84a2d20; color: #1a1a1a
  - Scrollbar: thin, track #f0ede8, thumb #c8c4be

──────────────────────────────────────────
2. PRIMITIVE COMPONENTS (src/components/shared/)
──────────────────────────────────────────

Button.tsx
  Props: variant ('primary' | 'outline' | 'ghost'),
         size ('sm' | 'md' | 'lg'),
         children, onClick, className, disabled, icon?
  Styles:
    All buttons: uppercase, font-mono, text-xs tracking-widest,
                 NO border-radius (sharp corners: rounded-none)
    primary: bg-accent text-white, hover: bg-[#c73d25]
             px-6 py-3
    outline: border border-text-primary text-text-primary
             hover: bg-text-primary hover:text-background
             px-6 py-3
    ghost:   text-text-muted hover:text-text-primary, no border
  - Framer Motion: whileTap scale 0.97
  - No whileHover scale — flat design, color change only

Card.tsx
  Props: children, className, hover (boolean)
  Style: bg-surface border border-border, NO border-radius
  If hover: transition-shadow, hover:shadow-card-hover
            hover:border-border-strong
  - Completely flat. No blur. No glow.

Badge.tsx
  Props: children, variant ('orange' | 'outline' | 'dark' | 'green')
  Style: inline-flex items-center, font-mono text-xs uppercase
         tracking-wider, px-2.5 py-1, NO border-radius
  Variants:
    orange:  bg-accent text-white
    outline: border border-border text-text-muted
    dark:    bg-dark-panel text-dark-panel-text
    green:   border border-green-600 text-green-600

SectionLabel.tsx
  Props: number (string e.g. "01"), text (string)
  Renders the standard section label pattern from context block:
  [orange rule] [number // text] in font-mono text-accent
  Always uppercase, letter-spaced, text-xs

Section.tsx
  Props: children, className, id
  Style: w-full py-24 px-8 lg:px-16 xl:px-24
  Max-width container inside: max-w-screen-xl mx-auto

Divider.tsx
  A simple 1px horizontal line: border-t border-border
  Used between sections and inside panels

──────────────────────────────────────────
3. ANIMATION COMPONENTS (src/components/animations/)
──────────────────────────────────────────

CursorDot.tsx
  - Fixed, pointer-events-none, z-9999
  - Solid circle: width 10px, height 10px,
    border-radius 50%, background-color #007AFF
  - Uses Framer Motion useMotionValue for x, y
  - useEffect: mousemove listener updates motion values
  - Framer Motion spring: stiffness 500, damping 28
  - Hides when mouse leaves the window (opacity 0)
  - DO NOT apply any glow or shadow

RevealWrapper.tsx
  Props: children, delay (number, default 0),
         direction ('up' | 'left', default 'up')
  - Framer Motion + useInView (threshold 0.1, once: true)
  - initial: { opacity: 0, y: direction==='up' ? 20 : 0,
                           x: direction==='left' ? -20 : 0 }
  - animate: { opacity: 1, y: 0, x: 0 }
  - transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94],
                  delay }

──────────────────────────────────────────
4. TYPES (src/types/index.ts)
──────────────────────────────────────────

export interface NavItem { label: string; href: string }

export interface FeatureCard {
  icon: string           // SVG icon name key
  title: string
  description: string
  tags: string[]         // e.g. ["LIVE DATA", "STATS"]
}

export interface PricingTier {
  name: string
  price: string | number
  period?: string
  description: string
  features: { text: string; included: boolean }[]
  cta: string
  highlighted?: boolean
}

export interface LifecycleStep {
  id: string
  role: string           // e.g. "PRODUCER", "MESSAGE_BROKER"
  title: string          // e.g. "EVENT GENERATION"
  description: string
  panelLabel: string     // e.g. "EXPRESS_PRODUCER // API_HIT"
  statusLabels: {        // bottom bar of panel
    left: string; center: string; right: string
  }
  diagramType: 'producer' | 'broker' | 'consumer' | 'database'
}

export interface IntegrationTab {
  id: string
  label: string          // e.g. "NODE.JS / EXPRESS"
  sublabel: string       // e.g. "High-speed middleware pattern"
  howItWorks: string
  code: string
  language: string
}

──────────────────────────────────────────
5. CONSTANTS (src/constants/)
──────────────────────────────────────────

navigation.ts
  - NAV_ITEMS: NavItem[] →
    Features, How It Works, Pricing, Contact
  - FOOTER_LINKS: { Product: NavItem[], Docs: NavItem[],
                    Company: NavItem[], Legal: NavItem[] }

features.ts
  - FEATURES: FeatureCard[] with 6 items.
    Include tags (2 per card). Real product copy.
    Icons: "activity", "layers", "database",
           "shield", "bar-chart-2", "code-2"
    Tags examples:
      - Live Traffic Tracking  → ["LIVE DATA", "STATS"]
      - Queue Processing       → ["RABBITMQ", "ASYNC"]
      - Multi-DB Storage       → ["MONGO", "POSTGRES"]
      - JWT Auth & API Keys    → ["KEYS", "SECURITY"]
      - Analytics Engine       → ["METRICS", "AGGREGATION"]
      - SDK Integration        → ["NODE.JS", "ANY LANG"]

pricing.ts
  - PRICING_TIERS: PricingTier[] with 3 items.
    Hobby (Free), Pro ($29/mo, highlighted), Enterprise (Custom)
    6 features each, mix of included/excluded

lifecycle.ts
  - LIFECYCLE_STEPS: LifecycleStep[] with 4 items:
    1. role: PRODUCER      title: EVENT GENERATION
    2. role: MESSAGE_BROKER title: RELIABLE BROKERAGE
    3. role: CONSUMER      title: DISTRIBUTED WORKER
    4. role: DATABASE_LAYER title: PARALLEL PERSISTENCE

integrations.ts
  - INTEGRATION_TABS: IntegrationTab[] with 4 items:
    Universal REST, Node.js / Express,
    Python / Flask / Fast, Payload Schema
  - Include realistic code snippets per tab
  - howItWorks: 2-sentence explanation per tab

──────────────────────────────────────────
6. APP ENTRY
──────────────────────────────────────────

main.tsx, App.tsx (React Router v6 with lazy routes),
ComingSoonPage.tsx (minimal placeholder)

Output all files completely. No TODOs. No placeholder comments.
```

---

## PHASE 2 — Navbar + Hero Section + Hero Diagram

```
[PASTE PHASE 0 CONTEXT BLOCK HERE]

--- TASK: PHASE 2 — Navbar, Hero Section, Hero Diagram ---

──────────────────────────────────────────
FILE 1: src/components/layout/Navbar.tsx
──────────────────────────────────────────

LAYOUT: fixed top, full-width, z-50
  - Height: 56px
  - Background: bg-background (not transparent — solid from start)
  - Bottom border: 1px border-border
  - Inner: max-w-screen-xl mx-auto px-8 h-full
    flex items-center justify-between

LEFT: Logo
  - "APISCOPE." in font-display font-bold text-xl text-text-primary
  - The dot at the end: colored accent orange
  - No icon/logo mark needed

CENTER: Nav links (desktop)
  - NAV_ITEMS mapped as <a> tags
  - font-mono text-xs uppercase tracking-widest text-text-muted
  - hover: text-text-primary, transition 150ms
  - gap-8 between links
  - NO active underline on desktop nav

RIGHT:
  - "LOGIN" → Button variant="ghost" size="sm"
  - "REQUEST ACCESS" → Button variant="primary" size="sm"
  - gap-3

MOBILE: Below md breakpoint
  - Hide center nav and right buttons
  - Show hamburger icon (3 lines, 18px)
  - Mobile menu: full-width panel sliding down from navbar,
    bg-surface border-b border-border
    Lists NAV_ITEMS + both CTAs stacked vertically
    Framer Motion height animation: 0 → auto

SCROLL BEHAVIOR: None — navbar is always the same style.
No transparency-on-scroll for this design.

──────────────────────────────────────────
FILE 2: src/components/diagrams/HeroDiagram.tsx
──────────────────────────────────────────

Exact reproduction of the OWLPI hero diagram aesthetic.

CONTAINER:
  - bg-surface border border-border, NO border-radius (sharp)
  - Aspect ratio roughly 4:3, max-width 480px
  - Internal padding: 24px
  - Subtle dot-grid background inside:
      SVG pattern fill, dot every 20px, dot color #00000008, r=1

LAYOUT: 4 corner nodes + 1 central node
  Positions (relative % within the card):
    TOP-LEFT:    x=20%, y=20% → "RECEIVE"    icon: zap
    TOP-RIGHT:   x=80%, y=20% → "PROCESS"    icon: cpu
    BOTTOM-LEFT: x=20%, y=80% → "SECURE"     icon: shield
    BOTTOM-RIGHT:x=80%, y=80% → "STORAGE"    icon: database
    CENTER:      x=50%, y=50% → (no label)   glowing dot

CENTER NODE:
  - Filled circle: 28px diameter, bg-accent (#e84a2d)
  - Outer rings: 2 concentric animated rings
      Ring 1: stroke accent, opacity 0.4, r=22
              Framer Motion scale 1→1.5, opacity 0.4→0, 2.5s repeat
      Ring 2: stroke accent, opacity 0.2, r=22
              Same animation, delay 0.8s

CORNER NODES:
  - Square: 40×40px, border border-border, bg-surface-alt
  - Icon: 18×18 inline SVG, color text-text-muted, centered
  - Label: font-mono text-[9px] uppercase tracking-widest
           text-text-muted, below the square, centered

CONNECTING LINES (from each corner to center):
  - SVG <line> elements connecting corner nodes to center
  - stroke: #e84a2d, strokeWidth: 1, stroke-dasharray: "3 4"
  - Framer Motion: strokeDashoffset animates from 100→0 on mount
    duration 1.2s, staggered by 0.15s per line

ANIMATED PACKETS:
  - 1 dot per line, travelling corner→center
  - circle r=3, fill accent orange
  - animateMotion, duration 1.8s, repeatCount indefinite
  - Stagger begin times: "0s", "0.45s", "0.9s", "1.35s"

HORIZONTAL ACCENT LINE (from left edge to center):
  - A brighter, solid orange line (not dashed)
  - stroke: #e84a2d, strokeWidth: 1.5
  - Enters from the left edge of the card to the center dot
  - Represents the primary ingest path

TOP-RIGHT CORNER LABEL (inside the card, top-right):
  - font-mono text-[9px] text-text-muted tracking-widest
  - "API_MONITORING_SYSTEM"

──────────────────────────────────────────
FILE 3: src/components/marketing/HeroSection.tsx
──────────────────────────────────────────

LAYOUT: Two-column split, min-height: 100vh
  Left column: ~52% width, flex col, justify-center
  Right column: ~48% width, flex items-center justify-end
  Outer padding: px-8 lg:px-16 xl:px-24
  No max-width container on hero — extends full bleed

LEFT COLUMN CONTENT (top to bottom):

  1. SectionLabel: number="01" text="API MONITORING"
     RevealWrapper delay 0

  2. HEADLINE block:
     Three lines, font-display font-extrabold uppercase
     Line sizes: text-7xl lg:text-8xl xl:text-9xl, leading-none
     
     Line 1: "MONITOR"             → color: text-text-primary
     Line 2: "EVERY API"           → color: text-text-secondary
     Line 3: "CALL."               → color: text-text-primary
     
     The period at the end of "CALL.": color accent orange
     
     RevealWrapper: each line independent, delays 0.05, 0.1, 0.15
     Lines animate up individually (stagger feel)

  3. SUBHEADLINE:
     "Track, process, analyze, and understand every API request
      across your infrastructure with complete visibility."
     font-sans text-sm leading-relaxed text-text-muted
     max-width: 340px
     RevealWrapper delay 0.2

  4. BUTTONS row (gap-3, mt-8):
     - Button variant="primary" → "REQUEST ACCESS"
     - Button variant="outline" → "▶ LIVE DEMO"
     RevealWrapper delay 0.25

RIGHT COLUMN CONTENT:
  - HeroDiagram component
  - RevealWrapper delay 0.3, direction="left"
  - On mobile: hide (hidden md:flex) — diagram not shown mobile

BACKGROUND:
  - No grid, no glow — pure bg-background cream color
  - The warmth of the background IS the visual texture

Output all three files. Full code, no TODOs.
```

---

## PHASE 3 — Features Section

```
[PASTE PHASE 0 CONTEXT BLOCK HERE]

--- TASK: PHASE 3 — Features Section ---

──────────────────────────────────────────
FILE 1: src/components/marketing/FeaturesSection.tsx
──────────────────────────────────────────

SECTION STRUCTURE:
  - bg-background (same as page — no contrast break)
  - border-t border-border (top separator from hero)
  - Section component wrapping (py-24)

SECTION HEADER (left-aligned, NOT centered):
  1. SectionLabel number="02" text="CORE FEATURES"
  2. Headline block (font-display, extrabold, uppercase):
     Line 1: "EVERYTHING"     → text-text-primary
     Line 2: "YOU NEED"       → text-text-primary
     Line 3: "TO MANAGE"      → text-text-secondary
     Line 4: "YOUR APIS."     → text-text-secondary
     Period: accent orange
     Size: text-5xl lg:text-6xl xl:text-7xl, leading-none
  - Header max-width: 420px
  - mb-16 below header before grid

FEATURE GRID:
  - 3-column grid (1 col mobile, 2 col md, 3 col lg)
  - border-t border-l border-border on the grid container
  - Each card: border-b border-r border-border (creates table grid)
  - NO gap — cards are flush with shared borders

FeatureCard component (define inline or in shared/):
  Props: feature: FeatureCard, index: number

  CARD LAYOUT: relative, p-8, min-height 240px, overflow-hidden
  
  TOP ROW:
    Left: Icon container: 36×36, border border-border,
          bg-surface-alt, flex items-center justify-center
          Icon: 16×16 inline SVG, stroke text-text-muted
    Right: ↗ arrow icon (14×14), text-text-muted,
           absolute top-6 right-6
  
  GHOST ICON (watermark):
    - Same SVG icon as the small one but 120×120px
    - Positioned: absolute right-6 bottom-12
    - Color: text-border (very faint, same as border color)
    - opacity-40, pointer-events-none
    - The icon DOES NOT animate
  
  TITLE:
    - font-display font-extrabold uppercase text-xl
    - text-text-primary, mt-6
  
  DESCRIPTION:
    - font-sans text-sm text-text-muted leading-relaxed, mt-2
    - max-width 280px
  
  TAGS ROW:
    - Absolute bottom-6 left-8
    - flex gap-2
    - Each tag: Badge variant="outline"
    - font-mono text-[10px] uppercase

  HOVER BEHAVIOR:
    - bg transitions to surface-alt
    - Ghost icon opacity increases to 0.6
    - Arrow icon color changes to accent
    - All transitions: 200ms ease

  RevealWrapper: delay = index * 0.06

INLINE SVG ICONS (provide these exactly):
  Define an ICONS map object from string key to JSX.
  Implement these with proper SVG paths (stroke-based, 
  strokeWidth 1.5, no fill):
    activity:    Heartbeat/pulse line
    layers:      Three stacked rectangles
    database:    Cylinder (3 ellipses + rect)
    shield:      Shield outline
    bar-chart-2: 3 vertical bars
    code-2:      </ > code brackets

Output the complete FeaturesSection.tsx with
all sub-components inline. No TODOs.
```

---

## PHASE 4 — Data Lifecycle Section (Accordion + Panel)

```
[PASTE PHASE 0 CONTEXT BLOCK HERE]

--- TASK: PHASE 4 — Data Lifecycle Section ---

This section has the most complex layout. Study it carefully.

REFERENCE PATTERN:
  Left side (40%): Large headline + clickable accordion list
  Right side (60%): A technical diagram panel that CHANGES 
                    based on which accordion item is selected

──────────────────────────────────────────
FILE 1: src/components/marketing/LifecycleSection.tsx
──────────────────────────────────────────

STATE: activeStep (string, default first step id)
Import LIFECYCLE_STEPS from constants.

SECTION OUTER:
  - border-t border-border
  - Two-column layout: 40/60 split, min-height 600px
  - Left: px-8 lg:px-16 xl:px-24 py-24
  - Right: no horizontal padding — panel goes edge to edge 
           (border-l border-border)

LEFT COLUMN:

  1. SectionLabel number="03" text="DATA LIFECYCLE"

  2. Headline (font-display extrabold uppercase):
     Line 1: "REAL-TIME"       → text-text-primary
     Line 2: "EVENT"           → text-text-secondary
     Line 3: "ARCHITECTURE."   → text-text-secondary
     Size: text-5xl lg:text-6xl, leading-none, mb-12

  3. ACCORDION LIST:
     Map over LIFECYCLE_STEPS.
     Each item: clickable row (onClick → setActiveStep(step.id))

     INACTIVE item:
       - border-t border-border, py-5, cursor-pointer
       - Flex: left label group + right chevron icon
       - Left group:
           Role label: font-mono text-[10px] text-text-muted 
                       uppercase tracking-widest, display block
           Title: font-display font-bold uppercase text-xl
                  text-text-primary
       - Right: ">" chevron, 14px, text-text-muted
       - hover: title color → accent orange

     ACTIVE item:
       - bg-accent text-white (entire row bg changes)
       - border: none (remove default border)
       - py-5 px-4 (add horizontal padding for contrast)
       - Role label: text-white/70
       - Title: text-white, font-display font-bold uppercase text-xl
       - Right: "↓" chevron, text-white
       - Framer Motion: layoutId for smooth background transition
         (use AnimatePresence with layout on the bg element)

     NO expand/collapse — clicking just changes the right panel.
     The list items do NOT expand.

RIGHT COLUMN (Technical Panel):

  PANEL CONTAINER:
    - bg-surface-alt (slightly off-white)
    - Full height of the section
    - Relative positioning

  PANEL TOP BAR:
    - border-b border-border, px-8 py-4
    - Flex justify-between items-center
    - Left: "STEP_0{n} // {ROLE}" 
      font-mono text-xs uppercase tracking-widest text-accent
    - Right: "PIPELINE_STATUS: OPERATIONAL" 
      font-mono text-xs text-green-600 (or green accent)

  PANEL CONTENT AREA (changes per step):
    - px-8 pt-8 pb-4
    - Animate between steps using Framer Motion AnimatePresence
      key={activeStep}, initial opacity 0, animate opacity 1,
      exit opacity 0, duration 0.25

    TITLE BLOCK:
      - Step icon: 32×32, bg-accent, flex center,
        inline SVG icon white, NOT rounded (sharp square)
        + step title font-display font-bold uppercase text-2xl

    DESCRIPTION: text-sm text-text-secondary leading-relaxed, 
                 max-width 480px, mt-4

    DIAGRAM SUB-PANEL:
      - bg-surface border border-dashed border-border-strong
      - rounded-none (sharp), p-8, mt-6, min-height 160px
      - Label top-left: font-mono text-[9px] text-text-muted
        uppercase → panelLabel from LIFECYCLE_STEPS data
      - Shows a different mini-SVG diagram per step:

      STEP 1 (PRODUCER): 
        SVG showing: [Person icon] → [orange dot] → [Hexagon icon]
        Connecting line with animated orange dot travelling along it
        
      STEP 2 (MESSAGE_BROKER):
        SVG showing: [Hexagon] → [Queue boxes stacked] → [Consumer]
        Multiple dots entering the queue boxes
        
      STEP 3 (CONSUMER):
        SVG showing: [Queue] → [Worker node] ↓ → [DB icons]
        Branching paths suggesting parallel write
        
      STEP 4 (DATABASE):
        SVG showing: [MongoDB cylinder] and [PostgreSQL cylinder]
        side by side, both receiving animated writes simultaneously

  PANEL BOTTOM BAR:
    - border-t border-border, px-8 py-3
    - Flex justify-between
    - 3 items in font-mono text-[10px] uppercase text-text-muted:
      left: step's statusLabels.left
      center: step's statusLabels.center
      right: step's statusLabels.right (text-accent)

Output the complete LifecycleSection.tsx.
All diagram SVGs defined inline in the same file.
No TODOs. No placeholder diagrams.
```

---

## PHASE 5 — Integrations Section (Sidebar + Split Panel)

```
[PASTE PHASE 0 CONTEXT BLOCK HERE]

--- TASK: PHASE 5 — Integrations Section ---

REFERENCE PATTERN (exactly as the screenshot):
  Full-width bordered container with 3 columns inside:
    COL 1 (left sidebar ~22%): Protocol stack tabs
    COL 2 (center ~35%):       "How It Works" + ingestion rule box
    COL 3 (right ~43%):        Dark terminal code panel

──────────────────────────────────────────
FILE 1: src/components/marketing/IntegrationsSection.tsx
──────────────────────────────────────────

STATE: activeTab (string, default first tab id)
Import INTEGRATION_TABS from constants.

SECTION OUTER:
  - border-t border-border, py-24
  - px-8 lg:px-16 xl:px-24

HEADER (above the main panel):
  1. SectionLabel number="04" text="UNIVERSAL INGESTION PROTOCOL V1.2"
  2. Headline: "AGNOSTIC INTEGRATION."
     - font-display extrabold uppercase
     - text-6xl lg:text-8xl, leading-none
     - "AGNOSTIC": text-text-primary
     - " INTEGRATION.": text-text-secondary
     - Period: accent orange
  3. Subtext (left-bordered accent line):
     - border-l-2 border-accent pl-4, mt-6, max-w-sm
     - text-sm text-text-muted
     - "APIScope is language-independent. Whether your system is
       built in Node, Go, Python, or Rust, our protocol speaks
       the universal language of HTTP."
  - mb-12 below header

MAIN PANEL:
  Container: border border-border, NO border-radius
  Flex row (stack to column on mobile)

  ── LEFT SIDEBAR ──
  - width: 22%, border-r border-border
  - Sidebar header: px-6 py-4, border-b border-border
    "PROTOCOL STACKS" in font-mono text-[10px] uppercase 
    tracking-widest text-text-muted

  - Tab list: map over INTEGRATION_TABS
    Each tab: clickable, px-6 py-5, border-b border-border
    
    INACTIVE tab:
      - label: font-sans font-medium text-sm text-text-primary
      - sublabel: font-mono text-[10px] text-text-muted, mt-0.5
      - hover: bg-surface-alt
    
    ACTIVE tab:
      - border-l-2 border-accent (left accent line)
      - bg-surface (white — slightly elevated from sidebar bg)
      - label: text-accent font-medium
      - sublabel: text-text-muted
      - NO background change beyond border-l

  ── CENTER PANEL ──
  - width: 35%, border-r border-border
  - Inner padding: px-8 py-8

  TOP BAR:
    - Flex justify-between items-center mb-6
    - Left: Flex gap-2 items-center
        Small square icon (8px, bg-accent) +
        "PROTOCOL: UNIVERSAL_REST_V1.JSON"
        font-mono text-xs text-text-primary uppercase
    - Right: "● LANGUAGE AGNOSTIC"
        font-mono text-[10px] text-accent uppercase
        The ● dot: color accent

  "HOW IT WORKS" block:
    - Label: "HOW IT WORKS" font-mono text-[10px] 
      text-text-muted uppercase tracking-wide, mb-3
    - Body: text-sm text-text-secondary leading-relaxed
    - Content: activeTab's howItWorks text
    - Framer Motion: AnimatePresence key=activeTab,
      opacity 0→1, translateY 4→0, duration 0.2

  INGESTION RULE box:
    - border border-dashed border-border, p-5, mt-6
    - "THE INGESTION RULE" font-mono text-[10px] 
      text-text-muted uppercase, mb-3
    - Rule text in italic: font-sans text-sm text-text-primary
      e.g. "If it speaks HTTP, it speaks APIScope."
    - Below: two items in a small grid (2 cols):
        METHOD: POST (label + value in mono)
        PAYLOAD: JSON
      Both: font-mono text-[10px], label text-muted, 
            value text-accent uppercase

  WORKS WITH bar (bottom):
    - mt-auto, border-t border-border, pt-5, mt-6
    - bg-dark-panel (dark), px-5 py-3
    - "▶ WORKS WITH: GO, RUST, RUBY, PHP, JAVA & MORE."
    - font-mono text-[10px] text-dark-panel-text uppercase

  ── RIGHT CODE PANEL ──
  - width: 43%
  - bg-dark-panel (dark #141414)
  - overflow hidden

  CODE AREA:
    - padding: p-6
    - font-mono text-sm
    - Framer Motion: AnimatePresence key=activeTab
      Code fades out/in on tab change (opacity, duration 0.2)
    - Syntax highlighting with inline <span>:
        URL strings: #82aaff (blue)
        Keys/props:  #c792ea (purple)
        String vals: #c3e88d (green)
        Numbers:     #f78c6c (orange)
        Comments:    #546e7a (gray, italic)
        Default:     #e0e0d8 (off-white)
    - Display code from activeTab's code field
    - Render as pre > code, preserving whitespace

  FOOTER BAR (bottom of right panel):
    - border-t border-[#2a2a2a], px-6 py-3
    - Flex justify-between items-center
    - Left items (flex gap-4):
        "🔒 SECURE INGESTION"   font-mono text-[10px] text-[#666]
        "◈ ANY ARCHITECTURE"    font-mono text-[10px] text-[#666]
    - Right:
        "VIEW FULL API SPEC ↗"  font-mono text-[10px] text-accent
        cursor-pointer, hover: brightness-125

STAT COUNTERS (below main panel, mt-12):
  3 items in a row, separated by vertical dividers
  1. "< 2MS"    → "Middleware overhead"
  2. "99.9%"    → "Ingest uptime SLA"
  3. "10M+"     → "Events processed daily"
  
  Stat: font-display font-extrabold text-5xl text-text-primary uppercase
  Label: font-mono text-xs text-text-muted uppercase tracking-widest, mt-1
  
  AnimatedCounter: useInView trigger, requestAnimationFrame,
  0→target over 1.6s, easeOut cubic

Output the complete IntegrationsSection.tsx. No TODOs.
```

---

## PHASE 6 — Pricing Section

```
[PASTE PHASE 0 CONTEXT BLOCK HERE]

--- TASK: PHASE 6 — Pricing Section ---

──────────────────────────────────────────
FILE 1: src/components/marketing/PricingSection.tsx
──────────────────────────────────────────

SECTION OUTER:
  - border-t border-border, py-24
  - px-8 lg:px-16 xl:px-24

HEADER:
  1. SectionLabel number="05" text="PRICING"
  2. Headline: "SIMPLE PRICING."
     font-display extrabold uppercase text-6xl lg:text-7xl
     "SIMPLE": text-text-primary
     " PRICING.": text-text-secondary
     Period: accent orange
  3. Subtext: text-sm text-text-muted mt-4
     "Start free. Upgrade as your infrastructure grows."

BILLING TOGGLE (mt-8):
  - Two buttons side by side, no gap, sharp corners
  - "MONTHLY" and "ANNUAL" as Button-style toggles
  - Active: bg-text-primary text-background
  - Inactive: bg-surface border border-border text-text-muted
  - When annual active: show Badge variant="orange" ml-2 
    "+ SAVE 20%"
  - State: billing ('monthly' | 'annual')
  - Annual pricing: monthly × 0.8, rounded

PRICING GRID (mt-12):
  - 3 columns on md+, 1 column mobile
  - border-t border-l border-border on grid container
  - Each card: border-r border-b border-border (flush grid)
  - NO gap, NO border-radius on cards

PricingCard layout (per tier from PRICING_TIERS):

  TOP SECTION (p-8, border-b border-border):
    - Tier name: font-mono text-xs uppercase tracking-widest
                 text-text-muted, mb-4
    - Price: font-display font-extrabold uppercase
             text-6xl text-text-primary, leading-none
             If numeric: prepend "$", append small "/MO"
             If "Custom": text as-is
             Annual: show computed annual price
    - Description: text-sm text-text-muted, mt-3

  FEATURES LIST (p-8):
    - List of features from tier.features
    - Each row: flex items-start gap-3, py-2
      ✓ included: 
          Icon: "—" (dash) styled as accent orange, font-mono
          Text: text-sm text-text-primary
      ✗ excluded:
          Icon: "—" styled as text-border (invisible-ish)
          Text: text-sm text-text-muted line-through
    - border-b border-border between each row

  BOTTOM SECTION (p-8, mt-auto):
    - Button: full width
      If highlighted: variant="primary"
      Else: variant="outline"
    - Below button: text-xs text-text-muted text-center mt-3
      "No credit card required" or "Contact sales team"

  HIGHLIGHTED TIER (Pro):
    - "MOST POPULAR" Badge variant="orange"
      absolute top-6 right-6
    - Top section bg: bg-dark-panel, 
      tier name: text-white/50
      price: text-white
      description: text-white/60
    - Features: text-white (included), text-white/30 (excluded)
    - Bottom: border-t border-[#2a2a2a]
    - Overall: relative, elevated z-10
    - On desktop: add subtle box-shadow card-hover

  RevealWrapper: delay = index × 0.08, direction 'up'

Output the complete PricingSection.tsx. No TODOs.
```

---

## PHASE 7 — Footer + Final Assembly

```
[PASTE PHASE 0 CONTEXT BLOCK HERE]

--- TASK: PHASE 7 — Footer + Page Assembly ---

──────────────────────────────────────────
FILE 1: src/components/layout/Footer.tsx
──────────────────────────────────────────

LAYOUT:
  - bg-dark-panel (dark) — footer is the ONE dark section
  - border-t border-[#2a2a2a]
  - py-16 px-8 lg:px-16 xl:px-24

TOP ROW (flex justify-between, mb-12):
  Left:
    - Logo: "APISCOPE." font-display font-bold text-xl text-white
      Period: accent orange
    - Tagline below: text-sm text-[#888] mt-1
      "Full-stack API observability for engineering teams."
  
  Right:
    - "REQUEST ACCESS" → Button variant="primary" size="sm"

LINK COLUMNS (grid 4 columns md, 2 columns sm):
  - Import FOOTER_LINKS from constants
  - Column header: font-mono text-[10px] uppercase 
    tracking-widest text-[#666], mb-4
  - Links: text-sm text-[#888] hover:text-white, 
    transition 150ms, display block, mb-2

BOTTOM BAR (border-t border-[#2a2a2a], pt-8, mt-8):
  - flex justify-between items-center (wrap on mobile)
  - Left: font-mono text-[10px] text-[#555] uppercase
    "© 2024 APISCOPE, INC. ALL RIGHTS RESERVED."
  - Right: flex gap-6, same mono style
    "PRIVACY POLICY" "TERMS" "STATUS"

──────────────────────────────────────────
FILE 2: src/pages/LandingPage.tsx
──────────────────────────────────────────

Pure composition file:

import CursorDot from '@/components/animations/CursorDot'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/marketing/HeroSection'
import FeaturesSection from '@/components/marketing/FeaturesSection'
import LifecycleSection from '@/components/marketing/LifecycleSection'
import IntegrationsSection from '@/components/marketing/IntegrationsSection'
import PricingSection from '@/components/marketing/PricingSection'

export default function LandingPage() {
  return (
    <div className="bg-background min-h-screen overflow-x-hidden">
      <CursorDot />
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <LifecycleSection />
        <IntegrationsSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  )
}

Zero logic. Zero inline styles. Zero hardcoded copy.

──────────────────────────────────────────
FINAL POLISH CHECKLIST — Apply to all files
──────────────────────────────────────────

Typography:
  [ ] All display headings use font-display (Barlow Condensed) uppercase
  [ ] All labels/tags/badges use font-mono uppercase tracking-widest
  [ ] All body text uses font-sans
  [ ] NO gradients on text anywhere (this is a flat design)

Layout:
  [ ] NO border-radius on ANY card, button, or container 
      (use rounded-none explicitly if Tailwind defaults interfere)
  [ ] Borders are always 1px border-border (#e2ddd8)
  [ ] Full-bleed horizontal borders separate sections
  [ ] Grids share borders (no gaps creating doubled borders)

Interactions:
  [ ] CursorDot is a plain blue circle, NOT a glow
  [ ] Button hover = color/bg change ONLY, no scale/shadow
  [ ] Feature card hover = bg-surface-alt, NO translateY lift
  [ ] Accordion active state uses bg-accent with white text

Color usage:
  [ ] Accent orange used ONLY for:
        active states, CTAs, dots, section number labels,
        periods in headlines, left-border highlights
  [ ] Accent blue used ONLY for the cursor dot
  [ ] NO purple, NO teal, NO gradients anywhere

TypeScript:
  [ ] No `any` types
  [ ] All props interfaces explicitly typed
  [ ] Framer Motion variants use correct typings

Accessibility:
  [ ] SVG elements have aria-label
  [ ] Interactive elements have proper roles
  [ ] Color contrast passes WCAG AA for body text

Copy:
  [ ] No lorem ipsum anywhere
  [ ] All content references real APIScope capabilities
  [ ] Technical labels (PRODUCER, MESSAGE_BROKER) match 
      the architecture described in Phase 0

Output Footer.tsx, LandingPage.tsx, and confirm
checklist items are addressed in comments.
```

---

## PHASE 8 — README & Component Map

```
[PASTE PHASE 0 CONTEXT BLOCK HERE]

--- TASK: PHASE 8 — Documentation ---

──────────────────────────────────────────
FILE 1: README.md
──────────────────────────────────────────

Include:
  # APIScope Marketing Website
  ## Design Philosophy (explain OWLPI-inspired design: 
     warm bg, flat cards, sharp corners, orange accent,
     heavy condensed type, technical editorial aesthetic)
  ## Tech Stack (with versions)
  ## Folder Structure (full tree + one-line per file/folder)
  ## Getting Started (install, dev, build)
  ## Design System
     - Color token table
     - Typography scale (display vs body vs mono)
     - Component inventory with brief props summary
  ## Design Rules (the "never do" list from the checklist)
  ## Adding New Sections (pattern to follow)
  ## Phase Roadmap (Phase 1 done, Phases 2-8 planned)

──────────────────────────────────────────
FILE 2: COMPONENT_MAP.md
──────────────────────────────────────────

Markdown table:
  | Component | File Path | Key Props | Used In | Reusable For |
  
Cover every component built across all phases.

Output both files completely.
```

---

## QUICK REFERENCE

| Phase | Builds | Key Design Pattern |
|-------|--------|--------------------|
| 0 | Context block | Paste before every prompt |
| 1 | Scaffold, tokens, primitives, types, constants | Flat, sharp, Barlow Condensed |
| 2 | Navbar + Hero + Hero Diagram | 50/50 split, 4-corner SVG, blue cursor dot |
| 3 | Features grid | Ghost icon watermarks, flush border grid |
| 4 | Data Lifecycle | Accordion list + live-switching technical panel |
| 5 | Integrations | 3-col: sidebar tabs + how-it-works + dark code panel |
| 6 | Pricing | Flush-border grid, dark highlighted tier |
| 7 | Footer + Assembly | Dark footer, pure composition page |
| 8 | README + docs | Handoff documentation |

---

## DESIGN RULES (Never Break These)

```
✗ NO border-radius anywhere (rounded-none on everything)
✗ NO glassmorphism (no backdrop-blur, no bg-opacity cards)
✗ NO glow effects (no box-shadow glow, no text-shadow)
✗ NO gradient text
✗ NO purple or teal colors
✗ NO centered section headers (always left-aligned)
✗ NO card hover lift (translateY) — color change only
✗ The cursor dot is a SOLID BLUE CIRCLE, nothing else

✓ Accent orange = active states, CTAs, dots, labels only
✓ All buttons and cards have sharp corners (rounded-none)
✓ Section labels always follow the "NN // NAME" mono pattern
✓ Headlines alternate text-primary / text-secondary lines
✓ Periods at end of headlines are always accent orange
✓ Technical labels everywhere use font-mono + uppercase + tracking-widest
✓ Sections separated by full-width 1px border-t border-border
```
