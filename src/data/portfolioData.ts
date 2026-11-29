export type { CertificateItem } from './certificates';
export { CERTIFICATES } from './certificates';
export type { ProjectAction, ProjectItem, ProjectPipelineNode } from './projects';
export { PROJECTS } from './projects';

export interface NavLinkItem {
  label: string;
  drawerLabel: string;
  href: string;
}

export interface JourneyMilestone {
  year: string;
  markerStyle: 'accent' | 'outline' | 'primary';
  meta: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  items: string;
}

export interface DocumentPage {
  label: string;
  file: string;
  pageNumber?: number;
  rotation?: 0 | 90 | 180 | 270;
  alt: string;
}

export interface DocumentViewerItem {
  title: string;
  meta: string;
  file: string;
  pageNumber?: number;
  rotation?: 0 | 90 | 180 | 270;
  pages?: DocumentPage[];
  verifyUrl?: string;
  summary?: string;
}

export const PORTFOLIO_IMAGES = {
  portrait: '/assets/aistudio/My_Profile_e41c89a3.png',
  researchPaperPdf: '/assets/aistudio/Research_Paper_a978f2d7.pdf',
  resumePdf: '/assets/aistudio/Zaw_Moe_Hein_Resume_2_c1e5da9d_v2.pdf',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', drawerLabel: '01 / About', href: '#about' },
  { label: 'Journey', drawerLabel: '02 / Journey', href: '#journey' },
  { label: 'Skills', drawerLabel: '03 / Skills', href: '#skills' },
  { label: 'Work', drawerLabel: '04 / Work', href: '#work' },
  { label: 'Research', drawerLabel: '05 / Research', href: '#research' },
  { label: 'Certificates', drawerLabel: '06 / Certificates', href: '#certificates' },
  { label: 'Contact', drawerLabel: '07 / Contact', href: '#contact' },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2023',
    markerStyle: 'accent',
    meta: '2023 — MAY 2027 // PARUL UNIVERSITY',
    title: 'B.Tech in Computer Science',
    description:
      'Started my undergraduate degree in Computer Science & Engineering at Parul University, Vadodara.',
  },
  {
    year: '2025',
    markerStyle: 'outline',
    meta: 'JAN — APR 2025 // NPTEL',
    title: 'Computer Networks & Internet Protocol',
    description:
      'Completed the 12-week NPTEL course with a 61% score, covering TCP/IP, routing, and network layers.',
  },
  {
    year: '2026',
    markerStyle: 'accent',
    meta: 'SEP 2026 // IJRTI PUBLICATION',
    title: 'IDM-VTON MERN Research',
    description:
      'Co-authored a paper in IJRTI Vol. 11, Issue 9 under Prof. Ankita Verma at Parul Institute of Engineering & Technology.',
  },
  {
    year: '2026',
    markerStyle: 'primary',
    meta: 'JUL — OCT 2026 // IOT & BLOCKCHAIN',
    title: 'IoT (84%) & Blockchain Courses',
    description:
      'Completed NPTEL Introduction to IoT (Jul–Oct 2026, 84%) along with blockchain courses from Tutedude and Binance Academy.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01 / FRONTEND',
    title: 'Frontend',
    items: 'React.js / JavaScript / HTML5 / CSS3 / Tailwind CSS',
  },
  {
    index: '02 / BACKEND & DB',
    title: 'Backend & Database',
    items: 'Node.js / Express.js / REST APIs / MongoDB',
  },
  {
    index: '03 / PROGRAMMING',
    title: 'Languages & Core',
    items: 'Python / JavaScript / C++ / C / DSA / OOP /DBMS',
  },
  {
    index: '04 / AI & AUTOMATION',
    title: 'AI & Automation',
    items: 'Prompt Engineering / AI Workflows / IDM-VTON API / Diffusion Models',
  },
  {
    index: '05 / DEV TOOLS',
    title: 'Tools & Workflow',
    items: 'Git / GitHub / VS Code / Team Collaboration',
  },
  {
    index: '06 / COURSEWORK',
    title: 'Blockchain & Systems',
    items: 'Blockchain Basics / On-chain Analysis / Computer Networks / Cybersecurity / IoT',
  },
];

export const RESEARCH_PAPER_DOCUMENT: DocumentViewerItem = {
  title: 'IJRTI Research Paper — IDM-VTON MERN Architecture',
  meta: 'IJRTI VOL. 11, ISSUE 9 // SEPTEMBER 2026 // PAPER ID: IJRTI2609363',
  file: PORTFOLIO_IMAGES.researchPaperPdf,
  pageNumber: 1,
  verifyUrl: 'https://ijrti.org/author_details.php?name=ZAW+MOE+HEIN&slot=4&paper=IJRTI2609363',
  summary:
    'Integrating Diffusion-Based Virtual Try-On into an E-Commerce Platform: A MERN-Stack Architecture Using IDM-VTON. Co-authored by Kishan Kushwaha, Krishna Thakur, Zaw Moe Hein, and Hariom Paswan under Prof. Ankita Verma.',
  pages: [
    {
      label: 'PAGE 01 // COVER',
      file: PORTFOLIO_IMAGES.researchPaperPdf,
      pageNumber: 1,
      alt: 'Research paper page 1 cover',
    },
    {
      label: 'PAGE 02 // REVIEW',
      file: PORTFOLIO_IMAGES.researchPaperPdf,
      pageNumber: 2,
      alt: 'Research paper page 2 literature review',
    },
    {
      label: 'PAGE 03 // ARCHITECTURE',
      file: PORTFOLIO_IMAGES.researchPaperPdf,
      pageNumber: 3,
      alt: 'Research paper page 3 proposed system architecture',
    },
    {
      label: 'PAGE 04 // WORKFLOW',
      file: PORTFOLIO_IMAGES.researchPaperPdf,
      pageNumber: 4,
      alt: 'Research paper page 4 workflow and evaluation',
    },
    {
      label: 'PAGE 05 // REFERENCES',
      file: PORTFOLIO_IMAGES.researchPaperPdf,
      pageNumber: 5,
      alt: 'Research paper page 5 references',
    },
  ],
};
