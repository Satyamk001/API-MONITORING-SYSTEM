
## PHASE 8 — README & Component Map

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

--- TASK: PHASE 8 — Documentation ---

──────────────────────────────────────────
FILE 1: README.md
──────────────────────────────────────────

Include:

# APIScope Marketing Website

## Design Philosophy

     warm bg, flat cards, sharp corners, orange accent,
     heavy condensed type, technical editorial aesthetic

## Tech Stack (with versions)

## Folder Structure (full tree + one-line per file/folder)

## Getting Started (install, dev, build)

## Design System

     - Color token table
     - Typography scale (display vs body vs mono)
     - Component inventory with brief props summary

## Design Rules (the "never do" list from the checklist)

## Adding New Sections (pattern to follow)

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
