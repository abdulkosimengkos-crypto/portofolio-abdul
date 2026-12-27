export type LanguageMode = 'bilingual' | 'id' | 'en';
export type ThemeMode = 'light' | 'dark';

export interface BilingualText {
  id: string;
  en: string;
}

export interface RoleItem {
  id: string;
  titleId: string;
  titleEn: string;
  detailId: string;
  detailEn: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  programId: string;
  programEn: string;
  period: string;
  noteId: string;
  noteEn: string;
}

export interface ExperienceItem {
  id: string;
  roleId: string;
  roleEn: string;
  organization: string;
  period: string;
  pointsId: string[];
  pointsEn: string[];
}

export interface SkillGroup {
  id: string;
  titleId: string;
  titleEn: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  titleId: string;
  titleEn: string;
  priceLabelId: string;
  priceLabelEn: string;
  descriptionId: string;
  descriptionEn: string;
  deliverablesId: string[];
  deliverablesEn: string[];
  tools: string;
  icon: 'drafting' | 'livestream' | 'video' | 'office';
}

export type PortfolioCategory =
  | 'digital'
  | 'livestream'
  | 'video'
  | 'office'
  | 'drafting';

export interface PortfolioItem {
  id: string;
  titleId: string;
  titleEn: string;
  category: PortfolioCategory;
  year: string;
  clientOrContext: string;
  descriptionId: string;
  descriptionEn: string;
  tools: string;
  imageUrl?: string;
  visualVariant?: 'youtube' | 'livestream' | 'video' | 'office' | 'drafting' | 'film';
  linkUrl?: string;
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  titleId: string;
  titleEn: string;
  issuer: string;
  dateLabel: string;
  category: 'language' | 'it' | 'award' | 'creative' | 'leadership';
  scoreOrLevel?: string;
  certificateNo?: string;
  validUntil?: string;
  breakdown?: { label: string; value: string }[];
  descriptionId: string;
  descriptionEn: string;
  imageUrl?: string;
  secondaryImageUrl?: string;
  secondaryImageLabel?: string;
  pdfUrl?: string;
  highlight?: boolean;
}

export interface ContactInfo {
  locationId: string;
  locationEn: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  youtubeName: string;
  youtubeUrl: string;
  qrImageUrl: string;
  qrCaptionId: string;
  qrCaptionEn: string;
}

export interface ProfileData {
  fullName: string;
  nicknames: string;
  photoUrl: string;
  cvImageUrl: string;
  cvPdfUrl: string;
  taglineId: string;
  taglineEn: string;
  aboutSummaryId: string;
  aboutSummaryEn: string;
  valueNoteId: string;
  valueNoteEn: string;
  availabilityId: string;
  availabilityEn: string;
  roles: RoleItem[];
  education: EducationItem[];
  experiences: ExperienceItem[];
  skillGroups: SkillGroup[];
}

export interface ContactSubmission {
  id: string;
  name: string;
  contact: string;
  service: string;
  message: string;
  createdAt: string;
}

export interface CreatorCredentials {
  email: string;
  password: string;
}

export interface PortfolioStoreData {
  profile: ProfileData;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  achievements: AchievementItem[];
  contact: ContactInfo;
  submissions: ContactSubmission[];
}
