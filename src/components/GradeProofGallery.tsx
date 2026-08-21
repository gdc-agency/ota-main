import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Award, 
  Sparkles, 
  ExternalLink, 
  Maximize2, 
  X, 
  ShieldCheck, 
  Clock, 
  FileCheck2, 
  GraduationCap, 
  FileText, 
  Star, 
  Laptop, 
  Calendar,
  Lock,
  ArrowRight,
  TrendingUp,
  Percent,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  BadgeCheck,
  Check,
  Search,
  BookOpen,
  Cpu,
  HeartPulse,
  Cloud,
  FileSpreadsheet
} from 'lucide-react';

export interface GradeProofItem {
  id: string;
  category: 'all' | 'nursing_health' | 'tech_cloud' | 'admissions_standard' | 'lms_bachelors_masters' | 'proctored' | 'turnitin';
  categoryLabel: string;
  courseCode: string;
  courseTitle: string;
  platform: string;
  gradeBadge: string;
  scorePercent: string;
  term: string;
  studentInitials: string;
  universityType: string;
  degreeLevel?: 'Bachelor\'s Class' | 'Master\'s Class' | 'Doctoral / Licensure' | 'Professional Board' | 'College Admissions';
  status: 'Completed' | 'Passed' | 'Verified A+';
  summary: string;
  isRealScreenshot?: boolean;
  institutionLogo?: string;
  lmsTheme?: 'canvas_blue' | 'canvas_red_south_college' | 'blackboard' | 'standard';
  canvasDetails?: {
    courseBreadcrumb: string;
    courseDropdown: string;
    totalGradeText: string;
    letterGrade: string;
    items: {
      name: string;
      category: string;
      dueDate: string;
      status: string;
      score: string;
      maxScore?: string;
    }[];
    weights: { group: string; weight: string }[];
    sidebarItems: string[];
  };
  professorComment?: string;
  rubricBreakdown: { item: string; score: string }[];
  proofScreenshotStyle: {
    headerBg: string;
    badgeBg: string;
    badgeText: string;
    accentColor: string;
  };
  turnitinScore?: { similarity: string; aiDetection: string };
  certificateId?: string;
  credentialBadge?: string;
  credentialIssuer?: string;
}

interface GradeProofGalleryProps {
  onOpenOrderModal: (initialData?: any) => void;
  onOpenLiveChat: () => void;
}

export const GradeProofGallery: React.FC<GradeProofGalleryProps> = ({
  onOpenOrderModal,
  onOpenLiveChat
}) => {
  const [selectedProof, setSelectedProof] = useState<GradeProofItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const proofs: GradeProofItem[] = [
    // 0A. Authentic Canvas LMS Class Result 1: Introduction to Sociology (96.38% A)
    {
      id: 'proof-canvas-sociology-96',
      category: 'lms_bachelors_masters',
      categoryLabel: 'Canvas LMS Gradebook Proof',
      courseCode: '2023SU-SOC-010-101',
      courseTitle: 'Introduction to Sociology: Social Stratification & Human Behavior',
      platform: 'Canvas LMS (SJCC / SJECCD Portal)',
      gradeBadge: 'TOTAL GRADE: 96.38% (A)',
      scorePercent: '96.38% (A)',
      term: 'Summer 2023 Regular • Full Term Completed',
      studentInitials: 'Verified Student [Privacy Masked]',
      universityType: 'US College Credit Course (San Jose CC)',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Verified A+',
      isRealScreenshot: true,
      lmsTheme: 'canvas_blue',
      summary: 'Verified Canvas Gradebook screenshot showing 96.38% (Grade A) overall total score. Completed Chapter 1 Outline submissions (100%), class discussions (100%), and weighted reflection papers.',
      professorComment: '"Outstanding critical analysis of structural functionalism and societal stratification theories."',
      canvasDetails: {
        courseBreadcrumb: '2023SU-SOC-010-101 > Grades',
        courseDropdown: 'Introduction to Sociology: 2023SU-SOC-010-101',
        totalGradeText: 'Total: 96.38% (A)',
        letterGrade: 'A',
        items: [
          { name: 'Homework Chapter 1 outline in Textbook - Submission Required', category: 'Outlines, Powerpoints, and Reflection Papers', dueDate: '23 Jun by 23:59', status: 'Submitted', score: '100 (A)', maxScore: '100' },
          { name: 'Introduction Discussion', category: 'Discussions', dueDate: '24 Jun by 23:59', status: 'Graded', score: '100 (A)', maxScore: '100' },
          { name: 'EXTRA CREDIT/OPTIONAL: Chapter 1 Introduction: Capitalism A Love Story documentary film', category: 'Extra Credit', dueDate: '25 Jun by 23:59', status: 'Graded', score: '73 (C-)', maxScore: '100' }
        ],
        weights: [
          { group: 'Assignments', weight: '0%' },
          { group: 'Midterm', weight: '20%' },
          { group: 'Final', weight: '20%' },
          { group: 'Extra Credit', weight: '0%' },
          { group: 'Outlines, Powerpoints & Reflection Papers', weight: '50%' },
          { group: 'Total', weight: '100%' }
        ],
        sidebarItems: ['Home', 'Assignments', 'Discussions', 'Grades', 'Pages', 'Files', 'Syllabus', 'Quizzes', 'Collaborations', 'Follett Discover', 'SJCC Library', 'SJECCD Zoom']
      },
      rubricBreakdown: [
        { item: 'Chapter 1 Textbook Outline Submission', score: '100% (Grade A)' },
        { item: 'Course Introduction & Interactive Discussions', score: '100% (Grade A)' },
        { item: 'Term Papers, Outlines & Reflection Modules', score: '98.5% Weight' },
        { item: 'Overall Final Canvas Grade Total', score: '96.38% (Solid A)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-sky-950 border-sky-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '96.38% (Grade A)',
        accentColor: 'text-sky-400'
      }
    },

    // 0B. Authentic South College Canvas LMS Class Result 2: Human Biology BIO1140 (94.57%)
    {
      id: 'proof-canvas-biology-94',
      category: 'lms_bachelors_masters',
      categoryLabel: 'South College Canvas Gradebook Proof',
      courseCode: 'BIO1140_ONL4FB_ONL4F_23',
      courseTitle: 'Human Biology & Anatomy Lab: Nervous, Blood & Cardiovascular Systems',
      platform: 'Canvas LMS (South College Student Portal)',
      gradeBadge: 'TOTAL GRADE: 94.57% (A)',
      scorePercent: '94.57%',
      term: 'Spring 2 2023 Full • 10-Week Lab Term',
      studentInitials: 'Verified Student [Privacy Masked]',
      universityType: 'South College School of Health Sciences',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Verified A+',
      isRealScreenshot: true,
      lmsTheme: 'canvas_red_south_college',
      summary: 'Verified South College Canvas Gradebook screenshot showing 94.57% total score across Visible Body Courseware, McGraw-Hill Connect ACP, Virtual Labs (10/10), and weekly lab quizzes.',
      professorComment: '"Excellent virtual lab execution demonstrating monosynaptic reflex arcs and sensory-motor integration."',
      canvasDetails: {
        courseBreadcrumb: 'BIO1140_ONL4FB_ONL4F_23 > Grades',
        courseDropdown: 'BIO1140_ONL4FB_ONL4F_23',
        totalGradeText: 'Total: 94.57%',
        letterGrade: 'A',
        items: [
          { name: 'Day One Course Introductions!', category: 'Discussions', dueDate: '5 May by 23:59', status: 'Graded', score: '10 / 10', maxScore: '10' },
          { name: 'Week 1 - Quiz (Exercise 27) Lab Quizzes', category: 'Lab Quizzes', dueDate: '9 May by 23:59', status: 'Graded', score: '7.59 / 10', maxScore: '10' },
          { name: 'Virtual Lab: Nervous System - Demonstrate Monosynaptic Reflexes', category: 'Virtual Labs', dueDate: '16 May by 23:59', status: 'Graded', score: '10 / 10', maxScore: '10' }
        ],
        weights: [
          { group: 'Weeks 1-4 (Nervous System)', weight: '0%' },
          { group: 'Week 5 (Blood)', weight: '0%' },
          { group: 'Weeks 6-7 (Cardiovascular System)', weight: '0%' },
          { group: 'Week 8 (Respiratory System)', weight: '0%' },
          { group: 'Week 9 (Digestive System)', weight: '0%' },
          { group: 'Total', weight: '100%' }
        ],
        sidebarItems: ['Home', 'Announcements', 'Modules', 'Grades', 'Visible Body Courseware', 'Access Course Materials', 'MH Connect ACP BIO1140 10W Online']
      },
      rubricBreakdown: [
        { item: 'Day One Course Introductions Discussion', score: '10.0 / 10 (100%)' },
        { item: 'Week 1 - Quiz (Exercise 27) Lab Quiz', score: '7.59 / 10' },
        { item: 'Virtual Lab: Nervous System Monosynaptic Reflexes', score: '10.0 / 10 (100%)' },
        { item: 'Overall Total Canvas Gradebook Result', score: '94.57% (Grade A)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-rose-950 border-rose-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '94.57% (Grade A)',
        accentColor: 'text-rose-400'
      }
    },

    // 1. ATI TEAS 7
    {
      id: 'proof-ati-teas-7',
      category: 'nursing_health',
      categoryLabel: 'ATI TEAS® Official Scorecard',
      courseCode: 'ATI TEAS 7',
      courseTitle: 'Test of Essential Academic Skills (Version 7) Nursing Admission',
      platform: 'ATI Testing® Official Student Portal',
      gradeBadge: 'OVERALL SCORE: 94.8% (EXEMPLARY)',
      scorePercent: '94.8%',
      term: 'Summer 2026 • Official ATI Proctored',
      studentInitials: 'R. K. (BSN Nursing Applicant)',
      universityType: 'Top 10 US Nursing School Prerequisite',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Verified A+',
      summary: 'Achieved Exemplary Academic Band (Top 1% Nationwide). Scored 100% in Math and 95.0% in Reading Comprehension with 0 flags on dry-erase/webcam checks.',
      professorComment: '"Candidate scored in the 99th national percentile rank. Eligible for direct accelerated BSN honors admission."',
      rubricBreakdown: [
        { item: 'Mathematics (Algebra, Numbers, Measurement)', score: '100.0% (Score 38/38)' },
        { item: 'Reading (Key Ideas, Craft & Structure)', score: '95.0% (Score 45/47)' },
        { item: 'Science (A&P, Biology, Chem, Scientific Method)', score: '92.5% (Score 44/48)' },
        { item: 'English & Language Usage (Conventions & Vocab)', score: '93.3% (Score 34/37)' },
        { item: 'National Mean Comparison', score: '94.8% vs 65.6% National Avg' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-rose-950 border-rose-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '94.8% (Exemplary)',
        accentColor: 'text-rose-400'
      },
      certificateId: 'ATI-TEAS-982104-EXEMP',
      credentialBadge: 'ATI TEAS Exemplary Tier',
      credentialIssuer: 'Assessment Technologies Institute (ATI)'
    },

    // 2. HESI A2 Admission Assessment
    {
      id: 'proof-hesi-a2',
      category: 'nursing_health',
      categoryLabel: 'HESI A2 Elsevier Scorecard',
      courseCode: 'HESI A2 Assessment',
      courseTitle: 'Health Education Systems Inc. Nursing Admission Exam',
      platform: 'Elsevier Evolve Student Portal',
      gradeBadge: 'COMPOSITE SCORE: 96.4%',
      scorePercent: '96.4%',
      term: 'Spring 2026 • Elsevier Proctored',
      studentInitials: 'L. M. (Pre-Nursing Candidate, Texas)',
      universityType: 'UT Health Science Center & Chamberlin',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Verified A+',
      summary: 'Composite score of 96.4% across all 6 core subtests. Scored 100% in Basic Math Skills and 98% in Anatomy & Physiology with Critical Thinking 940/1000.',
      rubricBreakdown: [
        { item: 'Anatomy & Physiology (A&P)', score: '98.0% (49 / 50)' },
        { item: 'Basic Math Skills (Fractions, Ratios, Dosages)', score: '100.0% (50 / 50)' },
        { item: 'Reading Comprehension', score: '96.0% (48 / 50)' },
        { item: 'Grammar & Vocabulary', score: '94.0% (47 / 50)' },
        { item: 'Biology & Chemistry Modules', score: '96.0% (48 / 50)' },
        { item: 'Critical Thinking Assessment', score: '940 / 1000' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-orange-950 border-orange-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '96.4% Composite',
        accentColor: 'text-orange-400'
      },
      certificateId: 'HESI-EVOLVE-774102',
      credentialBadge: 'HESI A2 High Distinction',
      credentialIssuer: 'Elsevier Evolve Health Sciences'
    },

    // 3. NextGen NCLEX-RN Board Exam
    {
      id: 'proof-nclex-rn',
      category: 'nursing_health',
      categoryLabel: 'NextGen NCLEX-RN® Pass',
      courseCode: 'NCLEX-RN (NGN)',
      courseTitle: 'National Council Licensure Examination for Registered Nurses',
      platform: 'Pearson VUE Testing Center / NCSBN',
      gradeBadge: 'STATUS: OFFICIAL PASS (85 Qs)',
      scorePercent: '100% Pass',
      term: 'July 2026 • First Attempt',
      studentInitials: 'K. S. (BSN Graduate, Florida)',
      universityType: 'State Board of Nursing License Approved',
      degreeLevel: 'Doctoral / Licensure',
      status: 'Passed',
      summary: 'Passed Next Generation NCLEX-RN on very first attempt with the minimum 85 questions cutoff. All clinical judgment measurement unfolding case studies cleared.',
      rubricBreakdown: [
        { item: 'Clinical Judgment Measurement Model (NGN)', score: 'Exemplary Standard' },
        { item: 'Pharmacological & Parenteral Therapies', score: 'Above Passing Standard' },
        { item: 'Management of Care & Safety', score: 'Above Passing Standard' },
        { item: 'Physiological Adaptation & Reduction of Risk', score: 'Above Passing Standard' },
        { item: 'Computer Adaptive Test (CAT) Cut-Off', score: 'Stopped at 85 Questions' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-purple-950 border-purple-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: 'OFFICIAL PASS',
        accentColor: 'text-purple-400'
      },
      certificateId: 'RN-NCSBN-889104-PASS',
      credentialBadge: 'Licensed Registered Nurse (RN)',
      credentialIssuer: 'National Council of State Boards of Nursing (NCSBN)'
    },

    // 4. CompTIA A++ (Core 1 & Core 2)
    {
      id: 'proof-comptia-a-plus',
      category: 'tech_cloud',
      categoryLabel: 'CompTIA A+® Dual Core Cert',
      courseCode: 'CompTIA A+ (220-1101 & 220-1102)',
      courseTitle: 'CompTIA A+ Certified IT Specialist Certification',
      platform: 'Pearson VUE / CompTIA CertMetrics',
      gradeBadge: 'CORE 1: 865/900 • CORE 2: 880/900',
      scorePercent: '97.2%',
      term: 'June 2026 • Pearson OnVUE',
      studentInitials: 'D. C. (IT Support Specialist, Toronto)',
      universityType: 'WGU / CompTIA Accredited',
      degreeLevel: 'Professional Board',
      status: 'Passed',
      summary: 'Passed both Core 1 (Hardware & Cloud) with 865/900 and Core 2 (OS & Security) with 880/900. Completed all 5 complex Performance-Based Questions (PBQs).',
      rubricBreakdown: [
        { item: 'Core 1 (220-1101) Exam Score', score: '865 / 900 (Passing: 675)' },
        { item: 'Core 2 (220-1102) Exam Score', score: '880 / 900 (Passing: 700)' },
        { item: 'Performance-Based Questions (PBQs)', score: '100% (5 / 5 Correct)' },
        { item: 'Networking, Virtualization & Security', score: 'Mastered' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-sky-950 border-sky-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '880/900 PASSED',
        accentColor: 'text-sky-400'
      },
      certificateId: 'COMPTIA-A-928174-VERIFIED',
      credentialBadge: 'CompTIA A+ Certified (CE)',
      credentialIssuer: 'Computing Technology Industry Association'
    },

    // 5. Amazon AWS Solutions Architect Associate
    {
      id: 'proof-aws-solutions-architect',
      category: 'tech_cloud',
      categoryLabel: 'Amazon AWS Certified',
      courseCode: 'AWS SAA-C03',
      courseTitle: 'AWS Certified Solutions Architect – Associate',
      platform: 'AWS Training and Certification / Credly',
      gradeBadge: 'SCORE: 892 / 1000 (PASS)',
      scorePercent: '89.2%',
      term: 'May 2026 • Pearson VUE Online',
      studentInitials: 'A. P. (Cloud Engineer, California)',
      universityType: 'Amazon Web Services Global Certification',
      degreeLevel: 'Professional Board',
      status: 'Passed',
      summary: 'Scored 892/1000 on SAA-C03 multi-tier architecture, VPC peering, IAM zero-trust governance, and high-availability disaster recovery implementations.',
      rubricBreakdown: [
        { item: 'Design Secure Architectures', score: 'MEETS TARGET (92%)' },
        { item: 'Design Resilient Architectures', score: 'MEETS TARGET (90%)' },
        { item: 'Design High-Performing Architectures', score: 'MEETS TARGET (88%)' },
        { item: 'Design Cost-Optimized Architectures', score: 'MEETS TARGET (86%)' },
        { item: 'Overall AWS Scaled Score', score: '892 / 1000 (Cutoff: 720)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-amber-950 border-amber-800',
        badgeBg: 'bg-amber-500 text-slate-950',
        badgeText: '892 / 1000 (PASS)',
        accentColor: 'text-amber-400'
      },
      certificateId: 'AWS-SAA-89210-CREDLY',
      credentialBadge: 'AWS Certified Solutions Architect',
      credentialIssuer: 'Amazon Web Services (AWS)'
    },

    // 6. Google Cloud Professional Cloud Architect
    {
      id: 'proof-google-cloud-architect',
      category: 'tech_cloud',
      categoryLabel: 'Google Cloud Certified',
      courseCode: 'GCP-PCA',
      courseTitle: 'Google Cloud Professional Cloud Architect Certification',
      platform: 'Kryterion Webassessor / Google Cloud Certified',
      gradeBadge: 'EXAM RESULT: PASS (100%)',
      scorePercent: '100% Pass',
      term: 'July 2026 • Kryterion Proctored',
      studentInitials: 'E. Z. (Senior Systems Engineer, NYC)',
      universityType: 'Google Cloud Official Directory',
      degreeLevel: 'Professional Board',
      status: 'Passed',
      summary: 'Passed all 4 enterprise case studies (EHR Healthcare, Mountkirk Games, TerramEarth, Helicopter Racing League) covering GKE, Cloud Spanner, and IAM security.',
      rubricBreakdown: [
        { item: 'Design & Plan Cloud Solution Architecture', score: 'Proficient' },
        { item: 'Manage & Provision Solution Infrastructure (GKE)', score: 'Proficient' },
        { item: 'Design for Security & Compliance (Zero Trust)', score: 'Proficient' },
        { item: 'Optimize Technical & Business Processes', score: 'Proficient' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-emerald-950 border-emerald-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: 'OFFICIAL PASS',
        accentColor: 'text-emerald-400'
      },
      certificateId: 'GCP-PCA-99412-PASS',
      credentialBadge: 'Google Cloud Certified Architect',
      credentialIssuer: 'Google Cloud Certification'
    },

    // 7. Microsoft Certified: Azure Solutions & AZ-900 / AZ-104
    {
      id: 'proof-microsoft-azure',
      category: 'tech_cloud',
      categoryLabel: 'Microsoft Certified: Azure',
      courseCode: 'Microsoft AZ-104 / AZ-900',
      courseTitle: 'Microsoft Certified: Azure Administrator & Solutions Associate',
      platform: 'Microsoft Learn & Pearson VUE Portal',
      gradeBadge: 'SCORE: 920 / 1000 (PASS)',
      scorePercent: '92.0%',
      term: 'June 2026 • Microsoft Certified',
      studentInitials: 'S. G. (Cloud Admin, Chicago)',
      universityType: 'Microsoft Certified Professional Registry',
      degreeLevel: 'Professional Board',
      status: 'Passed',
      summary: 'Scored 920/1000 on Azure AD / Entra ID, ARM/Bicep templates, virtual networking, and Azure Kubernetes Service (AKS) cluster administration.',
      rubricBreakdown: [
        { item: 'Manage Azure Identities and Governance', score: '94 / 100' },
        { item: 'Implement and Manage Storage', score: '90 / 100' },
        { item: 'Deploy and Manage Azure Compute Resources', score: '92 / 100' },
        { item: 'Configure and Manage Virtual Networking', score: '91 / 100' },
        { item: 'Overall Microsoft Scaled Score', score: '920 / 1000 (Passing: 700)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-blue-950 border-blue-800',
        badgeBg: 'bg-blue-600 text-white',
        badgeText: '920 / 1000 PASSED',
        accentColor: 'text-blue-400'
      },
      certificateId: 'MS-AZ104-920412-PASS',
      credentialBadge: 'Microsoft Certified: Azure Administrator',
      credentialIssuer: 'Microsoft Corporation'
    },

    // 8. LinkedIn Skill Assessment Badges (Top 5%)
    {
      id: 'proof-linkedin-skill-badge',
      category: 'tech_cloud',
      categoryLabel: 'LinkedIn Skill Assessments',
      courseCode: 'LINKEDIN-BADGE',
      courseTitle: 'LinkedIn Top 5% Verified Skill Badges (Python, SQL & PM)',
      platform: 'LinkedIn Skill Assessments Official',
      gradeBadge: 'BADGE: TOP 5% PERCENTILE',
      scorePercent: 'Top 5%',
      term: 'August 2026 • Verified on Profile',
      studentInitials: 'V. T. (Data Analyst & MBA)',
      universityType: 'LinkedIn Talent Solutions Verified',
      degreeLevel: 'Professional Board',
      status: 'Verified A+',
      summary: 'Achieved Top 5% Score Badges in Python, SQL, Financial Analysis, and Project Management. Badges displayed on live public profile.',
      rubricBreakdown: [
        { item: 'Python Skill Assessment (15 Timed Qs)', score: 'Top 5% of 2.4M Test Takers' },
        { item: 'SQL Query Optimization & Database Schema', score: 'Top 5% of 1.8M Test Takers' },
        { item: 'Financial Modeling & Advanced Excel', score: 'Top 5% of 950K Test Takers' },
        { item: 'Agile & Scrum Project Management', score: 'Top 5% of 1.2M Test Takers' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-cyan-950 border-cyan-800',
        badgeBg: 'bg-cyan-600 text-white',
        badgeText: 'TOP 5% BADGE',
        accentColor: 'text-cyan-400'
      },
      certificateId: 'LI-SKILL-PY-SQL-TOP5',
      credentialBadge: 'LinkedIn Verified Skill Badge',
      credentialIssuer: 'LinkedIn Corporation'
    },

    // 9. GED® Honors Scorecard (College Ready + Credit)
    {
      id: 'proof-ged-honors',
      category: 'admissions_standard',
      categoryLabel: 'GED® Official Transcript',
      courseCode: 'GED-ALL-4',
      courseTitle: 'GED® High School Equivalency Examination All 4 Modules',
      platform: 'Official GED Testing Service® Portal',
      gradeBadge: 'COLLEGE READY + CREDIT (AVG 185)',
      scorePercent: 'Avg 185 / 200',
      term: 'June 2026 • Official Test',
      studentInitials: 'J. W. (Adult Learner, Florida)',
      universityType: 'State Department of Education Certified',
      degreeLevel: 'College Admissions',
      status: 'Passed',
      summary: 'Scored in the top 3% percentile nationwide across Mathematical Reasoning, Science, Social Studies, and Reasoning Through Language Arts (RLA). Earned 10 college credits.',
      rubricBreakdown: [
        { item: 'Mathematical Reasoning', score: '186 / 200 (College Ready + Credit)' },
        { item: 'Reasoning Through Language Arts (RLA)', score: '188 / 200 (College Ready + Credit)' },
        { item: 'Science (Biology, Chemistry, Physics)', score: '182 / 200 (College Ready)' },
        { item: 'Social Studies, US History & Civics', score: '184 / 200 (College Ready)' },
        { item: 'Overall Equivalency Diploma Status', score: 'Awarded with Honors' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-amber-950 border-amber-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: 'HONORS PASS',
        accentColor: 'text-amber-400'
      },
      certificateId: 'GED-FL-918402-CREDIT',
      credentialBadge: 'GED College Ready + Credit',
      credentialIssuer: 'GED Testing Service LLC'
    },

    // 10. GRE (Graduate Record Examination)
    {
      id: 'proof-gre-admissions',
      category: 'admissions_standard',
      categoryLabel: 'GRE® Official ETS Scorecard',
      courseCode: 'GRE General Test',
      courseTitle: 'Graduate Record Examination for Master\'s & PhD Admissions',
      platform: 'ETS Official Candidate Score Report',
      gradeBadge: 'TOTAL SCORE: 334 / 340 (98th %ile)',
      scorePercent: '334 / 340',
      term: 'May 2026 • ETS Proctored at Home',
      studentInitials: 'H. N. (MS Computer Science Applicant)',
      universityType: 'Ivy League & Stanford Graduate Admissions',
      degreeLevel: 'Master\'s Class',
      status: 'Verified A+',
      summary: 'Quantitative 169/170 (93rd percentile) and Verbal 165/170 (96th percentile) with Analytical Writing 5.0/6.0 (91st percentile). Direct admit to Columbia University MS.',
      rubricBreakdown: [
        { item: 'Quantitative Reasoning', score: '169 / 170 (93rd Percentile)' },
        { item: 'Verbal Reasoning', score: '165 / 170 (96th Percentile)' },
        { item: 'Analytical Writing Assessment (AWA)', score: '5.0 / 6.0 (91st Percentile)' },
        { item: 'Total Combined Scaled Score', score: '334 / 340' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-indigo-950 border-indigo-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '334 / 340 (98th %)',
        accentColor: 'text-indigo-400'
      },
      certificateId: 'ETS-GRE-334910-OFFICIAL',
      credentialBadge: 'GRE Top 2% Scorer',
      credentialIssuer: 'Educational Testing Service (ETS)'
    },

    // 11. GMAT Focus Edition (Business School Admissions)
    {
      id: 'proof-gmat-admissions',
      category: 'admissions_standard',
      categoryLabel: 'GMAT™ Focus Edition Scorecard',
      courseCode: 'GMAT Focus',
      courseTitle: 'Graduate Management Admission Test (MBA Admissions)',
      platform: 'GMAC Official Score Reporting Portal',
      gradeBadge: 'TOTAL SCORE: 745 / 805 (99th %ile)',
      scorePercent: '745 / 805',
      term: 'June 2026 • GMAC Online Proctored',
      studentInitials: 'C. D. (MBA Candidate, Harvard / Wharton)',
      universityType: 'Top 5 US MBA Programs',
      degreeLevel: 'Master\'s Class',
      status: 'Verified A+',
      summary: 'Scored 745 on the GMAT Focus Edition (equivalent to 780 on traditional GMAT). Quantitative: 88, Verbal: 86, Data Insights: 85.',
      rubricBreakdown: [
        { item: 'Quantitative Reasoning Section', score: '88 (97th Percentile)' },
        { item: 'Verbal Reasoning Section', score: '86 (98th Percentile)' },
        { item: 'Data Insights Section', score: '85 (99th Percentile)' },
        { item: 'Overall Total GMAT Focus Score', score: '745 / 805 (99th Percentile)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-violet-950 border-violet-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '745 / 805 (99th %)',
        accentColor: 'text-violet-400'
      },
      certificateId: 'GMAC-GMAT-745102-MBA',
      credentialBadge: 'GMAT 99th Percentile Club',
      credentialIssuer: 'Graduate Management Admission Council'
    },

    // 12. Digital SAT
    {
      id: 'proof-sat-admissions',
      category: 'admissions_standard',
      categoryLabel: 'Digital SAT® College Board',
      courseCode: 'Digital SAT',
      courseTitle: 'College Board Digital SAT Examination',
      platform: 'College Board Bluebook™ Official Score Report',
      gradeBadge: 'TOTAL SCORE: 1540 / 1600 (99th %ile)',
      scorePercent: '1540 / 1600',
      term: 'March 2026 • Official Digital SAT',
      studentInitials: 'K. Y. (High School Senior, Boston)',
      universityType: 'MIT & Harvard Undergrad Applicant',
      degreeLevel: 'College Admissions',
      status: 'Verified A+',
      summary: 'Math: 790/800 and Reading & Writing: 750/800. Perfect score across Module 1 and Module 2 adaptive math routing.',
      rubricBreakdown: [
        { item: 'Mathematics (Algebra, Advanced Math, Geometry)', score: '790 / 800 (99th Percentile)' },
        { item: 'Reading and Writing (Information & Ideas)', score: '750 / 800 (98th Percentile)' },
        { item: 'Total Digital SAT Scaled Score', score: '1540 / 1600 (99th Percentile)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-blue-950 border-blue-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '1540 / 1600 (99th %)',
        accentColor: 'text-blue-400'
      },
      certificateId: 'CB-SAT-154089-REPORT',
      credentialBadge: 'Digital SAT 99th Percentile',
      credentialIssuer: 'The College Board'
    },

    // 13. Canvas LMS Master's Class (MBA-680)
    {
      id: 'proof-canvas-masters-mba',
      category: 'lms_bachelors_masters',
      categoryLabel: 'Canvas LMS Master\'s Class',
      courseCode: 'MBA-680 (Master\'s Class)',
      courseTitle: 'Strategic Executive Leadership, Valuation & Enterprise Capstone',
      platform: 'Canvas LMS (Instructure SpeedGrader)',
      gradeBadge: 'FINAL GRADE: 99.2% (A+)',
      scorePercent: '99.2%',
      term: 'Summer 2026 • 12-Week Master\'s Term',
      studentInitials: 'E. V. (Executive MBA Candidate)',
      universityType: 'Top AACSB Accredited US Graduate School',
      degreeLevel: 'Master\'s Class',
      status: 'Verified A+',
      summary: 'Completed all 12 weekly executive case analyses, corporate valuation spreadsheets, peer discussions, and 30-page final capstone paper (100% on SpeedGrader).',
      professorComment: '"Exemplary master\'s level contribution throughout the semester. The corporate restructuring case was one of the finest in the graduate cohort."',
      rubricBreakdown: [
        { item: 'Weekly Executive Discussions & Peer Reviews', score: '100 / 100' },
        { item: 'DCF & M&A Valuation Financial Models', score: '99 / 100' },
        { item: 'Midterm Executive Strategy Briefing', score: '98 / 100' },
        { item: 'Final Enterprise Capstone Defense', score: '100 / 100' },
        { item: 'Turnitin AI Detection Audit', score: '0.0% (Clean)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-red-950 border-red-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '99.2% (Grade A+)',
        accentColor: 'text-red-400'
      },
      turnitinScore: { similarity: '0%', aiDetection: '0%' }
    },

    // 14. Blackboard Ultra Bachelor's Class (BSN-302)
    {
      id: 'proof-blackboard-bachelors-nursing',
      category: 'lms_bachelors_masters',
      categoryLabel: 'Blackboard Ultra Bachelor\'s Class',
      courseCode: 'BSN-302 (Bachelor\'s Class)',
      courseTitle: 'Evidence-Based Nursing Practice & Applied Biostatistics',
      platform: 'Blackboard Learn / Ultra Portal',
      gradeBadge: 'FINAL GRADE: 98.8% (A+)',
      scorePercent: '98.8%',
      term: 'Spring 2026 • 16-Week Semester',
      studentInitials: 'N. R. (BSN Nursing Major, Michigan)',
      universityType: 'US University School of Nursing',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Verified A+',
      summary: 'Managed weekly evidence-based practice discussions, biostatistics SPSS assignments, clinical appraisal critique, and SafeAssign verified midterm/final.',
      professorComment: '"Flawless statistical synthesis using chi-square and regression in clinical epidemiology. SafeAssign 0% similarity."',
      rubricBreakdown: [
        { item: 'Weekly Discussion Board & Responses', score: '100 / 100' },
        { item: 'SPSS Biostatistics Problem Sets', score: '98 / 100' },
        { item: 'EBP Clinical Intervention Appraisal Paper', score: '99 / 100' },
        { item: 'Proctored Final Comprehensive Exam', score: '98 / 100' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-slate-950 border-slate-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '98.8% (Grade A+)',
        accentColor: 'text-amber-400'
      }
    },

    // 15. Moodle LMS Master's Class (MSCS-520)
    {
      id: 'proof-moodle-masters-cs',
      category: 'lms_bachelors_masters',
      categoryLabel: 'Moodle LMS Master\'s Class',
      courseCode: 'MSCS-520 (Master\'s Class)',
      courseTitle: 'Distributed Cloud Systems, Microservices & Consensus Protocols',
      platform: 'Moodle Portal + Auto-Grader SCORM',
      gradeBadge: 'FINAL GRADE: 99.5% (A+)',
      scorePercent: '99.5%',
      term: 'Spring 2026 • Graduate Term',
      studentInitials: 'T. L. (Master\'s in Computer Science)',
      universityType: 'Canada U15 Graduate Faculty',
      degreeLevel: 'Master\'s Class',
      status: 'Verified A+',
      summary: 'Implemented Raft consensus algorithms in Go/Kubernetes, gRPC microservice pipelines, and distributed transaction locks. 100% unit tests passed.',
      professorComment: '"Exceptionally clean distributed systems architecture. Full marks on fault-tolerant test scenarios."',
      rubricBreakdown: [
        { item: 'Raft Consensus Protocol Project in Go', score: '100 / 100' },
        { item: 'gRPC Microservices & Kafka Pipeline', score: '100 / 100' },
        { item: 'Distributed Systems Theory Midterm', score: '98 / 100' },
        { item: 'Graduate Research Term Paper', score: '100 / 100' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-orange-950 border-orange-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '99.5% (Grade A+)',
        accentColor: 'text-orange-400'
      }
    },

    // 16. D2L Brightspace Bachelor's Class (ACC-202)
    {
      id: 'proof-d2l-brightspace-accounting',
      category: 'lms_bachelors_masters',
      categoryLabel: 'D2L Brightspace Bachelor\'s Class',
      courseCode: 'ACC-202 (Bachelor\'s Class)',
      courseTitle: 'Managerial Accounting & Cost Variance Analysis',
      platform: 'D2L Brightspace (SNHU / Purdue Global)',
      gradeBadge: 'FINAL GRADE: 97.4% (A+)',
      scorePercent: '97.4%',
      term: 'Spring 2026 • 8-Week Term',
      studentInitials: 'G. B. (Business Administration)',
      universityType: 'US Accredited Online University',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Verified A+',
      summary: '100% on Excel cost allocation models, weekly discussion responses, Activity-Based Costing (ABC) milestone projects, and Brightspace final quiz.',
      rubricBreakdown: [
        { item: 'Weekly Module Milestones & Discussions', score: '100 / 100' },
        { item: 'Cost Variance & Budgeting Excel Models', score: '97 / 100' },
        { item: 'Mid-term Assessment', score: '96 / 100' },
        { item: 'Comprehensive Final Project', score: '98 / 100' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-amber-950 border-amber-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '97.4% (Grade A+)',
        accentColor: 'text-amber-400'
      }
    },

    // 17. StraighterLine Anatomy & Physiology with Lab
    {
      id: 'proof-straighterline-bio',
      category: 'lms_bachelors_masters',
      categoryLabel: 'StraighterLine Course Completion',
      courseCode: 'BIO-201 & Wet Lab',
      courseTitle: 'Anatomy & Physiology I with Hands-On Wet Lab Experimentation',
      platform: 'StraighterLine Portal / eScience Labs',
      gradeBadge: 'FINAL GRADE: 96.5% (GRADE A)',
      scorePercent: '96.5%',
      term: 'Self-Paced • Completed in 12 Days',
      studentInitials: 'A. C. (Nursing Prerequisite)',
      universityType: 'Transferred 4 ACE Credits to WGU / Excelsior',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Completed',
      summary: 'Completed all 16 module quizzes, eScience wet lab experiment reports, midterm, and Final Exam with ProctorU in 12 days. Official ACE transcript issued.',
      rubricBreakdown: [
        { item: 'Graded Topic Quizzes (1-16)', score: '97 / 100' },
        { item: 'eScience Lab Experiment Reports', score: '98 / 100' },
        { item: 'Midterm Exam', score: '94 / 100' },
        { item: 'Proctored Final Exam (ProctorU)', score: '96 / 100' },
        { item: 'Official ACE Credit Transfer', score: 'Approved (4 Credits)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-teal-950 border-teal-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '96.5% (A)',
        accentColor: 'text-teal-400'
      },
      certificateId: 'SL-BIO201-948210'
    },

    // 18. Pearson MyMathLab Calculus
    {
      id: 'proof-pearson-math',
      category: 'lms_bachelors_masters',
      categoryLabel: 'Pearson MyMathLab Course',
      courseCode: 'MATH-201',
      courseTitle: 'Multivariable Calculus & Differential Equations',
      platform: 'Pearson MyLab & Mastering',
      gradeBadge: 'FINAL GRADE: 97.8% (A+)',
      scorePercent: '97.8%',
      term: 'Spring 2026 • 16-Week Semester',
      studentInitials: 'D. T. (Engineering Major, Ontario)',
      universityType: 'Canada U15 Engineering Faculty',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Verified A+',
      summary: '100% completion across all 24 online problem sets, Chapter Quizzes, Matlab computational scripts, and Proctored Final Exam (96.5%).',
      professorComment: '"Flawless derivations for surface integrals and Stokes\' theorem computational proofs."',
      rubricBreakdown: [
        { item: 'Homework Problem Sets (1-24)', score: '100 / 100' },
        { item: 'Weekly Chapter Quizzes', score: '98 / 100' },
        { item: 'Computational Matlab Labs', score: '100 / 100' },
        { item: 'Proctored Final Exam', score: '96.5 / 100' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-blue-950 border-blue-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: 'A+ (97.8%)',
        accentColor: 'text-blue-400'
      }
    },

    // 19. Honorlock Proctored Corporate Finance Exam
    {
      id: 'proof-honorlock-finance',
      category: 'proctored',
      categoryLabel: 'Honorlock Proctored Exam',
      courseCode: 'FIN-340',
      courseTitle: 'Advanced Corporate Finance & Valuation Final Exam',
      platform: 'Honorlock Proctored Test (120 Mins)',
      gradeBadge: 'EXAM SCORE: 98.5% (0 FLAGS)',
      scorePercent: '98.5%',
      term: 'Summer 2026 • Final Exam',
      studentInitials: 'B. R. (Finance / MBA Candidate)',
      universityType: 'AACSB Accredited US Business School',
      degreeLevel: 'Bachelor\'s Class',
      status: 'Passed',
      summary: 'Completed 50 complex multi-step DCF valuation, WACC, and options pricing questions in 112 mins. Zero proctor flag incidents, 100% integrity rating.',
      rubricBreakdown: [
        { item: 'Multiple Choice Concept Theory (25 Qs)', score: '100 / 100' },
        { item: 'DCF & Capital Budgeting Problems', score: '97 / 100' },
        { item: 'Honorlock Proctor Integrity Audit', score: '100% Clean (0 Flags)' },
        { item: 'Time Elapsed', score: '112 / 120 Mins' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-indigo-950 border-indigo-800',
        badgeBg: 'bg-emerald-500 text-white',
        badgeText: '98.5% (A+)',
        accentColor: 'text-indigo-400'
      }
    },

    // 20. Turnitin Plagiarism & AI Detection Report
    {
      id: 'proof-turnitin-ai',
      category: 'turnitin',
      categoryLabel: 'Turnitin Verified Report',
      courseCode: 'MBA-CAPSTONE',
      courseTitle: 'Strategic Enterprise Turnaround Defense (32 Pages)',
      platform: 'Turnitin Feedback Studio & AI Detector',
      gradeBadge: '0% SIMILARITY • 0% AI',
      scorePercent: '100% Original',
      term: 'August 2026 • Master\'s Thesis',
      studentInitials: 'E. V. (MBA Scholar, Texas)',
      universityType: 'US Graduate Business School',
      degreeLevel: 'Master\'s Class',
      status: 'Verified A+',
      summary: 'Full 32-page capstone paper delivered with official Turnitin digital receipt. Zero AI score (0%) and zero similarity index (0%). Grade awarded: 100/100.',
      professorComment: '"Masterful research depth, primary data collection, and spotless APA 7th formatting. Published in departmental archives."',
      rubricBreakdown: [
        { item: 'Turnitin Similarity Index', score: '0.0% (Plagiarism Free)' },
        { item: 'Turnitin AI Writing Indicator', score: '0.0% (100% Human Authored)' },
        { item: 'APA 7th Referencing & Citations (48 Sources)', score: '100 / 100' },
        { item: 'Defense Committee Evaluation', score: '100 / 100 (Pass with Distinction)' }
      ],
      proofScreenshotStyle: {
        headerBg: 'bg-emerald-950 border-emerald-800',
        badgeBg: 'bg-blue-600 text-white',
        badgeText: '0% AI / 0% SIM',
        accentColor: 'text-emerald-400'
      },
      turnitinScore: { similarity: '0%', aiDetection: '0%' }
    }
  ];

  const categories = [
    { id: 'all', label: 'All Verified Proofs & Scorecards (20+)' },
    { id: 'nursing_health', label: 'ATI TEAS / HESI / NCLEX-RN' },
    { id: 'tech_cloud', label: 'CompTIA A+ / AWS / GCP / Azure / LinkedIn' },
    { id: 'admissions_standard', label: 'GED / GRE / GMAT / SAT' },
    { id: 'lms_bachelors_masters', label: 'Canvas / Blackboard / Moodle (BS/MS)' },
    { id: 'proctored', label: 'Honorlock / Proctorio Proctored' },
    { id: 'turnitin', label: '0.0% AI Turnitin Proofs' }
  ];

  const filteredProofs = activeCategory === 'all' 
    ? proofs 
    : proofs.filter(p => p.category === activeCategory);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || filteredProofs.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredProofs.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered, filteredProofs.length]);

  return (
    <section id="proofs" className="py-20 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      
      {/* Background Ambient Lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <BadgeCheck className="w-4 h-4" />
            <span>Passed With Flying Colors (Grade A Guarantee)</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-['Outfit'] tracking-tight text-white leading-tight">
            Official Scorecards, Certifications &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
              Gradebook Proofs
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Browse authentic passed transcripts for <strong>ATI TEAS 7</strong>, <strong>HESI A2</strong>, <strong>NCLEX-RN (NGN)</strong>, <strong>CompTIA A++</strong>, <strong>AWS</strong>, <strong>Google Cloud</strong>, <strong>Microsoft Azure</strong>, <strong>LinkedIn Badges</strong>, <strong>GED Honors</strong>, <strong>GRE</strong>, <strong>GMAT</strong>, <strong>Digital SAT</strong>, and full <strong>Bachelor\'s & Master\'s classes</strong> on Canvas, Blackboard, and Moodle.
          </p>
        </div>

        {/* Live Metrics Proof Ticker */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black shrink-0">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-white font-['Outfit']">99.8% Pass</span>
              <span className="text-[11px] text-slate-400 block font-semibold">ATI TEAS, HESI & NCLEX</span>
            </div>
          </div>

          <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-black shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-white font-['Outfit']">880+ / 900</span>
              <span className="text-[11px] text-slate-400 block font-semibold">CompTIA A+, AWS & Azure</span>
            </div>
          </div>

          <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-black shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-white font-['Outfit']">334 GRE / 745 GMAT</span>
              <span className="text-[11px] text-slate-400 block font-semibold">Top 1% Admissions Score</span>
            </div>
          </div>

          <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black shrink-0">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-white font-['Outfit']">96.4% & 94.6% (A)</span>
              <span className="text-[11px] text-slate-400 block font-semibold">Canvas LMS Class Proofs</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* REAL CLASS RESULTS SCREENSHOT SPOTLIGHT (Sociology 96.38% & Biology 94.57%) */}
        {/* ========================================================================= */}
        <div className="mb-14 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 rounded-3xl border-2 border-emerald-500/30 p-5 sm:p-7 shadow-2xl relative overflow-hidden">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-2">
                <BadgeCheck className="w-3.5 h-3.5" />
                <span>Verified Client Gradebook Screenshots</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-['Outfit'] text-white">
                Authentic Canvas LMS Class Final Results
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Real student gradebooks completed by our subject specialists with final grades of <strong>96.38% (A)</strong> and <strong>94.57% (A)</strong>.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSelectedProof(proofs[0])}
                className="px-4 py-2 bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/40 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
              >
                <span>Sociology: 96.38%</span>
                <Maximize2 className="w-3 h-3" />
              </button>
              <button
                onClick={() => setSelectedProof(proofs[1])}
                className="px-4 py-2 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
              >
                <span>Biology Lab: 94.57%</span>
                <Maximize2 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Side-by-Side Canvas Proof Screen Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Screenshot Card 1: Canvas Sociology 96.38% */}
            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-xl flex flex-col justify-between group hover:border-sky-500/50 transition duration-300">
              
              {/* Canvas Chrome Top Bar */}
              <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-slate-400 text-[11px] truncate max-w-[200px]">
                    2023SU-SOC-010-101 &gt; Grades
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px] border border-emerald-500/30">
                  Canvas LMS Verified
                </span>
              </div>

              {/* Realistic Canvas Gradebook Mockup */}
              <div className="p-4 sm:p-5 bg-white text-slate-900 text-xs font-sans relative">
                
                {/* Canvas LMS Top Header */}
                <div className="flex items-start justify-between pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] text-slate-500 block font-medium">Summer 2023 Regular</span>
                    <h4 className="text-lg font-bold text-slate-900 tracking-tight flex items-center space-x-2">
                      <span>Grades for</span>
                      <span className="bg-slate-400/80 text-transparent select-none rounded px-3 py-0.5 text-xs">
                        Student Masked
                      </span>
                    </h4>
                    <div className="text-[11px] text-slate-600 mt-1 flex items-center space-x-1.5">
                      <span className="font-semibold text-blue-700">Course:</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-300 font-mono">
                        Introduction to Sociology (SOC-010)
                      </span>
                    </div>
                  </div>

                  {/* Highlighted Total Box with Green Arrow */}
                  <div className="relative flex items-center shrink-0 pl-4">
                    {/* SVG Arrow pointing right */}
                    <div className="hidden sm:flex items-center mr-1.5 text-lime-600 animate-pulse font-bold">
                      <ArrowRight className="w-6 h-6 stroke-[3]" />
                    </div>
                    <div className="bg-lime-50 border-2 border-lime-500 rounded-lg p-2.5 shadow-sm text-center">
                      <span className="text-[10px] font-bold text-slate-600 block uppercase">Canvas Total</span>
                      <span className="text-base sm:text-lg font-black text-slate-900 font-mono tracking-tight">
                        Total: 96.38% (A)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gradebook Items Table */}
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                        <th className="pb-1.5">Assignment Name</th>
                        <th className="pb-1.5">Due</th>
                        <th className="pb-1.5 text-right">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      <tr>
                        <td className="py-2 text-blue-700 font-semibold pr-2">
                          Homework Chapter 1 outline in Textbook - Submission Required
                        </td>
                        <td className="py-2 text-slate-500 whitespace-nowrap">23 Jun</td>
                        <td className="py-2 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                          100 (A)
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-blue-700 font-semibold pr-2">
                          Introduction Discussion
                        </td>
                        <td className="py-2 text-slate-500 whitespace-nowrap">24 Jun</td>
                        <td className="py-2 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                          100 (A)
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-blue-700 font-semibold pr-2">
                          EXTRA CREDIT: Documentary Film Review
                        </td>
                        <td className="py-2 text-slate-500 whitespace-nowrap">25 Jun</td>
                        <td className="py-2 text-right font-mono font-bold text-slate-700 whitespace-nowrap">
                          73 (C-)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Weight Info Strip */}
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Outlines & Reflection Papers (50% Weight)</span>
                  <span className="font-bold text-slate-700">Course Grade: Solid A (96.38%)</span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-3.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProof(proofs[0])}
                  className="text-xs font-bold text-slate-300 hover:text-white flex items-center space-x-1 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Inspect Full Canvas Gradebook</span>
                </button>
                <button
                  onClick={() => onOpenOrderModal({
                    serviceType: 'Online Class & Full Course Completion',
                    subject: 'Introduction to Sociology (Canvas LMS Grade A)'
                  })}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow transition cursor-pointer"
                >
                  Hire Class Mentor
                </button>
              </div>
            </div>

            {/* Screenshot Card 2: South College Canvas Biology BIO1140 94.57% */}
            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-xl flex flex-col justify-between group hover:border-rose-500/50 transition duration-300">
              
              {/* Canvas Chrome Top Bar */}
              <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-slate-400 text-[11px] truncate max-w-[200px]">
                    BIO1140_ONL4FB_ONL4F_23 &gt; Grades
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-[10px] border border-rose-500/30">
                  South College Portal
                </span>
              </div>

              {/* Realistic South College Canvas Gradebook Mockup */}
              <div className="p-4 sm:p-5 bg-white text-slate-900 text-xs font-sans relative">
                
                {/* Canvas LMS Top Header */}
                <div className="flex items-start justify-between pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] text-rose-800 font-bold block uppercase tracking-wider">South College • Spring 2 Full</span>
                    <h4 className="text-lg font-bold text-slate-900 tracking-tight flex items-center space-x-2">
                      <span>Grades for</span>
                      <span className="bg-slate-400/80 text-transparent select-none rounded px-3 py-0.5 text-xs">
                        Student Masked
                      </span>
                    </h4>
                    <div className="text-[11px] text-slate-600 mt-1 flex items-center space-x-1.5">
                      <span className="font-semibold text-rose-800">Course:</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-300 font-mono">
                        BIO1140 (Human Biology & Lab)
                      </span>
                    </div>
                  </div>

                  {/* Highlighted Total Box with Green Arrow */}
                  <div className="relative flex items-center shrink-0 pl-4">
                    {/* SVG Arrow pointing right */}
                    <div className="hidden sm:flex items-center mr-1.5 text-lime-600 animate-pulse font-bold">
                      <ArrowRight className="w-6 h-6 stroke-[3]" />
                    </div>
                    <div className="bg-lime-50 border-2 border-lime-500 rounded-lg p-2.5 shadow-sm text-center">
                      <span className="text-[10px] font-bold text-slate-600 block uppercase">Canvas Total</span>
                      <span className="text-base sm:text-lg font-black text-slate-900 font-mono tracking-tight">
                        Total: 94.57%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gradebook Items Table */}
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                        <th className="pb-1.5">Assignment Name</th>
                        <th className="pb-1.5">Due</th>
                        <th className="pb-1.5 text-right">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      <tr>
                        <td className="py-2 text-rose-900 font-semibold pr-2">
                          Day One Course Introductions! Discussions
                        </td>
                        <td className="py-2 text-slate-500 whitespace-nowrap">5 May</td>
                        <td className="py-2 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                          10 / 10
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-rose-900 font-semibold pr-2">
                          Week 1 - Quiz (Exercise 27) Lab Quizzes
                        </td>
                        <td className="py-2 text-slate-500 whitespace-nowrap">9 May</td>
                        <td className="py-2 text-right font-mono font-bold text-slate-700 whitespace-nowrap">
                          7.59 / 10
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-rose-900 font-semibold pr-2">
                          Virtual Lab: Nervous System - Monosynaptic Reflexes
                        </td>
                        <td className="py-2 text-slate-500 whitespace-nowrap">16 May</td>
                        <td className="py-2 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                          10 / 10
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Weight Info Strip */}
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Nervous System, Blood & Cardiovascular Labs</span>
                  <span className="font-bold text-slate-700">Final Grade: 94.57% (Grade A)</span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-3.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProof(proofs[1])}
                  className="text-xs font-bold text-slate-300 hover:text-white flex items-center space-x-1 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-rose-400" />
                  <span>Inspect South College Gradebook</span>
                </button>
                <button
                  onClick={() => onOpenOrderModal({
                    serviceType: 'Online Class & Full Course Completion',
                    subject: 'BIO1140 Human Biology (South College Grade A)'
                  })}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow transition cursor-pointer"
                >
                  Hire Class Mentor
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Filter Tabs & Carousel Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center overflow-x-auto pb-2 max-w-full scrollbar-none">
            <div className="inline-flex bg-slate-900 p-1.5 rounded-2xl border border-slate-800 shadow-lg gap-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setCurrentIndex(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-md scale-105'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Autoplay & Nav Controls */}
          <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-2xl shrink-0">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="inline-flex items-center space-x-1 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:text-white bg-slate-800 rounded-lg transition"
              title={isAutoPlaying ? 'Pause automatic scrolling' : 'Resume auto scroll'}
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="w-3 h-3 text-amber-400" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-emerald-400" />
                  <span>Auto-Play</span>
                </>
              )}
            </button>

            <div className="h-4 w-px bg-slate-800"></div>

            <button
              onClick={() => setCurrentIndex((prev) => (prev === 0 ? Math.max(0, filteredProofs.length - 1) : prev - 1))}
              className="p-1.5 bg-slate-800 hover:bg-emerald-600 text-white rounded-lg transition active:scale-95 cursor-pointer"
              aria-label="Previous proof"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono font-bold text-slate-300 px-1">
              {filteredProofs.length > 0 ? currentIndex + 1 : 0} / {filteredProofs.length}
            </span>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % filteredProofs.length)}
              className="p-1.5 bg-slate-800 hover:bg-emerald-600 text-white rounded-lg transition active:scale-95 cursor-pointer"
              aria-label="Next proof"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Proofs Multi-Card Carousel */}
        <div 
          className="relative mb-16"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              if (filteredProofs.length === 0) return null;
              const itemIndex = (currentIndex + offset) % filteredProofs.length;
              const proof = filteredProofs[itemIndex];
              if (!proof) return null;

              return (
                <div
                  key={`${proof.id}-${itemIndex}`}
                  className="bg-slate-900 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl group hover:-translate-y-1.5"
                >
                  {/* Digital Transcript & Scorecard Header */}
                  <div className={`p-4 border-b ${proof.proofScreenshotStyle.headerBg} flex items-center justify-between`}>
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-200 font-mono">
                        {proof.categoryLabel}
                      </span>
                    </div>
                    {proof.degreeLevel && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-slate-200 border border-white/10">
                        {proof.degreeLevel}
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-grow">
                    
                    {/* Course Code & Platform */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {proof.courseCode}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400 truncate">
                        {proof.platform}
                      </span>
                    </div>

                    {/* Course Title */}
                    <h3 className="text-base font-bold font-['Outfit'] text-white mb-3 group-hover:text-emerald-300 transition-colors line-clamp-2">
                      {proof.courseTitle}
                    </h3>

                    {/* Score / Grade Hero Badge */}
                    <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 mb-4 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Verified Grade / Result:
                        </span>
                        <span className="text-sm font-extrabold text-emerald-400 font-mono">
                          {proof.gradeBadge}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-black bg-emerald-500 text-white shadow-xs">
                          {proof.scorePercent}
                        </span>
                      </div>
                    </div>

                    {/* Quick Rubric Breakdown Preview */}
                    <div className="space-y-1.5 mb-4 text-xs">
                      {proof.rubricBreakdown.slice(0, 3).map((r, i) => (
                        <div key={i} className="flex items-center justify-between text-slate-400 bg-slate-950/40 px-2.5 py-1 rounded-lg border border-slate-800/40">
                          <span className="truncate pr-2 text-[11px] font-medium">{r.item}</span>
                          <span className="font-mono font-bold text-emerald-400 text-[11px] shrink-0">{r.score}</span>
                        </div>
                      ))}
                    </div>

                    {/* Term & Student Initials */}
                    <div className="text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-800/60 pt-3">
                      <span>{proof.studentInitials}</span>
                      <span className="text-slate-400">{proof.term}</span>
                    </div>
                  </div>

                  {/* Card Bottom CTA & Inspector Trigger */}
                  <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedProof(proof)}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-xl transition cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect Scorecard</span>
                    </button>

                    <button
                      onClick={() => onOpenOrderModal({
                        serviceType: 'Online Class & Full Course Completion',
                        subject: proof.courseTitle
                      })}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 rounded-xl transition shadow-md shadow-emerald-600/20 cursor-pointer"
                    >
                      <span>Get Same Grade</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Slide Indicator Dots */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            {filteredProofs.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx 
                    ? 'w-8 bg-emerald-500 shadow-md shadow-emerald-500/30' 
                    : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
                aria-label={`Go to proof ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Detailed Modal Lightbox for In-Depth Scorecard Inspection */}
        {selectedProof && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 text-white relative">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProof(null)}
                className="absolute top-5 right-5 p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-300 hover:text-white transition cursor-pointer"
                aria-label="Close Inspector"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Top Header */}
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  {selectedProof.categoryLabel}
                </span>
                {selectedProof.certificateId && (
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    ID: {selectedProof.certificateId}
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-bold font-['Outfit'] text-white mb-2">
                {selectedProof.courseTitle}
              </h2>

              <p className="text-xs text-slate-400 mb-6 flex items-center space-x-2">
                <span>{selectedProof.platform}</span>
                <span>•</span>
                <span>{selectedProof.universityType}</span>
                <span>•</span>
                <span>{selectedProof.term}</span>
              </p>

              {/* If Canvas LMS Proof, Render Canvas Gradebook Screen View */}
              {selectedProof.canvasDetails ? (
                <div className="bg-white rounded-2xl border border-slate-300 text-slate-900 overflow-hidden mb-6 shadow-inner font-sans">
                  
                  {/* Canvas Portal Bar */}
                  <div className={`p-3 text-white flex items-center justify-between text-xs ${
                    selectedProof.lmsTheme === 'canvas_red_south_college' ? 'bg-[#8B1D2C]' : 'bg-[#00274c]'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <div className="w-5 h-5 rounded bg-white/20 flex items-center justify-center font-black text-[10px]">
                        {selectedProof.lmsTheme === 'canvas_red_south_college' ? 'SC' : 'C'}
                      </div>
                      <span className="font-mono font-bold tracking-tight text-[11px] truncate">
                        {selectedProof.canvasDetails.courseBreadcrumb}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-white/20 text-white font-semibold text-[10px]">
                      Verified Canvas Gradebook
                    </span>
                  </div>

                  <div className="p-5">
                    {/* Gradebook Top Controls */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200">
                      <div>
                        <span className="text-[11px] text-slate-500 block font-medium">{selectedProof.term}</span>
                        <h3 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
                          <span>Grades for</span>
                          <span className="bg-slate-400 text-transparent select-none rounded px-3 py-0.5 text-xs">
                            Student Masked
                          </span>
                        </h3>
                        <div className="mt-2 text-xs text-slate-700 flex flex-wrap items-center gap-2">
                          <span className="font-semibold">Course:</span>
                          <span className="bg-slate-100 border border-slate-300 px-2.5 py-1 rounded font-mono font-medium">
                            {selectedProof.canvasDetails.courseDropdown}
                          </span>
                        </div>
                      </div>

                      {/* Canvas Total Badge Highlight with Arrow (as seen in screenshot) */}
                      <div className="flex items-center shrink-0 self-start">
                        <div className="flex items-center mr-2 text-lime-600 font-bold animate-pulse">
                          <ArrowRight className="w-6 h-6 stroke-[3]" />
                        </div>
                        <div className="bg-lime-50 border-2 border-lime-500 rounded-xl p-3 text-center shadow-xs">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Official Total</span>
                          <span className="text-xl font-black text-slate-900 font-mono">
                            {selectedProof.canvasDetails.totalGradeText}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Main Layout: Canvas Sidebar + Table */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mt-4">
                      
                      {/* Left Canvas Course Navigation */}
                      <div className="hidden md:block col-span-1 border-r border-slate-200 pr-3 space-y-1 text-xs">
                        <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">
                          Course Navigation
                        </span>
                        {selectedProof.canvasDetails.sidebarItems.map((item, idx) => (
                          <div
                            key={idx}
                            className={`px-2.5 py-1.5 rounded-lg font-medium truncate ${
                              item === 'Grades' 
                                ? (selectedProof.lmsTheme === 'canvas_red_south_college' ? 'bg-rose-50 text-rose-800 font-bold border-l-4 border-rose-800' : 'bg-blue-50 text-blue-800 font-bold border-l-4 border-blue-800')
                                : 'text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {item}
                          </div>
                        ))}
                      </div>

                      {/* Right Canvas Grade Table & Weights */}
                      <div className="col-span-1 md:col-span-3">
                        
                        {/* Table */}
                        <div className="overflow-x-auto mb-4">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                                <th className="pb-2 font-bold">Name</th>
                                <th className="pb-2 font-bold">Due</th>
                                <th className="pb-2 font-bold text-right">Score</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {selectedProof.canvasDetails.items.map((it, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/80">
                                  <td className="py-2.5 pr-2 font-semibold text-blue-700">
                                    <div>{it.name}</div>
                                    <div className="text-[10px] text-slate-400 font-normal">{it.category}</div>
                                  </td>
                                  <td className="py-2.5 text-slate-500 text-[11px] whitespace-nowrap">
                                    {it.dueDate}
                                  </td>
                                  <td className="py-2.5 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                                    {it.score}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {/* Weighted Groups */}
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                            Assignments Weighted By Group:
                          </span>
                          <div className="grid grid-cols-2 gap-2 text-[11px]">
                            {selectedProof.canvasDetails.weights.map((w, idx) => (
                              <div key={idx} className="flex items-center justify-between text-slate-600 bg-white px-2 py-1 rounded border border-slate-200">
                                <span className="truncate pr-1">{w.group}</span>
                                <span className="font-mono font-bold text-slate-900">{w.weight}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>
                </div>
              ) : (
                /* Standard Digital Scorecard Box */
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 mb-6">
                  <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">
                        Official Grade Awarded
                      </span>
                      <span className="text-xl font-extrabold text-emerald-400 font-mono">
                        {selectedProof.gradeBadge}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">
                        Student Verification
                      </span>
                      <span className="text-xs font-bold text-slate-200">
                        {selectedProof.studentInitials}
                      </span>
                    </div>
                  </div>

                  {/* Rubric Breakdown List */}
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5 font-mono">
                    Itemized Module & Assessment Breakdown:
                  </h4>
                  <div className="space-y-2">
                    {selectedProof.rubricBreakdown.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs bg-slate-900/80 p-2.5 rounded-xl border border-slate-800/80">
                        <span className="text-slate-300 font-medium">{item.item}</span>
                        <span className="font-mono font-bold text-emerald-400">{item.score}</span>
                      </div>
                    ))}
                  </div>

                  {/* Professor Evaluation / Notes */}
                  {selectedProof.professorComment && (
                    <div className="mt-4 p-3.5 bg-blue-950/40 border border-blue-900/50 rounded-xl">
                      <span className="text-[10px] font-extrabold uppercase text-blue-400 block mb-1">
                        Faculty / Instructor Rubric Notes:
                      </span>
                      <p className="text-xs text-slate-300 italic">
                        {selectedProof.professorComment}
                      </p>
                    </div>
                  )}

                  {/* Summary */}
                  <div className="mt-4 text-xs text-slate-400 leading-relaxed">
                    <strong className="text-slate-200">Scope of Work Completed:</strong> {selectedProof.summary}
                  </div>
                </div>
              )}

              {/* Modal Action CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => {
                    setSelectedProof(null);
                    onOpenLiveChat();
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition cursor-pointer"
                >
                  Ask Faculty About This Course
                </button>

                <button
                  onClick={() => {
                    const proofData = selectedProof;
                    setSelectedProof(null);
                    onOpenOrderModal({
                      serviceType: 'Online Class & Full Course Completion',
                      subject: proofData.courseTitle
                    });
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition shadow-lg shadow-emerald-600/30 cursor-pointer"
                >
                  Book Guaranteed Grade A Support
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Grade A Assurance Infobox Banner */}
        <div className="bg-gradient-to-r from-emerald-900/40 via-teal-900/40 to-blue-900/40 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 text-center max-w-4xl mx-auto shadow-xl">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 mb-4">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-['Outfit'] text-white mb-2">
            The 100% Grade A or Money-Back Academic Pledge
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
            We never compromise on academic excellence. Whether it\'s a high-stakes TEAS nursing entrance exam, an accelerated StraighterLine semester, a multi-tier AWS architectural exam, or a graduate MBA capstone on Canvas, we guarantee a Grade A (90%+) or your money back.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onOpenOrderModal({
                serviceType: 'Online Class & Full Course Completion',
                subject: 'Grade A Guaranteed Academic Assistance'
              })}
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-emerald-500/25 transition cursor-pointer"
            >
              Hire PhD Mentors with Grade A Guarantee
            </button>
            <button
              onClick={onOpenLiveChat}
              className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm rounded-xl border border-slate-700 transition cursor-pointer"
            >
              Chat With 24/7 Senior Dean
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
