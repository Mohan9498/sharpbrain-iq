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

export interface WhyItemContent {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export interface HowStageContent {
  step: string;
  title: string;
  description: string;
}

export interface CustomLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ProductHeaderImage {
  id: string;
  imageUrl: string;
  caption: string;
}

export interface ProductVideoItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
}

export interface ProductContentCard {
  id: string;
  title: string;
  summary: string;
  detail: string;
  iconName: ProgramIconName;
  accent: ProgramAccent;
}

export interface ProductsPageContent {
  badge: string;
  heading: string;
  description: string;
  headerImages: ProductHeaderImage[];
  videos: ProductVideoItem[];
  explanationHeading?: string;
  explanationBody?: string;
  productCards?: ProductContentCard[];
}

export interface NeuroPillarContent {
  step: string;
  title: string;
  copy: string;
}

export interface AboutPillarContent {
  label: string;
  note: string;
}

export interface TrustPrincipleContent {
  title: string;
  text: string;
}

export interface SiteContent {
  heroBadge: string;
  heroAgeRange: string;
  heroHeading: string;
  heroDescription: string;
  heroTimings: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroHighlights: string[];
  neuroHeading: string;
  neuroDescription: string;
  neuroPillars: NeuroPillarContent[];
  neuroComparisonLeft: string;
  neuroComparisonRight: string;
  aboutHeading: string;
  aboutLead: string;
  aboutMission: string;
  aboutVision: string;
  aboutPillars: AboutPillarContent[];
  programsHeading: string;
  whyHeading: string;
  whyDescription: string;
  whyItems: WhyItemContent[];
  howHeading: string;
  howDescription: string;
  howStages: HowStageContent[];
  benefitsHeading: string;
  benefitsDescription: string;
  staircaseBenefits: string[];
  showcaseHeading: string;
  showcaseDescription: string;
  trustHeading: string;
  trustLead: string;
  trustPrinciples: TrustPrincipleContent[];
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
  playStoreUrl?: string;
  appStoreUrl?: string;
  customFooterLinks: CustomLinkItem[];
  showcaseLinks: CustomLinkItem[];
  productsPage?: ProductsPageContent;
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
