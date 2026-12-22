// =============================================================================
// SAM PRAKASH S — REAL PORTFOLIO DATA
// Sourced directly from Sam Prakash S's resume PDF and public GitHub profile
// (https://github.com/mr-sam2004).
// =============================================================================

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack' | 'Frontend' | 'Systems' | 'AI & Full-Stack';
  year: string;
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: string;
  motif: 'grid' | 'waves' | 'nodes' | 'bars';
  image?: string;
  isScreenshot?: boolean;
  previewType?: 'terminal' | 'healthcheck';
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  impact: string[];
  stack: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  detail: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface AchievementItem {
  index: string;
  title: string;
  detail: string;
  tag: string;
}

export const PROFILE = {
  firstName: 'Sam',
  lastName: 'Prakash S',
  fullName: 'Sam Prakash S',
  monogram: 'SP',
  role: 'Software Engineer · .NET / React / Azure',
  headlineTop: 'Building',
  headlineAccent: 'reliable',
  headlineBottom: 'full-stack software.',
  availability: 'Software Engineer @ Telliant Systems',
  location: 'Chennai, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  email: 'samprakash.s2004@gmail.com',
  phone: '+91 9361588615',
  linkedin: 'https://www.linkedin.com/in/samprakash02/',
  github: 'https://github.com/mr-sam2004',
  githubHandle: 'mr-sam2004',
  publicReposCount: 10,
  resumeUrl: '/Sam_Prakash_Resume.pdf',
  heroVideoUrl: '', // Drop a Higgsfield MP4 into /public/hero.mp4 and set '/hero.mp4'
  introShort:
    'Software Engineer at Telliant Systems who grew from a six-month internship into a full-time role. Focused on .NET, ASP.NET Core, React, SQL Server, and Microsoft Azure — backed by Java, Python, and hands-on product builds.',
  bioParagraphs: [
    'I am a Software Engineer at Telliant Systems in Chennai, having transitioned into a full-time role after completing a six-month engineering internship with the team.',
    'My core work centers on .NET and full-stack web engineering with C#, ASP.NET Core, React, Microsoft SQL Server, and Microsoft Azure — complemented by solid foundations in Java, Python, JavaScript, HTML, CSS, and UI/UX design in Figma.',
    'Alongside engineering, I am a two-time Smart India Hackathon (SIH) top-five college finalist (2023 & 2024), a former Tamil Nadu state-level football player (Under-14 and Under-17), and someone who enjoys leading teams and shipping software that helps real people.',
  ],
  principles: [
    {
      index: '01',
      title: 'Full-stack ownership',
      body: 'From React interfaces and Figma flows to ASP.NET Core / Spring Boot APIs and SQL Server schemas, I build across the entire slice.',
    },
    {
      index: '02',
      title: 'Software that helps people',
      body: 'My flagship builds focus on cognitive retraining for children, accessible digital healthcare, and clean student record systems.',
    },
    {
      index: '03',
      title: 'Team-first execution',
      body: 'Shaped by state-level football, leading the Infosys Springboard 5.0 cohort team, and coordinating major college events.',
    },
  ],
  metrics: [
    { label: 'Role', value: 'SE @ Telliant' },
    { label: 'Stack', value: '.NET · React · Azure' },
    { label: 'Base', value: 'Chennai, IN' },
    { label: 'GitHub', value: '10 Public Repos' },
  ],
  isPlaceholderNotice: false,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cognicare-plus',
    index: '01',
    title: 'CogniCare+',
    subtitle: 'Computerized Cognitive Retraining Program for Children with Disabilities',
    category: 'Full-Stack',
    year: '2025 — Present',
    role: 'Full-Stack Developer',
    description:
      'A web-based cognitive therapy and retraining platform built to help doctors, parents, and children collaborate on personalized training modules, listening and decision-making exercises, VR video assignments, and feedback-driven progress tracking.',
    highlights: [
      'Four role-based experiences: Admin, Doctor, Parent, and Child with JWT security',
      'Personalized modules covering listening, decision-making, and problem-solving',
      'Progress analytics with Chart.js, prescription PDF downloads, and reward leaderboards',
    ],
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Spring Boot 3.2', 'SQL Server', 'JWT'],
    repoUrl: 'https://github.com/mr-sam2004/CogniCare-',
    accent: '#ff4d1c',
    motif: 'grid',
    image: '/projects/cognicare.png',
    isScreenshot: true,
  },
  {
    id: 'therapykids-plus',
    index: '02',
    title: 'TherapyKids+',
    subtitle: 'Pediatric therapy platform with Python FastAPI emotion & focus AI',
    category: 'AI & Full-Stack',
    year: '2025 — 2026',
    role: 'Final Year Project Lead',
    description:
      'Multi-service full-stack therapy platform uniting a React + Tailwind frontend, a Java Spring Boot backend, and a dedicated Python FastAPI microservice for real-time emotion and focus inference during guided therapy sessions.',
    highlights: [
      'Three-tier architecture: React frontend, Spring Boot API, and Python FastAPI AI service',
      '20+ age-adapted therapy modules assignable by clinicians after admin approval',
      'Real-time focus and emotion monitoring integrated with JWT-secured role dashboards',
    ],
    stack: ['React', 'Tailwind CSS', 'Spring Boot', 'Python FastAPI', 'JPA', 'JWT'],
    repoUrl: 'https://github.com/mr-sam2004/Final_Year_project',
    accent: '#c9a26b',
    motif: 'nodes',
    image: '/projects/therapykids.png',
    isScreenshot: true,
  },
  {
    id: 'smartcare-plus',
    index: '03',
    title: 'SmartCare+',
    subtitle: 'Digital healthcare management platform for patients & clinicians',
    category: 'Full-Stack',
    year: '2025 — 2026',
    role: 'Full-Stack Developer',
    description:
      'A full-stack healthcare management system connecting patients, doctors, and administrators with medical reports, scheduled medication reminders, appointment booking, file uploads, and emergency alert workflows.',
    highlights: [
      'React 18 + Axios frontend wired to Spring Boot 3.1.5 and SQL Server 2019+',
      'Automated medication reminders with scheduled tasks and Spring Mail notifications',
      'Secure JWT authentication, file upload storage, and role-aware clinical views',
    ],
    stack: ['React 18', 'Axios', 'Java 17', 'Spring Boot', 'SQL Server', 'JWT'],
    repoUrl: 'https://github.com/mr-sam2004/SmartCare-',
    accent: '#7ea29e',
    motif: 'waves',
    image: '/projects/smartcare.png',
    isScreenshot: true,
  },
  {
    id: 'healthcheckpro',
    index: '04',
    title: 'HealthCheckPro',
    subtitle: 'Holistic web-based health assessment & leaderboard system',
    category: 'Frontend',
    year: 'Oct — Dec 2024',
    role: 'Developer',
    description:
      'Created a comprehensive web-based health assessment application evaluating mental well-being, nutrition, physical fitness, lifestyle habits, and key biomarkers — turning user inputs into personalized feedback and a competitive leaderboard.',
    highlights: [
      'Covers five wellness pillars: mental well-being, nutrition, fitness, lifestyle, biomarkers',
      'Generates tailored feedback summaries based on each user assessment',
      'Features a leaderboard to encourage consistency and healthy engagement',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'UI/UX Design'],
    accent: '#ebe9e1',
    motif: 'bars',
    previewType: 'healthcheck',
  },
  {
    id: 'student-management-system',
    index: '05',
    title: 'Student Management System',
    subtitle: 'Modular object-oriented student record manager in Java',
    category: 'Systems',
    year: 'Aug — Sep 2025',
    role: 'Java Developer',
    description:
      'A clean, modular Java application built around core object-oriented design principles (Person, Student, StudentManagementSystem) to add, update, and retrieve student records with reusable, maintainable code.',
    highlights: [
      'Clean inheritance and encapsulation across Person and Student domain classes',
      'Supports adding, updating, and viewing student records reliably',
      'Lightweight zero-dependency structure focused on clarity and OOP fundamentals',
    ],
    stack: ['Java', 'OOP', 'CLI', 'Modular Design'],
    repoUrl: 'https://github.com/mr-sam2004/Java-Management-System',
    accent: '#ff4d1c',
    motif: 'bars',
    previewType: 'terminal',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'telliant-se',
    period: 'Jun 2026 — Present',
    role: 'Software Engineer',
    company: 'Telliant Systems',
    location: 'Chennai, India',
    type: 'Full-Time',
    summary:
      'Transitioned to a full-time Software Engineer role after completing a six-month internship with the organization.',
    impact: [
      'Focused on .NET and full-stack web engineering using React, C#, ASP.NET Core, SQL Server, and Microsoft Azure.',
      'Building maintainable backend services, relational data workflows, and responsive front-end interfaces in production.',
    ],
    stack: ['.NET', 'C#', 'ASP.NET Core', 'React', 'SQL Server', 'Microsoft Azure'],
  },
  {
    id: 'telliant-intern',
    period: 'Dec 2025 — Jun 2026',
    role: 'Software Engineer Intern',
    company: 'Telliant Systems',
    location: 'Chennai, India',
    type: 'Internship · 6 Months',
    summary:
      'Completed a six-month software engineering internship, contributing inside professional engineering teams and real delivery workflows.',
    impact: [
      'Collaborated closely with senior engineers on code reviews, debugging, and iterative feature delivery.',
      'Built strong command of full-stack .NET workflows that led directly to a full-time offer.',
    ],
    stack: ['.NET', 'React', 'SQL Server', 'Azure', 'Git'],
  },
  {
    id: 'infosys-springboard',
    period: 'Oct 2024 — Dec 2024',
    role: 'Infosys Springboard Internship 5.0',
    company: 'Infosys',
    location: 'Remote',
    type: 'Virtual Internship',
    summary:
      'Participated in the Infosys Springboard Internship 5.0 programme and led a peer team to drive collaboration and execution.',
    impact: [
      'Coordinated tasks, tracked milestones, and supported cross-member problem solving across the cohort.',
      'Strengthened applied JavaScript, web engineering, and structured team delivery skills.',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Leadership', 'Collaboration'],
  },
  {
    id: 'short-term-internships',
    period: 'Mar 2024 — Jun 2024',
    role: 'Short-Term Engineering Internships',
    company: 'Prodigy InfoTech · InternPe · Cognifyz · TechnoHacks',
    location: 'Remote',
    type: '4 Internships',
    summary:
      'Four focused hands-on internships building momentum across web development, Python, and Java fundamentals.',
    impact: [
      'Web Developer Intern — Prodigy InfoTech (Jun 2024)',
      'Python Programmer Intern — InternPe (May 2024)',
      'Web Developer Intern — Cognifyz Technologies (Apr 2024)',
      'Java Programmer Intern — TechnoHacks EduTech (Mar 2024)',
    ],
    stack: ['HTML/CSS', 'JavaScript', 'Python', 'Java'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2022 — 2026',
    degree: 'Bachelor of Technology in Information Technology',
    institution: 'Panimalar Engineering College',
    location: 'Chennai, India',
    detail:
      'Core focus on software engineering, databases, web technologies, and object-oriented programming. Two-time Smart India Hackathon (SIH) top-five college finalist (2023 & 2024) and major college event coordinator.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'The Java Language', issuer: 'Coursera' },
  { title: 'JavaScript and HTML5', issuer: 'Infosys Springboard' },
  { title: 'CSS', issuer: 'Great Learning' },
  { title: 'JavaScript Bootcamp', issuer: 'LetsUpgrade' },
  { title: 'SQL', issuer: 'Simplilearn' },
  { title: 'TCS iON Career Edge — Young Professional', issuer: 'TCS iON' },
  { title: 'Problem Solving (Intermediate)', issuer: 'HackerRank' },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    title: 'Smart India Hackathon Top 5',
    detail: 'Ranked among the top five teams in college for Smart India Hackathon (SIH) in both 2023 and 2024.',
    tag: 'HACKATHON · 2023 & 2024',
  },
  {
    index: '02',
    title: 'State-Level Football Player',
    detail: 'Represented Tamil Nadu as a state-level football player in both Under-14 and Under-17 categories.',
    tag: 'TAMIL NADU · U-14 & U-17',
  },
  {
    index: '03',
    title: 'College Event Coordinator',
    detail: 'Coordinated a major college event, leading logistics, team communication, and live execution.',
    tag: 'LEADERSHIP',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Frontend & UI',
    description: 'Clean, responsive interfaces built with modern JavaScript, React, and strong visual hierarchy.',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Figma'],
  },
  {
    index: '02',
    title: 'Backend & Languages',
    description: 'Enterprise .NET development paired with Spring Boot, Java, and Python fundamentals.',
    items: ['.NET', 'C#', 'ASP.NET Core', 'Java', 'Spring Boot', 'Python (Basic)'],
  },
  {
    index: '03',
    title: 'Database & Cloud',
    description: 'Relational data modeling, query design, and cloud-ready deployment on Azure.',
    items: ['Microsoft SQL Server', 'SQL', 'Microsoft Azure', 'REST APIs', 'JWT Auth', 'Git / GitHub'],
  },
  {
    index: '04',
    title: 'Design & Leadership',
    description: 'Balancing thoughtful UI/UX craft with clear communication and team ownership.',
    items: ['UI/UX Design', 'Leadership', 'Collaboration', 'Problem-Solving', 'Communication', 'Adaptability'],
  },
];

export const ORBIT_SKILLS = [
  '.NET',
  'C#',
  'ASP.NET Core',
  'React',
  'SQL Server',
  'Azure',
  'Java',
  'Spring Boot',
  'JavaScript',
  'Python',
  'HTML5',
  'CSS3',
  'Tailwind CSS',
  'Figma',
  'UI/UX',
  'REST APIs',
  'JWT Auth',
  'Git',
];

export const MARQUEE_ITEMS = [
  '.NET & ASP.NET CORE',
  'REACT INTERFACES',
  'SQL SERVER',
  'MICROSOFT AZURE',
  'JAVA & SPRING BOOT',
  'SIH TOP 5 FINALIST',
  'TAMIL NADU FOOTBALL',
];
