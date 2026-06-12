# APIScope Marketing Website

APIScope is the public marketing website for an API Monitoring and Event Intelligence Platform. The site presents a flat, editorial, infrastructure-technical interface for explaining live API telemetry, async processing, lifecycle architecture, integration protocols, and pricing.

## Design Philosophy

The visual system uses a warm cream background, flat cards, sharp corners, orange accents, heavy condensed display type, and a technical editorial aesthetic. Layouts rely on borders, dense spacing, mono labels, and restrained motion instead of blur, glow, rounded cards, or decorative gradients.

Core principles:

- Warm background instead of pure white.
- Flat surfaces and shared 1px borders.
- No border radius on cards, buttons, panels, or section containers.
- Orange only for CTAs, active states, labels, dots, headline periods, and left-border highlights.
- Blue only for the custom cursor dot.
- Barlow Condensed for large uppercase display text.
- Inter for body copy.
- JetBrains Mono for labels, tags, counters, and code.

## Tech Stack

| Package | Version |
|---------|---------|
| React | ^18.3.1 |
| React DOM | ^18.3.1 |
| React Router DOM | ^6.30.1 |
| TypeScript | ^5.8.3 |
| Vite | ^6.3.5 |
| @vitejs/plugin-react | ^5.0.0 |
| Tailwind CSS | ^3.4.17 |
| Framer Motion | ^12.0.0 |
| PostCSS | ^8.5.6 |
| Autoprefixer | ^10.4.21 |

## Folder Structure

```text
client/
  index.html                     Vite HTML entry.
  package.json                   Scripts, runtime dependencies, and dev dependencies.
  postcss.config.js              Tailwind and Autoprefixer PostCSS setup.
  tailwind.config.ts             Design tokens, fonts, shadows, and content paths.
  tsconfig.json                  Strict TypeScript config and src alias.
  tsconfig.node.json             TypeScript config for Vite config files.
  vite.config.ts                 Vite React setup with @ alias to src.
  src/
    App.tsx                      Route composition for public and future app routes.
    index.css                    Font imports, Tailwind layers, base styles, selection, scrollbar.
    main.tsx                     React root and BrowserRouter bootstrap.
    app/                         Reserved for future app-level providers and state.
    pages/
      LandingPage.tsx            Public marketing page composition.
      ComingSoonPage.tsx         Minimal placeholder for future routes.
    components/
      animations/
        CursorDot.tsx            Solid blue cursor follower.
        RevealWrapper.tsx        In-view reveal animation wrapper.
      diagrams/
        HeroDiagram.tsx          Four-corner hero infrastructure diagram.
      layout/
        Navbar.tsx               Fixed top navigation with mobile menu.
        Footer.tsx               Dark footer with grouped links.
      marketing/
        HeroSection.tsx          Opening two-column hero.
        FeaturesSection.tsx      Flush-border feature grid.
        LifecycleSection.tsx     Accordion and switching technical panel.
        IntegrationsSection.tsx  Protocol tabs, how-it-works panel, code terminal, stats.
        PricingSection.tsx       Billing toggle and pricing grid.
      shared/
        Badge.tsx                Mono uppercase badge primitive.
        Button.tsx               Sharp-corner CTA primitive.
        Card.tsx                 Flat bordered card primitive.
        Divider.tsx              1px horizontal divider.
        Section.tsx              Standard section wrapper.
        SectionLabel.tsx         Numbered orange section label.
    constants/
      features.ts                Feature grid content.
      integrations.ts            Integration tabs, code snippets, and explanations.
      lifecycle.ts               Data lifecycle step content.
      navigation.ts              Navbar and footer links.
      pricing.ts                 Pricing tier content.
    hooks/                       Reserved for future reusable hooks.
    types/
      index.ts                   Shared TypeScript interfaces.
    utils/                       Reserved for future helpers.
```

## Getting Started

Install dependencies:

```bash
cd client
npm install
```

Start the local dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview a production build:

```bash
npm run preview
```

## Design System

### Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `background` | `#f0ede8` | Page background |
| `surface` | `#ffffff` | Primary panels and cards |
| `surface-alt` | `#f7f4f0` | Inset panels and hover states |
| `border` | `#e2ddd8` | Standard 1px borders |
| `border-strong` | `#c8c4be` | Dashed panels and stronger separators |
| `accent` | `#e84a2d` | CTAs, labels, active states, dots, headline periods |
| `accent-blue` | `#007AFF` | Cursor dot only |
| `text-primary` | `#1a1a1a` | Primary headline and body text |
| `text-secondary` | `#6b6b60` | Alternate headline lines and secondary copy |
| `text-muted` | `#9a9896` | Captions, sublabels, mono tags |
| `dark-panel` | `#141414` | Footer and terminal panels |
| `dark-panel-text` | `#e0e0d8` | Text inside dark panels |

### Typography

| Role | Font | Usage |
|------|------|-------|
| Display | Barlow Condensed, weight 700/800 | Large uppercase headings, tier prices, logo |
| Body | Inter, weight 400/500/600 | Paragraph copy and standard UI text |
| Mono | JetBrains Mono, weight 400 | Section labels, tags, counters, code, technical metadata |

Display headings are uppercase with tight leading. Section labels always follow the `NN // SECTION NAME` pattern with an orange 24px rule.

### Component Inventory

| Component | Props Summary |
|-----------|---------------|
| `Button` | `variant`, `size`, `children`, `icon`, native motion button props |
| `Card` | `children`, `className`, `hover` |
| `Badge` | `children`, `variant`, `className` |
| `SectionLabel` | `number`, `text`, `className` |
| `Section` | `children`, `className`, `id` |
| `Divider` | `className` |
| `CursorDot` | No props |
| `RevealWrapper` | `children`, `delay`, `direction`, `className` |
| `Navbar` | No props; reads `NAV_ITEMS` |
| `Footer` | No props; reads `FOOTER_LINKS` |
| `HeroDiagram` | No props |
| `HeroSection` | No props |
| `FeaturesSection` | No props; reads `FEATURES` |
| `LifecycleSection` | No props; reads `LIFECYCLE_STEPS` |
| `IntegrationsSection` | No props; reads `INTEGRATION_TABS` |
| `PricingSection` | No props; reads `PRICING_TIERS` |

## Design Rules

Never do these:

- No border radius anywhere.
- No glassmorphism.
- No backdrop blur.
- No opacity-based glass cards.
- No glow effects.
- No text shadows.
- No gradient text.
- No purple or teal as design colors.
- No centered section headers.
- No card hover lift or hover translate.
- No cursor glow, ring, or trail.

Always do these:

- Use accent orange only for active states, CTAs, dots, section labels, headline periods, and left-border highlights.
- Use accent blue only for the cursor dot.
- Use sharp corners on every button, card, panel, and container.
- Separate sections with full-width `border-t border-border`.
- Keep section headers left aligned.
- Use shared-border grids with no gaps when building table-like sections.
- Use mono uppercase tracking for technical labels.

## Adding New Sections

Follow this pattern for new marketing sections:

1. Create a file in `src/components/marketing/`.
2. Add section content to `src/constants/` if the section is data-driven.
3. Start with `SectionLabel` using the next section number.
4. Use display typography with alternating `text-primary` and `text-secondary` headline lines.
5. Color headline periods with `text-accent`.
6. Use `RevealWrapper` for entrance motion and avoid hover movement.
7. Add a full-width `border-t border-border` on the section root.
8. Wire the section into `src/pages/LandingPage.tsx`.
9. Run `npm run build`.

## Final Checklist Status

- Typography: display, body, and mono roles are separated by Tailwind font families.
- Layout: sharp-corner sections, panels, cards, buttons, and shared-border grids are used throughout.
- Interactions: cursor is a plain blue circle; button hover changes color; feature cards do not lift.
- Color usage: orange and blue are constrained to their intended roles.
- TypeScript: props are explicitly typed and no `any` types are used.
- Accessibility: primary interactions use buttons or links, decorative SVGs are hidden, and navigational landmarks are present.
- Copy: no lorem ipsum; content references APIScope monitoring, ingestion, queueing, analytics, and storage capabilities.
