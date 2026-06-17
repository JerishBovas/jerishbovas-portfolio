/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the single source of truth for everything shown on the site.
 *  Edit the values below to update copy, projects, skills, links, etc.
 *  Content is based on Jerish's résumé (June 2026) + public GitHub data.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Social = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "instagram" | "youtube" | "mail";
};

export type Project = {
  title: string;
  blurb: string;
  description: string;
  tags: string[];
  category: "Mobile" | "Web" | "Desktop" | "Backend";
  featured?: boolean;
  highlight?: string; // optional metric, e.g. "1,000+ downloads"
  accent: string; // tailwind gradient (from-… to-…)
  links: { label: string; href: string; kind: "github" | "live" | "appstore" | "playstore" }[];
};

export type SkillGroup = {
  name: string;
  icon: "cloud" | "code" | "smartphone" | "layout" | "server" | "database";
  items: string[];
};

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  location?: string;
  highlights: string[];
};

export type EducationItem = {
  title: string;
  org: string;
  detail?: string;
  kind: "education" | "certification";
};

/* ── Profile ──────────────────────────────────────────────────────────────── */

export const profile = {
  name: "Jerish Bovas",
  fullName: "Jerish Bradly Bovas",
  role: "Software Developer",
  tagline: "I build secure cloud solutions, REST APIs & cross-platform apps.",
  intro:
    "Software developer in Toronto with 6+ years across web, mobile and cloud. I specialize in C#, .NET and Microsoft Azure — building secure REST APIs, Microsoft Sentinel data connectors and cross-platform apps that scale.",
  location: "Toronto, Ontario, Canada",
  available: true,
  availabilityNote: "Open to new opportunities",
  email: "jerishbovas@gmail.com",
  phone: "+1 437-247-9838",
  resumeUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/JerishBovas", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jerishbovas/", icon: "linkedin" },
    { label: "X", href: "https://twitter.com/BovasJerish", icon: "twitter" },
    { label: "Instagram", href: "https://www.instagram.com/bradlyjerish/", icon: "instagram" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UChPApQMTIOvdRR9M7VMPxDw", icon: "youtube" },
  ] satisfies Social[],
} as const;

/* ── Quick stats (hero) ───────────────────────────────────────────────────── */

export const stats: { value: string; label: string }[] = [
  { value: "6+", label: "Years of experience" },
  { value: "1K+", label: "App Store downloads" },
  { value: "20+", label: "Projects shipped" },
  { value: "Azure", label: "Certified Developer" },
];

/* ── About ────────────────────────────────────────────────────────────────── */

export const about = {
  heading: "About",
  paragraphs: [
    "I'm Jerish — an experienced software developer with over 6 years building for web, mobile and the cloud. I'm highly skilled in C#, .NET and Microsoft Azure, with a strong focus on designing secure REST APIs and integrating cloud solutions that hold up in production.",
    "These days I work deep in the Microsoft ecosystem: building Microsoft Sentinel data connectors, authoring ARM templates, and using KQL for security analytics — alongside a broad IT background spanning the full Microsoft 365 platform, AWS, server management and DevOps.",
    "I also love the product side: cross-platform mobile apps with Flutter, React Native and SwiftUI, where I get to sweat the details on UX, performance and clean architecture.",
  ],
  highlights: [
    "Azure Developer Associate (Microsoft Certified)",
    "Secure REST APIs with C# & .NET Core",
    "Microsoft Sentinel connectors, ARM templates & KQL",
    "Cross-platform mobile: Flutter, React Native, SwiftUI",
  ],
};

/* ── Skills ───────────────────────────────────────────────────────────────── */

export const skills: SkillGroup[] = [
  {
    name: "Cloud & Security",
    icon: "cloud",
    items: ["Microsoft Azure (Certified)", "Microsoft Sentinel", "Data Connectors", "KQL", "ARM Templates", "AWS", "GCP"],
  },
  {
    name: "Languages & Backend",
    icon: "code",
    items: ["C#", ".NET Core", "REST APIs", "Node.js", "Python", "Java"],
  },
  {
    name: "Front-end & Mobile",
    icon: "smartphone",
    items: ["Flutter", "React Native", "Swift", "SwiftUI", "React", "Angular", "JavaScript"],
  },
  {
    name: "Microsoft 365",
    icon: "layout",
    items: ["Power Automate", "Power BI", "Intune", "SharePoint", "Graph API"],
  },
  {
    name: "DevOps & Infra",
    icon: "server",
    items: ["Docker", "Kubernetes", "CI/CD", "Terraform", "Server Management", "Networking"],
  },
  {
    name: "Databases",
    icon: "database",
    items: ["SQL Server", "Azure SQL", "Azure Cosmos DB", "MongoDB", "MySQL"],
  },
];

/* ── Projects ─────────────────────────────────────────────────────────────── */

export const projects: Project[] = [
  {
    title: "Scavenger Hunt",
    category: "Mobile",
    featured: true,
    highlight: "1,000+ downloads",
    blurb: "A location-based treasure-hunt game for iOS.",
    description:
      "A real-world interactive iOS game built with Swift & SwiftUI that surpassed 1,000 downloads on the App Store, backed by a scalable .NET REST API managing user progress, location data and game logic.",
    tags: ["Swift", "SwiftUI", ".NET", "Azure", "REST API"],
    accent: "from-blue-500 to-cyan-400",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/scavenger-hunt/id1631131971", kind: "appstore" },
      { label: "iOS Source", href: "https://github.com/JerishBovas/ScavengerHunt_iOS", kind: "github" },
      { label: "API Source", href: "https://github.com/JerishBovas/ScavengerHuntAPI", kind: "github" },
    ],
  },
  {
    title: "Expense Tracker",
    category: "Mobile",
    featured: true,
    blurb: "Cross-platform expense management, Flutter + .NET.",
    description:
      "A full-stack expense-management app with a cross-platform Flutter front-end and a secure .NET web backend handling REST requests, user authentication and real-time data synchronization.",
    tags: ["Flutter", "Dart", ".NET", "REST API", "Auth"],
    accent: "from-emerald-500 to-teal-400",
    links: [],
  },
  {
    title: "SpaceX Missions",
    category: "Web",
    featured: true,
    blurb: "Browse every SpaceX launch in a sleek Angular app.",
    description:
      "A web app built with Angular and the public SpaceX API to explore past and upcoming missions, rockets and launch details — with a fast, responsive UI.",
    tags: ["Angular", "TypeScript", "SpaceX API", "RxJS"],
    accent: "from-sky-500 to-cyan-400",
    links: [
      { label: "Live Site", href: "https://spacex.jerishbovas.com", kind: "live" },
      { label: "Source", href: "https://github.com/JerishBovas/SpaceX-Missions", kind: "github" },
    ],
  },
  {
    title: "Weather App",
    category: "Mobile",
    blurb: "Cross-platform weather, built once with React Native.",
    description:
      "A cross-platform weather application built with React Native (Expo) and the OpenWeatherMap API — published to both the App Store and Google Play from a single codebase.",
    tags: ["React Native", "Expo", "JavaScript"],
    accent: "from-amber-400 to-orange-500",
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/weather-app-rn/id1600376727", kind: "appstore" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.jerishbovas.weatherapplication", kind: "playstore" },
      { label: "Source", href: "https://github.com/JerishBovas/WeatherApplication-ReactNative", kind: "github" },
    ],
  },
  {
    title: "Stock Market Data",
    category: "Backend",
    blurb: "A .NET pipeline for fetching & storing market data.",
    description:
      "A .NET application that uses the Financial Modeling Prep API to fetch and persist stock-market data into a SQL Server database — the foundation for a stock-market learning simulator.",
    tags: [".NET", "C#", "SQL Server", "FMP API"],
    accent: "from-indigo-500 to-blue-500",
    links: [{ label: "Source", href: "https://github.com/JerishBovas/StockMarketData", kind: "github" }],
  },
  {
    title: "Curiosity",
    category: "Desktop",
    blurb: "A native SwiftUI Reddit client for macOS.",
    description:
      "A Reddit client for macOS Big Sur built entirely in SwiftUI — bringing a clean, native browsing experience to the desktop.",
    tags: ["Swift", "SwiftUI", "macOS"],
    accent: "from-indigo-500 to-sky-400",
    links: [{ label: "Source", href: "https://github.com/JerishBovas/RedditOS", kind: "github" }],
  },
];

/* ── Professional experience ──────────────────────────────────────────────── */

export const experience: ExperienceItem[] = [
  {
    period: "Jun 2023 — Present",
    role: "Software Developer",
    company: "Five Stones Network Services",
    location: "Toronto, ON",
    highlights: [
      "Design and build scalable REST APIs with C# and .NET to integrate external data sources securely.",
      "Develop custom Data Connectors for Microsoft Sentinel to strengthen security monitoring and data integration.",
      "Author and deploy ARM Templates to automate Azure resource provisioning; analyze security data with KQL.",
      "Build internal apps and automations across the Microsoft 365 ecosystem (Power Automate, Power BI, Intune, Graph API).",
      "Manage and optimize Azure cloud solutions for high availability, security and performance.",
    ],
  },
  {
    period: "Sep 2021 — Apr 2022",
    role: "Software Developer",
    company: "GDG Toronto",
    location: "Toronto, ON",
    highlights: [
      "Led development of a secure, cloud-hosted chatbot deployed on Azure App Service and Azure Functions.",
      "Built and maintained backend services with .NET and Node.js, focused on scalability and secure authentication.",
      "Collaborated with cross-functional teams to troubleshoot, optimize and maintain cloud-based applications.",
      "Assisted with server administration and network management to keep deployment pipelines running smoothly.",
    ],
  },
];

/* ── Education & certifications ────────────────────────────────────────────── */

export const education: EducationItem[] = [
  {
    title: "Azure Developer Associate",
    org: "Microsoft",
    detail: "Certification",
    kind: "certification",
  },
  {
    title: "Software Engineering Technology",
    org: "McMaster University",
    kind: "education",
  },
  {
    title: "Computer Programming & Analysis",
    org: "George Brown College",
    detail: "GPA 3.73 (93%) · Dean's Award",
    kind: "education",
  },
];

/* ── Nav sections ─────────────────────────────────────────────────────────── */

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
