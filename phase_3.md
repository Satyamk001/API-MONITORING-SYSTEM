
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
