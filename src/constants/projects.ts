export type Project = {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: 'Frontend' | 'Utility';
  filterCategories: ProjectFilterCategory[];
  image?: string;
  github: string;
  demo?: string;
  tags: string[];
  date?: string;
  postImageHtml?: string;
};

export type ProjectFilterCategory =
  | 'Full Stack'
  | 'Frontend'
  | 'Backend'
  | 'Mobile App'
  | 'Bot Development'
  | 'Game'
  | 'Utility'
  | 'AI/ML'
  | 'Other';

export const projects: Project[] = [
  {
    id: 2,
    slug: 'github-achievement-hunt',
    title: 'GitHub Achievement Hunt',
    description: 'A guide and tracker for GitHub achievements, original badge artwork, contribution activities, and an open-source learning roadmap.',
    category: 'Utility',
    filterCategories: ['Frontend', 'Other'],
    image: '/assets/GitHub Achievement Hunt.png',
    github: 'https://github.com/rahulde2007/Github-Achievement-Hunt',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 4,
    slug: 'calcx-pro-calculator',
    title: 'Calcx-Pro Calculator',
    description: 'A modern, responsive calculator supporting standard arithmetic, scientific functions, calculation history, and offline-capable PWA functionality.',
    category: 'Utility',
    filterCategories: ['Frontend', 'Utility'],
    image: '/assets/Calx Pro Calculator.png',
    github: 'https://github.com/rahulde2007/Calcx-Pro-Calculator',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 1,
    slug: 'wifi-qr-generator',
    title: 'WiFi QR Generator',
    description: 'A modern, lightweight, offline-capable WiFi QR code generator that creates scannable QR codes directly in the browser while keeping network credentials private.',
    category: 'Utility',
    filterCategories: ['Frontend', 'Utility'],
    image: '/assets/WiFi QR Generator.png',
    github: 'https://github.com/rahulde2007/WiFi-QR-Generator',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vite'],
  },
  {
    id: 5,
    slug: 'matcraft',
    title: 'MatCraft',
    description: 'A customizable cutting mat designer for creating precision measurement grids, rulers, guides, and custom surfaces with SVG and PNG export.',
    category: 'Utility',
    filterCategories: ['Frontend', 'Utility'],
    github: 'https://github.com/rahulde2007/MatCraft',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand'],
  },
  {
    id: 6,
    slug: 'oneko',
    title: 'Oneko',
    description: 'A tiny, dependency-free vanilla JavaScript script that adds a playful pixel-art cat to any website to chase your cursor, sleep, and scratch walls.',
    category: 'Frontend',
    filterCategories: ['Frontend', 'Other'],
    github: 'https://github.com/rahulde2007/Oneko',
    tags: ['HTML5', 'JavaScript'],
  },
  {
    id: 7,
    slug: 'glowseek',
    title: 'GlowSeek',
    description: 'A modern animated search bar UI component featuring vibrant neon glow effects, layered conic-gradient borders, and smooth CSS-driven interactions.',
    category: 'Frontend',
    filterCategories: ['Frontend'],
    github: 'https://github.com/rahulde2007/GlowSeek',
    tags: ['HTML5', 'CSS3'],
  },
  {
    id: 8,
    slug: 'timeorbit',
    title: 'TimeOrbit',
    description: 'A modern, futuristic analog clock and circular calendar dashboard featuring real-time clock functionality, weekday/month rings, and location-based weather.',
    category: 'Utility',
    filterCategories: ['Full Stack', 'Frontend', 'Backend', 'Utility'],
    github: 'https://github.com/rahulde2007/TimeOrbit',
    demo: 'https://time-orbit.vercel.app/',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express'],
  },
  {
    id: 9,
    slug: 'appledock',
    title: 'AppleDock',
    description: 'An Apple macOS-inspired Dock Navigation Menu built with HTML, CSS, and JavaScript, featuring smooth hover animations and interactive icon magnification.',
    category: 'Frontend',
    filterCategories: ['Frontend'],
    github: 'https://github.com/rahulde2007/AppleDock',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 10,
    slug: 'neon-strike',
    title: 'Neon-Strike',
    description: 'A futuristic neon-themed Air Hockey arcade game featuring Canvas-rendered gameplay, real-time puck physics, CPU AI, and first-to-seven scoring.',
    category: 'Frontend',
    filterCategories: ['Frontend', 'Game'],
    github: 'https://github.com/rahulde2007/Neon-Strike',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Canvas'],
  },
  {
    id: 11,
    slug: 'interactive-launch-order-button',
    title: 'Interactive-Launch-Order-Button',
    description: 'An interactive animated order button featuring a folding T-shirt, cannon launch sequence, inline SVG artwork, GSAP animations, and sound effects.',
    category: 'Frontend',
    filterCategories: ['Frontend'],
    github: 'https://github.com/rahulde2007/Interactive-Launch-Order-Button',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'SVG'],
  },
  {
    id: 12,
    slug: 'volty',
    title: 'Volty',
    description: 'An interactive robot login UI built with HTML, CSS, and JavaScript, featuring expressive robot animations and dynamic reactions to user interactions.',
    category: 'Frontend',
    filterCategories: ['Frontend'],
    github: 'https://github.com/rahulde2007/Volty',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 13,
    slug: 'shinchan-fun-hub',
    title: 'Shinchan-Fun-Hub',
    description: 'Interactive fan-made landing page for Crayon Shin-chan featuring a paper-tear hero, live WebGL face rig, Action Kamen beam, flip polaroids, and synthesized sound effects.',
    category: 'Frontend',
    filterCategories: ['Frontend', 'Other'],
    github: 'https://github.com/rahulde2007/Shinchan-Fun-Hub',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'WebGL'],
  },
];
