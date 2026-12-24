export const profile = {
  name: 'Dio Adhita Saputra',
  role: 'Senior Frontend Developer',
  company: 'tiket.com',
  location: 'Jakarta, Indonesia',
  timezone: 'UTC+7',
  email: 'dio.adhita@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dio-adhita-saputra',
  github: 'https://github.com/dioas',
  cvUrl: '/Dio-Adhita-Saputra-CV.pdf',
  photo: '/dio.webp',
  headline: 'I build the frontend platform other teams ship on.',
  standfirst:
    "Senior Frontend Developer at tiket.com, Indonesia's largest travel platform. Ten years on design systems, micro-frontend architecture and web performance for products used by millions.",
  metaDescription:
    'Dio Adhita Saputra is a Senior Frontend Developer at tiket.com in Jakarta, working on design systems, micro-frontend architecture and web performance.',
};

export const focus = [
  'React',
  'TypeScript',
  'Next.js',
  'Module Federation',
  'Design Tokens',
  'Web Performance',
  'Accessibility',
];

export const metrics = [
  { value: '10+', label: 'Years in frontend' },
  { value: '5', label: 'Squads shipping independently' },
  { value: '~40%', label: 'Off booking funnel load time' },
  { value: '80%+', label: 'Test coverage held in CI' },
];

/** Live tokens from this site's own theme layer, shown as the design-system tile. */
export const tokenRamp = [
  { name: 'canvas', variable: '--canvas' },
  { name: 'surface', variable: '--surface' },
  { name: 'line', variable: '--line' },
  { name: 'muted', variable: '--muted' },
  { name: 'text', variable: '--text' },
  { name: 'accent', variable: '--accent' },
  { name: 'pop', variable: '--pop' },
];

export const tokenDefaults = { hue: 262, radius: 14 };

/** Hue offsets from --hue, so the whole palette turns with the slider. */
export const hueShifts = [0, 128, 183, -100, 75];

export const architecture = {
  domains: ['Flights', 'Hotels', 'Trains', 'Events', 'Account'],
};

export const perfMethods = [
  'SSR above the fold',
  'Route-level splitting',
  'Bundle audit',
  'Field Core Web Vitals',
];

export type StepIconName =
  | 'swatch'
  | 'contract'
  | 'book'
  | 'merge'
  | 'split'
  | 'shell'
  | 'share'
  | 'gauge'
  | 'server'
  | 'layers'
  | 'search'
  | 'phone';

export type CaseStudy = {
  index: string;
  title: string;
  org: string;
  period: string;
  standfirst: string;
  result: { value: string; label: string };
  steps: { icon: StepIconName; title: string; body: string }[];
  gain: string;
  cost: string;
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    index: '01',
    title: 'A design system five squads actually adopted',
    org: 'tiket.com',
    period: '2020 – present',
    standfirst:
      'One of the initiating engineers, from the token layer up to the components.',
    result: {
      value: '5 squads',
      label: 'start new screens from one system, in internal and customer-facing apps',
    },
    steps: [
      {
        icon: 'swatch',
        title: 'Tokens first',
        body: 'Colour, type and spacing agreed before any component.',
      },
      {
        icon: 'contract',
        title: 'API before code',
        body: 'Props designed as a public contract, because changing them later is expensive.',
      },
      {
        icon: 'book',
        title: 'Documented and tested',
        body: 'Storybook, strict types and visual regression, so adoption never waited on me.',
      },
      {
        icon: 'merge',
        title: 'Migrated while shipping',
        body: 'Rolled out alongside product work, with no feature freeze.',
      },
    ],
    gain: 'Adoption without a freeze',
    cost: 'A long tail of legacy patterns',
    stack: ['React', 'TypeScript', 'Storybook', 'SCSS'],
  },
  {
    index: '02',
    title: 'Letting five teams deploy without a release train',
    org: 'tiket.com',
    period: '2021 – present',
    standfirst: 'A micro-frontend architecture on Webpack Module Federation.',
    result: {
      value: '5 teams',
      label: 'build, version and release their part of the app on their own',
    },
    steps: [
      {
        icon: 'split',
        title: 'Split by product',
        body: 'A team owns a whole user journey, not a slice of the stack.',
      },
      {
        icon: 'shell',
        title: 'One shared shell',
        body: 'Routing, auth and the design system live in one place, so users never see the seams.',
      },
      {
        icon: 'share',
        title: 'One copy of React',
        body: 'Heavy dependencies are pinned and shared across five separate bundles.',
      },
      {
        icon: 'gauge',
        title: 'Budget in CI',
        body: 'A performance budget keeps the extra payload honest.',
      },
    ],
    gain: 'Release independence',
    cost: 'A slightly larger total payload',
    stack: ['Webpack 5', 'Module Federation', 'React', 'Next.js', 'Docker'],
  },
  {
    index: '03',
    title: 'Taking roughly 40% off load time on a booking funnel',
    org: 'tiket.com',
    period: '2022 – present',
    standfirst:
      'A data-heavy flow, mostly used on mid-range Android over mobile data.',
    result: {
      value: '~40%',
      label: 'less page load time, with Core Web Vitals improving across the platform',
    },
    steps: [
      {
        icon: 'server',
        title: 'Server-render the top',
        body: 'What matters above the fold arrives ready to use.',
      },
      {
        icon: 'layers',
        title: 'Load the rest later',
        body: 'Bundles split per route, everything below the fold lazy loaded.',
      },
      {
        icon: 'search',
        title: 'Audit the bundle',
        body: 'Hunted down duplicated and oversized dependencies.',
      },
      {
        icon: 'phone',
        title: 'Measure real phones',
        body: 'Core Web Vitals from the field. The lab never sees a bad connection.',
      },
    ],
    gain: 'A page that is useful sooner',
    cost: 'Below the fold arrives last',
    stack: ['Next.js', 'Webpack', 'React'],
  },
];

export type SideProject = {
  title: string;
  description: string;
  href: string;
  hrefLabel: string;
};

export const sideProjects: SideProject[] = [
  {
    title: 'LRT Jabodebek Route & Schedule',
    description:
      'A web app for checking the next LRT Jabodebek departure, plus full schedules, routes and fares. Built because working out when the next train actually leaves was harder than it needed to be.',
    href: 'https://lrtroute.my.id/',
    hrefLabel: 'lrtroute.my.id',
  },
];

/** Served as its own static page from public/tmii, outside the Next.js app. */
export const tmii = {
  title: 'Jelajah TMII 3D',
  navLabel: 'TMII 3D',
  href: '/tmii/',
  description:
    'An unofficial 3D map of Taman Mini Indonesia Indah, the Jakarta park of regional pavilions. Walk it like an open-world game, search for a place, then follow the route there. Opening hours, ticket prices and events are built in. The map itself is in Indonesian.',
  facts: [
    { value: '103', label: 'Places to find' },
    { value: '33', label: 'Regional pavilions' },
    { value: '4', label: 'Ways to get around' },
  ],
  scenes: [
    { value: 'pagi', label: 'Dawn' },
    { value: 'siang', label: 'Day' },
    { value: 'senja', label: 'Dusk' },
    { value: 'malam', label: 'Night' },
  ],
} as const;

export type Role = {
  role: string;
  company: string;
  period: string;
  /** Decimal years, for the proportional career bar. */
  from: number;
  to?: number;
  note: string;
  highlights?: { value: string; label: string }[];
};

export const roles: Role[] = [
  {
    role: 'Senior Frontend Developer',
    company: 'tiket.com',
    period: 'Oct 2019 – Present',
    from: 2019.75,
    note: 'Beyond the work above: built the partner portal event organisers use to scan tickets, and mentor juniors on frontend and code review standards.',
    highlights: [
      { value: '1,000s', label: 'QR redemptions a day' },
      { value: '80%+', label: 'test coverage in CI/CD' },
      { value: 'Half', label: 'the defects reaching production' },
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Urbanhire',
    period: 'Oct 2017 – Oct 2019',
    from: 2017.75,
    to: 2019.75,
    note: 'Recruitment platform features. Helped set the frontend coding and review standards, and cut page load time across the main product surfaces.',
    highlights: [{ value: '100+', label: 'companies hiring on it' }],
  },
  {
    role: 'Frontend Developer',
    company: 'IndoTrading.com',
    period: 'Dec 2015 – Oct 2017',
    from: 2015.92,
    to: 2017.75,
    note: 'Responsive interfaces for a B2B marketplace connecting Indonesian SMEs with international buyers. Much of it was performance and on-page SEO.',
    highlights: [{ value: 'SEO', label: 'was the whole growth channel' }],
  },
  {
    role: 'Graphic Web Designer',
    company: 'Sukamol',
    period: 'Nov 2014 – Oct 2015',
    from: 2014.83,
    to: 2015.75,
    note: 'Web design and visual assets for a creative studio, then building them out as working interfaces.',
  },
];

export type Note = {
  title: string;
  summary: string;
  date: string;
  href: string;
};

export const notes: Note[] = [];

export const about = [
  "I got here the long way round. My first job title was graphic web designer, and I still think the most interesting problems in frontend sit where design decisions and system decisions meet — which is most of why design systems stuck.",
  'These days the work I care about is the layer underneath the product: the tokens, the boundaries, the budgets. Not the glamorous part, but it decides how fast everyone else gets to move.',
];

export const education = {
  degree: 'Bachelor of Information Technology',
  school: 'BINUS University',
  period: '2011 – 2015',
};

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];
