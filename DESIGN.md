---
name: APIScope
description: Real-time API observability and analytics platform with multi-tenant architecture
colors:
  signal-red: "#e84a2d"
  signal-red-deep: "#c73d25"
  warm-ground: "#f0ede8"
  clean-white: "#ffffff"
  soft-ground: "#f7f4f0"
  wire: "#e2ddd8"
  wire-strong: "#c8c4be"
  ink: "#1a1a1a"
  ink-secondary: "#6b6b60"
  ink-muted: "#9a9896"
  blackout: "#141414"
  blackout-text: "#e0e0d8"
  status-online: "#10b981"
  status-warning: "#f59e0b"
  status-info: "#007AFF"
  chart-success: "#ff6b4a"
  chart-error: "#e55353"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: "normal"
  headline:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "normal"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.clean-white}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.signal-red-deep}"
    textColor: "{colors.clean-white}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "12px 24px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.warm-ground}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
  card-default:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.ink}"
    padding: "24px"
  input-default:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.ink}"
    padding: "16px 16px 16px 40px"
  dark-panel:
    backgroundColor: "{colors.blackout}"
    textColor: "{colors.blackout-text}"
    padding: "12px 20px"
---

# Design System: APIScope

## 1. Overview: The Control Surface

**Creative North Star: "The Control Surface"**

APIScope's visual identity draws from the precision of engineering control surfaces — flight decks, mixing consoles, infrastructure dashboards where every indicator, label, and reading exists because someone's job depends on it. The design is systematically flat, sharp-cornered, and monospaced at the edges. It projects calm authority: the interface of a team that watches production infrastructure with the same focused composure as a flight controller watching a launch.

The system explicitly rejects the playful startup aesthetic — no bouncy animations, no mascot illustrations, no candy-colored palettes. Credibility is structural. It comes from the precision of the type hierarchy, the restraint of the color usage, and the consistency of the component vocabulary. The accent color is a signal, not decoration; it fires when something needs attention and stays quiet the rest of the time.

**Key Characteristics:**
- **Sharp geometry.** Zero border-radius everywhere. Corners are cut, not curved. This is a system identity, not a default.
- **Monospaced instrumentation.** Labels, metadata, and status indicators use JetBrains Mono at small sizes, uppercase, widest tracking. This is the voice of the system talking to engineers.
- **Dual-surface architecture.** Light grounds for content, dark panels for system-level context (chart headers, user cards, toolbars). The two surfaces are distinct material layers, never blended.
- **Signal-driven accent.** The red-orange accent marks primary actions and active states only. Its rarity is the point.

## 2. Colors: The Signal Palette

A restrained palette with one high-signal accent. The warm ground anchors the light surfaces; the blackout panels provide system-level contrast. Color is functional: every hue has a job.

### Primary

- **Signal Red** (#e84a2d): The single accent color. Used exclusively for primary CTAs, active navigation indicators, and status signals that demand attention. Appears on less than 10% of any given screen.
- **Signal Red Deep** (#c73d25): Hover and pressed state for Signal Red. Also used for destructive/error confirmations where the accent needs extra weight.

### Neutral

- **Warm Ground** (#f0ede8): The body background. A low-chroma warm neutral that reads as parchment without tipping into cream territory.
- **Clean White** (#ffffff): Content surfaces — cards, panels, form fields. The data layer sits on white.
- **Soft Ground** (#f7f4f0): Alternate surface for subtle differentiation — hover states, navigation backgrounds, segmented controls at rest.
- **Wire** (#e2ddd8): Default borders, dividers, grid lines. The structural skeleton of the layout.
- **Wire Strong** (#c8c4be): Emphasized borders for hover states and visual separation that needs more contrast.
- **Ink** (#1a1a1a): Primary text and heading color. Near-black for maximum readability without the harshness of pure black.
- **Ink Secondary** (#6b6b60): Secondary text — subtitles, supporting copy, less critical labels.
- **Ink Muted** (#9a9896): Tertiary text — timestamps, helper text, disabled labels. Used carefully; must maintain 4.5:1 contrast on white surfaces.
- **Blackout** (#141414): Dark panel backgrounds — chart headers, user cards, system status bars. The "control room" layer.
- **Blackout Text** (#e0e0d8): Text on dark panels. Warm off-white for comfortable reading against the blackout surface.

### Semantic

- **Status Online** (#10b981): Online/active indicators. Used only for real-time status dots.
- **Status Warning** (#f59e0b): Warning states in stat cards.
- **Status Info** (#007AFF): Informational highlights. Used sparingly.
- **Chart Success** (#ff6b4a): Bar chart fills for successful hits/throughput data.
- **Chart Error** (#e55353): Bar chart fills for error/exception data.

### Named Rules

**The Signal Scarcity Rule.** Signal Red appears on no more than 10% of any given screen. It marks one primary CTA, the active nav item, and critical status indicators. If everything is red, nothing is.

**The Two-Surface Rule.** Light surfaces (Warm Ground, Clean White) carry content. Dark surfaces (Blackout) carry system-level context — chart headers, user identity, status bars. The two materials never blend: no gradients between them, no translucency, no dark-to-light fades.

## 3. Typography

**Display Font:** Barlow Condensed (with sans-serif fallback)
**Body Font:** Inter (with sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (with monospace fallback)

**Character:** The pairing contrasts a condensed, industrial display face with a clean humanist body and a technical monospace for instrumentation. Barlow Condensed brings physical presence to headings — it reads like stenciled lettering on equipment casings. Inter handles body text with invisible competence. JetBrains Mono is the system voice: every status label, every metadata line, every technical readout.

### Hierarchy

- **Display** (800 weight, clamp(2.5rem, 6vw, 5rem), line-height 0.8): Hero headings and page-level titles. Always uppercase. Used on the landing page and login panel. Reserved for single-word or two-word impact lines.
- **Headline** (700 weight, 2.25rem, line-height 0.9): Dashboard section headings and stat card values. Uppercase, Barlow Condensed. Appears inside the app surface.
- **Title** (600 weight, 1.25rem, line-height 1.3): Component headings, drawer titles, card headers when display weight would be excessive.
- **Body** (400 weight, 0.875rem, line-height 1.625): Prose text, descriptions, helper copy. Inter at 14px. Max line length: 65ch for prose blocks.
- **Label** (400 weight, 0.625rem/10px, letter-spacing 0.1em, uppercase): The system voice. JetBrains Mono. Used for section markers, metadata lines, status indicators, nav items, filter labels, and chart annotations. Ranges from 8px to 12px depending on hierarchy.

### Named Rules

**The Label Voice Rule.** Anything the system says to the engineer — timestamps, statuses, metadata, navigation labels — is set in JetBrains Mono, uppercase, widest tracking. This is the instrument panel voice. Body text (Inter) is for human-authored content only.

## 4. Elevation: Flat by Default

APIScope is structurally flat. Surfaces are separated by borders (Wire, Wire Strong) and background shifts (Clean White on Warm Ground, Blackout against everything), never by ambient shadows. Depth is architectural: the sidebar is a surface, not a floating panel; the dark chart header is a material layer, not a shadow.

The single exception is the hover shadow on interactive cards (`0 4px 24px rgba(0,0,0,0.08)`), which appears as state feedback — a subtle lift that acknowledges interaction without breaking the flat plane.

### Shadow Vocabulary

- **Card Hover** (`0 4px 24px rgba(0,0,0,0.08)`): Diffuse ambient shadow on interactive cards during hover. Light enough to read as a state change, not a spatial lift.
- **Panel Inset** (`inset 0 0 0 1px rgba(0,0,0,0.06)`): Hairline inset border used on panel surfaces for subtle containment.
- **Overlay** (`0 25px 50px -12px rgba(0,0,0,0.25)`): Heavy shadow on drawers and overlays. Structural, not decorative — it separates the overlay from the content layer.

### Named Rules

**The Flat-By-Default Rule.** Surfaces are flat at rest. No ambient shadows on static content. If a shadow appears, it's because the user did something (hover, open, focus) — shadows are state, not decoration.

## 5. Components

### Buttons

Precise and instrumental. Buttons in APIScope read like control switches — sharp, labeled, unambiguous about their function.

- **Shape:** Square corners (0px radius). No softness, no rounding. This is a system identity.
- **Primary:** Signal Red (#e84a2d) background, white text. JetBrains Mono, 12px uppercase, widest tracking. Padding 12px 24px. Used for the single primary action on any given screen.
- **Hover:** Deepens to Signal Red Deep (#c73d25). No scale change, no glow.
- **Active:** Scale 0.97 via Framer Motion whileTap. Subtle, mechanical.
- **Outline:** 1px Ink border, Ink text. On hover, fills to Ink background with Warm Ground text. A deliberate inversion.
- **Ghost:** No border, no background. Ink Muted text, darkens to Ink on hover. Used for tertiary actions (Login, Cancel).
- **Disabled:** 50% opacity, pointer-events none.

### Cards / Containers

- **Corner Style:** Square (0px radius). No rounding.
- **Background:** Clean White (#ffffff) on Warm Ground.
- **Border:** 1px Wire (#e2ddd8). On hover (when interactive): Wire Strong (#c8c4be) + card-hover shadow.
- **Internal Padding:** 24px (md spacing scale).

### Stat Cards

A specialized card with a display-weight value, mono subtitle, and optional sparkline.

- **Value:** Barlow Condensed, 2.25rem, 800 weight, uppercase. Ink for default, Signal Red for errors.
- **Unit:** Signal Red, 1.25rem, inline with value.
- **Title/Subtitle:** JetBrains Mono, 9px, uppercase, widest tracking, Ink Muted.
- **Sparkline:** SVG polyline at 48px height, Signal Red stroke for success, Signal Red Deep for errors.

### Dark Panels

The system-context surface. Used for chart headers, user identity cards, and drawer headers.

- **Background:** Blackout (#141414).
- **Text:** Blackout Text (#e0e0d8), JetBrains Mono, 9-10px, uppercase, widest tracking.
- **Border:** When adjacent to light surfaces, 1px Wire border.
- **Accent Dot:** 6px square Signal Red indicator, used as a status marker.
- **Purpose:** Carries system-level metadata, never user-authored content.

### Inputs / Fields

- **Style:** 1px Wire border, Clean White background, square corners. No border-radius.
- **Leading Indicator:** 6px square dot (Signal Red for active, Ink Muted for passive) at left edge, 16px padding left.
- **Focus:** Border transitions to Ink (#1a1a1a). No glow, no ring, no shadow. The border shift is the focus state.
- **Text:** JetBrains Mono, 14px for input text. Labels above in mono 10px uppercase.
- **Error:** Border transitions to Signal Red, with accent-tinted background at 10% opacity.

### Navigation

- **Navbar (Marketing):** Fixed top, 64px height. Mono labels at 10px uppercase, Wire-bordered segments. Active state: Warm Ground background + Signal Red square dot. Logo: 32px Ink square with "A" in Barlow Condensed.
- **Sidebar (Dashboard):** Fixed left, 256px width, Clean White background. Mono labels at 10px uppercase. Active state: surface-alt background + 2px Signal Red left border. User card in Blackout panel at bottom.
- **TopBar (Dashboard):** Fixed, 64px height. System status (ping dot + "SYSTEM ACTIVE"), time window segmented control, notification button, role badge.

### Section Labels

A distinctive pattern: a 24px horizontal Signal Red line, followed by a numbered prefix and uppercase mono text.

- **Format:** `{number} // {text}` in JetBrains Mono, 12px, uppercase, widest tracking, Signal Red color.
- **Line:** 2px height, 24px width, Signal Red.
- **Margin:** 24px bottom.
- **Purpose:** Section headings in both marketing and dashboard surfaces.

## 6. Do's and Don'ts

### Do:

- **Do** keep Signal Red below 10% of any screen. Its signal value depends on its scarcity.
- **Do** use JetBrains Mono for every system-voice element: timestamps, metadata, status labels, navigation. Inter is for human-authored prose only.
- **Do** maintain the two-surface split: light grounds for content, Blackout panels for system context. They are two materials, never one.
- **Do** use square corners everywhere. Zero border-radius is a system identity, not a missing detail.
- **Do** pair the numbered section label pattern with the accent line. It's the signature cadence of the system.
- **Do** use border-driven separation over shadow-driven separation. Borders are structural; shadows are state feedback only.
- **Do** size mono labels between 8px and 12px with uppercase and widest tracking. This is the instrument panel register.

### Don't:

- **Don't** use playful illustrations, mascot icons, bouncy animations, or candy-colored palettes. These undermine the professional credibility APIScope needs to project.
- **Don't** add border-radius to any component. Not 2px, not 4px, not "just a little." The sharp geometry is load-bearing.
- **Don't** use ambient shadows on static content. Shadows appear on hover, focus, or overlay — never at rest.
- **Don't** blend the dark and light surfaces with gradients, translucency, or crossfades. They are distinct material layers.
- **Don't** use Signal Red for decoration, backgrounds, or non-interactive elements. It is a signal, not a theme color.
- **Don't** set body text in JetBrains Mono at paragraph length. Mono is for labels and metadata. Prose is Inter.
- **Don't** use border-left or border-right greater than 1px as a colored accent stripe on cards, alerts, or list items.
- **Don't** place display-weight Barlow Condensed headings in UI contexts where a 600-weight Inter title would serve better. Display is for hero-scale moments, not every card.
