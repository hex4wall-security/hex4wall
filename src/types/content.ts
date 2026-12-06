export type ServicePillar = 'Build' | 'Test' | 'Secure';

export interface ServiceWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  pillar: ServicePillar;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  introduction: string;
  problemStatement: string;
  capabilities: string[];
  useCases: string[];
  workflow: ServiceWorkflowStep[];
  deliverables: string[];
  tooling: string[];
  faqs: ServiceFAQ[];
}

export type ProjectCategory = 'WEB' | 'API' | 'SECURITY' | 'DEVELOPMENT';

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  classification: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  services: string[];
  year: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  approach: string;
  scope: string[];
  technologies: string[];
  testingMethodology?: string[];
  outcome: string;
  lessons: string[];
  relatedSlugs: string[];
  isReferenceStudy: boolean;
}

export interface TeamExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface TeamEducationItem {
  degree: string;
  institution: string;
  detail?: string;
}

export interface TeamCertificationItem {
  title: string;
  issuer: string;
  date?: string;
}

export interface TeamProjectItem {
  title: string;
  context: string;
  highlights: string[];
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  department: string;
  biography: string;
  extendedBio?: string;
  skills: string[];
  strengths?: string[];
  tools?: string[];
  location: string;
  photo?: string;
  experience?: TeamExperienceItem[];
  education?: TeamEducationItem[];
  certifications?: TeamCertificationItem[];
  selectedProjects?: TeamProjectItem[];
  languages?: string[];
  links: {
    linkedin?: string;
    github?: string;
    email?: string;
    website?: string;
  };
}

export type ArticleCategory =
  | 'WEB TESTING'
  | 'API TESTING'
  | 'CYBERSECURITY'
  | 'WEB DEVELOPMENT'
  | 'ENGINEERING'
  | 'COMPANY NEWS';

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; id: string; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'code'; language: string; filename?: string; code: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'callout'; title: string; text: string };

export interface ArticleItem {
  id: string;
  number: string;
  title: string;
  slug: string;
  authorId: string;
  publishedAt: string;
  category: ArticleCategory;
  readingTime: string;
  readingMinutes: number;
  featured?: boolean;
  coverCaption?: string;
  excerpt: string;
  tags: string[];
  content: ArticleBlock[];
  relatedSlugs: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Services' | 'Testing & Security' | 'Engagement';
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  company: string;
  quote: string;
  photo?: string;
  projectSlug?: string;
}
