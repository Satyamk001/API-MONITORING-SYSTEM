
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
