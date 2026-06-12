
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
