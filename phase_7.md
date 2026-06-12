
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
