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

1. The **"Onboard Organization"** button in the **"Add New"** section is currently not functioning and needs to be fixed.

2. The current **New Organization form UI** is not satisfactory and should be redesigned.

### Desired Behavior

- Instead of opening as a centered form/page, the **New Organization form should open inside a slide-in modal (drawer)**.
- The modal should have a height and width similar to the **Active Organizations table container**.
- The modal must be **anchored to the right edge of the browser window**, with its right border touching the viewport edge.
- It should not appear in the center of the screen.

### Animation Requirements

- **Opening animation:** Slide in from right to left.
- **Closing animation:** Slide out from left to right (back to the right edge).
- Ensure smooth, modern transitions with consistent animation timing.

### UX Requirements

- The drawer/modal should feel like a management panel rather than a popup dialog.
- Maintain responsiveness across screen sizes.
- also add validations for each field

make sure to follow multi-tendency while integrating apis and if already integerated then review those api

see this for reference
D:\Satyam (CE00172125)\learn\api_monitoring\API-Monitoring-System\BACKEND_CODEBASE_MINDMAP.md
D:\Satyam (CE00172125)\learn\api_monitoring\API-Monitoring-System\AUTH_AUTHORIZATION_GUIDE.md

make a detailed implementation plan.
