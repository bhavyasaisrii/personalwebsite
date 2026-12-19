export type ProjectCategory = 'ai-agents' | 'security-systems' | 'data-science';

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  description: string;
  architectureSummary: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  frontendUrl?: string;
  backendUrl?: string;
  highlights: string[];
  pipelineSteps: { label: string; detail: string }[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  category: string;
  period: string;
  summary: string;
  deliverables: string[];
  certificateId: string;
}

export interface EducationEntry {
  id: string;
  level: string;
  institution: string;
  period?: string;
  score: string;
  focus?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  expiryDate?: string;
  validationNumber?: string;
  credentialId?: string;
  certificationNumber?: string;
  verificationUrl?: string;
  verificationLabel?: string;
  imageSrc?: string;
  allowsUpload: boolean;
}

export interface ActivityItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
  detail: string;
}

export const PROFILE = {
  greeting: 'Software Engineering · AI · Data Science',
  name: 'Bhavya Sai Sri',
  headline: 'Engineering intelligent AI workflows, code-security systems, and data-driven software.',
  role: 'B.Tech Computer Science & Engineering · KLH University',
  heroDescription:
    'Undergraduate software developer focused on multi-agent LLM orchestration, automated static code analysis, and predictive machine learning—building reliable full-stack applications with Python, FastAPI, React, and modern cloud infrastructure.',
  aboutHeading: 'Precision across data, systems, and interfaces.',
  aboutParagraph:
    "I'm Bhavya Sai Sri, a Computer Science Engineering undergraduate at KLH University (2024–2028) passionate about Artificial Intelligence, Data Science, and building meaningful software solutions. I enjoy translating complex workflows—from multi-agent orchestration to static security analysis and credit-risk modeling—into clean, dependable applications.",
  aboutSecondary:
    'Alongside academic coursework (9.2 CGPA) and cloud credentials from AWS and Microsoft Azure, I continuously deepen my engineering fundamentals through practical builds, forensic data analytics simulations, and visual arts.',
  email: 'bandarupallibhavya30@gmail.com',
  githubUsername: 'bhavyasaisrii',
  githubUrl: 'https://github.com/bhavyasaisrii',
  linkedinUrl: 'https://www.linkedin.com/in/bhavya-bandarupalli-a948bb385/',
  location: 'India · Open to SWE, AI & Data Science Internships',
};

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    label: 'Academic Standing',
    value: 'B.Tech CSE · 9.2 CGPA',
    detail: 'KLH University · Class of 2028',
  },
  {
    label: 'Core Engineering',
    value: 'AI, ML & Backend',
    detail: 'FastAPI, LangGraph, Gemini API, Scikit-style ML workflows',
  },
  {
    label: 'Cloud Foundations',
    value: 'AWS & Azure AI-900',
    detail: 'Verified Cloud Practitioner & AI Fundamentals',
  },
  {
    label: 'Industry Simulation',
    value: 'Deloitte Data Analytics',
    detail: 'Data Analysis & Forensic Technology (Forage)',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    summary: 'Core algorithmic thinking, object-oriented design, and procedural systems programming.',
    skills: ['Python', 'Java', 'C'],
  },
  {
    id: 'ai-data-science',
    index: '02',
    title: 'AI & Data Science',
    summary: 'Multi-agent orchestration, exploratory data analysis, predictive modeling, and evaluation.',
    skills: [
      'Machine Learning',
      'Data Science',
      'LangGraph',
      'Google Gemini API',
      'Pandas',
      'NumPy',
      'Matplotlib',
    ],
  },
  {
    id: 'web-development',
    index: '03',
    title: 'Frontend Engineering',
    summary: 'Responsive component architecture, accessible interfaces, and interactive dashboards.',
    skills: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'backend-databases',
    index: '04',
    title: 'Backend & Databases',
    summary: 'Typed REST APIs, static analyzer integration, ORM migrations, and relational modeling.',
    skills: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'SQL', 'MySQL'],
  },
  {
    id: 'cloud-devops',
    index: '05',
    title: 'Cloud & Tooling',
    summary: 'Cloud fundamentals, containerized database environments, static checks, and version control.',
    skills: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Git & GitHub'],
  },
];

/**
 * Grounded strictly in verified repositories from https://github.com/bhavyasaisrii
 * and existing portfolio metadata. No fabricated metrics or unverified demo URLs.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'agentflow',
    name: 'AgentFlow',
    subtitle: 'Multi-Agent AI Workflow Automation',
    category: 'ai-agents',
    categoryLabel: 'Multi-Agent AI · Full-Stack',
    featured: true,
    description:
      'An AI-powered multi-agent application that coordinates five specialized agents—Manager, Research, Analysis, Execution, and Reviewer—to decompose complex user tasks and deliver structured results through a web dashboard.',
    architectureSummary:
      'React + Vite frontend communicates with a FastAPI orchestration service backed by LangGraph and the Google Gemini API.',
    technologies: [
      'React.js',
      'Vite',
      'JavaScript',
      'CSS',
      'Python',
      'FastAPI',
      'LangGraph',
      'Google Gemini API',
    ],
    githubUrl: 'https://github.com/bhavyasaisrii/AgentFlow',
    liveDemoUrl: 'https://agentflow-b1e.pages.dev',
    frontendUrl: 'https://github.com/bhavyasaisrii/AgentFlow/tree/main/frontend',
    backendUrl: 'https://github.com/bhavyasaisrii/AgentFlow/tree/main/backend',
    highlights: [
      'Pinned flagship repository on GitHub with live Cloudflare Pages frontend and Render FastAPI deployment.',
      'Transparent per-agent execution trace exposing Manager, Research, Analysis, Execution, and Reviewer outputs.',
      'Clean separation between frontend workspace and FastAPI multi-agent backend.',
    ],
    pipelineSteps: [
      { label: 'Manager', detail: 'Decomposes task & coordinates handoffs' },
      { label: 'Research', detail: 'Gathers structured context & signals' },
      { label: 'Analysis', detail: 'Synthesizes findings & patterns' },
      { label: 'Execution', detail: 'Produces concrete requested output' },
      { label: 'Reviewer', detail: 'Verifies quality & completeness' },
    ],
  },
  {
    id: 'pr-guardian',
    name: 'PR Guardian',
    subtitle: 'AI-Powered Code Review and Security Platform',
    category: 'security-systems',
    categoryLabel: 'Developer Tooling · Backend',
    featured: true,
    description:
      'A backend code review and security analysis platform combining deterministic static analyzers (Ruff and Semgrep) with Google GenAI evaluation, persisted via SQLAlchemy, Alembic migrations, and containerized PostgreSQL.',
    architectureSummary:
      'FastAPI service layer running Ruff & Semgrep analyzer modules alongside Google GenAI code review and PostgreSQL persistence.',
    technologies: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'Alembic',
      'PostgreSQL',
      'Docker Compose',
      'Google GenAI',
      'Ruff',
      'Semgrep',
      'Pytest',
    ],
    githubUrl: 'https://github.com/bhavyasaisrii/PRGuardian',
    backendUrl: 'https://github.com/bhavyasaisrii/PRGuardian/tree/main/backend',
    highlights: [
      'Dual-layer verification combining deterministic AST/security rules (Ruff, Semgrep) with LLM review.',
      'Production-structured backend with Alembic database migrations, Pydantic settings, and Pytest suite.',
      'Containerized local database stack via Docker Compose (PostgreSQL 16).',
    ],
    pipelineSteps: [
      { label: 'Ingest', detail: 'Receives PR code & rule configuration' },
      { label: 'Ruff', detail: 'Runs fast Python lint & code checks' },
      { label: 'Semgrep', detail: 'Detects security & vulnerability patterns' },
      { label: 'GenAI Review', detail: 'Generates contextual engineering feedback' },
      { label: 'PostgreSQL', detail: 'Stores findings via SQLAlchemy & Alembic' },
    ],
  },
  {
    id: 'credit-intelligence',
    name: 'Credit Intelligence — Loan Default Prediction',
    subtitle: 'Explainable & Fairness-Aware Credit Risk Pipeline',
    category: 'data-science',
    categoryLabel: 'Data Science · Machine Learning',
    featured: false,
    description:
      'A modular Python machine learning pipeline for loan default prediction—encompassing exploratory data analysis, controlled model experiments, explainability analysis, algorithmic fairness checks, economic framing, and interactive reporting.',
    architectureSummary:
      'Modular credit_intelligence Python package separating data preparation, EDA, modeling, fairness auditing, and reporting.',
    technologies: ['Python', 'Machine Learning', 'Data Science', 'Pandas', 'EDA', 'Fairness & Explainability'],
    githubUrl: 'https://github.com/bhavyasaisrii/KLH-CSE-2026-27-2420030594-loan-default-prediction',
    highlights: [
      'Structured package modules covering data.py, eda.py, models.py, experiments.py, explainability.py, and fairness.py.',
      'Includes CLI tooling, automated report generation, and dashboard visual exploration.',
    ],
    pipelineSteps: [
      { label: 'Data & EDA', detail: 'Feature inspection & distribution audit' },
      { label: 'Modeling', detail: 'Controlled credit-risk experiments' },
      { label: 'Explainability', detail: 'Feature attribution & interpretability' },
      { label: 'Fairness', detail: 'Bias & group equity evaluation' },
    ],
  },
  {
    id: 'garuda-scanner',
    name: 'GARUDA Network Security Scanner',
    subtitle: 'WiFi Diagnostics & Threat Assessment Tool',
    category: 'security-systems',
    categoryLabel: 'Security Diagnostics · Python',
    featured: false,
    description:
      'A local network security diagnostic tool featuring a Python backend and web interface for inspecting nearby WiFi encryption posture, connected devices, network traffic counters, and potential man-in-the-middle risk indicators.',
    architectureSummary:
      'Python Flask backend executing system network inspection routed to a real-time browser diagnostic interface.',
    technologies: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/bhavyasaisrii/GARUDA_PROJECT',
    highlights: [
      'Cross-platform local WiFi scanning interface with real-time security risk evaluation.',
      'Dedicated diagnostic views for encryption posture and connected device visibility.',
    ],
    pipelineSteps: [
      { label: 'Scanner', detail: 'Inspects nearby wireless interfaces' },
      { label: 'Assessment', detail: 'Evaluates encryption & MITM indicators' },
      { label: 'Traffic', detail: 'Tracks interface packet & byte counters' },
      { label: 'Dashboard', detail: 'Renders diagnostics in browser UI' },
    ],
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'deloitte-virtual-internship',
    title: 'Data Analytics Job Simulation',
    organization: 'Deloitte · Virtual Experience Program (Forage)',
    category: 'Virtual Internship',
    period: 'January 2026 – March 2026',
    summary:
      'Completed practical consulting and technical simulation tasks spanning structured data analysis and forensic technology investigation.',
    deliverables: [
      'Data analysis workflows for interpreting structured business and operational records.',
      'Forensic technology exercises examining anomalies and investigative patterns.',
    ],
    certificateId: 'deloitte-cert',
  },
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'btech-klh',
    level: 'B.Tech — Computer Science and Engineering',
    institution: 'KLH University',
    period: '2024 – 2028',
    score: '9.2 CGPA',
    focus: 'Artificial Intelligence, Data Science, Algorithms, and Full-Stack Software Systems',
  },
  {
    id: 'intermediate-sc',
    level: 'Intermediate Education',
    institution: 'Sri Chaitanya',
    score: '8.0 / 10',
  },
  {
    id: 'school-sc',
    level: 'Secondary School Education',
    institution: 'Sri Chaitanya',
    score: '506 / 600',
  },
];

export const INITIAL_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    issueDate: 'April 1, 2026',
    expiryDate: 'April 1, 2029',
    validationNumber: '336de560a6d141489295c7a872d44979',
    verificationUrl: 'https://aws.amazon.com/verification',
    verificationLabel: 'Verify on AWS',
    imageSrc: '/assets/aistudio/image_f94530a7.png',
    allowsUpload: false,
  },
  {
    id: 'azure-ai-900',
    title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    issueDate: 'December 18, 2025',
    credentialId: '64C4A0B5B6AD7F26',
    certificationNumber: '5CC8D4-3087ZF',
    verificationUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/BhavyaSaiSri-8498/64C4A0B5B6AD7F26?sharingId=348AB7CE065C28C',
    verificationLabel: 'Verify on Microsoft Learn',
    imageSrc: '/assets/aistudio/image_a00b1042.png',
    allowsUpload: false,
  },
  {
    id: 'deloitte-cert',
    title: 'Deloitte — Data Analytics Job Simulation',
    issuer: 'Deloitte · Issued via Forage',
    issueDate: 'March 4, 2026',
    validationNumber: 'jW6PNhAqPH4Yfw2S3',
    credentialId: '697756d838ec8aba41f3296a',
    imageSrc: '/assets/aistudio/image_b11a1cac.png',
    allowsUpload: false,
  },
  {
    id: 'nvidia-data-science',
    title: 'NVIDIA — Fundamentals of Accelerated Data Science',
    issuer: 'NVIDIA Deep Learning Institute',
    allowsUpload: true,
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'technical-participation',
    index: '01',
    title: 'Hackathons & Collaborative Builds',
    category: 'Technical Engagement',
    description:
      'Participating in university coding challenges and collaborative engineering sprints—turning problem statements into scoped, working prototypes under tight timelines.',
  },
  {
    id: 'communication',
    index: '02',
    title: 'Technical Presentations',
    category: 'Architecture & Clarity',
    description:
      'Presenting AI workflow architectures, machine learning experiment findings, and project demos clearly to mentors, faculty panels, and engineering peers.',
  },
  {
    id: 'painting',
    index: '03',
    title: 'Painting & Visual Arts',
    category: 'Creative Practice',
    description:
      'Practicing painting and visual composition—sharpening instincts for color restraint, visual hierarchy, balance, and thoughtful interface design.',
  },
  {
    id: 'continuous-learning',
    index: '04',
    title: 'Self-Directed Cloud & AI Study',
    category: 'Continuous Growth',
    description:
      'Combining undergraduate computer science theory with industry cloud certifications and open-source software development.',
  },
];
