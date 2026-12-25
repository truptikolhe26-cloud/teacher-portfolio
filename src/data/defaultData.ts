import darkDeskImg from '../assets/images/hero_workspace_dark_1798196248073.jpg';
import lightDeskImg from '../assets/images/hero_workspace_light_1798196248661.jpg';
import pythonVisualImg from '../assets/images/project_python_visual_1798196248865.jpg';
import webVisualImg from '../assets/images/project_web_visual_1798196249651.jpg';
import type { DesignId, DesignMeta, FacultyData, VisualKey } from '../types/portfolio';

export const PORTFOLIO_IMAGES = {
  darkDesk: darkDeskImg,
  lightDesk: lightDeskImg,
  python: pythonVisualImg,
  web: webVisualImg,
} as const;

export function getVisualSrc(key: VisualKey): string | null {
  switch (key) {
    case 'python':
      return PORTFOLIO_IMAGES.python;
    case 'web':
      return PORTFOLIO_IMAGES.web;
    case 'dark-desk':
      return PORTFOLIO_IMAGES.darkDesk;
    case 'light-desk':
      return PORTFOLIO_IMAGES.lightDesk;
    default:
      return null;
  }
}

export function safeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return null;
  }
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname.includes('.')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export const DESIGN_OPTIONS: DesignMeta[] = [
  {
    id: 'single-obsidian',
    shortLabel: 'Single 1',
    name: 'AI & CS Glass',
    mode: 'Single-Page',
    tone: 'Dark',
  },
  {
    id: 'single-pearl',
    shortLabel: 'Single 2',
    name: 'Academic CV',
    mode: 'Single-Page',
    tone: 'Light',
  },
  {
    id: 'multi-bento',
    shortLabel: 'Multi 1',
    name: 'Sidebar Portal',
    mode: 'Multi-Page',
    tone: 'Light',
  },
  {
    id: 'multi-noir',
    shortLabel: 'Multi 2',
    name: 'HOD Deck',
    mode: 'Multi-Page',
    tone: 'Dark',
  },
];

export const DEFAULT_BY_DESIGN: Record<DesignId, FacultyData> = {
  'single-obsidian': {
    name: 'Prof. [CS & AI Faculty Name]',
    designation: 'Associate Professor',
    department: 'Department of Computer Engineering',
    institution: '[Enter Engineering College Name]',
    location: 'Pune, Maharashtra, India',
    officeRoom: 'Block A · Room [No.]',
    officeHours: 'Mon, Wed, Fri · 02:30 PM – 04:30 PM',
    experienceYears: '[X Years] Teaching',
    about:
      'Computer Engineering faculty template focused on artificial intelligence, programming foundations, algorithmic thinking, and undergraduate project supervision. Edit this section with your verified academic biography.',
    researchInterests:
      '[Machine Learning, Natural Language Processing, Data Systems, and Responsible Computing.]',
    teachingPhilosophy:
      'Combining clear mathematical intuition with live coding demonstrations, problem-solving labs, and open-ended engineering assignments.',
    photoDataUrl: null,
    typingPhrases: [
      'Educator in Computer Engineering',
      'Algorithms · AI · Software Design',
      'Guiding Student Innovation Labs',
    ],
    courses: [
      {
        id: 'cs-c1',
        title: 'Artificial Intelligence Fundamentals',
        level: 'Third Year · Theory & Lab',
        summary:
          'Editable slot for search algorithms, knowledge representation, reasoning, and introductory machine learning.',
        isPlaceholder: true,
      },
      {
        id: 'cs-c2',
        title: 'Design & Analysis of Algorithms',
        level: 'Second Year · Core Subject',
        summary:
          'Editable slot covering time complexity, divide-and-conquer, greedy strategies, and dynamic programming.',
        isPlaceholder: true,
      },
      {
        id: 'cs-c3',
        title: 'Python Programming Laboratory',
        level: 'First Year · Practical',
        summary:
          'Editable slot for structured programming, data handling, modular code design, and mini-project evaluation.',
        isPlaceholder: true,
      },
    ],
    publications: [
      {
        id: 'cs-p1',
        title: 'Journal Paper Title — AI / Computing (Editable)',
        venue: '[Indexed Journal Name]',
        year: '[Year]',
        category: 'Journal Paper',
        summary:
          'Replace with your peer-reviewed journal article, co-author names, methodology summary, and DOI reference.',
        link: '',
        visual: 'python',
        isPlaceholder: true,
      },
      {
        id: 'cs-p2',
        title: 'Funded Lab / Research Grant Title (Editable)',
        venue: '[Funding Agency / University]',
        year: '[Year]',
        category: 'Research Project',
        summary:
          'Document an active or completed departmental research grant, software prototype, or student capstone guidance project.',
        link: '',
        visual: 'dark-desk',
        isPlaceholder: true,
      },
    ],
    qualifications: [
      {
        id: 'cs-q1',
        degree: 'Ph.D. in Computer Engineering (Editable)',
        institution: '[University Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
      {
        id: 'cs-q2',
        degree: 'M.Tech. in Computer Science (Editable)',
        institution: '[Institute Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
    ],
    certifications: [
      {
        id: 'cs-f1',
        title: 'ATAL / NPTEL FDP on AI & Data Engineering (Editable)',
        issuer: '[AICTE / NPTEL]',
        date: '[Month Year]',
        credentialUrl: '',
        notes: 'Replace with an official completed Faculty Development Program or certification.',
        isPlaceholder: true,
      },
    ],
    email: 'cs.faculty@college.edu',
    scholarUrl: 'https://scholar.google.com/',
    linkedin: 'https://linkedin.com/in/cs-faculty',
  },

  'single-pearl': {
    name: 'Dr. [E&TC Faculty Name]',
    designation: 'Professor & Research Guide',
    department: 'Department of Electronics & Telecommunication',
    institution: '[Enter College / University Name]',
    location: 'Pune, Maharashtra, India',
    officeRoom: 'Electronics Wing · Cabin [No.]',
    officeHours: 'Tue & Thu · 11:00 AM – 01:00 PM',
    experienceYears: '[X Years] Academia',
    about:
      'Academic curriculum vitae template designed for Electronics & Telecommunication faculty. Organize your research guide profile, doctoral supervision, bibliography, and coursework in a clean print-ready monograph.',
    researchInterests:
      '[Digital Signal Processing, Embedded IoT Systems, Wireless Communications, and Low-Power VLSI.]',
    teachingPhilosophy:
      'Bridging circuit theory and mathematical modeling with hands-on oscilloscope diagnostics, microcontroller prototyping, and rigorous technical writing.',
    photoDataUrl: null,
    typingPhrases: [
      'Signal Processing & Embedded Systems',
      'Research Guide · Curriculum Vitae',
      'Electronics & Telecommunication',
    ],
    courses: [
      {
        id: 'etc-c1',
        title: 'Digital Signal Processing',
        level: 'Semester VI · Theory',
        summary:
          'Editable course description covering Fourier analysis, Z-transforms, and digital filter implementation.',
        isPlaceholder: true,
      },
      {
        id: 'etc-c2',
        title: 'Embedded Systems & IoT',
        level: 'Semester VII · Elective',
        summary:
          'Editable description covering microcontrollers, sensor interfacing, real-time constraints, and edge nodes.',
        isPlaceholder: true,
      },
    ],
    publications: [
      {
        id: 'etc-p1',
        title: 'Conference Paper — Signal Processing / IoT (Editable)',
        venue: '[International Conference]',
        year: '[Year]',
        category: 'Conference Paper',
        summary:
          'Replace with bibliographic citation details, proceedings volume, and DOI link.',
        link: '',
        visual: 'web',
        isPlaceholder: true,
      },
      {
        id: 'etc-p2',
        title: 'Patent / Hardware Prototype Record (Editable)',
        venue: '[Patent Office / Lab]',
        year: '[Year]',
        category: 'Patent',
        summary:
          'Record patent application number, filing year, inventors, and brief technical abstract.',
        link: '',
        visual: 'none',
        isPlaceholder: true,
      },
    ],
    qualifications: [
      {
        id: 'etc-q1',
        degree: 'Ph.D. in Electronics Engineering (Editable)',
        institution: '[University Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
      {
        id: 'etc-q2',
        degree: 'M.E. in Digital Systems (Editable)',
        institution: '[College Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
      {
        id: 'etc-q3',
        degree: 'B.E. in E&TC Engineering (Editable)',
        institution: '[College Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
    ],
    certifications: [
      {
        id: 'etc-f1',
        title: 'STTP on VLSI & Hardware Verification (Editable)',
        issuer: '[Organizing Institute]',
        date: '[Month Year]',
        credentialUrl: '',
        notes: 'Enter duration (e.g., 1-Week STTP) and hosting department.',
        isPlaceholder: true,
      },
      {
        id: 'etc-f2',
        title: 'Reviewer / Editorial Role Slot (Editable)',
        issuer: '[Journal / Conference Board]',
        date: '[Year]',
        credentialUrl: '',
        notes: 'Document academic service, session chair roles, or peer-review contributions.',
        isPlaceholder: true,
      },
    ],
    email: 'entc.faculty@college.edu',
    scholarUrl: 'https://orcid.org/',
    linkedin: 'https://linkedin.com/in/entc-faculty',
  },

  'multi-bento': {
    name: 'Prof. [Mechanical Faculty Name]',
    designation: 'Assistant Professor',
    department: 'Department of Mechanical Engineering',
    institution: '[Enter Polytechnic / College Name]',
    location: 'Pune, Maharashtra, India',
    officeRoom: 'Workshop Wing · Room [No.]',
    officeHours: 'Mon – Fri · 03:30 PM – 05:00 PM',
    experienceYears: '[X Years] Experience',
    about:
      'Multi-page faculty portal template built for Mechanical Engineering educators. Present laboratory courses, CAD/CAM training, industrial consultancy, and academic credentials in a structured sidebar workspace.',
    researchInterests:
      '[Thermal Systems, Additive Manufacturing, Robotics & Automation, and Sustainable Materials.]',
    teachingPhilosophy:
      'Connecting core engineering mechanics with workshop practice, simulation tools, and real industrial case studies.',
    photoDataUrl: null,
    typingPhrases: [
      'Mechanical Engineering Faculty',
      'CAD/CAM · Thermal · Robotics',
      'Hands-On Engineering Education',
    ],
    courses: [
      {
        id: 'mech-c1',
        title: 'CAD / CAM & Solid Modeling',
        level: 'Second Year · Lab',
        summary:
          'Editable slot for parametric modeling, assembly drafting, and CNC toolpath fundamentals.',
        isPlaceholder: true,
      },
      {
        id: 'mech-c2',
        title: 'Thermodynamics & Heat Transfer',
        level: 'Second Year · Theory',
        summary:
          'Editable slot covering laws of thermodynamics, power cycles, conduction, and convection.',
        isPlaceholder: true,
      },
      {
        id: 'mech-c3',
        title: 'Industrial Robotics & Mechatronics',
        level: 'Final Year · Elective',
        summary:
          'Editable slot covering actuators, kinematics, PLC basics, and automated assembly cells.',
        isPlaceholder: true,
      },
    ],
    publications: [
      {
        id: 'mech-p1',
        title: 'Manufacturing Process Study (Editable)',
        venue: '[Journal / Symposium]',
        year: '[Year]',
        category: 'Journal / Conference',
        summary:
          'Replace with your real manufacturing, materials, or thermal simulation research summary.',
        link: '',
        visual: 'light-desk',
        isPlaceholder: true,
      },
      {
        id: 'mech-p2',
        title: 'Industry Consultancy / Testing Project (Editable)',
        venue: '[Partner Industry / Lab]',
        year: '[Year]',
        category: 'Research Project',
        summary:
          'Highlight departmental lab consultancy, industry MoUs, or student design competition mentorship.',
        link: '',
        visual: 'web',
        isPlaceholder: true,
      },
    ],
    qualifications: [
      {
        id: 'mech-q1',
        degree: 'M.Tech. in Mechanical Design (Editable)',
        institution: '[University Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
      {
        id: 'mech-q2',
        degree: 'B.E. in Mechanical Engineering (Editable)',
        institution: '[Institute Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
    ],
    certifications: [
      {
        id: 'mech-f1',
        title: 'Industrial Automation Workshop (Editable)',
        issuer: '[Industry Training Partner]',
        date: '[Month Year]',
        credentialUrl: '',
        notes: 'Use this card for CAD certifications, safety audits, or industry FDPs.',
        isPlaceholder: true,
      },
    ],
    email: 'mech.faculty@college.edu',
    scholarUrl: 'https://scholar.google.com/',
    linkedin: 'https://linkedin.com/in/mech-faculty',
  },

  'multi-noir': {
    name: 'Dr. [HOD / Dean Name]',
    designation: 'Professor & Head of Department',
    department: 'Department of Civil Engineering',
    institution: '[Enter Autonomous Institute Name]',
    location: 'Pune, Maharashtra, India',
    officeRoom: 'HOD Office · Admin Block [No.]',
    officeHours: 'By Appointment · Mon – Fri (10:00 AM – 12:30 PM)',
    experienceYears: '[X Years] Leadership',
    about:
      'Executive chapter-deck portfolio template designed for senior professors, Heads of Department, and academic deans. Present institutional vision, scholarly publications, doctoral mentorship, and governance committees.',
    researchInterests:
      '[Structural Dynamics, Green Concrete Materials, Seismic Resilience, and Urban Infrastructure Policy.]',
    teachingPhilosophy:
      'Fostering outcome-based education, interdisciplinary research culture, accreditation rigor, and community-engaged engineering.',
    photoDataUrl: null,
    typingPhrases: [
      'Professor & Head of Department',
      'Academic Leadership & Research',
      'Infrastructure · Governance · Mentorship',
    ],
    courses: [
      {
        id: 'civ-c1',
        title: 'Advanced Structural Analysis',
        level: 'Postgraduate · Core',
        summary:
          'Editable slot for matrix methods, structural stability, and finite element fundamentals.',
        isPlaceholder: true,
      },
      {
        id: 'civ-c2',
        title: 'Sustainable Construction Materials',
        level: 'Undergraduate · Elective',
        summary:
          'Editable slot for low-carbon binders, recycled aggregates, and lifecycle assessment.',
        isPlaceholder: true,
      },
    ],
    publications: [
      {
        id: 'civ-p1',
        title: 'Edited Monograph / Textbook Title (Editable)',
        venue: '[Academic Publisher]',
        year: '[Year]',
        category: 'Book Chapter',
        summary:
          'Add ISBN, publisher details, edition year, and brief overview of chapters contributed.',
        link: '',
        visual: 'dark-desk',
        isPlaceholder: true,
      },
      {
        id: 'civ-p2',
        title: 'Structural Engineering Advisory / Grant (Editable)',
        venue: '[Public Agency / Research Council]',
        year: '[Year]',
        category: 'Research Project',
        summary:
          'Summarize major funded research initiatives, policy reports, or accreditation leadership.',
        link: '',
        visual: 'python',
        isPlaceholder: true,
      },
    ],
    qualifications: [
      {
        id: 'civ-q1',
        degree: 'Ph.D. in Structural Engineering (Editable)',
        institution: '[University Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
      {
        id: 'civ-q2',
        degree: 'M.E. in Civil Engineering (Editable)',
        institution: '[Institute Name]',
        year: '[Year]',
        isPlaceholder: true,
      },
    ],
    certifications: [
      {
        id: 'civ-f1',
        title: 'Academic Leadership / Accreditation Committee (Editable)',
        issuer: '[NBA / NAAC / University Board]',
        date: '[Tenure Year]',
        credentialUrl: '',
        notes: 'Record Board of Studies, IQAC, or accreditation coordinator responsibilities.',
        isPlaceholder: true,
      },
    ],
    email: 'hod.civil@college.edu',
    scholarUrl: 'https://scholar.google.com/',
    linkedin: 'https://linkedin.com/in/hod-faculty',
  },
};

export const ATTRIBUTION_TEXT = 'Design by DYPCOEI Incubation Centre';
