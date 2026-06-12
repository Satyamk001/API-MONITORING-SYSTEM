## PHASE 1 — Project Scaffold & Design System

```
PROJECT: APIScope — API Monitoring & Event Intelligence Platform
STACK: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion
PHASE: 1 (Public Marketing Website)
DESIGN LANGUAGE: Light, editorial, infrastructure-technical. 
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
