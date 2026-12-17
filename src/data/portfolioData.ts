import { CharacterPoseId } from './characterAssets';

export interface PinnedProject {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  frontendUrl?: string;
  backendUrl?: string;
  agents?: { name: string; responsibility: string }[];
  poseId: CharacterPoseId;
}

export interface EducationEntry {
  id: string;
  level: string;
  institution: string;
  period?: string;
  score?: string;
  poseId: CharacterPoseId;
}

export interface ProfessionalSkill {
  id: string;
  name: string;
  description: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  category: string;
  period?: string;
  summary?: string;
  certificateId: string;
  poseId: CharacterPoseId;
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

export const PROFILE = {
  name: 'Bhavya Sai Sri',
  subtitle: 'B.Tech CSE | AI Enthusiast',
  headline: 'Building meaningful AI & full-stack technology solutions.',
  heroSummary:
    'Computer Science Engineering undergraduate at KLH University passionate about Artificial Intelligence, Data Science, and crafting thoughtful software systems.',
  aboutHeading: 'A Little About Me',
  aboutParagraph:
    "I'm Bhavya Sai Sri, a Computer Science Engineering undergraduate passionate about Artificial Intelligence, Data Science and building meaningful technology solutions. I enjoy exploring new technologies, developing projects, participating in technical activities and continuously improving my skills.",
  email: 'bandarupallibhavya30@gmail.com',
  location: 'KLH University · B.Tech CSE (2024 – 2028)',
  githubUsername: 'bhavyasaisrii',
  githubUrl: 'https://github.com/bhavyasaisrii',
  linkedinUrl: 'https://www.linkedin.com/in/bhavya-bandarupalli-a948bb385/',
};

export const HERO_HIGHLIGHTS = [
  { label: 'Degree', value: 'B.Tech CSE', detail: 'KLH University · CGPA: 9.2' },
  { label: 'Pinned Repository', value: 'AgentFlow', detail: 'Multi-Agent AI Workflow' },
  { label: 'Certifications', value: 'AWS & Azure AI', detail: 'Cloud & AI Fundamentals' },
  { label: 'Internship', value: 'Deloitte', detail: 'Data Analytics Simulation' },
];

/**
 * Strictly reflects ONLY the actual pinned repository retrieved from https://github.com/bhavyasaisrii
 */
export const PINNED_PROJECTS: PinnedProject[] = [
  {
    id: 'agentflow',
    name: 'AgentFlow',
    subtitle: 'Multi-Agent AI Workflow Automation',
    description:
      'An AI-powered multi-agent application that coordinates five specialized agents—Manager, Research, Analysis, Execution, and Reviewer—to process complex user tasks and generate structured results through a web dashboard.',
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
    agents: [
      { name: 'Manager', responsibility: 'Coordinates task processing across specialized agents' },
      { name: 'Research', responsibility: 'Gathers relevant context and supporting information' },
      { name: 'Analysis', responsibility: 'Analyzes gathered information and synthesizes findings' },
      { name: 'Execution', responsibility: 'Produces structured requested outputs' },
      { name: 'Reviewer', responsibility: 'Reviews output quality and completeness before delivery' },
    ],
    poseId: 'coding',
  },
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'btech-klh',
    level: 'B.Tech – Computer Science and Engineering',
    institution: 'KLH University',
    period: '2024 – 2028',
    score: 'CGPA: 9.2',
    poseId: 'notes',
  },
  {
    id: 'intermediate-sc',
    level: 'Intermediate',
    institution: 'Aakash Institute',
    score: 'Score: 8.0/10',
    poseId: 'reading',
  },
  {
    id: 'school-sc',
    level: 'School Education',
    institution: 'Sri Chaitanya',
    score: 'Score: 506/600',
    poseId: 'casual',
  },
];

export const PROFESSIONAL_SKILLS: ProfessionalSkill[] = [
  {
    id: 'communication',
    name: 'Communication',
    description: 'Articulating technical concepts clearly across documentation, reviews, and team discussions.',
  },
  {
    id: 'team-collaboration',
    name: 'Team Collaboration',
    description: 'Working smoothly with peers across frontend, backend, and research tasks using Git workflows.',
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    description: 'Breaking down ambiguous engineering challenges into structured, testable components.',
  },
  {
    id: 'critical-thinking',
    name: 'Critical Thinking',
    description: 'Evaluating architectural trade-offs, edge cases, and data quality before implementation.',
  },
  {
    id: 'adaptability',
    name: 'Adaptability',
    description: 'Picking up new frameworks, AI SDKs, and cloud tooling rapidly across evolving projects.',
  },
  {
    id: 'time-management',
    name: 'Time Management',
    description: 'Balancing B.Tech CSE coursework, certifications, and project delivery milestones reliably.',
  },
  {
    id: 'presentation-skills',
    name: 'Presentation Skills',
    description: 'Demonstrating live prototypes, workflows, and outcomes concisely to technical and general audiences.',
  },
  {
    id: 'creative-thinking',
    name: 'Creative Thinking',
    description: 'Designing intuitive user experiences and expressive multi-agent workflows from first principles.',
  },
];

export const TECHNICAL_HIGHLIGHTS: string[] = [
  'Python',
  'JavaScript',
  'React.js',
  'FastAPI',
  'LangGraph',
  'Google Gemini API',
  'HTML & CSS',
  'Data Science Fundamentals',
  'Cloud Practitioner (AWS)',
  'Azure AI Fundamentals',
  'Git & GitHub',
];

export interface ActivityItem {
  id: string;
  title: string;
  category: string;
  description: string;
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'deloitte-virtual-internship',
    title: 'Deloitte – Data Analytics Job Simulation',
    organization: 'Deloitte (Issued via Forage)',
    category: 'Virtual Internship',
    period: 'January 2026 – March 2026',
    summary: 'Completed practical tasks in Data analysis and Forensic technology.',
    certificateId: 'deloitte-cert',
    poseId: 'celebrate',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'painting',
    title: 'Painting & Visual Art',
    category: 'Creative Expression',
    description:
      'Exploring color harmony, composition, and visual storytelling through painting—bringing an eye for aesthetics and balance into UI design.',
  },
  {
    id: 'communication',
    title: 'Communication & Presentations',
    category: 'Interpersonal',
    description:
      'Sharing technical ideas clearly during project demonstrations, study discussions, and collaborative peer sessions.',
  },
  {
    id: 'teamwork',
    title: 'Teamwork & Technical Activities',
    category: 'Collaboration',
    description:
      'Participating in campus technical activities, collaborative project builds, and group problem-solving sprints.',
  },
  {
    id: 'creativity',
    title: 'Creative Problem Exploration',
    category: 'Innovation',
    description:
      'Connecting analytical computer science foundations with imaginative ideas to craft user-friendly software experiences.',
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
    verificationLabel: 'Verify Credential',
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
    verificationLabel: 'View Credential',
    imageSrc: '/assets/aistudio/image_a00b1042.png',
    allowsUpload: false,
  },
  {
    id: 'nvidia-data-science',
    title: 'NVIDIA – Fundamentals of Accelerated Data Science',
    issuer: 'NVIDIA Deep Learning Institute',
    allowsUpload: true,
  },
  {
    id: 'deloitte-cert',
    title: 'Deloitte – Data Analytics Job Simulation',
    issuer: 'Deloitte · Issued by Forage',
    issueDate: 'March 4, 2026',
    validationNumber: 'jW6PNhAqPH4Yfw2S3',
    credentialId: '697756d838ec8aba41f3296a',
    imageSrc: '/assets/aistudio/image_b11a1cac.png',
    allowsUpload: false,
  },
];

export const RESUME_TEXT = `BHAVYA SAI SRI
B.Tech CSE | AI Enthusiast
Email: bandarupallibhavya30@gmail.com
GitHub: https://github.com/bhavyasaisrii
LinkedIn: https://www.linkedin.com/in/bhavya-bandarupalli-a948bb385/

ABOUT
I'm Bhavya Sai Sri, a Computer Science Engineering undergraduate passionate about Artificial Intelligence, Data Science and building meaningful technology solutions. I enjoy exploring new technologies, developing projects, participating in technical activities and continuously improving my skills.

EDUCATION
- B.Tech – Computer Science and Engineering | KLH University (2024 – 2028) | CGPA: 9.2
- Intermediate | Aakash Institute | Score: 8.0/10
- School Education | Sri Chaitanya | Score: 506/600

FEATURED PINNED PROJECT
AgentFlow — Multi-Agent AI Workflow Automation
- Live Demo: https://agentflow-b1e.pages.dev
- GitHub Repository: https://github.com/bhavyasaisrii/AgentFlow
- Stack: React.js, Vite, JavaScript, CSS, Python, FastAPI, LangGraph, Google Gemini API
- Coordinates five specialized agents (Manager, Research, Analysis, Execution, Reviewer) to process tasks and generate structured results.

EXPERIENCE
- Deloitte – Data Analytics Job Simulation (Virtual Internship · January 2026 – March 2026) · Practical tasks in Data analysis & Forensic technology

CERTIFICATIONS
- AWS Certified Cloud Practitioner (Validation: 336de560a6d141489295c7a872d44979)
- Microsoft Certified: Azure AI Fundamentals (AI-900) (Credential ID: 64C4A0B5B6AD7F26)
- Deloitte – Data Analytics Job Simulation (Issued March 4, 2026 · Verification: 697756d838ec8aba41f3296a)
- NVIDIA – Fundamentals of Accelerated Data Science

PROFESSIONAL SKILLS
Communication · Team Collaboration · Problem Solving · Critical Thinking · Adaptability · Time Management · Presentation Skills · Creative Thinking

ACTIVITIES & INTERESTS
Painting & Visual Art · Communication & Presentations · Teamwork & Technical Activities · Creative Problem Exploration
`;
