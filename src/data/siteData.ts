export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  tag: string;
  highlights: string[];
  featured?: boolean;
  dark?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  category: 'Mobile App' | 'Live Web';
  status: string;
  summary: string;
  fullDescription: string;
  stack: string[];
  highlights: string[];
  accentColor: string;
  gradient: string;
}

export interface IndustryItem {
  id: string;
  code: string;
  name: string;
  summary: string;
  capabilities: string[];
}

export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const COMPANY_INFO = {
  name: 'Tech Sprout',
  legalName: 'Tech Sprout IT Pvt Ltd',
  tagline: 'Cultivating Talent, Growing Careers',
  logoUrl: 'https://techsproutit.com/wp-content/uploads/2024/12/cropped-final.jpg',
  address: 'Smartworks, Pan Card Club Rd, Baner, Pune, Maharashtra 411045',
  email: 'jobs@techsproutit.com',
  phone: '+91 84829 50195',
  phoneHref: 'tel:+918482950195',
  hours: 'Monday – Friday',
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'magicslate',
    name: 'MagicSlate',
    subtitle: 'Learn & Trace for Kids (KG – 4th Std)',
    category: 'Mobile App',
    status: 'Play Store Ready',
    summary:
      'Ad-free, child-safe learning & finger-tracing app for Marathi मुळाक्षरे (52 letters), English A–Z, Numbers 1–100, and phonics.',
    fullDescription:
      'Built for Kindergarten to 4th Standard learners, MagicSlate combines guided finger tracing, Indian English & Marathi audio phonics, interactive Balloon Pop & Picture Match games, and a freestyle Magic Drawing Pad—with zero ads and full COPPA compliance.',
    stack: ['Expo SDK 58', 'React Native', 'AsyncStorage', 'EAS Build'],
    highlights: [
      '52 Marathi मुळाक्षरे + English A–Z / a–z tracing',
      'Numbers 1–100 & Number Spellings with audio phonics',
      'Balloon Pop counting game & Picture Match quiz',
      '100% offline, zero ads, COPPA & Families compliant',
    ],
    accentColor: '#f26522',
    gradient: 'from-orange-500/15 via-amber-500/10 to-transparent',
  },
  {
    id: 'bingemeter',
    name: 'BingeMeter',
    subtitle: 'Mindful Reels & Brain Health Tracker',
    category: 'Mobile App',
    status: 'MVP Built',
    summary:
      'Privacy-first digital wellbeing app with an on-device English + Hinglish classifier, Brain Health score (0–100), and daily limit engine.',
    fullDescription:
      'BingeMeter helps users build healthier short-form video habits without cloud tracking. It pairs a zero-AI on-device classifier across 7 niches with a 5-state SVG Brain Mascot, 7-day analytics charts, and customizable daily reel and time caps.',
    stack: ['Expo SDK 58', 'TypeScript', 'Expo Router', 'expo-sqlite'],
    highlights: [
      'On-device English + Hinglish classifier (raw text never stored)',
      'Brain Health 0–100 score with 5-state SVG Brain Mascot',
      '7-Day vs Today Donut & Bar Insights dashboard',
      'Local SQLite persistence with Count & Time limit enforcement',
    ],
    accentColor: '#6366f1',
    gradient: 'from-indigo-500/15 via-violet-500/10 to-transparent',
  },
  {
    id: 'warkariai',
    name: 'Warkari AI',
    subtitle: 'परंपरा संतांची, साथ तंत्रज्ञानाची',
    category: 'Mobile App',
    status: 'Milestone 1',
    summary:
      'Offline-first Sant literature & devotional companion built on a dual-SQLite architecture with a fail-closed content release gate.',
    fullDescription:
      'Warkari AI bridges timeless Marathi Sant heritage with modern mobile engineering. Designed around a dual-SQLite offline architecture, Python content build & validation pipeline, and strict editorial verification gates for zero-latency reading.',
    stack: ['Expo SDK 58', 'TypeScript', 'Dual SQLite', 'Python Pipeline'],
    highlights: [
      'Dual-SQLite offline architecture with zero runtime API dependency',
      'Automated Python content build & manifest validation pipeline',
      'Fail-closed release gate ensuring verified corpus integrity',
      'Built for instant, distraction-free Marathi reading',
    ],
    accentColor: '#d97706',
    gradient: 'from-amber-500/15 via-yellow-500/10 to-transparent',
  },
  {
    id: 'jijaucomputers',
    name: 'Jijau Computers',
    subtitle: 'Live E-Commerce & Storefront Platform',
    category: 'Live Web',
    status: 'Live in Production',
    summary:
      'Full-stack Next.js 16 & Prisma storefront for custom gaming PCs, laptops, hardware components, and repair services.',
    fullDescription:
      'A production e-commerce web application engineered for Jijau Computers—featuring custom PC & laptop catalogs, Google Sign-In, persistent cart & wishlist, visitor analytics, and a full admin settings suite.',
    stack: ['Next.js 16', 'React 19', 'Prisma', 'Tailwind CSS v4'],
    highlights: [
      'Full-stack storefront with Prisma ORM & dynamic metadata',
      'Google Sign-In authentication, Cart & Wishlist contexts',
      'Mobile-first bottom navigation & Framer Motion transitions',
      'Visitor tracking & production deployment on Hostinger',
    ],
    accentColor: '#0ea5e9',
    gradient: 'from-sky-500/15 via-cyan-500/10 to-transparent',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'software',
    title: 'Software Development',
    shortDesc:
      'Custom application design, full-stack engineering, automated testing, and lifecycle maintenance tailored to your business.',
    fullDesc:
      'We architect and ship resilient web, mobile, and enterprise applications engineered for speed, security, and maintainability. Every release is backed by automated QA and long-term lifecycle support.',
    tag: 'Design · Build · Maintain',
    highlights: [
      'Custom Web & Enterprise Applications',
      'Cloud-Native APIs & Microservices',
      'Automated QA & Continuous Delivery',
      'Long-Term Maintenance & Modernization',
    ],
    featured: true,
  },
  {
    id: 'hardware',
    title: 'Hardware & Networking',
    shortDesc:
      'End-to-end infrastructure setup, hardware supply, system assembly, and data center & network management.',
    fullDesc:
      'From workstation provisioning and custom system assembly to enterprise LAN/WAN architecture and data center operations, we keep your physical and network backbone running at peak reliability.',
    tag: 'Infrastructure · Data Centers',
    highlights: [
      'Enterprise Hardware Supply & Assembly',
      'Structured Cabling & Network Topology',
      'Data Center Operations & Monitoring',
      'Zero-Downtime Infrastructure Upgrades',
    ],
  },
  {
    id: 'outsourcing',
    title: 'Outsourcing & IT-Enabled Services',
    shortDesc:
      'Dedicated call centers, back-office support, data processing, CRM assistance, and managed operations across industries.',
    fullDesc:
      'Scale your operational capacity without overhead. Our managed IT-enabled teams integrate seamlessly into your CRM, customer support, and data-processing pipelines with clear SLAs.',
    tag: 'Managed Ops · CRM',
    highlights: [
      'Inbound & Outbound Customer Support',
      'CRM Administration & Pipeline Ops',
      'High-Accuracy Data Processing',
      'Dedicated Back-Office Managed Teams',
    ],
  },
  {
    id: 'training',
    title: 'Training & Consultancy',
    shortDesc:
      'Industry-aligned technical education, corporate upskilling, business advisory, and R&D-driven IT transformation.',
    fullDesc:
      'True to our mission—Cultivating Talent, Growing Careers—we equip engineers and enterprise teams with modern technical skills alongside pragmatic digital transformation consulting.',
    tag: 'Talent · Advisory · R&D',
    highlights: [
      'Job-Ready Technical Bootcamps',
      'Corporate Engineering Upskilling',
      'IT Strategy & Digital Transformation',
      'Research & Development Initiatives',
    ],
    featured: true,
    dark: true,
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: '01',
    title: 'Discover & Align',
    description:
      'We embed with your stakeholders to map operational bottlenecks, technical constraints, and measurable business outcomes.',
    deliverable: 'Technical Blueprint & Roadmap',
  },
  {
    step: '02',
    title: 'Architect & Build',
    description:
      'Tailored software, hardware, and operational workflows engineered with clean, secure, and maintainable foundations.',
    deliverable: 'Production-Ready Systems',
  },
  {
    step: '03',
    title: 'Scale & Empower',
    description:
      'Continuous optimization, managed support, and hands-on training so your organization owns its momentum long-term.',
    deliverable: 'Managed Ops & Team Enablement',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'fintech',
    code: '01',
    name: 'FinTech',
    summary: 'Secure platforms, compliance-ready workflows, and high-availability systems.',
    capabilities: ['Audit-ready APIs', 'Encrypted data pipelines', '24/7 operational monitoring'],
  },
  {
    id: 'retail',
    code: '02',
    name: 'Retail',
    summary: 'Omnichannel commerce, inventory intelligence, and responsive customer ops.',
    capabilities: ['POS & ERP integration', 'CRM & support desks', 'High-traffic storefronts'],
  },
  {
    id: 'startups',
    code: '03',
    name: 'Startups',
    summary: 'Rapid MVP engineering, scalable cloud foundations, and lean technical teams.',
    capabilities: ['Fast product iteration', 'Cloud-native architecture', 'Dedicated engineering pods'],
  },
  {
    id: 'healthcare',
    code: '04',
    name: 'Healthcare',
    summary: 'Reliable infrastructure, data integrity, and streamlined patient operations.',
    capabilities: ['Resilient clinic networks', 'Data processing & back-office', 'Secure record workflows'],
  },
  {
    id: 'manufacturing',
    code: '05',
    name: 'Manufacturing',
    summary: 'Connected plant networks, ERP integrations, and resilient hardware support.',
    capabilities: ['On-site hardware & assembly', 'Plant network management', 'Supply-chain software'],
  },
];

export const WHY_US = [
  {
    title: 'Client-Centric Approach',
    description:
      'We collaborate closely to understand your exact context and deliver tailored solutions—never one-size-fits-all templates.',
  },
  {
    title: 'Multi-Domain Expertise',
    description:
      'A multidisciplinary team experienced across custom software, networking, managed IT, and enterprise consulting.',
  },
  {
    title: 'Scalable & Secure Solutions',
    description:
      'Future-ready architectures engineered with security, uptime, and long-term growth built in from day one.',
  },
  {
    title: 'Innovation Focused',
    description:
      'Continuous research, upskilling, and engineering iteration fuel every product and service we deliver.',
  },
];
