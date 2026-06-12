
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
