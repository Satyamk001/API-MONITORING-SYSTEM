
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
