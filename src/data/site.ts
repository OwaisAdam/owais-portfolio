export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroPillar {
  title: string;
  detail: string;
}

export interface AboutDetailRow {
  label: string;
  value: string;
}

export interface CapabilityRow {
  title: string;
  description: string;
  stack: readonly string[];
}

export const SITE_INFO = {
  name: 'Owais Adam',
  role: 'WordPress & Web Developer',
  location: 'Karachi, Pakistan',
  phone: '03202052434',
  whatsappUrl: 'https://wa.me/923202052434',
  email: 'owaisadam500@gmail.com',
  mailto: 'mailto:owaisadam500@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/owais-adam-dev/',
  githubUrl: 'https://github.com/OwaisAdam',
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const HERO_CONTENT = {
  roleLabel: 'WordPress & Web Developer',
  locationLabel: 'Karachi, Pakistan',
  headlineLine1: 'I build thoughtful',
  headlineLine2Prefix: 'websites with ',
  headlineAccent: 'WordPress,',
  headlineLine3: 'Shopify & clean code.',
  summary:
    'I help businesses and teams turn ideas into fast, responsive websites—combining Elementor Pro, custom theme development, WooCommerce, Shopify, and clean frontend coding.',
  primaryCta: {
    label: 'View My Work',
    href: '#projects',
  },
  resumeCta: {
    label: 'Download CV',
    href: '/Owais-Adam-Resume.pdf',
  },
  secondaryCta: {
    label: "Let's Talk",
    href: '#contact',
  },
  pillars: [
    {
      title: '2+ Years',
      detail: 'WordPress & Theme Craft',
    },
    {
      title: '25+',
      detail: 'Delivered Websites & Stores',
    },
    {
      title: '100%',
      detail: 'Responsive & Clean Code',
    },
    {
      title: '95+',
      detail: 'Speed & Core Web Vitals',
    },
  ] as readonly HeroPillar[],
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'About Me',
  leadStatement:
    'I turn ideas into clean, reliable websites—grounded in WordPress craft and sharpened with code.',
  imageAlt: 'Code editor open on a laptop screen showing HTML and frontend structure',
  paragraphs: [
    'My path into web development started with curiosity about how websites are structured beneath the surface. Today, I focus on WordPress development—building responsive sites with Elementor, customizing themes, and setting up WooCommerce stores with close attention to visual alignment and usability.',
    'When a layout calls for precision beyond a page builder, I write clean HTML, CSS, JavaScript, and PHP to refine every detail. I also combine hands-on coding with AI-assisted development tools to work thoughtfully, solve problems faster, and keep growing my working knowledge of React.',
  ] as readonly string[],
  details: [
    { label: 'Core Focus', value: 'WordPress, Elementor, WooCommerce & Shopify' },
    { label: 'Custom Code', value: 'HTML5, CSS3, JavaScript & PHP' },
    { label: 'Approach', value: 'Theme Craft & AI-Assisted Workflow' },
  ] as readonly AboutDetailRow[],
} as const;

export const SKILLS_CONTENT = {
  label: 'What I Do',
  heading: 'Purpose-built websites crafted with WordPress and clean code.',
  capabilities: [
    {
      title: 'WordPress Development',
      description:
        'Responsive WordPress websites, Elementor Pro builds, and WooCommerce & Shopify storefronts designed to be fast and straightforward to manage.',
      stack: ['WordPress', 'Elementor Pro', 'WooCommerce', 'Shopify'],
    },
    {
      title: 'Theme Customization',
      description:
        'Tailoring themes, converting Figma layouts into WordPress, and writing clean PHP adjustments so every site fits its exact brand.',
      stack: ['Theme Customization', 'Figma to WordPress', 'PHP'],
    },
    {
      title: 'Frontend Development',
      description:
        'Hand-written frontend code focused on crisp typography, clean layout spacing, and consistent responsiveness across every device.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
    },
    {
      title: 'AI-Assisted Development',
      description:
        'Using modern AI-assisted coding workflows to build and debug efficiently while strengthening working React fundamentals.',
      stack: ['AI-Assisted Coding', 'Speed Optimization', 'React Basics'],
    },
  ] as readonly CapabilityRow[],
} as const;
