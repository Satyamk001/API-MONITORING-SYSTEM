# APIScope Component Map

| Component | File Path | Key Props | Used In | Reusable For |
|-----------|-----------|-----------|---------|--------------|
| `App` | `src/App.tsx` | None | `src/main.tsx` | Route registration and lazy route boundaries |
| `LandingPage` | `src/pages/LandingPage.tsx` | None | `App` route `/` | Public page composition |
| `ComingSoonPage` | `src/pages/ComingSoonPage.tsx` | `title?: string` | Future routes in `App` | Placeholder route screens |
| `CursorDot` | `src/components/animations/CursorDot.tsx` | None | `LandingPage` | Custom cursor treatment for marketing pages |
| `RevealWrapper` | `src/components/animations/RevealWrapper.tsx` | `children`, `delay?`, `direction?`, `className?` | Hero, features, pricing | In-view reveal motion |
| `Navbar` | `src/components/layout/Navbar.tsx` | None | `LandingPage` | Fixed public navigation |
| `Footer` | `src/components/layout/Footer.tsx` | None | `LandingPage` | Public footer with grouped links |
| `HeroDiagram` | `src/components/diagrams/HeroDiagram.tsx` | None | `HeroSection` | Infrastructure-style SVG diagram blocks |
| `HeroSection` | `src/components/marketing/HeroSection.tsx` | None | `LandingPage` | Opening marketing hero |
| `FeaturesSection` | `src/components/marketing/FeaturesSection.tsx` | None | `LandingPage` | Data-driven feature grids |
| `LifecycleSection` | `src/components/marketing/LifecycleSection.tsx` | None | `LandingPage` | Accordion-driven technical explanation sections |
| `IntegrationsSection` | `src/components/marketing/IntegrationsSection.tsx` | None | `LandingPage` | Tabbed docs/code marketing panels |
| `PricingSection` | `src/components/marketing/PricingSection.tsx` | None | `LandingPage` | Pricing grids with local billing state |
| `Button` | `src/components/shared/Button.tsx` | `variant?`, `size?`, `children`, `icon?`, motion button props | Navbar, hero, pricing, footer | CTAs and sharp-corner action buttons |
| `Card` | `src/components/shared/Card.tsx` | `children`, `className?`, `hover?` | Available shared primitive | Flat bordered panels and repeated card layouts |
| `Badge` | `src/components/shared/Badge.tsx` | `children`, `variant?`, `className?` | Features, pricing | Technical tags and status badges |
| `SectionLabel` | `src/components/shared/SectionLabel.tsx` | `number`, `text`, `className?` | Hero, features, lifecycle, integrations, pricing | Standard numbered section labels |
| `Section` | `src/components/shared/Section.tsx` | `children`, `className?`, `id?` | Features | Standard constrained section layouts |
| `Divider` | `src/components/shared/Divider.tsx` | `className?` | Available shared primitive | 1px horizontal separators |
| `AnimatedCounter` | `src/components/marketing/IntegrationsSection.tsx` | `prefix?`, `target`, `suffix?`, `decimals?`, `label` | `IntegrationsSection` | Stats counters for future sections |
| `CodeBlock` | `src/components/marketing/IntegrationsSection.tsx` | `code` | `IntegrationsSection` | Dark technical code panels |
| `BillingToggle` | `src/components/marketing/PricingSection.tsx` | `billing`, `onChange` | `PricingSection` | Binary segmented controls |
| `PricingCard` | `src/components/marketing/PricingSection.tsx` | `tier`, `index`, `billing` | `PricingSection` | Data-driven pricing cards |
| `FeatureCard` | `src/components/marketing/FeaturesSection.tsx` | `feature`, `index` | `FeaturesSection` | Flush-grid feature cards |
| `LifecycleDiagram` | `src/components/marketing/LifecycleSection.tsx` | `step` | `LifecycleSection` | Step-specific technical diagram rendering |
| `ProducerDiagram` | `src/components/marketing/LifecycleSection.tsx` | None | `LifecycleDiagram` | Producer/event-generation diagram |
| `BrokerDiagram` | `src/components/marketing/LifecycleSection.tsx` | None | `LifecycleDiagram` | Queue and broker diagram |
| `ConsumerDiagram` | `src/components/marketing/LifecycleSection.tsx` | None | `LifecycleDiagram` | Worker and branching persistence diagram |
| `DatabaseDiagram` | `src/components/marketing/LifecycleSection.tsx` | None | `LifecycleDiagram` | Parallel database write diagram |

## Data Modules

| Module | File Path | Exports | Used In | Reusable For |
|--------|-----------|---------|---------|--------------|
| Navigation constants | `src/constants/navigation.ts` | `NAV_ITEMS`, `FOOTER_LINKS` | Navbar, Footer | Public navigation and footer link groups |
| Feature constants | `src/constants/features.ts` | `FEATURES` | FeaturesSection | Feature grids and capability lists |
| Lifecycle constants | `src/constants/lifecycle.ts` | `LIFECYCLE_STEPS` | LifecycleSection | Pipeline diagrams and architecture timelines |
| Integration constants | `src/constants/integrations.ts` | `INTEGRATION_TABS` | IntegrationsSection | Protocol tabs and code examples |
| Pricing constants | `src/constants/pricing.ts` | `PRICING_TIERS` | PricingSection | Pricing and plan comparison UIs |
| Shared types | `src/types/index.ts` | `NavItem`, `FeatureCard`, `PricingTier`, `LifecycleStep`, `IntegrationTab` | Constants and marketing sections | Type-safe content models |
