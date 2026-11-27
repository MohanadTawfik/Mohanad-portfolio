export type ProjectCategory = "ai" | "erp" | "fullstack" | "mobile";
export type ProjectStatus = "open_source" | "private_client" | "private_academic";

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured?: boolean;
  periodKey: string;
  titleKey: string;
  summaryKey: string;
  highlightKeys: string[];
  techStack: string[];
  metricBadge: string;
  githubUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  roleKey: string;
  orgKey: string;
  periodKey: string;
  badgeKey?: string;
  bulletKeys: string[];
}

export interface SkillCategory {
  id: "frontend" | "backend" | "ai" | "databases" | "devops";
  titleKey: string;
  items: string[];
}

export interface PublicRepoFallback {
  name: string;
  language: string | null;
  description: string | null;
  homepage?: string | null;
  stargazers_count?: number;
  forks_count?: number;
  pushed_at?: string;
}

export const PROFILE = {
  fullNameEn: "Mohanad Tawfik Sultan Abdulaziz",
  shortNameEn: "Mohanad Abdulaziz",
  initials: "MA",
  email: "mohanad.t.abdulaziz@gmail.com",
  phoneDisplay: "(+967) 775-132-702",
  whatsappDigits: "967775132702",
  githubUsername: "MohanadTawfik",
  githubUrl: "https://github.com/MohanadTawfik",
  linkedinUrl: "https://www.linkedin.com/in/mohanadtawfik",
  linkedinDisplay: "linkedin.com/in/mohanadtawfik",
  timezone: "Asia/Aden",
  countryCode: "YE",
} as const;

export function buildWhatsAppUrl(lang: "en" | "ar"): string {
  const message =
    lang === "ar"
      ? "مرحباً مهند، اطلعت على ملفك الشخصي وأود التحدث معك حول فرصة عمل أو مشروع برمجي."
      : "Hi Mohanad, I visited your portfolio and would like to discuss a role or project with you.";
  return `https://wa.me/${PROFILE.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const STATS = [
  { value: "6+", labelKey: "stats.systems" },
  { value: "15+", labelKey: "stats.clients" },
  { value: "100%", labelKey: "stats.onTime" },
  { value: "40%", labelKey: "stats.automation" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    titleKey: "skills.categories.frontend",
    items: [
      "React.js",
      "JavaScript",
      "Flutter (Dart)",
      "Responsive Design",
      "UI/UX & WCAG Accessibility",
      "DevExpress UI",
    ],
  },
  {
    id: "backend",
    titleKey: "skills.categories.backend",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "Node.js",
      "PHP / Laravel",
      "C# / ASP.NET Core",
      "Java",
      "REST API Design",
      "MVC Architecture",
    ],
  },
  {
    id: "ai",
    titleKey: "skills.categories.ai",
    items: [
      "AI Agents & Tool Calling",
      "n8n Automation Pipelines",
      "Webhooks & Prompt Engineering",
      "Arabic NLP & CAMeLBERT",
      "NER & Text Classification",
      "Sentiment Analysis",
      "XGBoost & K-Means",
      "Deep Learning",
    ],
  },
  {
    id: "databases",
    titleKey: "skills.categories.databases",
    items: [
      "SQL",
      "MySQL",
      "SQL Server",
      "Oracle",
      "MongoDB",
      "SQLite",
      "Entity Framework",
      "Query Optimization",
    ],
  },
  {
    id: "devops",
    titleKey: "skills.categories.devops",
    items: [
      "Docker",
      "Git & GitHub",
      "CLI / Terminal",
      "Postman",
      "VS Code & Visual Studio",
      "Report Builder",
      "Agile / Scrum",
      "UML Modeling",
      "Clean Code",
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "consultant",
    roleKey: "experience.items.consultant.role",
    orgKey: "experience.items.consultant.org",
    periodKey: "experience.items.consultant.period",
    badgeKey: "experience.badges.current",
    bulletKeys: [
      "experience.items.consultant.b1",
      "experience.items.consultant.b2",
      "experience.items.consultant.b3",
    ],
  },
  {
    id: "mohaseb",
    roleKey: "experience.items.mohaseb.role",
    orgKey: "experience.items.mohaseb.org",
    periodKey: "experience.items.mohaseb.period",
    bulletKeys: ["experience.items.mohaseb.b1"],
  },
  {
    id: "oas",
    roleKey: "experience.items.oas.role",
    orgKey: "experience.items.oas.org",
    periodKey: "experience.items.oas.period",
    bulletKeys: ["experience.items.oas.b1"],
  },
  {
    id: "hackathon",
    roleKey: "experience.items.hackathon.role",
    orgKey: "experience.items.hackathon.org",
    periodKey: "experience.items.hackathon.period",
    badgeKey: "experience.badges.secondPlace",
    bulletKeys: ["experience.items.hackathon.b1"],
  },
  {
    id: "albaha",
    roleKey: "experience.items.albaha.role",
    orgKey: "experience.items.albaha.org",
    periodKey: "experience.items.albaha.period",
    bulletKeys: ["experience.items.albaha.b1"],
  },
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: "expenses-ai",
    category: "ai",
    status: "private_academic",
    featured: true,
    periodKey: "projects.items.expenses.period",
    titleKey: "projects.items.expenses.title",
    summaryKey: "projects.items.expenses.summary",
    highlightKeys: [
      "projects.items.expenses.h1",
      "projects.items.expenses.h2",
      "projects.items.expenses.h3",
    ],
    techStack: ["Python", "CAMeLBERT", "FastAPI", "Flutter"],
    metricBadge: "90%+ NER",
  },
  {
    id: "mohaseb-erp",
    category: "erp",
    status: "open_source",
    periodKey: "projects.items.mohaseb.period",
    titleKey: "projects.items.mohaseb.title",
    summaryKey: "projects.items.mohaseb.summary",
    highlightKeys: [
      "projects.items.mohaseb.h1",
      "projects.items.mohaseb.h2",
      "projects.items.mohaseb.h3",
    ],
    techStack: ["C#", ".NET 4.8", "SQL Server", "Entity Framework", "DevExpress"],
    metricBadge: "30% Faster",
    githubUrl: "https://github.com/MohanadTawfik/MOHASEB",
  },
  {
    id: "employees-hr",
    category: "erp",
    status: "open_source",
    periodKey: "projects.items.employees.period",
    titleKey: "projects.items.employees.title",
    summaryKey: "projects.items.employees.summary",
    highlightKeys: [
      "projects.items.employees.h1",
      "projects.items.employees.h2",
      "projects.items.employees.h3",
    ],
    techStack: ["PHP", "MySQL", "JavaScript", "RBAC"],
    metricBadge: "HR Suite",
    githubUrl: "https://github.com/MohanadTawfik/EmployeesManagement",
  },
  {
    id: "nabd-finance",
    category: "mobile",
    status: "open_source",
    periodKey: "projects.items.nabd.period",
    titleKey: "projects.items.nabd.title",
    summaryKey: "projects.items.nabd.summary",
    highlightKeys: [
      "projects.items.nabd.h1",
      "projects.items.nabd.h2",
      "projects.items.nabd.h3",
    ],
    techStack: ["Flutter", "Dart", "Analytics UI"],
    metricBadge: "Mobile App",
    githubUrl: "https://github.com/MohanadTawfik/nabd",
  },
  {
    id: "laundry-system",
    category: "fullstack",
    status: "open_source",
    periodKey: "projects.items.laundry.period",
    titleKey: "projects.items.laundry.title",
    summaryKey: "projects.items.laundry.summary",
    highlightKeys: [
      "projects.items.laundry.h1",
      "projects.items.laundry.h2",
      "projects.items.laundry.h3",
    ],
    techStack: ["PHP", "MySQL / PDO", "Bootstrap", "AR / EN"],
    metricBadge: "Bilingual",
    githubUrl: "https://github.com/MohanadTawfik/Laundry",
  },
  {
    id: "oas",
    category: "ai",
    status: "private_academic",
    periodKey: "projects.items.oas.period",
    titleKey: "projects.items.oas.title",
    summaryKey: "projects.items.oas.summary",
    highlightKeys: [
      "projects.items.oas.h1",
      "projects.items.oas.h2",
      "projects.items.oas.h3",
    ],
    techStack: ["Python", "Flask", "React.js", "K-Means"],
    metricBadge: "85%+ Accuracy",
  },
  {
    id: "plants-diseases",
    category: "fullstack",
    status: "open_source",
    periodKey: "projects.items.plants.period",
    titleKey: "projects.items.plants.title",
    summaryKey: "projects.items.plants.summary",
    highlightKeys: [
      "projects.items.plants.h1",
      "projects.items.plants.h2",
    ],
    techStack: ["React.js", "Tailwind CSS", "Vercel"],
    metricBadge: "Live Demo",
    githubUrl: "https://github.com/MohanadTawfik/diseases-of-plants",
    demoUrl: "https://diseases-of-plants.vercel.app",
  },
  {
    id: "albaha-tourism",
    category: "fullstack",
    status: "private_client",
    periodKey: "projects.items.albaha.period",
    titleKey: "projects.items.albaha.title",
    summaryKey: "projects.items.albaha.summary",
    highlightKeys: ["projects.items.albaha.h1", "projects.items.albaha.h2"],
    techStack: ["PHP", "MySQL", "AJAX", "Multilingual"],
    metricBadge: "+60% Mobile",
  },
];

export const CERTIFICATIONS = [
  { titleKey: "about.certs.c1", year: "2025" },
  { titleKey: "about.certs.c2", year: "2025" },
  { titleKey: "about.certs.c3", year: "2025" },
  { titleKey: "about.certs.c4", year: "2025" },
  { titleKey: "about.certs.c5", year: "2023" },
] as const;

export const GITHUB_REPO_DESCRIPTIONS: Record<string, { en: string; ar: string }> = {
  MOHASEB: {
    en: "C# Windows Forms accounting & ERP suite with general ledger, sales, purchasing, inventory, and SQL Server.",
    ar: "نظام محاسبي وERP متكامل بلغة C# وSQL Server يشمل الأستاذ العام والمبيعات والمشتريات والمخزون.",
  },
  EmployeesManagement: {
    en: "Full-stack PHP & MySQL HR platform for employee records, attendance, assets, leave approvals, and RBAC.",
    ar: "منصة موارد بشرية بـ PHP وMySQL لإدارة الموظفين والحضور والعهد والإجازات والصلاحيات.",
  },
  Laundry: {
    en: "Bilingual AR/EN laundry service & order management web app with customer/staff portals and cart checkout.",
    ar: "نظام إدارة مغاسل ثنائي اللغة (عربي/إنجليزي) بـ PHP وMySQL للطلبات والخدمات والتنبيهات.",
  },
  nabd: {
    en: "Flutter personal finance app to track income, expenses, financial goals, and spending analytics.",
    ar: "تطبيق Flutter لإدارة الشؤون المالية الشخصية وتتبع الدخل والمصروفات والأهداف المالية.",
  },
  "diseases-of-plants": {
    en: "Interactive web guide for plant diseases built with React and Tailwind CSS, deployed on Vercel.",
    ar: "منصة ويب تفاعلية للتعريف بأمراض النباتات مبنية بـ React وTailwind CSS ومنشورة على Vercel.",
  },
  "Smart-eCommerce": {
    en: "PHP & MySQL e-commerce platform with product catalog, shopping cart, user profiles, and admin dashboard.",
    ar: "متجر إلكتروني متكامل بـ PHP وMySQL يضم سلة مشتريات وملفات المستخدمين ولوحة إدارة.",
  },
  kuraimi: {
    en: "Flutter mobile banking interface prototype inspired by Kuraimi financial services.",
    ar: "نموذج واجهة تطبيق مصرفي عبر الجوال مبني باستخدام Flutter وDart.",
  },
  expense_management: {
    en: "Cross-platform Flutter client for personal expense logging and categorization.",
    ar: "تطبيق متعدد المنصات بـ Flutter لتسجيل وتصنيف المصروفات اليومية.",
  },
};

export const PUBLIC_GITHUB_FALLBACK: PublicRepoFallback[] = [
  {
    name: "MOHASEB",
    language: "C#",
    description: "MOHASEB_V1",
    pushed_at: "2026-11-26T12:08:17Z",
  },
  {
    name: "EmployeesManagement",
    language: "PHP",
    description: null,
    pushed_at: "2026-11-26T12:25:49Z",
  },
  {
    name: "Laundry",
    language: "PHP",
    description: null,
    pushed_at: "2026-11-21T20:50:39Z",
  },
  {
    name: "nabd",
    language: "Dart",
    description: null,
    pushed_at: "2025-08-05T23:43:18Z",
  },
  {
    name: "diseases-of-plants",
    language: "CSS",
    description: null,
    homepage: "https://diseases-of-plants.vercel.app",
    pushed_at: "2024-05-02T19:59:24Z",
  },
  {
    name: "Smart-eCommerce",
    language: "PHP",
    description: null,
    pushed_at: "2023-05-27T15:45:07Z",
  },
];