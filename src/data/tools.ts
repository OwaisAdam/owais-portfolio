import type { ComponentType, SVGProps } from 'react';
import {
  Html5Icon,
  Css3Icon,
  JavaScriptIcon,
  ReactIcon,
  WordPressIcon,
  ElementorIcon,
  WooCommerceIcon,
  ShopifyIcon,
  PhpIcon,
  BootstrapIcon,
  TailwindIcon,
  GitIcon,
  FigmaIcon,
} from '../components/TechStack/ToolIcons';

export interface TechToolItem {
  id: string;
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const TECH_STACK_CONTENT = {
  eyebrow: 'Technologies & Tools',
  heading: 'The core tools and languages behind my work.',
  summary:
    'Focused on custom WordPress architecture, pixel-perfect Elementor Pro systems, and clean, responsive frontend code.',
  tools: [
    { id: 'html', name: 'HTML', icon: Html5Icon },
    { id: 'css', name: 'CSS', icon: Css3Icon },
    { id: 'javascript', name: 'JavaScript', icon: JavaScriptIcon },
    { id: 'react', name: 'React', icon: ReactIcon },
    { id: 'wordpress', name: 'WordPress', icon: WordPressIcon },
    { id: 'elementor', name: 'Elementor', icon: ElementorIcon },
    { id: 'woocommerce', name: 'WooCommerce', icon: WooCommerceIcon },
    { id: 'shopify', name: 'Shopify', icon: ShopifyIcon },
    { id: 'php', name: 'PHP', icon: PhpIcon },
    { id: 'bootstrap', name: 'Bootstrap', icon: BootstrapIcon },
    { id: 'tailwind', name: 'Tailwind', icon: TailwindIcon },
    { id: 'git', name: 'Git', icon: GitIcon },
    { id: 'figma', name: 'Figma', icon: FigmaIcon },
  ] as const,
};
