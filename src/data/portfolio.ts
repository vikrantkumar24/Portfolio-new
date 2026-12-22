export type ProjectCategory = 'all' | 'fullstack' | 'frontend' | 'python' | 'creative';

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface FeaturedProject {
  id: 'nitrrfie' | 'aeromed' | 'vacantdesk';
  repoName: string;
  title: string;
  subtitle: string;
  date: string;
  status: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  overview: string;
  stack: string[];
  specs: ProjectSpec[];
  highlights: string[];
  links: ProjectLink[];
}

export interface ArchiveProject {
  id: string;
  repoName?: string;
  title: string;
  meta: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  stack: string[];
  details: { label: string; value: string }[];
  links: ProjectLink[];
}

export interface HackathonPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  focus?: 'top' | 'center' | 'mid';
}

export interface HackathonEntry {
  id: string;
  title: string;
  event: string;
  trackOrTeam: string;
  roleLabel: string;
  description: string;
  facts: { label: string; value: string }[];
  links: ProjectLink[];
  photos?: HackathonPhoto[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlight?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  location: string;
  description: string;
  href?: string;
}

export interface JourneyStep {
  when: string;
  title: string;
  description: string;
  isCurrent?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  note?: string;
  items: { name: string; learning?: boolean }[];
}

export const PROFILE = {
  name: 'Vikrant Kumar',
  firstName: 'Vikrant',
  lastName: 'Kumar',
  role: 'B.Tech IT student at NIT Raipur & full-stack builder.',
  bio: 'Technical Domain Member at NITRRFIE incubator and Semester 1 Class Representative. I build full-stack campus software, telemetry systems, and real-time web applications — from hackathon sprint to live deployment.',
  location: 'Raipur, CG',
  phone: '7400957245',
  phoneHref: 'tel:+917400957245',
  githubHandle: 'vikrantkumar24',
  githubUrl: 'https://github.com/vikrantkumar24',
  email: 'heyvikrant24@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/vikrantkumar-nitrr/',
  linkedinLabel: 'linkedin.com/in/vikrantkumar-nitrr',
  instagramUrl: 'https://www.instagram.com/by.vikrant/',
  instagramLabel: '@by.vikrant',
  resumeUrl: '/assets/aistudio/Resume_VikrantKumar_e1724b87.pdf',
  photo: '/assets/opt/portrait.png',
  photoAlt: 'Vikrant Kumar smiling in a plaid shirt',
  certificateUrl:
    'https://vikrantkumar24.github.io/portfolio/AI%20ROBOTiX%20CERTIFICATE.pdf',
  snapshotPublicRepos: 10,
};

export const MARQUEE_ITEMS = [
  'Python',
  'C/C++',
  'SQL',
  'HTML/CSS',
  'React 19',
  'Node.js',
  'Tailwind CSS',
  'ROS',
  'Git',
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'nitrrfie',
    repoName: 'NITRRFIE-STORE-new',
    title: 'NIT Raipur Store',
    subtitle: 'Official campus e-commerce platform built inside the NITRRFIE incubator',
    date: '2026',
    status: 'Live',
    category: 'fullstack',
    summary:
      'Built within the NITRRFIE incubator to power official NIT Raipur campus and alumni merchandise — featuring server-computed totals, concurrency protection, real-time cross-session sync via SSE, and privacy-masked order tracking.',
    overview:
      'Created as a flagship full-stack initiative inside the NIT Raipur Foundation for Innovation & Entrepreneurship (NITRRFIE). It replaces manual spreadsheets with an authoritative SQLite (WAL) database, Clerk role-based staff controls, a custom varsity jacket studio, UPI order verification, and synchronized campus/pan-India fulfillment.',
    stack: ['React 19', 'TypeScript', 'Express', 'SQLite (WAL)', 'Clerk Auth', 'Tailwind CSS', 'SSE', 'Vite'],
    specs: [
      {
        label: 'Storefront',
        value: 'Collegiate drops, club collections, persistent wishlists, and an interactive varsity jacket studio.',
      },
      {
        label: 'Commerce',
        value: 'Server-computed totals, concurrency protection, coupon validation, and privacy-masked tracking.',
      },
      {
        label: 'Operations',
        value: 'Clerk role-based staff portal for UPI verification, hostel/courier logistics, and audit logs.',
      },
      {
        label: 'Live sync',
        value: 'Real-time cross-session sync via Server-Sent Events (SSE) with zero manual refreshes.',
      },
    ],
    highlights: [
      'Authoritative server-side pricing and promo calculation eliminate client tampering.',
      'SQLite running in WAL mode provides ACID transactions with zero external DB overhead.',
      'Clerk authentication with server-verified session checks for customer and staff routes.',
      'Supports both NIT Raipur hostel pickup and Pan-India courier fulfillment tracking.',
    ],
    links: [
      { label: 'Open Live Site', href: 'https://nitrrfie-store-new.vercel.app', primary: true },
      { label: 'View on GitHub', href: 'https://github.com/vikrantkumar24/NITRRFIE-STORE-new' },
    ],
  },
  {
    id: 'aeromed',
    repoName: 'AeroMed',
    title: 'AeroMed',
    subtitle: 'NASA Space Apps Challenge 2026 · Team Parallax Tensor',
    date: 'Nov 2026',
    status: 'Live',
    category: 'fullstack',
    summary:
      'Co-developed using NASA open-source data for the NASA Space Apps Challenge 2026 (Raipur). Features labelled biomarker 3D digital twins, visual telemetry dashboards, a three-tier alert protocol, and an AI medical copilot.',
    overview:
      'My responsibilities on Team Parallax Tensor covered the simulation engine, escalation protocol logic, and UI. Rather than generic population averages, AeroMed anchors each astronaut to their own frozen 14-day personal baseline (Median & MAD) before triggering deterministic Watch, Act, and Escalate tiers alongside real-time AI interpretation.',
    stack: ['React 19', 'TypeScript', 'Three.js', 'Express', 'Tailwind CSS', 'NASA Open Data', 'Gemini AI'],
    specs: [
      {
        label: 'Digital twin',
        value: 'Labelled biomarker 3D digital twin in Three.js paired with visual telemetry dashboards.',
      },
      {
        label: 'Protocols',
        value: 'Three-tier escalation engine (Watch, Act, Escalate) driven by deterministic rules.',
      },
      {
        label: 'AI copilot',
        value: 'Real-time health interpretation copilot paired with NASA open-source datasets.',
      },
      {
        label: 'Simulation',
        value: 'Mission replay scrubber, fault injection, and offline-first comms-blackout sync.',
      },
    ],
    highlights: [
      'Owned the simulation engine, escalation protocol logic, and UI for Team Parallax Tensor.',
      'Personal 14-day Median & MAD baseline with strict missing-data quality gates (no zero-filling).',
      'Deterministic Watch, Act, and Escalate alert rules separated cleanly from AI explanations.',
      'Non-diagnostic engineering prototype built with synthetic and NASA open-source data.',
    ],
    links: [
      { label: 'Open Live Site', href: 'https://aeromed-system.vercel.app', primary: true },
      { label: 'View on GitHub', href: 'https://github.com/vikrantkumar24/AeroMed' },
    ],
  },
  {
    id: 'vacantdesk',
    repoName: 'VacantDesk',
    title: 'VacantDesk',
    subtitle: 'CodeUtsava 10.0 Hackathon · Team Runtime Terror',
    date: 'Oct 2026',
    status: 'Live',
    category: 'fullstack',
    summary:
      'A live classroom vacancy tracker for NIT Raipur engineered in 28 hours. Combines Firestore transaction locks (5-min holds), institute email verification, role-based access, and Gemini timetable parsing.',
    overview:
      'Led Team Runtime Terror on the Open Innovation Track at CodeUtsava 10.0, personally engineering the booking engine and conflict resolution logic. Turns static college timetables into an interactive booking matrix so students, CRs, and faculty can locate and reserve free rooms without conflicts.',
    stack: ['React 19', 'Node.js', 'Express', 'Tailwind CSS', 'Firebase Firestore', 'Gemini API', 'Nodemailer'],
    specs: [
      {
        label: 'Booking',
        value: 'Firestore transaction locks prevent double-booking with 5-minute reservation holds.',
      },
      {
        label: 'Security',
        value: 'Institute email verification and server-enforced Student, CR, Faculty, and HOD roles.',
      },
      {
        label: 'AI import',
        value: 'Gemini API parses timetable PDFs and images straight into structured schedules.',
      },
      {
        label: 'Live rooms',
        value: 'Real-time vacancy matrix filterable by floor, capacity, and room amenities.',
      },
    ],
    highlights: [
      'Engineered the booking engine and conflict resolution logic in a 28-hour hackathon sprint.',
      'Institute email verification keeps room reservations strictly inside the campus network.',
      'Automated Nodemailer confirmations notify users immediately on booking changes.',
    ],
    links: [
      { label: 'Open Live Site', href: 'https://vacant-desk.vercel.app', primary: true },
      { label: 'View on GitHub', href: 'https://github.com/vikrantkumar24/VacantDesk' },
    ],
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'robofest',
    repoName: 'ROBOTiX-Landing-page',
    title: "ROBOFEST'26 Portal",
    meta: 'ROBOTiX Club · NIT Raipur',
    year: '2026',
    category: 'frontend',
    summary:
      "Official web portal for Central India's flagship robotics convention and combat tournament by ROBOTiX Club, NIT Raipur. Features scroll-linked kinetic blast doors, rotating HUD reticles, and a procedural Web Audio sound engine.",
    stack: ['React 19', 'TypeScript', 'Framer Motion', 'Tailwind CSS v4', 'Web Audio API'],
    details: [
      { label: 'Motion', value: 'Scroll-driven hydraulic blast door gateway built with Framer Motion transforms.' },
      { label: 'Audio', value: 'Zero-asset procedural Web Audio synthesizer for servo hums, clicks, and drones.' },
      { label: 'Content', value: 'Live countdown clock, tournament arena breakdowns, and tactical rulebook dossiers.' },
    ],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/vikrantkumar24/ROBOTiX-Landing-page', primary: true },
      { label: 'Live Demo', href: 'https://ais-pre-2odm272av6xf2cl2qwhywr-764573346818.asia-southeast1.run.app' },
    ],
  },
  {
    id: 'animexstream',
    title: 'AnimeXStream',
    meta: '500+ users · MySQL · Live IPTV',
    year: '2023',
    category: 'fullstack',
    summary:
      'Built and maintained a live anime streaming platform serving 500+ users, complete with account management, relational catalog storage, custom bulk email notifications, and browser-based IPTV streaming.',
    stack: ['Python', 'MySQL', 'HTML/CSS', 'JavaScript', 'IPTV', 'Bulk Email'],
    details: [
      { label: 'Scale', value: 'Built and operated independently for 500+ users.' },
      { label: 'Accounts', value: 'User signup, session login, and persistent profiles backed by MySQL.' },
      { label: 'Live TV', value: 'Integrated IPTV streaming player and custom bulk email notifications.' },
    ],
    links: [{ label: 'Open Live Site', href: 'https://animexstream.eu.org', primary: true }],
  },
  {
    id: 'railway',
    repoName: 'Railway-Reservation-System',
    title: 'Railway Reservation System',
    meta: 'Python · MySQL',
    year: '2026',
    category: 'python',
    summary:
      'An IRCTC-inspired terminal reservation engine backed by MySQL. Covers account signup, dynamic 6-character CAPTCHA validation, route search, seat inventory checks, fare calculation, cancellations, and PNR tracking.',
    stack: ['Python', 'MySQL', 'SQL JOINs'],
    details: [
      { label: 'Security', value: '10-digit phone validation, login checks, and generated 6-char CAPTCHA codes.' },
      { label: 'Ticketing', value: 'Automatic seat decrements, fare summary, and unique 10-char PNR generation.' },
      { label: 'Queries', value: 'Relational JOIN queries power booking history and instant PNR status lookup.' },
    ],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/vikrantkumar24/Railway-Reservation-System', primary: true },
      {
        label: 'Project Report (PDF)',
        href: 'https://vikrantkumar24.github.io/Railway-Reservation-System/RAILWAY_RESERVATION_SYSTEM.pdf',
      },
      {
        label: 'Source Code (railway.py)',
        href: 'https://vikrantkumar24.github.io/Railway-Reservation-System/railway.py',
      },
    ],
  },
  {
    id: 'nitrrfie-v1',
    repoName: 'NITRRFIE-Store',
    title: 'NITRRFIE Store (First Edition)',
    meta: 'TypeScript · React · Prototype',
    year: '2026',
    category: 'frontend',
    summary:
      'The initial campus merchandise storefront concept for NIT Raipur featuring oversized tees, varsity hoodies, club drops, and accessories — later evolved into the full operations suite in NITRRFIE-STORE-new.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite'],
    details: [
      { label: 'Role', value: 'Foundation prototype that validated campus apparel UX before the server rewrite.' },
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/vikrantkumar24/NITRRFIE-Store', primary: true }],
  },
  {
    id: 'clones',
    title: 'Streaming Interface Clones',
    meta: 'Frontend · CSS Grid · DOM',
    year: '2022',
    category: 'frontend',
    summary:
      'Recreated Netflix, YouTube, and Spotify user interfaces from scratch to sharpen responsive CSS layout architecture, Grid systems, and interactive DOM state handling.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    details: [],
    links: [],
  },
  {
    id: 'chat',
    title: 'Chat Application',
    meta: 'JavaScript · UI Experiment',
    year: '2022',
    category: 'frontend',
    summary:
      'A lightweight messaging interface focused on clean conversation layouts and responsive client-side interactions.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    details: [],
    links: [],
  },
  {
    id: 'weather',
    title: 'Weather Utility',
    meta: 'JavaScript · API Integration',
    year: '2022',
    category: 'frontend',
    summary: 'A concise forecast utility fetching and displaying meteorological readings with minimal visual clutter.',
    stack: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    details: [],
    links: [],
  },
  {
    id: 'media',
    title: 'Video Editing & Graphic Design',
    meta: 'Creative Work · UI/UX · YouTube',
    year: '2023',
    category: 'creative',
    summary:
      'Handled UI/UX prototyping, graphic design (Snapseed, ibis Paint X), video editing, and YouTube channel management alongside software development.',
    stack: ['UI/UX Prototyping', 'Snapseed', 'ibis Paint X', 'Video Editing'],
    details: [],
    links: [],
  },
];

export const HACKATHONS: HackathonEntry[] = [
  {
    id: 'nasa-space-apps',
    title: 'NASA Space Apps Challenge 2026',
    event: 'Raipur Local Event',
    trackOrTeam: 'Team Parallax Tensor',
    roleLabel: 'Team Member · Nov 2026',
    description:
      'Co-developed AeroMed using NASA open-source data — an astronaut health monitoring platform featuring labelled biomarker 3D digital twins, visual telemetry dashboards, a three-tier Watch/Act/Escalate alert protocol, and an AI medical copilot.',
    facts: [
      { label: 'Dates', value: '14–15 Nov 2026' },
      { label: 'Location', value: 'Raipur, CG' },
      { label: 'Team', value: 'Parallax Tensor' },
      { label: 'Ownership', value: 'Sim engine & UI' },
      { label: 'Recognition', value: 'Galactic Problem Solver' },
      { label: 'Shipped', value: 'AeroMed' },
    ],
    links: [
      { label: 'View AeroMed on GitHub', href: 'https://github.com/vikrantkumar24/AeroMed', primary: true },
      { label: 'Open Live Site', href: 'https://aeromed-system.vercel.app' },
    ],
    photos: [
      {
        src: '/assets/opt/nasa-cert.jpg',
        alt: '2026 NASA Space Apps Challenge Galactic Problem Solver certificate awarded to Vikrant Kumar',
        caption: 'Galactic Problem Solver Certificate · Nov 14–15, 2026',
        width: 1056,
        height: 816,
        focus: 'center',
      },
      {
        src: '/assets/opt/nasa-kit.jpg',
        alt: 'NASA International Space Apps Challenge participant badge and stickers at NIT Raipur',
        caption: 'Participant kit & stickers · Innovation-Cell NITRR',
        width: 1280,
        height: 1048,
        focus: 'center',
      },
    ],
  },
  {
    id: 'codeutsava',
    title: 'CodeUtsava 10.0',
    event: 'Open Innovation Track',
    trackOrTeam: 'Team Runtime Terror',
    roleLabel: 'Team Lead · Oct 2026',
    description:
      "Central India's largest hackathon: 28 hours of non-stop building. Led Team Runtime Terror to ship VacantDesk — a live classroom vacancy tracker for NIT Raipur — personally engineering the booking engine and conflict resolution logic.",
    facts: [
      { label: 'Dates', value: '3–4 Oct 2026' },
      { label: 'Duration', value: '28 hours non-stop' },
      { label: 'Team', value: 'Runtime Terror' },
      { label: 'Role', value: 'Team lead' },
      { label: 'Ownership', value: 'Booking & conflicts' },
      { label: 'Shipped', value: 'VacantDesk' },
    ],
    links: [
      { label: 'View VacantDesk on GitHub', href: 'https://github.com/vikrantkumar24/VacantDesk', primary: true },
      { label: 'Open Live Site', href: 'https://vacant-desk.vercel.app' },
    ],
    photos: [
      {
        src: '/assets/opt/codeutsava-team.jpg',
        alt: 'Team Runtime Terror wearing CodeUtsava X.0 t-shirts during the hackathon',
        caption: 'Team Runtime Terror · CodeUtsava X.0',
        width: 1280,
        height: 853,
        focus: 'top',
      },
      {
        src: '/assets/opt/codeutsava-desk.jpg',
        alt: 'Hackathon workstation desk with laptop, notebook, and handmade Runtime Terror standee',
        caption: 'Our 28-hour desk setup',
        width: 1280,
        height: 720,
        focus: 'mid',
      },
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    role: 'Technical Domain Member',
    organization: 'NIT Raipur Foundation for Innovation & Entrepreneurship (NITRRFIE)',
    period: 'Sep 2026 – Present',
    location: 'Raipur, CG',
    description:
      'Build full-stack campus software initiatives, including the official NIT Raipur Store platform, within the institute incubator.',
    highlight: true,
  },
  {
    role: 'Class Representative (Semester 1)',
    organization: 'National Institute of Technology Raipur',
    period: 'Aug 2026 – Dec 2026',
    location: 'Raipur, CG',
    description:
      'Served as primary liaison between students (CSE, IT, Metallurgy) and faculty, coordinating academic schedules and communications.',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: 'National Institute of Technology (NIT) Raipur',
    degree: 'Bachelor of Technology in Information Technology',
    period: 'July 2026 – May 2030 (Expected)',
    location: 'Raipur, CG',
    score: 'B.Tech IT',
  },
  {
    institution: 'Shri Shankaracharya Vidyalaya (CBSE)',
    degree: 'Senior Secondary & Secondary Education',
    period: '2024 – May 2026',
    location: 'Bhilai, CG',
    score: 'Class 12: 91.6% · Class 10: 95.4%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Galactic Problem Solver — NASA Space Apps Challenge',
    issuer: 'NASA Space Apps Challenge',
    date: 'Nov 14–15, 2026',
    location: 'Raipur, CG',
    description:
      'Recognized for participation and efforts addressing challenges on Earth and in space by co-developing AeroMed with Team Parallax Tensor.',
    href: '/assets/opt/nasa-cert.jpg',
  },
  {
    title: 'AI, ROBOTiX and Industry 4.0 for Innovation',
    issuer: 'ROBOTiX Club, NIT Raipur',
    date: 'Aug 2026',
    location: 'Raipur, CG',
    description:
      'Five-day workshop covering AI, robotics, and Industry 4.0, with hands-on ROS, Gazebo, and Rviz.',
    href: 'https://vikrantkumar24.github.io/portfolio/AI%20ROBOTiX%20CERTIFICATE.pdf',
  },
];

export const JOURNEY: JourneyStep[] = [
  {
    when: 'Class 8',
    title: 'First steps in web development',
    description:
      'Started with HTML, CSS, and vanilla JavaScript. Built a chat interface, calculator, weather utility, and layout clones of YouTube, Spotify, and Netflix.',
  },
  {
    when: '2023',
    title: 'AnimeXStream (500+ users) & media',
    description:
      'Shipped and maintained a live streaming platform with Python, MySQL, custom bulk email notifications, and IPTV streaming alongside video editing and graphic design.',
  },
  {
    when: '2024 – May 2026',
    title: 'Boards & Python + SQL systems',
    description:
      'Scored 95.4% in Class 10 and 91.6% in Class 12 (CBSE) at Shri Shankaracharya Vidyalaya while building a MySQL-backed railway reservation engine in Python.',
  },
  {
    when: 'Aug – Sep 2026',
    title: 'Starting B.Tech IT at NIT Raipur',
    description:
      'Completed the 5-day AI, ROBOTiX & Industry 4.0 workshop (ROS, Gazebo, Rviz), served as Semester 1 Class Representative, and joined NITRRFIE as a Technical Domain Member.',
  },
  {
    when: 'Oct – Nov 2026',
    title: 'Hackathons: CodeUtsava 10.0 & NASA Space Apps',
    description:
      'Led Team Runtime Terror to build VacantDesk in 28 hours, built the ROBOFEST’26 portal, and co-developed AeroMed using NASA open-source data on Team Parallax Tensor.',
  },
  {
    when: 'Dec 2026 · Now',
    title: 'Shipping NIT Raipur Store & core CS',
    description:
      'Operating the full-stack NITRRFIE Store with SQLite (WAL), SSE real-time sync, and Clerk role controls while deepening C/C++, Java, and data structures.',
    isCurrent: true,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: [
      { name: 'Python' },
      { name: 'C/C++' },
      { name: 'SQL (MySQL, SQLite)' },
      { name: 'HTML/CSS' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    items: [
      { name: 'React 19' },
      { name: 'Node.js' },
      { name: 'Express 4' },
      { name: 'Vite' },
      { name: 'Tailwind CSS' },
      { name: 'Bootstrap' },
      { name: 'ROS' },
    ],
  },
  {
    id: 'cloud',
    title: 'Developer Tools & Cloud',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Clerk Auth' },
      { name: 'Firebase' },
      { name: 'SQLite (WAL)' },
      { name: 'SSE' },
      { name: 'Vercel' },
      { name: 'Render' },
      { name: 'Aiven Cloud' },
      { name: 'Gazebo' },
      { name: 'Rviz' },
    ],
  },
  {
    id: 'creative',
    title: 'Creative Tools',
    items: [
      { name: 'UI/UX Prototyping' },
      { name: 'Graphic Design (Snapseed, ibis Paint X)' },
      { name: 'Video Editing' },
    ],
  },
];
