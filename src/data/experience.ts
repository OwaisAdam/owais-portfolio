export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: readonly string[];
}

export const EXPERIENCE_CONTENT = {
  label: 'Experience',
  heading: 'Professional background in WordPress, themes, and frontend development.',
  roles: [
    {
      company: 'Souloftware',
      role: 'WordPress & Frontend Developer',
      period: 'June 2025 – Present',
      location: 'Karachi, Pakistan',
      bullets: [
        'Build and customize responsive WordPress websites using Elementor Pro to match client branding requirements.',
        'Customize WooCommerce stores, including checkout setup and product variation management.',
        'Build and customize Shopify storefronts, including theme customization, product setup, and responsive layouts.',
        'Improve website speed and fix performance issues using caching tools such as NitroPack and LiteSpeed.',
        'Test changes on staging environments and migrate websites to live servers.',
        'Write custom CSS to fine-tune typography, spacing, and responsive layouts.',
        'Use AI-assisted development (Vibe Coding) to speed up building and improving website features.',
      ],
    },
    {
      company: 'Code Bee Solution',
      role: 'Junior WordPress Developer',
      period: '6 Months',
      location: 'Karachi, Pakistan',
      bullets: [
        'Converted Figma designs into responsive WordPress pages and components.',
        'Handled routine plugin maintenance, staging tests, and debug log checks.',
        'Tested websites across devices and screen sizes to fix layout and rendering issues.',
      ],
    },
  ] as readonly ExperienceItem[],
} as const;
