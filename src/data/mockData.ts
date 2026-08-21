import { 
  TutorProfile, 
  ServiceItem, 
  SubjectItem, 
  SamplePaper, 
  ReviewItem, 
  FaqItem,
  Currency,
  AcademicLevel,
  DeadlineOption,
  LmsPortal,
  CertificationProgram,
  ProctoredPlatform
} from '../types';

export const CURRENCIES: Record<string, Currency> = {
  USD: { code: 'USD', symbol: '$', rate: 1.0 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79 },
  CAD: { code: 'CAD', symbol: 'CA$', rate: 1.36 },
  AUD: { code: 'AUD', symbol: 'A$', rate: 1.52 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92 },
};

export const BASE_RATES_PER_PAGE: Record<AcademicLevel, Record<DeadlineOption, number>> = {
  'High School': {
    '6 Hours': 24,
    '12 Hours': 20,
    '24 Hours': 17,
    '2 Days': 15,
    '3 Days': 14,
    '5 Days': 13,
    '7 Days': 12,
    '14 Days': 10.99,
    'Full Semester (8-16 Wks)': 9.50,
  },
  'Undergraduate': {
    '6 Hours': 28,
    '12 Hours': 24,
    '24 Hours': 21,
    '2 Days': 18,
    '3 Days': 16.5,
    '5 Days': 15,
    '7 Days': 14,
    '14 Days': 12.99,
    'Full Semester (8-16 Wks)': 11.50,
  },
  'Master\'s': {
    '6 Hours': 35,
    '12 Hours': 30,
    '24 Hours': 26,
    '2 Days': 23,
    '3 Days': 21,
    '5 Days': 19,
    '7 Days': 18,
    '14 Days': 16.99,
    'Full Semester (8-16 Wks)': 14.99,
  },
  'PhD / Doctoral': {
    '6 Hours': 45,
    '12 Hours': 40,
    '24 Hours': 34,
    '2 Days': 30,
    '3 Days': 28,
    '5 Days': 25,
    '7 Days': 23,
    '14 Days': 21.99,
    'Full Semester (8-16 Wks)': 19.50,
  },
  'Professional': {
    '6 Hours': 38,
    '12 Hours': 32,
    '24 Hours': 28,
    '2 Days': 25,
    '3 Days': 22,
    '5 Days': 20,
    '7 Days': 19,
    '14 Days': 17.99,
    'Full Semester (8-16 Wks)': 15.99,
  },
};

export const LMS_PORTALS: LmsPortal[] = [
  {
    id: 'canvas',
    name: 'Canvas LMS',
    category: 'LMS Platform',
    logoIcon: 'Layers',
    description: 'Complete semester & module tracking, discussion board posts, weekly assignments, SpeedGrader compatibility, and quiz assistance.',
    popularCourses: ['College Algebra', 'Intro to Psychology', 'Organic Chemistry', 'Business Ethics', 'Sociology 101'],
    turnaroundMode: 'Weekly / Full Semester',
    guaranteedGrade: 'Grade A Guaranteed (92%+)',
    rating: 4.98
  },
  {
    id: 'blackboard',
    name: 'Blackboard Learn / Ultra',
    category: 'LMS Platform',
    logoIcon: 'Monitor',
    description: 'Weekly discussion boards with verified peer replies, SafeAssign pre-checks, syllabus milestones, and midterm/final exam prep.',
    popularCourses: ['Healthcare Administration', 'Microeconomics', 'Anatomy & Physiology', 'Human Resources', 'US History'],
    turnaroundMode: 'Weekly / Full Term',
    guaranteedGrade: 'Grade A Guaranteed (90%+)',
    rating: 4.97
  },
  {
    id: 'straighterline',
    name: 'StraighterLine',
    category: 'Self-Paced / Credit by Exam',
    logoIcon: 'TrendingUp',
    description: 'Accelerated self-paced college course completion for transferable credits in math, science, business, and humanities.',
    popularCourses: ['Anatomy & Physiology I & II', 'College Algebra', 'Calculus I', 'Microbiology', 'General Chemistry'],
    turnaroundMode: '2 to 7 Days Accelerated',
    guaranteedGrade: 'Guaranteed Pass (85%+)',
    rating: 4.99
  },
  {
    id: 'mymathlab',
    name: 'Pearson MyMathLab / MyLab',
    category: 'Math & Science Lab',
    logoIcon: 'Calculator',
    description: '100% accuracy on homework problems, chapter quizzes, dynamic study modules, and proctored Pearson final exams.',
    popularCourses: ['Calculus I, II & III', 'Statistics & Probability', 'Pre-Calculus', 'Linear Algebra', 'Accounting MyLab'],
    turnaroundMode: 'Same-day / Full Course',
    guaranteedGrade: 'Score 95%+ Guaranteed',
    rating: 4.99
  },
  {
    id: 'biolab-connect',
    name: 'BioLab & McGraw-Hill Connect',
    category: 'Math & Science Lab',
    logoIcon: 'FlaskConical',
    description: 'Virtual science lab simulations, McGraw-Hill SmartBook modules, LearnSmart quizzes, and scientific report writeups.',
    popularCourses: ['BioLab Virtual Experiments', 'Microbiology Lab', 'General Chemistry Lab', 'Genetics', 'Physics Labs'],
    turnaroundMode: 'Fast 24-48h Labs',
    guaranteedGrade: 'Score 95%+ Guaranteed',
    rating: 4.96
  },
  {
    id: 'moodle',
    name: 'Moodle Portal',
    category: 'LMS Platform',
    logoIcon: 'GraduationCap',
    description: 'Coursework submissions, forum participation, SCORM packages, workshop peer assessments, and timed Moodle quizzes.',
    popularCourses: ['Computer Science Algorithms', 'Nursing Informatics', 'Public Health', 'English Composition', 'Philosophy'],
    turnaroundMode: 'Weekly / Self-Paced',
    guaranteedGrade: 'Grade A / B+ Guaranteed',
    rating: 4.95
  },
  {
    id: 'khan-academy',
    name: 'Khan Academy Mastery',
    category: 'Self-Paced / Credit by Exam',
    logoIcon: 'Compass',
    description: '100% Mastery Points achievement, unit tests, challenge problems across AP courses, SAT prep, and university STEM topics.',
    popularCourses: ['AP Calculus BC', 'AP Physics C', 'AP Chemistry', 'AP Macro/Microeconomics', 'World History'],
    turnaroundMode: 'Rapid Mastery (3-5 Days)',
    guaranteedGrade: '100% Mastery Units',
    rating: 4.97
  },
  {
    id: 'coursera-edx',
    name: 'Coursera & edX Certifications',
    category: 'MOOC / Professional',
    logoIcon: 'Award',
    description: 'Specialization completions, graded peer assignments, Jupyter notebook coding projects, and professional certificate caps.',
    popularCourses: ['Deep Learning Specialization', 'Google Data Analytics', 'IBM Cybersecurity', 'Financial Engineering', 'Python for Everybody'],
    turnaroundMode: 'Self-Paced / Fast-Track',
    guaranteedGrade: 'Verified Certificate Earned',
    rating: 4.99
  },
  {
    id: 'udemy-k2',
    name: 'Udemy & K2 / K12 Online',
    category: 'Self-Paced / Credit by Exam',
    logoIcon: 'BookOpen',
    description: 'Complete hands-on projects, high school/college accredited coursework, weekly milestones, and verified completion proof.',
    popularCourses: ['Full-Stack Web Dev', 'High School Credit Recovery', 'AP Prep Courses', 'AWS Certification Prep', 'Digital Marketing'],
    turnaroundMode: 'Express Completion',
    guaranteedGrade: '100% Completion & Passing',
    rating: 4.94
  },
  {
    id: 'aleks-webassign',
    name: 'ALEKS & Cengage WebAssign',
    category: 'Math & Science Lab',
    logoIcon: 'PieChart',
    description: 'Mastery pie chart completion on ALEKS, step-by-step calculus & chemistry problem sets on WebAssign and WileyPLUS.',
    popularCourses: ['ALEKS Chemistry', 'ALEKS College Algebra', 'WebAssign Physics', 'WileyPLUS Accounting', 'Cengage MindTap'],
    turnaroundMode: 'Pie 100% Filled in 48h',
    guaranteedGrade: 'Pie Chart 90%+ Cleared',
    rating: 4.98
  }
];

export const CERTIFICATION_PROGRAMS: CertificationProgram[] = [
  {
    id: 'ged-exam',
    name: 'GED® (General Educational Development)',
    category: 'Admissions & Standardized',
    code: 'GED-ALL',
    durationAvg: '1 to 2 Weeks Prep',
    passRate: '99.4%',
    examFormats: ['Math Reasoning', 'Science', 'Social Studies', 'Language Arts (RLA)'],
    keyTopics: ['Algebra & Geometry Basics', 'Reading Comprehension', 'Data Interpretation', 'Extended Response Essay'],
    specialistDegree: 'US Certified High School & College Prep Educators',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30'
  },
  {
    id: 'gmat-gre',
    name: 'GMAT & GRE (Grad Admissions)',
    category: 'Admissions & Standardized',
    code: 'GMAT / GRE Focus',
    durationAvg: '2 to 4 Weeks',
    passRate: '720+ GMAT / 325+ GRE Target',
    examFormats: ['Quantitative Reasoning', 'Verbal Reasoning', 'Data Insights / Analytical Writing'],
    keyTopics: ['Advanced Data Sufficiency', 'Critical Reasoning', 'Advanced Calculus & Probability', 'Text Completion'],
    specialistDegree: 'Harvard & Stanford MBA Faculty Mentors',
    badgeColor: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/30'
  },
  {
    id: 'sat-act',
    name: 'SAT® & ACT® (Undergrad Admissions)',
    category: 'Admissions & Standardized',
    code: 'Digital SAT / ACT',
    durationAvg: '1 to 3 Weeks',
    passRate: '1500+ SAT / 34+ ACT Average',
    examFormats: ['Digital SAT Modules 1 & 2', 'Reading & Writing', 'Math with Desmos Mastery', 'ACT Science Section'],
    keyTopics: ['Digital SAT Adaptive Testing Strategy', 'Advanced Math Desmos Hacks', 'Evidence-Based Reading', 'Grammar Rules'],
    specialistDegree: 'Ivy League & U of T Academic Scholars',
    badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-500/30'
  },
  {
    id: 'hesi-nclex-teas',
    name: 'HESI A2, NCLEX-RN & ATI TEAS 7',
    category: 'Nursing & Healthcare',
    code: 'NCLEX-RN / HESI / TEAS',
    durationAvg: '1 to 3 Weeks',
    passRate: '99.8% First-Attempt Pass',
    examFormats: ['Next Generation NCLEX (NGN)', 'Case Study Unfolding', 'Select All That Apply (SATA)', 'Pharmacology Calculations'],
    keyTopics: ['Clinical Judgment Measurement Model', 'Med-Surg & Cardiac Nursing', 'Pharmacokinetics & Dosages', 'Anatomy & Physiology'],
    specialistDegree: 'DNP, MSN & Licensed Registered Nurses (USA/Canada)',
    badgeColor: 'bg-rose-500/10 text-rose-600 border-rose-500/30'
  },
  {
    id: 'real-estate-exam',
    name: 'Real Estate License Exam (Agent & Broker)',
    category: 'Vocational & Licensing',
    code: 'PSI / Pearson VUE Real Estate',
    durationAvg: '3 to 7 Days',
    passRate: '98.7% Pass Guarantee',
    examFormats: ['National Portion (80-100 Qs)', 'State-Specific Law Portion (30-50 Qs)', 'Math Calculations'],
    keyTopics: ['Property Ownership & Land Use', 'Contracts & Agency Law', 'Financing & Valuation', 'State Real Estate Commission Rules'],
    specialistDegree: 'Licensed Real Estate Brokers & Legal Attorneys',
    badgeColor: 'bg-amber-500/10 text-amber-600 border-amber-500/30'
  },
  {
    id: 'driving-license',
    name: 'Driving License & CDL Knowledge Exam',
    category: 'Vocational & Licensing',
    code: 'DMV / CDL Class A/B/C',
    durationAvg: '24 to 48 Hours',
    passRate: '100% Written Test Clear',
    examFormats: ['Road Signs & Signals', 'Traffic Laws & Safety', 'Air Brakes & Combination Vehicles (CDL)', 'Hazardous Materials (HazMat)'],
    keyTopics: ['State DMV Specific Manuals', 'Defensive Driving Rules', 'Endorsements: Tanker, Hazmat, Double/Triple', 'Weight & Speed Limits'],
    specialistDegree: 'State-Approved Transportation Educators',
    badgeColor: 'bg-amber-600/10 text-amber-700 border-amber-600/30'
  },
  {
    id: 'comptia-a-plus',
    name: 'CompTIA A++ (Core 1: 220-1101 & Core 2: 220-1102)',
    category: 'IT, Cloud & Tech',
    code: 'CompTIA A+ / Security+ / Network+',
    durationAvg: '1 to 2 Weeks',
    passRate: '99.2% Pass Rate',
    examFormats: ['Performance-Based Questions (PBQs)', 'Multiple Choice (75-90 Qs)', 'Scenario Simulations'],
    keyTopics: ['Hardware, Mobile Devices & Networking', 'Virtualization & Cloud Computing', 'Operating Systems & Security', 'Troubleshooting Procedures'],
    specialistDegree: 'CompTIA Master Certified Instructors & CISSP Faculty',
    badgeColor: 'bg-sky-500/10 text-sky-600 border-sky-500/30'
  },
  {
    id: 'aws-certifications',
    name: 'Amazon AWS Certified (Cloud Practitioner & Solutions Architect)',
    category: 'IT, Cloud & Tech',
    code: 'AWS CLF-C02 / SAA-C03',
    durationAvg: '1 to 3 Weeks',
    passRate: '880+ / 1000 Score Guarantee',
    examFormats: ['Scenario-based Multiple Choice', 'Multi-Response Architecture Scenarios'],
    keyTopics: ['AWS Well-Architected Framework', 'IAM, VPC, EC2, S3, RDS, Lambda', 'Cost Optimization & High Availability', 'Disaster Recovery & Security'],
    specialistDegree: 'AWS Certified Solutions Architects & DevOps Mentors',
    badgeColor: 'bg-orange-500/10 text-orange-600 border-orange-500/30'
  },
  {
    id: 'google-certifications',
    name: 'Google Cloud (GCP) & Google Career Certifications',
    category: 'IT, Cloud & Tech',
    code: 'GCP Associate & Google Analytics',
    durationAvg: '1 to 2 Weeks',
    passRate: '99.0% Pass Rate',
    examFormats: ['Multiple Choice', 'Multiple Select Architecture Scenarios', 'Google Analytics 4 (GA4) Practical'],
    keyTopics: ['Google Cloud Console & CLI', 'Compute Engine, GKE & Cloud Run', 'BigQuery, Cloud Storage & IAM', 'GA4 Tracking & Data Analysis'],
    specialistDegree: 'Google Cloud Certified Fellows & Stanford Mentors',
    badgeColor: 'bg-emerald-600/10 text-emerald-700 border-emerald-600/30'
  },
  {
    id: 'microsoft-certifications',
    name: 'Microsoft Certified: Azure (AZ-900, AZ-104) & MS-900',
    category: 'IT, Cloud & Tech',
    code: 'Azure AZ-900 / AZ-104 / SC-900',
    durationAvg: '1 to 2 Weeks',
    passRate: '900+ / 1000 Azure Score',
    examFormats: ['Case Studies', 'Drag & Drop Sequencing', 'Multiple Choice & Hot Area'],
    keyTopics: ['Azure Core Services & Architecture', 'Azure Resource Management (ARM/Bicep)', 'Azure AD / Entra ID Governance', 'Monitoring & Backup Solutions'],
    specialistDegree: 'Microsoft MVP & Certified Azure Architects',
    badgeColor: 'bg-blue-600/10 text-blue-700 border-blue-600/30'
  },
  {
    id: 'linkedin-skills',
    name: 'LinkedIn Skill Assessments & Skill Badges',
    category: 'Business & Career',
    code: 'Top 5% LinkedIn Badge',
    durationAvg: 'Instant / Same Day',
    passRate: 'Top 5% Score Badge',
    examFormats: ['15-20 Timed Questions (1.5 min/Q)', 'Multiple Choice & Code Output Prediction'],
    keyTopics: ['Python, JavaScript, SQL, C++, Java', 'Excel, PowerPoint, Project Management', 'SEO, Google Ads, Machine Learning', 'Git, Linux, AWS, Docker'],
    specialistDegree: 'Verified Top-Percentile Professional Mentors',
    badgeColor: 'bg-cyan-600/10 text-cyan-700 border-cyan-600/30'
  }
];

export const PROCTORED_PLATFORMS: ProctoredPlatform[] = [
  {
    id: 'honorlock',
    name: 'Honorlock AI & Live Proctoring',
    detectionType: 'AI Facial Tracking + Room Audio + Screen Monitoring',
    coachingScope: 'Complete pre-exam preparation, practice quizzes, environment validation, and subject mastery drills.',
    prepSuccessRate: '99.8% Success',
    features: ['Browser lockdown compliance', 'Multi-device acoustic isolation guidance', 'Timed question response coaching', 'Zero-stress practice simulations']
  },
  {
    id: 'proctorio',
    name: 'Proctorio Automated Proctoring',
    detectionType: 'Chrome Extension Lockdown + Gaze Tracking + Head Movement AI',
    coachingScope: 'System check optimization, bandwidth stabilization, and rapid question solving strategies.',
    prepSuccessRate: '99.9% Success',
    features: ['Chrome lockdown calibration', 'Webcam lighting & microphone setup', 'Speed calculation techniques', 'Anxiety reduction protocol']
  },
  {
    id: 'respondus',
    name: 'Respondus LockDown Browser & Monitor',
    detectionType: 'OEM Application Lockdown + Environmental Video Recording',
    coachingScope: 'Pre-flight system checks, scratch paper protocols, and deep formula memorization drills.',
    prepSuccessRate: '99.7% Success',
    features: ['LockDown Browser installation verify', 'Webcam environment setup check', 'Calculator & reference sheet rules', 'Comprehensive mock timed runs']
  },
  {
    id: 'proctoru-meazure',
    name: 'ProctorU / Meazure Learning',
    detectionType: 'Live Human Proctor + Guardian Browser / LogMeIn Rescue',
    coachingScope: '1-on-1 human proctor protocols, ID verification walkthrough, and timed test strategies.',
    prepSuccessRate: '99.6% Success',
    features: ['Live proctor greeting simulations', 'Hardware & dual-monitor disconnect checks', 'Whiteboard / mirror check guidance', 'Full mock exam rehearsals']
  },
  {
    id: 'pearson-onvue',
    name: 'Pearson VUE OnVUE (IT & Nursing)',
    detectionType: 'Strict System Lockdown + AI & Live Invigilator Monitoring',
    coachingScope: 'NCLEX, CompTIA, AWS & Real Estate specific test environment mastery.',
    prepSuccessRate: '99.9% Success',
    features: ['OnVUE system test validation', 'Desk sweep & room boundary rules', 'Strict breaks & clock management', 'Domain-specific question banks']
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'online-class-completion',
    title: 'Online Class & Full Course Completion',
    iconName: 'Laptop',
    category: 'Full Term / Portal Management',
    shortDesc: 'End-to-end management for full online courses on Canvas, Blackboard, StraighterLine, MyMathLab, BioLab, Coursera, and K2.',
    fullDesc: 'Juggling work, clinicals, or family while enrolled in heavy online classes? Our senior subject specialists manage your entire semester or accelerated course. We handle weekly discussion boards with peer replies, homework sets, lab writeups, module quizzes, midterms, and final projects with a guaranteed Grade A/B policy.',
    startingPriceUsd: 14.99,
    turnaround: 'Weekly / Full Semester',
    features: [
      'Coverage on Canvas, Blackboard, StraighterLine, Moodle, MyMathLab & BioLab',
      'Weekly discussion posts with scholarly citations & 2-3 peer replies',
      'Weekly assignments, quizzes, and module recaps completed on schedule',
      'Dedicated US/Canada faculty assigned throughout the entire term',
      'Grade A (90%+) Guarantee or 100% money back'
    ],
    popular: true
  },
  {
    id: 'exam-quiz-proctored',
    title: 'Online Exams, Quizzes & Proctored Tests',
    iconName: 'ShieldCheck',
    category: 'Exams & Quizzes',
    shortDesc: 'Comprehensive preparation and high-score guarantees for timed quizzes, midterms, finals, and proctored testing environments.',
    fullDesc: 'Ace your timed assessments, chapter tests, midterms, and final exams. Our mentors prepare you with customized mock questions, formula sheets, speed problem-solving frameworks, and guidance for proctored environments including Honorlock, Proctorio, Respondus, ProctorU, and Examity.',
    startingPriceUsd: 19.99,
    turnaround: 'From 1 Hour / Scheduled',
    features: [
      'Honorlock, Proctorio, Respondus & ProctorU protocol mastery',
      'Timed quiz & midterm mock simulation drills',
      'High-yield formula cheat sheets & summary guides',
      'Over 98.5% average score across 12,000+ completed tests',
      'Emergency rush booking available 24/7'
    ],
    popular: true
  },
  {
    id: 'certifications-licensure',
    title: 'Certification Mastery (GED, NCLEX, CompTIA, AWS, Real Estate)',
    iconName: 'Award',
    category: 'Licensure & Career Badges',
    shortDesc: 'Guaranteed pass coaching for GED, GMAT, SAT, HESI A2, NCLEX-RN/PN, ATI TEAS, Real Estate, Driving License, CompTIA A+, AWS & Google.',
    fullDesc: 'Fast-track your career and academic credentials. We match you with licensed practitioners and certified engineers who hold top credentials in nursing, IT, cloud computing, real estate, admissions, and business. Get realistic practice banks, rationale breakdowns, and guaranteed first-time passing.',
    startingPriceUsd: 24.99,
    turnaround: '1 to 14 Days',
    features: [
      'GED, GMAT, GRE, SAT, ACT admissions mastery',
      'HESI A2, NCLEX-RN/PN, and ATI TEAS 7 clinical question banks',
      'PSI & Pearson VUE Real Estate and DMV/CDL license prep',
      'CompTIA A+ (Core 1 & 2), AWS Solutions Architect, Azure & Google Cloud',
      'LinkedIn Skill Assessment Top 5% verification badges'
    ],
    popular: true
  },
  {
    id: 'homework-problem-sets',
    title: 'Homework & Problem Set Solutions',
    iconName: 'CheckCircle2',
    category: 'Homework & Lab Help',
    shortDesc: 'Step-by-step mathematical derivations, physics problem sets, engineering calculations, and virtual lab writeups.',
    fullDesc: 'Get clean, fully explained solutions for your weekly homework, worksheets, and problem sets. Every calculation includes step-by-step formulas, intermediate steps, annotations, and validation charts in Excel, LaTeX, or MATLAB.',
    startingPriceUsd: 11.99,
    turnaround: 'From 4 Hours',
    features: [
      'Step-by-step algebra, calculus, physics, and chemistry derivations',
      'BioLab, WebAssign, McGraw-Hill Connect, and ALEKS support',
      'LaTeX typesetting, Excel modeling, and Jupyter notebooks',
      '100% correct answers with method explanations',
      'Direct messaging with your PhD tutor for follow-up questions'
    ],
    popular: true
  },
  {
    id: 'essay-writing',
    title: 'Essay & Research Paper Guidance',
    iconName: 'FileText',
    category: 'Academic Writing',
    shortDesc: 'Comprehensive research, thesis crafting, and structured argumentation for analytical and argumentative essays.',
    fullDesc: 'Get comprehensive 1-on-1 assistance with your research essays, term papers, literature reviews, and critical analyses. Our subject specialists help you structure arguments, source peer-reviewed citations (APA, MLA, Chicago), and develop flawless prose tailored to academic standards.',
    startingPriceUsd: 12.99,
    turnaround: 'From 6 Hours',
    features: [
      'Peer-reviewed scholarly sources (JSTOR, PubMed, IEEE, ScienceDirect)',
      'Free complete bibliography & title page',
      'Turnitin-verified 0% AI and 100% originality report',
      'Unlimited free revisions within 30 days',
      'Direct confidential messaging with your specialist'
    ],
    popular: false
  },
  {
    id: 'dissertation-thesis',
    title: 'Dissertation & Thesis Coaching',
    iconName: 'GraduationCap',
    category: 'Postgraduate & PhD',
    shortDesc: 'End-to-end guidance for proposals, literature reviews, methodology, data analysis, and final defenses.',
    fullDesc: 'Advanced coaching for Master’s and Doctoral candidates. Work closely with verified PhD mentors to refine research hypotheses, design qualitative or quantitative methodologies (SPSS, R, NVivo), structure deep literature syntheses, and prepare for oral defense.',
    startingPriceUsd: 19.99,
    turnaround: 'From 24 Hours',
    features: [
      'PhD-level subject matter mentors from USA & Canada',
      'Chapter-by-chapter progressive delivery & review',
      'Statistical data analysis (SPSS, R, STATA, Python, Prism)',
      'Defense preparation & presentation slides with speaker notes',
      'Compliance with university-specific formatting rubrics'
    ],
    popular: false
  },
  {
    id: 'stem-coding',
    title: 'STEM, Math & Coding Solutions',
    iconName: 'Code',
    category: 'STEM & Tech',
    shortDesc: 'Precise problem-solving, algorithms, code walkthroughs, and lab reports across engineering and computer science.',
    fullDesc: 'Master complex problem sets, data structures, algorithm analysis, mathematical modeling, and engineering coursework. We provide clean, commented source code, executable notebooks (Jupyter, Colab), and step-by-step mathematical proofs.',
    startingPriceUsd: 15.99,
    turnaround: 'From 6 Hours',
    features: [
      'Python, Java, C++, R, SQL, MATLAB, JavaScript, Rust',
      'Calculus, Linear Algebra, Differential Equations, Discrete Math',
      'Commented source code & execution logs with test cases',
      'Step-by-step logic and mathematical derivations',
      'Git repository / clean zip deliverables'
    ],
    popular: false
  },
  {
    id: 'nursing-healthcare',
    title: 'Nursing & Healthcare Case Studies',
    iconName: 'HeartPulse',
    category: 'Health Sciences',
    shortDesc: 'Evidence-based nursing practice, care plans, SOAP notes, pharmacology reviews, and PICOT questions.',
    fullDesc: 'Specialized healthcare mentorship for BSN, MSN, and DNP students. Our clinical educators assist with complex clinical reasoning, evidence-based PICOT frameworks, APA 7th medical referencing, pathophysiology case discussions, and community health assessments.',
    startingPriceUsd: 14.50,
    turnaround: 'From 6 Hours',
    features: [
      'BSN, MSN & DNP certified nursing practitioners',
      'Up-to-date clinical guidelines & evidence-based practice (EBP)',
      'PICOT formulation & systematic reviews (PRISMA)',
      'Care plans, SOAP notes & concept maps',
      'Strict adherence to HIPAA-aligned confidentiality'
    ],
    popular: false
  },
  {
    id: 'business-mba',
    title: 'Business, MBA & Finance Analysis',
    iconName: 'TrendingUp',
    category: 'Business & Management',
    shortDesc: 'Strategic case studies (Harvard Business Review style), financial modeling, market entry, and SWOT/PESTEL frameworks.',
    fullDesc: 'High-level business consulting and coursework mentorship. Get expert guidance on financial valuation (DCF, WACC), strategic leadership briefs, marketing plans, supply chain logistics, and executive summary writing from MBA graduates.',
    startingPriceUsd: 13.99,
    turnaround: 'From 12 Hours',
    features: [
      'HBR case study framework mastery',
      'Financial statement analysis & dynamic Excel models',
      'PESTEL, Porter’s Five Forces & SWOT diagrams',
      'Marketing strategy & investor pitch deck blueprints',
      'Executive-ready presentation formatting'
    ],
    popular: false
  },
  {
    id: 'editing-proofreading',
    title: 'Editing, Proofreading & Formatting',
    iconName: 'Sparkles',
    category: 'Polishing & Quality',
    shortDesc: 'Native English academic editors refine syntax, tone, flow, formatting, and eliminate grammatical errors.',
    fullDesc: 'Transform your draft into a polished, publication-ready manuscript. Our professional academic editors eliminate syntax flaws, enhance vocabulary variety, check citations for absolute precision, and ensure strict compliance with your university rubric.',
    startingPriceUsd: 7.99,
    turnaround: 'From 3 Hours',
    features: [
      'Tracked Changes (Word / Google Docs / LaTeX)',
      'Substantive line editing + structural critique',
      'APA, MLA, Harvard, Chicago, IEEE layout check',
      'Native US & Canadian academic editors',
      'Similarity & plagiarism pre-check included'
    ],
    popular: false
  },
  {
    id: 'urgent-assist',
    title: 'Urgent 6-Hour Tutoring Assist',
    iconName: 'Zap',
    category: 'Rush Orders',
    shortDesc: 'Immediate express dispatch for overnight deadlines, rush assignments, and last-minute submissions.',
    fullDesc: 'When the clock is ticking, our 24/7 on-duty emergency team mobilizes immediately. We assign a senior specialist within 15 minutes to deliver high-quality, fully referenced academic work before your morning deadline.',
    startingPriceUsd: 22.00,
    turnaround: '6 to 12 Hours',
    features: [
      'Guaranteed on-time delivery or 100% refund',
      'Instant tutor allocation within 15 minutes',
      '24/7 direct phone & WhatsApp updates',
      'Full Turnitin originality report included',
      'Zero compromise on research depth'
    ],
    popular: true
  }
];

export const TUTORS_LIST: TutorProfile[] = [
  {
    id: 'tutor-1',
    name: 'Dr. Elena Rostova, DNP, RN',
    title: 'Senior Clinical Fellow & Nursing Faculty Mentor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80',
    degree: 'Doctor of Nursing Practice (DNP)',
    institution: 'Johns Hopkins University & University of Toronto',
    country: 'USA',
    rating: 4.99,
    reviewCount: 540,
    completedOrders: 2180,
    specialties: ['NCLEX-RN / NextGen', 'HESI A2 & ATI TEAS', 'DNP Capstones', 'Evidence-Based Practice (EBP)'],
    certificationsSupported: ['NCLEX-RN', 'NCLEX-PN', 'HESI A2', 'ATI TEAS 7', 'CNA'],
    portalsMastered: ['Canvas', 'Blackboard', 'BioLab / Connect', 'Shadow Health'],
    bio: 'Clinical nursing professor and NCLEX curriculum author. Guided over 800+ nursing students to 1st-attempt passes on NCLEX-RN and 90%+ scores on HESI/TEAS assessments.',
    hourlyRateUsd: 29,
    isAvailable: true,
    successRate: 99.8,
    verifiedFaculty: true
  },
  {
    id: 'tutor-2',
    name: 'Prof. Marcus Vance, MBA',
    title: 'Executive MBA Faculty & Corporate Strategy Consultant',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=240&auto=format&fit=crop&q=80',
    degree: 'MBA in Finance & Strategic Management',
    institution: 'Harvard Business School',
    country: 'USA',
    rating: 4.98,
    reviewCount: 425,
    completedOrders: 1740,
    specialties: ['GMAT 750+ Prep', 'HBR Case Studies', 'Financial Modeling (DCF/WACC)', 'Real Estate License'],
    certificationsSupported: ['GMAT Focus', 'GRE', 'Real Estate Agent / Broker (PSI)', 'LinkedIn Business Badges'],
    portalsMastered: ['Canvas', 'Moodle', 'Blackboard', 'Coursera'],
    bio: 'Ex-McKinsey consultant and Harvard MBA mentor. Specializes in GMAT Quantitative/Data Insights coaching, commercial real estate exams, and executive coursework completion.',
    hourlyRateUsd: 34,
    isAvailable: true,
    successRate: 99.4,
    verifiedFaculty: true
  },
  {
    id: 'tutor-3',
    name: 'Sarah Chen, M.S., AWS-SA Pro',
    title: 'Lead Cloud Architect & Computer Science Mentor',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=240&auto=format&fit=crop&q=80',
    degree: 'M.S. in Computer Science (Distributed Systems)',
    institution: 'Stanford University & University of Waterloo',
    country: 'USA',
    rating: 4.99,
    reviewCount: 610,
    completedOrders: 2650,
    specialties: ['CompTIA A+ / Security+', 'AWS & Azure Certifications', 'Python / Java / C++', 'Algorithms & LeetCode'],
    certificationsSupported: ['CompTIA A+', 'CompTIA Security+', 'AWS Solutions Architect', 'Azure AZ-900', 'Google Cloud Associate', 'LinkedIn Python/SQL'],
    portalsMastered: ['Canvas', 'ZyBooks', 'Coursera', 'Khan Academy', 'Udemy'],
    bio: 'Silicon Valley cloud architect and Stanford teaching assistant. Guides students through CompTIA A+, AWS certifications, complex coding assignments, and automated proctored tests.',
    hourlyRateUsd: 30,
    isAvailable: true,
    successRate: 99.9,
    verifiedFaculty: true
  },
  {
    id: 'tutor-4',
    name: 'Dr. Liam MacLeod, PhD',
    title: 'Professor of Pure Mathematics & Quantitative Analytics',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80',
    degree: 'PhD in Applied Mathematics & Statistics',
    institution: 'University of Toronto & McGill University',
    country: 'Canada',
    rating: 4.98,
    reviewCount: 490,
    completedOrders: 2020,
    specialties: ['Pearson MyMathLab 100%', 'ALEKS Math Mastery', 'StraighterLine Calculus', 'SAT / GRE Quant (160+ / 800)'],
    certificationsSupported: ['SAT Math', 'ACT Math/Science', 'GRE Quant', 'GED Math'],
    portalsMastered: ['MyMathLab', 'ALEKS', 'StraighterLine', 'WebAssign', 'Canvas', 'Blackboard'],
    bio: 'Distinguished Canadian mathematics lecturer with 12 years experience. Specializes in 100% homework scores on MyMathLab, ALEKS pie completion, and high-stakes math standardized exams.',
    hourlyRateUsd: 28,
    isAvailable: true,
    successRate: 99.7,
    verifiedFaculty: true
  },
  {
    id: 'tutor-5',
    name: 'Dr. David Miller, PhD',
    title: 'Professor of Clinical Psychology & Behavioral Statistics',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80',
    degree: 'PhD in Cognitive Neuroscience',
    institution: 'Columbia University & University of British Columbia (UBC)',
    country: 'Canada',
    rating: 4.96,
    reviewCount: 340,
    completedOrders: 1390,
    specialties: ['SPSS & R Data Analysis', 'Psychology Coursework', 'Dissertation Coaching', 'GED Social Studies & Science'],
    certificationsSupported: ['GED', 'SAT Reading/Writing', 'GRE Verbal', 'LinkedIn Research'],
    portalsMastered: ['Canvas', 'Moodle', 'Blackboard', 'Coursera'],
    bio: 'Columbia researcher and UBC mentor. Helps students navigate psychological research, quantitative SPSS ANOVA/regression modeling, and full semester online course management.',
    hourlyRateUsd: 29,
    isAvailable: true,
    successRate: 99.1,
    verifiedFaculty: true
  },
  {
    id: 'tutor-6',
    name: 'Attorney Jennifer Hayes, J.D.',
    title: 'Juris Doctor & Professional Licensing Specialist',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=240&auto=format&fit=crop&q=80',
    degree: 'Juris Doctor (J.D.) in Constitutional & Property Law',
    institution: 'Georgetown University & McGill University Law',
    country: 'USA',
    rating: 4.99,
    reviewCount: 295,
    completedOrders: 1120,
    specialties: ['Real Estate Broker Exam', 'Driving / CDL Knowledge', 'Legal IRAC Briefs', 'Criminal Justice'],
    certificationsSupported: ['Real Estate License (PSI / Pearson)', 'CDL Knowledge & DMV', 'LSAT', 'Notary Public'],
    portalsMastered: ['Canvas', 'Blackboard', 'StraighterLine'],
    bio: 'Licensed attorney in NY and Washington DC. Expertise in passing state real estate licensing exams, CDL/DMV written regulations, and drafting top-tier legal memoranda.',
    hourlyRateUsd: 35,
    isAvailable: true,
    successRate: 99.6,
    verifiedFaculty: true
  },
  {
    id: 'tutor-7',
    name: 'Prof. Guillaume Tremblay, PhD',
    title: 'Senior Fellow in Organic Chemistry & Biomedical Engineering',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80',
    degree: 'PhD in Bio-Organic Chemistry',
    institution: 'McGill University & MIT',
    country: 'Canada',
    rating: 4.97,
    reviewCount: 380,
    completedOrders: 1450,
    specialties: ['BioLab Virtual Experiments', 'Organic Chemistry Mechanisms', 'StraighterLine Bio & Chem', 'MCAT Prep'],
    certificationsSupported: ['MCAT Sciences', 'HESI Science', 'ATI TEAS Science'],
    portalsMastered: ['BioLab', 'McGraw-Hill Connect', 'StraighterLine', 'Canvas'],
    bio: 'McGill and MIT researcher with deep mastery in virtual laboratory simulations, reaction mechanisms, and fast-track pre-health prerequisite completion.',
    hourlyRateUsd: 31,
    isAvailable: true,
    successRate: 99.5,
    verifiedFaculty: true
  },
  {
    id: 'tutor-8',
    name: 'Dr. Rebecca Vance, Ed.D.',
    title: 'Director of Standardized Testing & Academic Mastery',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=240&auto=format&fit=crop&q=80',
    degree: 'Doctor of Education (Ed.D.) in Curriculum & Testing',
    institution: 'University of California, Berkeley & McMaster University',
    country: 'USA',
    rating: 4.98,
    reviewCount: 470,
    completedOrders: 1890,
    specialties: ['GED 100% Pass Program', 'SAT / ACT Master Coaching', 'Khan Academy 100% Units', 'K2 / K12 Courses'],
    certificationsSupported: ['GED All Subjects', 'Digital SAT', 'ACT', 'TOEFL / IELTS'],
    portalsMastered: ['Khan Academy', 'K2 / K12', 'Canvas', 'Moodle'],
    bio: 'Dedicated testing expert who has helped over 1,200 non-traditional students and adult learners achieve their GED, high school equivalency, and SAT college entrance scores.',
    hourlyRateUsd: 27,
    isAvailable: true,
    successRate: 99.8,
    verifiedFaculty: true
  }
];

export const SUBJECTS_LIST: SubjectItem[] = [
  {
    id: 'online-courses-portals',
    name: 'Online Courses & Portal Completion',
    category: 'STEM & Engineering',
    tutorCount: 142,
    popularTopics: ['Canvas Discussions', 'StraighterLine Courses', 'MyMathLab 100%', 'BioLab Simulations', 'Blackboard Modules', 'Khan Academy Units'],
    icon: 'Laptop'
  },
  {
    id: 'exams-quizzes-proctored',
    name: 'Online Exams, Quizzes & Proctored Tests',
    category: 'STEM & Engineering',
    tutorCount: 128,
    popularTopics: ['Honorlock Prep', 'Proctorio System Coaching', 'Respondus LockDown', 'Timed Chapter Quizzes', 'Midterms & Finals'],
    icon: 'ShieldCheck'
  },
  {
    id: 'certifications-licensure',
    name: 'Certifications, Licensure & High-Stakes Tests',
    category: 'Certification Prep',
    tutorCount: 115,
    popularTopics: ['GED 100% Pass', 'NCLEX-RN / NextGen', 'CompTIA A+ & Security+', 'Real Estate Exam (PSI)', 'AWS & Azure', 'Driving / CDL Test'],
    icon: 'Award'
  },
  {
    id: 'homework-problem-sets',
    name: 'Homework & Step-by-Step Problem Sets',
    category: 'STEM & Engineering',
    tutorCount: 160,
    popularTopics: ['Calculus & Algebra', 'WebAssign & ALEKS', 'Physics Problem Sets', 'Chemistry Lab Writeups', 'Engineering Mechanics'],
    icon: 'CheckCircle2'
  },
  {
    id: 'nursing-health',
    name: 'Nursing & Healthcare Sciences',
    category: 'Health & Nursing',
    tutorCount: 98,
    popularTopics: ['PICOT Questions', 'HESI A2 & ATI TEAS', 'DNP Capstones', 'Pharmacology Calculations', 'SOAP Notes & Care Plans'],
    icon: 'Stethoscope'
  },
  {
    id: 'comp-sci',
    name: 'Computer Science, IT & Cloud Architecture',
    category: 'Computer Science & IT',
    tutorCount: 110,
    popularTopics: ['CompTIA A+ PBQs', 'AWS Cloud Architect', 'Python & Machine Learning', 'Data Structures (Java/C++)', 'SQL & Database Design'],
    icon: 'Cpu'
  },
  {
    id: 'business-mgt',
    name: 'Business, Management & MBA',
    category: 'Business & Economics',
    tutorCount: 88,
    popularTopics: ['GMAT Focus Coaching', 'HBR Case Studies', 'Strategic Management', 'Marketing Blueprints', 'Supply Chain Logistics'],
    icon: 'Briefcase'
  },
  {
    id: 'finance-econ',
    name: 'Finance, Accounting & Economics',
    category: 'Business & Economics',
    tutorCount: 75,
    popularTopics: ['Corporate Valuation (DCF)', 'Managerial Accounting', 'Econometrics (STATA/R)', 'Financial Modeling', 'Macroeconomics'],
    icon: 'LineChart'
  },
  {
    id: 'law-legal',
    name: 'Law, Real Estate Licensing & Jurisprudence',
    category: 'Law & Legal Studies',
    tutorCount: 52,
    popularTopics: ['Real Estate Exam PSI/Pearson', 'IRAC Legal Briefs', 'DMV / CDL Regulations', 'Constitutional Law', 'Contract & Tort Law'],
    icon: 'Scale'
  },
  {
    id: 'psych-soc',
    name: 'Psychology, Education & Social Sciences',
    category: 'Humanities & Social Sciences',
    tutorCount: 64,
    popularTopics: ['SPSS Statistical Analysis', 'GED Social Studies', 'Developmental Psychology', 'DSM-5 Case Formulations', 'Qualitative Studies'],
    icon: 'Brain'
  },
  {
    id: 'biology-chem',
    name: 'Biology, Chemistry & BioLab Sciences',
    category: 'STEM & Engineering',
    tutorCount: 68,
    popularTopics: ['BioLab Simulations', 'Organic Chemistry Mechanisms', 'StraighterLine Science', 'Microbiology Lab Reports', 'Genetics'],
    icon: 'FlaskConical'
  },
  {
    id: 'literature-history',
    name: 'Literature, Philosophy & Humanities',
    category: 'Humanities & Social Sciences',
    tutorCount: 58,
    popularTopics: ['Literary Analysis', 'Philosophy & Applied Ethics', 'Digital SAT Reading/Writing', 'Modern World History', 'Advanced Editing'],
    icon: 'BookMarked'
  }
];

export const SAMPLE_PAPERS: SamplePaper[] = [
  {
    id: 'sample-1',
    title: 'The Impact of Nurse-to-Patient Ratios on Post-Operative Mortality in Critical Care Units',
    subject: 'Nursing & Healthcare',
    academicLevel: 'Master\'s',
    pages: 6,
    citationStyle: 'APA 7th Edition',
    similarityScore: 0.0,
    summary: 'A rigorous systematic literature review evaluating 24 peer-reviewed clinical trials to determine the statistical correlation between acute staffing ratios and 30-day post-surgical survival.',
    excerpt: 'Across tertiary critical care settings, optimal nurse staffing remains a pivotal determinant of inpatient safety. Quantitative synthesis of multivariate regression models demonstrates that an increase of one patient per nurse elevates 30-day surgical mortality odds by 7.2% (95% CI: 1.03–1.12, p < 0.001)...',
    keyHighlights: [
      '24 Scholarly sources indexed in PubMed & CINAHL',
      'Complete PRISMA flow diagram and synthesis table',
      'Flawless APA 7th headers, running heads, and DOIs',
      'Originality Report: 0% AI, 0% Plagiarism'
    ]
  },
  {
    id: 'sample-2',
    title: 'Machine Learning Classification for Fraud Detection in High-Frequency FinTech Transactions',
    subject: 'Computer Science & AI',
    academicLevel: 'PhD / Doctoral',
    pages: 8,
    citationStyle: 'IEEE Format',
    similarityScore: 0.0,
    summary: 'Comprehensive methodology and algorithmic comparison between XGBoost, Random Forests, and Graph Convolutional Networks (GCN) on imbalanced financial fraud datasets.',
    excerpt: 'Financial transaction fraud detection inherently confronts severe class imbalance (<0.1% positive instances). We introduce a hybrid SMOTE-Tomek link sampling architecture paired with an Attention-augmented XGBoost classifier, demonstrating a ROC-AUC metric of 0.984 and 38ms inference latency...',
    keyHighlights: [
      'Full Python code snippet with ROC curve visualizations',
      'Mathematical formulation of loss functions & hyperparameter grid',
      'IEEE standard two-column formatting',
      'Zero AI detection score verified by Turnitin'
    ]
  },
  {
    id: 'sample-3',
    title: 'Strategic Valuation and Cross-Border M&A Synergies in Renewable Energy (Tesla vs. SolarCity)',
    subject: 'Business & Finance',
    academicLevel: 'Undergraduate',
    pages: 5,
    citationStyle: 'Harvard Reference Style',
    similarityScore: 0.0,
    summary: 'An in-depth corporate finance case study utilizing Discounted Cash Flow (DCF), Comparable Company Analysis (CCA), and Weighted Average Cost of Capital (WACC) valuation models.',
    excerpt: 'The strategic consolidation of residential solar integration under vertically integrated automotive infrastructure presents unique operational synergies. Utilizing a 5-year discounted cash flow pro-forma model assuming a terminal growth rate of 2.5% and a calculated WACC of 7.8%...',
    keyHighlights: [
      'Detailed financial forecast tables & sensitivity matrix',
      'Strategic Porter’s Five Forces and PESTEL breakdown',
      'Executive summary suitable for C-suite presentation',
      'Turnitin score: 100% Original'
    ]
  }
];

export const REVIEWS_LIST: ReviewItem[] = [
  {
    id: 'rev-1',
    studentName: 'Ashley B.',
    university: 'University of Texas at Arlington',
    countryFlag: '🇺🇸',
    subject: 'Nursing & NCLEX Prep',
    serviceType: 'NCLEX-RN & Canvas Course Help',
    rating: 5,
    date: '1 day ago',
    comment: 'Dr. Elena was unbelievable! She helped me through my entire final semester of nursing coursework on Canvas and coached me for the NextGen NCLEX. I passed my NCLEX-RN in 85 questions on the first try!',
    gradeAchieved: 'NCLEX-RN Passed (85 Qs)',
    verified: true
  },
  {
    id: 'rev-2',
    studentName: 'Tariq M.',
    university: 'University of Toronto (U of T)',
    countryFlag: '🇨🇦',
    subject: 'Computer Science',
    serviceType: 'CompTIA A+ & AWS Cloud Certification',
    rating: 5,
    date: '3 days ago',
    comment: 'Sarah helped me clear both CompTIA A+ Core 1 and Core 2 in two weeks, and followed up with AWS Solutions Architect prep. Scored 840/900 on CompTIA and 875 on AWS! The best investment in my tech career.',
    gradeAchieved: 'CompTIA A+ & AWS Certified',
    verified: true
  },
  {
    id: 'rev-3',
    studentName: 'Brandon K.',
    university: 'StraighterLine & Western Governors Univ (WGU)',
    countryFlag: '🇺🇸',
    subject: 'Mathematics & Science',
    serviceType: 'StraighterLine & MyMathLab Coursework',
    rating: 5,
    date: '4 days ago',
    comment: 'Finished 3 StraighterLine courses (Calculus, Microbiology, and BioLab) in just 10 days to transfer credits into WGU. Maintained a 96% course average and all credits transferred seamlessly!',
    gradeAchieved: 'Grade: A (96% Avg)',
    verified: true
  },
  {
    id: 'rev-4',
    studentName: 'Jessica P.',
    university: 'McGill University',
    countryFlag: '🇨🇦',
    subject: 'Real Estate & Business Law',
    serviceType: 'PSI Real Estate License Exam Prep',
    rating: 5,
    date: '1 week ago',
    comment: 'Attorney Jennifer explained state real estate laws and contract mechanics clearly. Passed both the national and state portions of my PSI Real Estate Broker exam on my first attempt!',
    gradeAchieved: 'Real Estate License Passed',
    verified: true
  },
  {
    id: 'rev-5',
    studentName: 'Marcus T.',
    university: 'New York University (NYU)',
    countryFlag: '🇺🇸',
    subject: 'Health Administration',
    serviceType: 'Blackboard Discussion & Exam Prep',
    rating: 5,
    date: '1 week ago',
    comment: 'Full term Blackboard assistance with weekly discussion boards, peer replies, and Honorlock exam coaching. Scored an A in Healthcare Financial Management!',
    gradeAchieved: 'Grade: A (95%)',
    verified: true
  },
  {
    id: 'rev-6',
    studentName: 'David S.',
    university: 'University of British Columbia (UBC)',
    countryFlag: '🇨🇦',
    subject: 'High School Equivalency / GED',
    serviceType: 'GED All-Subject Mastery Program',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Had been putting off my GED for 5 years due to math anxiety. Dr. Rebecca broke down algebraic reasoning so simply. Cleared all 4 GED subjects with College Ready scores in 12 days!',
    gradeAchieved: 'GED Credential Earned (College Ready)',
    verified: true
  }
];

export const FAQS_LIST: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Online Classes & Portals',
    question: 'How does your Online Class and Course Completion assistance work?',
    answer: 'We provide comprehensive full-semester or module-by-module assistance across all major educational portals including Canvas, Blackboard, StraighterLine, Moodle, Pearson MyMathLab, BioLab / McGraw-Hill Connect, Khan Academy, Udemy, Coursera, and K2. You are assigned a dedicated specialist with a PhD or Master’s in your field who assists with weekly discussion posts, peer responses, homework assignments, lab simulations, and milestone reviews with a guaranteed Grade A/B (90%+).'
  },
  {
    id: 'faq-2',
    category: 'Exams & Proctored Tests',
    question: 'Can you help with timed online quizzes, midterms, and proctored examinations?',
    answer: 'Yes! We have extensive expertise preparing students for online quizzes, chapter tests, midterms, and finals. Our mentors understand the specific technical and academic constraints of proctoring systems such as Honorlock, Proctorio, Respondus LockDown Browser, ProctorU / Meazure Learning, Examity, and Pearson VUE OnVUE. We provide high-yield revision summaries, practice simulation drills, and speed problem-solving methods that ensure top grades.'
  },
  {
    id: 'faq-3',
    category: 'Certifications & Licensure',
    question: 'Which certifications and professional exams do your faculty support?',
    answer: 'We support a vast spectrum of recognized academic, healthcare, professional, and tech certifications:\n• Admissions & High School: GED, GMAT, GRE, SAT, ACT, TOEFL, IELTS.\n• Healthcare & Nursing: HESI A2, NCLEX-RN, NCLEX-PN, ATI TEAS 7, CNA, CPC Medical Coding.\n• Professional & Vocational: Real Estate License (PSI / Pearson VUE Agent & Broker), Commercial Driver\'s License (CDL & DMV Knowledge tests).\n• IT & Cloud: CompTIA A+ (Core 1 & 2), CompTIA Security+, AWS Cloud Practitioner & Solutions Architect, Google Cloud Associate & Analytics, Microsoft Azure (AZ-900, AZ-104), and LinkedIn Skill Badges.'
  },
  {
    id: 'faq-4',
    category: 'Tutoring Process',
    question: 'Who are your tutors and what are their qualifications?',
    answer: 'Our academic faculty comprises over 450+ verified professors, PhD scholars, and industry mentors graduated from prestigious universities across the USA and Canada (including Harvard, Stanford, MIT, Columbia, Johns Hopkins, UC Berkeley, University of Toronto, McGill University, University of British Columbia, and University of Waterloo). Every tutor undergoes rigorous credential verification, background checks, and subject-matter testing.'
  },
  {
    id: 'faq-5',
    category: 'Quality & Guarantees',
    question: 'Do you offer homework, lab report, and problem set assistance?',
    answer: 'Yes! We cover step-by-step problem sets across STEM disciplines (Calculus, Linear Algebra, Physics, Chemistry, Engineering Mechanics, Computer Science algorithms) and lab simulations (BioLab, McGraw-Hill Connect, WebAssign, ALEKS). Solutions are formatted with clear intermediate steps, LaTeX/Excel sheets, and commented source code so you can easily understand the concepts.'
  },
  {
    id: 'faq-6',
    category: 'Confidentiality',
    question: 'How do you guarantee student privacy, confidentiality, and security?',
    answer: 'Confidentiality is our strictest principle. All interactions and data are protected by 256-bit SSL encryption. We never share student information with third parties, educational institutions, or professors. We assign a private pseudonym/ID to each order, and all files/submissions are handled under strict non-disclosure agreements.'
  },
  {
    id: 'faq-7',
    category: 'Quality & Guarantees',
    question: 'What happens if I need revisions or if I’m not satisfied with the results?',
    answer: 'We provide 100% Free Unlimited Revisions for 30 days after delivery. If any requirement from your instructions is unmet or if instructor feedback requires adjustments, your assigned expert refines it promptly at zero cost. We also stand behind a comprehensive 100% Money-Back Guarantee.'
  },
  {
    id: 'faq-8',
    category: 'Ordering & Pricing',
    question: 'How quickly can I get started with an urgent assignment or last-minute exam prep?',
    answer: 'Our 24/7 express dispatch team can match you with an expert tutor in under 15 minutes. We handle rush orders with turnaround times as rapid as 6 hours for essays/assignments and immediate scheduled sessions for exams and quizzes. Use promo code FIRST20 at checkout for 20% off your first booking.'
  }
];

export const DEMO_TRACKER_ORDERS: Record<string, any> = {
  'OTA-8942': {
    orderId: 'OTA-8942',
    topic: 'Comparative Analysis of Nurse Retention Strategies in Urban Emergency Departments',
    subject: 'Nursing & Healthcare',
    academicLevel: 'Master\'s',
    pages: 6,
    deadline: 'Tomorrow at 5:00 PM',
    status: 'Quality Review',
    progressPercent: 85,
    assignedTutor: {
      name: 'Dr. Elena Rostova, DNP',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80',
      degree: 'DNP, Johns Hopkins & U of T Faculty'
    },
    similarityScore: 0.0,
    aiScore: 0.0,
    steps: [
      { name: 'Order Received & Verified', completed: true, timestamp: 'Aug 14, 09:30 AM' },
      { name: 'Specialist Tutor Assigned', completed: true, timestamp: 'Aug 14, 09:45 AM' },
      { name: 'Scholarly Research & Outline', completed: true, timestamp: 'Aug 14, 01:15 PM' },
      { name: 'Drafting & Citation Synthesis', completed: true, timestamp: 'Aug 14, 06:40 PM' },
      { name: 'Quality Assurance & Turnitin Scan', completed: true, timestamp: 'Aug 14, 08:20 PM' },
      { name: 'Ready for Final Download', completed: false, timestamp: 'Pending Final Signoff' }
    ],
    messages: [
      { sender: 'tutor', text: 'Hello! I have reviewed your rubric and gathered 18 peer-reviewed nursing articles from 2021-2026. The conceptual framework is solid.', time: '10:12 AM' },
      { sender: 'student', text: 'Thank you Dr. Elena! Please make sure to highlight magnet hospital recognition models if possible.', time: '10:35 AM' },
      { sender: 'tutor', text: 'Absolutely, I have dedicated Section 3.2 specifically to Magnet Hospital accreditation and retention impact.', time: '01:30 PM' }
    ]
  },
  'OTA-9210': {
    orderId: 'OTA-9210',
    topic: 'Full Semester Coursework & Discussion Board Management (Canvas LMS)',
    subject: 'Online Courses & Portal Completion',
    academicLevel: 'Undergraduate',
    pages: 12,
    deadline: 'Full Semester (8 Wks)',
    status: 'In Progress',
    progressPercent: 60,
    assignedTutor: {
      name: 'Dr. Liam MacLeod, PhD',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80',
      degree: 'PhD, University of Toronto Faculty'
    },
    similarityScore: 0.0,
    aiScore: 0.0,
    steps: [
      { name: 'Course Syllabus & Portal Synced', completed: true, timestamp: 'Module 1-4 Complete' },
      { name: 'Weekly Discussion Posts & Replies', completed: true, timestamp: 'Week 5 Submitted (100%)' },
      { name: 'Midterm Exam Preparation & Review', completed: true, timestamp: 'Score: 98%' },
      { name: 'Remaining Modules & Final Project', completed: false, timestamp: 'In Active Progress' },
      { name: 'Final Grade Confirmation', completed: false, timestamp: 'Target: Grade A' }
    ],
    messages: [
      { sender: 'tutor', text: 'Week 5 discussion board post and both peer replies have been submitted with APA citations. Current course standing is 97.4% (Grade A).', time: 'Yesterday' },
      { sender: 'student', text: 'Awesome Dr. Liam, thank you so much! Let me know once the next module opens on Canvas.', time: 'Yesterday' }
    ]
  }
};
