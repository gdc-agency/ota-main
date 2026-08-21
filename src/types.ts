export type AcademicLevel = 'High School' | 'Undergraduate' | 'Master\'s' | 'PhD / Doctoral' | 'Professional';

export type ServiceType = 
  | 'Online Class & Full Course Completion'
  | 'Online Exams, Quizzes & Proctored Tests'
  | 'Certification Mastery (GED, NCLEX, CompTIA, AWS, Real Estate)'
  | 'Homework & Problem Set Solutions'
  | 'Essay & Research Paper Guidance'
  | 'Dissertation & Thesis Coaching'
  | 'STEM, Math & Coding Solutions'
  | 'Nursing & Healthcare Case Studies'
  | 'Business, MBA & Finance Analysis'
  | 'Editing, Proofreading & Formatting'
  | 'Urgent 6-Hour Tutoring Assist';

export type DeadlineOption = 
  | '6 Hours'
  | '12 Hours'
  | '24 Hours'
  | '2 Days'
  | '3 Days'
  | '5 Days'
  | '7 Days'
  | '14 Days'
  | 'Full Semester (8-16 Wks)';

export type CitationStyle = 'APA 7th' | 'MLA 9th' | 'Harvard' | 'Chicago / Turabian' | 'IEEE' | 'Vancouver' | 'Not Required';

export type CurrencyCode = 'USD' | 'GBP' | 'CAD' | 'AUD' | 'EUR';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  rate: number; // relative to USD
}

export interface TutorProfile {
  id: string;
  name: string;
  title: string;
  avatar: string;
  degree: string;
  institution: string;
  country: 'USA' | 'Canada' | 'UK' | 'Global';
  rating: number;
  reviewCount: number;
  completedOrders: number;
  specialties: string[];
  certificationsSupported: string[];
  portalsMastered: string[];
  bio: string;
  hourlyRateUsd: number;
  isAvailable: boolean;
  successRate: number;
  verifiedFaculty?: boolean;
}

export interface LmsPortal {
  id: string;
  name: string;
  category: 'LMS Platform' | 'Math & Science Lab' | 'Self-Paced / Credit by Exam' | 'MOOC / Professional';
  logoIcon: string;
  description: string;
  popularCourses: string[];
  turnaroundMode: string;
  guaranteedGrade: string;
  rating: number;
}

export interface CertificationProgram {
  id: string;
  name: string;
  category: 'Nursing & Healthcare' | 'IT, Cloud & Tech' | 'Admissions & Standardized' | 'Vocational & Licensing' | 'Business & Career';
  code: string;
  durationAvg: string;
  passRate: string;
  examFormats: string[];
  keyTopics: string[];
  specialistDegree: string;
  badgeColor: string;
}

export interface ProctoredPlatform {
  id: string;
  name: string;
  detectionType: string;
  coachingScope: string;
  prepSuccessRate: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  startingPriceUsd: number;
  turnaround: string;
  features: string[];
  popular?: boolean;
}

export interface SubjectItem {
  id: string;
  name: string;
  category: 'Business & Economics' | 'STEM & Engineering' | 'Health & Nursing' | 'Humanities & Social Sciences' | 'Law & Legal Studies' | 'Computer Science & IT' | 'Certification Prep';
  tutorCount: number;
  popularTopics: string[];
  icon: string;
}

export interface SamplePaper {
  id: string;
  title: string;
  subject: string;
  academicLevel: AcademicLevel;
  pages: number;
  citationStyle: string;
  similarityScore: number;
  summary: string;
  excerpt: string;
  keyHighlights: string[];
}

export interface ReviewItem {
  id: string;
  studentName: string;
  university: string;
  countryFlag?: string;
  subject: string;
  serviceType: string;
  rating: number;
  date: string;
  comment: string;
  gradeAchieved: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Online Classes & Portals' | 'Exams & Proctored Tests' | 'Certifications & Licensure' | 'Ordering & Pricing' | 'Quality & Guarantees' | 'Confidentiality' | 'Tutoring Process' | 'Refunds & Revisions';
}

export interface OrderData {
  orderId: string;
  createdAt: string;
  academicLevel: AcademicLevel;
  serviceType: ServiceType;
  portalOrPlatform?: string;
  certificationTarget?: string;
  examType?: string;
  subject: string;
  topic: string;
  instructions: string;
  pages: number;
  spacing: 'double' | 'single';
  deadline: DeadlineOption;
  citationStyle: CitationStyle;
  sourcesCount: number;
  expertTier: 'standard' | 'top10' | 'phd';
  addOns: {
    plagiarismReport: boolean;
    summarySheet: boolean;
    prioritySupport: boolean;
    zoomWalkthrough: boolean;
    weeklyModuleUpdates?: boolean;
    proctoredPrepPack?: boolean;
  };
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  promoCode: string;
  discountAmount: number;
  totalPriceUsd: number;
  currency: CurrencyCode;
  finalPriceConverted: number;
  status: 'Received' | 'Tutor Assigned' | 'In Progress' | 'Quality Review' | 'Completed';
  assignedTutor?: {
    name: string;
    avatar: string;
    degree: string;
    institution?: string;
  };
  filesAttached?: string[];
}
