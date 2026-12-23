export type AgeBandFilter = 'all' | '4-6' | '7-9' | '10-13';

export type ProgramAccent = 'navy' | 'slate' | 'lavender' | 'coral' | 'sage';

export type ProgramIconName =
  | 'compass'
  | 'layers'
  | 'gitBranch'
  | 'target'
  | 'grid'
  | 'sparkles'
  | 'puzzle'
  | 'eye';

export interface Program {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  ageBands: ('4-6' | '7-9' | '10-13')[];
  ageLabel: string;
  iconName: ProgramIconName;
  accent: ProgramAccent;
  focusAreas: string[];
  sessionRhythm: string[];
  parentGuidance: string;
  status: 'published' | 'draft';
  order: number;
}

export type ShowcaseKey =
  | 'memory'
  | 'dots'
  | 'pattern'
  | 'numbers'
  | 'logic'
  | 'visual';

export interface ShowcaseItem {
  id: string;
  key: ShowcaseKey;
  title: string;
  shortDescription: string;
  ageGuidance: string;
  skillFocus: string;
  enabled: boolean;
  featured: boolean;
}

export interface SiteContent {
  heroHeading: string;
  heroDescription: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  aboutHeading: string;
  aboutLead: string;
  aboutMission: string;
  aboutVision: string;
  trustHeading: string;
  trustLead: string;
  finalCtaHeading: string;
  finalCtaDescription: string;
  finalCtaButton: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  officeHours: string;
  footerDescription: string;
  whatsappNumber: string;
  instagramUrl: string;
  youtubeUrl: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'new' | 'reviewed' | 'archived';
}

export interface EnrollmentRequest {
  id: string;
  childFirstName: string;
  ageBand: '4-6' | '7-9' | '10-13';
  programSlug: string;
  programName: string;
  parentName: string;
  parentEmail: string;
  phone: string;
  notes: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'scheduled' | 'archived';
  internalNote: string;
}

export type AqArea =
  | 'Social & Eye Contact'
  | 'Communication'
  | 'Sensory & Comfort'
  | 'Routines & Play';

export interface AqQuestion {
  id: string;
  text: string;
  example: string;
  area: AqArea;
}

export interface CmsStore {
  programs: Program[];
  showcaseItems: ShowcaseItem[];
  aqQuestions: AqQuestion[];
  siteContent: SiteContent;
  inquiries: Inquiry[];
  enrollments: EnrollmentRequest[];
  lastUpdated: string;
}

export interface AdminAccount {
  email: string;
  displayName: string;
  phone?: string;
  roleTitle?: string;
  officeAddress?: string;
  bio?: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminProfileUpdate {
  displayName: string;
  email: string;
  phone?: string;
  roleTitle?: string;
  officeAddress?: string;
  bio?: string;
}

export interface AdminSession {
  email: string;
  displayName: string;
  phone?: string;
  roleTitle?: string;
  officeAddress?: string;
  bio?: string;
  token: string;
  issuedAt: number;
  expiresAt: number;
}
