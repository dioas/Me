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
  { name: 'raised', variable: '--raised' },
  { name: 'line', variable: '--line' },
  { name: 'muted', variable: '--muted' },
  { name: 'text', variable: '--text' },
  { name: 'accent', variable: '--accent' },
];

export const architecture = {
  shell: 'App shell — routing · auth · design-system runtime',
  domains: ['Flights', 'Hotels', 'Trains', 'Events', 'Account'],
};

export const perfMethods = [
  'SSR above the fold',
  'Route-level splitting',
  'Bundle audit',
  'Field Core Web Vitals',
];

export type CaseStudy = {
  index: string;
  title: string;
  org: string;
  period: string;
  standfirst: string;
  problem: string;
  approach: string[];
  outcome: string;
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    index: '01',
    title: 'A design system five squads actually adopted',
    org: 'tiket.com',
    period: '2020 – present',
    standfirst:
      'One of the initiating engineers on the company design system, from the token layer up to the components now running across internal and customer-facing apps.',
    problem:
      'Flights, hotels, trains and events each carried their own buttons, date pickers and form patterns. Every new surface restarted the same interface decisions, and the drift between squads was permanent rather than occasional.',
    approach: [
      'Settled the token layer first — colour, type and spacing as the contract — so components had something stable to compose against.',
      'Designed the component API surface before writing components, treating it as a public interface that would be expensive to change later.',
      'Documented everything in Storybook with strict typing and visual regression, so adoption did not depend on me being in the room to explain it.',
      'Ran the migration alongside product delivery rather than asking for a freeze, which meant accepting a long tail of legacy patterns.',
    ],
    outcome:
      'Reusable components adopted across multiple internal and customer-facing applications. New surfaces now start from the system instead of from scratch.',
    stack: ['React', 'TypeScript', 'Storybook', 'SCSS'],
  },
  {
    index: '02',
    title: 'Letting five teams deploy without a release train',
    org: 'tiket.com',
    period: '2021 – present',
    standfirst:
      'A micro-frontend architecture on Webpack Module Federation, drawn around product domains rather than technical layers.',
    problem:
      'A single frontend deployment coupled every team to the same release. One squad running late held everyone else back, and the cost of that coordination grew with each team added.',
    approach: [
      'Split on product domain boundaries rather than technical layers, so a team owns a whole user journey instead of a slice of the stack.',
      'Built a shared shell that owns routing, auth and the design system runtime, keeping the seams invisible to users.',
      'Pinned and shared the heavy dependencies so five independently built bundles do not ship five copies of React.',
      'Accepted a slightly larger total payload in exchange for release independence, then put a performance budget in CI to keep that trade honest.',
    ],
    outcome:
      'Five product teams build, version and release their areas of the app independently.',
    stack: ['Webpack 5', 'Module Federation', 'React', 'Next.js', 'Docker'],
  },
  {
    index: '03',
    title: 'Taking roughly 40% off load time on a booking funnel',
    org: 'tiket.com',
    period: '2022 – present',
    standfirst:
      'Platform-wide performance work on a flow that is data heavy by nature and mostly used on mid-range Android over mobile data.',
    problem:
      'Travel search is expensive: large result sets, third-party scripts, and a funnel where every extra second costs conversion. The slow paths were spread across the platform rather than concentrated in one bad page.',
    approach: [
      'Server-rendered what mattered above the fold and deferred the rest, so the funnel became useful before it became complete.',
      'Split bundles at the route level and lazy loaded everything below the fold.',
      'Audited the bundle for duplicated and oversized dependencies, which is usually where the easy weight hides.',
      'Tracked Core Web Vitals in the field rather than lab scores, because the lab never sees a mid-range phone on a bad connection.',
    ],
    outcome:
      'Around 40% reduction in page load time, with Core Web Vitals improving across the platform.',
    stack: ['Next.js', 'Webpack', 'React'],
  },
];

export type SideProject = {
  title: string;
  standfirst: string;
  description: string;
  stack: string[];
  href: string;
  hrefLabel: string;
};

export const sideProjects: SideProject[] = [
  {
    title: 'LRT Jabodebek Route & Schedule',
    standfirst: 'Live · public',
    description:
      'A web app for checking the next LRT Jabodebek departure, plus full schedules, routes and fares. Built because working out when the next train actually leaves was harder than it needed to be. Small, fast, and the one piece of my work anyone can open.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    href: 'https://lrtroute.my.id/',
    hrefLabel: 'lrtroute.my.id',
  },
];

export type Role = {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  note: string;
};

export const roles: Role[] = [
  {
    role: 'Senior Frontend Developer',
    company: 'tiket.com',
    period: 'Oct 2019 – Present',
    current: true,
    note: "Beyond the work above: built the event organiser partner portal with realtime QR scanning that clears thousands of redemptions a day, held test coverage above 80% behind automated CI/CD which halved the defects reaching production, and mentor juniors on the team's frontend and code review standards.",
  },
  {
    role: 'Frontend Developer',
    company: 'Urbanhire',
    period: 'Oct 2017 – Oct 2019',
    note: 'Recruitment platform features used by more than 100 companies to run their hiring. Helped set the frontend coding and review standards, and cut page load time across the main product surfaces.',
  },
  {
    role: 'Frontend Developer',
    company: 'IndoTrading.com',
    period: 'Dec 2015 – Oct 2017',
    note: 'Responsive interfaces for a B2B marketplace connecting Indonesian SMEs with international buyers. A lot of the work went into performance and on-page SEO, where organic search was the whole growth channel.',
  },
  {
    role: 'Graphic Web Designer',
    company: 'Sukamol',
    period: 'Nov 2014 – Oct 2015',
    note: 'Web design and visual assets for client projects at a creative studio, then building them out as working frontend interfaces.',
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
