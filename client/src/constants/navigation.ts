import type { NavItem } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_LINKS: {
  Product: NavItem[];
  Docs: NavItem[];
  Company: NavItem[];
  Legal: NavItem[];
} = {
  Product: [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Events', href: '/events' },
    { label: 'Analytics', href: '/analytics' },
    { label: 'Billing', href: '/billing' },
  ],
  Docs: [
    { label: 'Documentation', href: '/docs' },
    { label: 'API Reference', href: '/docs#api-reference' },
    { label: 'SDK Guides', href: '/docs#sdk-guides' },
    { label: 'Payload Schema', href: '/docs#payload-schema' },
  ],
  Company: [
    { label: 'Contact', href: '#contact' },
    { label: 'Status', href: '/status' },
    { label: 'Changelog', href: '/changelog' },
    { label: 'Security', href: '/security' },
  ],
  Legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Data Processing', href: '/dpa' },
    { label: 'Acceptable Use', href: '/acceptable-use' },
  ],
};
