export type ThemeMode = 'light' | 'dark';

export type ProjectCategory = 'Semua' | 'Sistem Informasi' | 'Game';

export interface ProjectCaseStudy {
  problem: string;
  approach: string;
  outcome: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  featured: boolean;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  title: string;
  role: string;
  summary: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  note: string;
}

export interface CapabilityGroup {
  title: string;
  items: string[];
}

export interface AwardItem {
  title: string;
  detail: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  note: string;
}

export interface SocialLinkSlot {
  label: string;
  /** Isi dengan URL profil asli Anda. Jika kosong, tautan tidak diaktifkan agar tidak menjadi tautan mati. */
  url: string;
  placeholderNote: string;
}

export interface PortfolioConfig {
  personName: string;
  roleHeadline: string;
  heroTitle: string;
  heroLead: string;
  location: string;
  educationBadge: string;
  focusArea: string;
  portraitImage: string;
  portraitAlt: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  education: EducationItem;
  awards: AwardItem[];
  experiences: ExperienceItem[];
  capabilities: CapabilityGroup[];
  contactEmail: string;
  contactAddress: string;
  contactEmailNote: string;
  socialSlots: SocialLinkSlot[];
  footerNote: string;
}
