export type DesignId =
  | 'single-obsidian'
  | 'single-pearl'
  | 'multi-bento'
  | 'multi-noir';

export type MultiPageKey =
  | 'home'
  | 'about'
  | 'research'
  | 'credentials'
  | 'contact';

export type VisualKey = 'python' | 'web' | 'dark-desk' | 'light-desk' | 'none';

export interface CourseItem {
  id: string;
  title: string;
  level: string;
  summary: string;
  isPlaceholder?: boolean;
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  year: string;
  category: string;
  summary: string;
  link: string;
  visual: VisualKey;
  isPlaceholder?: boolean;
}

export interface QualificationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  notes: string;
  isPlaceholder?: boolean;
}

export interface FacultyData {
  name: string;
  designation: string;
  department: string;
  institution: string;
  location: string;
  officeRoom: string;
  officeHours: string;
  experienceYears: string;
  about: string;
  researchInterests: string;
  teachingPhilosophy: string;
  photoDataUrl: string | null;
  typingPhrases: string[];
  courses: CourseItem[];
  publications: PublicationItem[];
  qualifications: QualificationItem[];
  certifications: CertificateItem[];
  email: string;
  scholarUrl: string;
  linkedin: string;
}

export interface DesignMeta {
  id: DesignId;
  shortLabel: string;
  name: string;
  mode: 'Single-Page' | 'Multi-Page';
  tone: 'Dark' | 'Light';
}

export interface PortfolioViewProps {
  data: FacultyData;
  activePage: MultiPageKey;
  onPageChange: (page: MultiPageKey) => void;
  onEditProfile: () => void;
  onAddCourse: () => void;
  onEditCourse: (course: CourseItem) => void;
  onDeleteCourse: (id: string) => void;
  onAddPublication: () => void;
  onEditPublication: (pub: PublicationItem) => void;
  onDeletePublication: (id: string) => void;
  onAddQualification: () => void;
  onEditQualification: (qual: QualificationItem) => void;
  onDeleteQualification: (id: string) => void;
  onAddCertificate: () => void;
  onEditCertificate: (cert: CertificateItem) => void;
  onDeleteCertificate: (id: string) => void;
  onPhotoChange: (dataUrl: string | null) => void;
  onSwitchDesign: (id: DesignId) => void;
  onNotify: (message: string) => void;
}
