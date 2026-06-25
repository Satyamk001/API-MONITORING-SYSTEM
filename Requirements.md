## React + TypeScript + Vite + Tailwind CSS + Framer Motion

> **Design Reference:** Warm off-white background, heavy condensed uppercase
> typography, orange accent, blue cursor dot, thin-border flat cards,
> technical monospace labels, split-panel layouts. Light theme throughout.

# Project Goal

This is the foundation of a larger SaaS application that will eventually include:

- Authentication
- Dashboard
- Event Monitoring
- API Analytics
- User Management

The codebase should therefore be structured as a scalable React application with reusable components, shared design tokens, and a consistent visual language that can be reused throughout future product phases.

premium marketing website that visually explains how APIScope captures, processes, stores, and analyzes API events.

The experience should feel like a live event-processing system.

Visitors should immediately understand:

Request
→ Ingestion
→ Queue
→ Processing
→ Storage
→ Analytics

The page itself should act as an interactive visualization of this architecture.

# Future-Proof Architecture

Design and code decisions must support future pages including:
Create reusable infrastructure that future pages can leverage.

## DESIGN RULES (Never Break These)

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

## New Requirements

after login at topbar

- window 1h , 24h , 7d are there but they are not funcitonal , notifiaction icon is there but not working

make them functional

for notifiction panel make ui such that a dialog appears from right side not from center or suggest new ui

see this for reference
D:\Satyam (CE00172125)\learn\api_monitoring\API-Monitoring-System\BACKEND_CODEBASE_MINDMAP.md
D:\Satyam (CE00172125)\learn\api_monitoring\API-Monitoring-System\AUTH_AUTHORIZATION_GUIDE.md

make a detailed implementation plan.
