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

currently in login page by default user login details are filled. i dont want that.
on live demo click redirect to login page with user details filled.
on login click redirect to login page with no prefilled data.

we will be heading towards integrating backend api for authentication.
so on real user login , the pages should not show dummy data but real data from the backend for that user. this includes all the pages except for landing page which has static data.
so we need a scalable and maintainable code structure.

make a dettailed implementation plan.
