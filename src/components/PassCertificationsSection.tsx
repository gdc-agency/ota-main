import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  GraduationCap, 
  ExternalLink, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  Building2, 
  TrendingUp, 
  BookOpen,
  Laptop,
  Check
} from 'lucide-react';

interface PassCertificationsSectionProps {
  onOpenFindTutor: () => void;
}

export const PassCertificationsSection: React.FC<PassCertificationsSectionProps> = ({
  onOpenFindTutor
}) => {
  const [activeTab, setActiveTab] = useState<'exams' | 'certs' | 'portals' | 'universities'>('exams');

  const universities = [
    { name: 'Harvard University', location: 'Cambridge, MA', type: 'Ivy League' },
    { name: 'MIT', location: 'Cambridge, MA', type: 'STEM Leader' },
    { name: 'Stanford University', location: 'Stanford, CA', type: 'Top Tier' },
    { name: 'Columbia University', location: 'New York, NY', type: 'Ivy League' },
    { name: 'UC Berkeley', location: 'Berkeley, CA', type: 'Public Ivy' },
    { name: 'Univ. of Toronto (U of T)', location: 'Toronto, ON', type: 'U15 Canada' },
    { name: 'McGill University', location: 'Montreal, QC', type: 'U15 Canada' },
    { name: 'UBC', location: 'Vancouver, BC', type: 'U15 Canada' },
    { name: 'Waterloo', location: 'Waterloo, ON', type: 'Tech & Math' },
    { name: 'McMaster University', location: 'Hamilton, ON', type: 'Health Sciences' },
    { name: 'NYU', location: 'New York, NY', type: 'Global Network' },
    { name: 'Purdue University', location: 'West Lafayette, IN', type: 'Engineering & Online' }
  ];

  const examProofs = [
    {
      title: 'ATI TEAS 7 (Version 7)',
      category: 'Nursing & Pre-Health',
      score: '94.6% Composite',
      percentile: '99th National Percentile',
      topics: ['Reading Comprehension', 'Human Anatomy & Physiology', 'Biology & Chemistry', 'Algebraic Mathematics'],
      badge: 'Exemplary Tier Achieved'
    },
    {
      title: 'HESI A2 Admission Assessment',
      category: 'Nursing School Admissions',
      score: '96.2% Overall',
      percentile: 'Critical Thinking: 920/1000',
      topics: ['Anatomy & Physiology', 'Grammar & Vocabulary', 'Basic Math Skills', 'Biology'],
      badge: 'Pass with Distinction'
    },
    {
      title: 'NCLEX-RN (NextGen NCLEX)',
      category: 'State Nursing Board Licensure',
      score: 'Passed in 85 Questions',
      percentile: 'First-Attempt Clearance',
      topics: ['Clinical Judgment Model', 'Pharmacological Therapies', 'Management of Care', 'Reduction of Risk'],
      badge: 'Licensed Registered Nurse'
    },
    {
      title: 'GED (High School Equivalency)',
      category: 'National Equivalency Exam',
      score: 'College Ready + Credit',
      percentile: '182 / 200 Math & Science',
      topics: ['Mathematical Reasoning', 'Reasoning Through Language Arts', 'Science & Social Studies'],
      badge: 'Honors Endorsement'
    },
    {
      title: 'Digital SAT Exam',
      category: 'College Board Admissions',
      score: '1540 / 1600',
      percentile: 'Math: 790 • Reading: 750',
      topics: ['Digital Desmos Graphing', 'Advanced Math & Geometry', 'Evidence-Based Reading', 'Information & Ideas'],
      badge: 'Top 1% National Rank'
    },
    {
      title: 'GRE General Test',
      category: 'Graduate School Admissions',
      score: '334 / 340 Composite',
      percentile: 'Quant: 169 • Verbal: 165 • AWA: 5.0',
      topics: ['Quantitative Reasoning', 'Verbal Reasoning', 'Analytical Writing Assessment'],
      badge: 'Tier 1 Graduate Entry'
    }
  ];

  const certificationProofs = [
    {
      title: 'CompTIA A+ (Core 1 & Core 2)',
      category: 'IT Hardware & Software Support',
      score: '840 / 900 (Core 1) • 865 / 900 (Core 2)',
      provider: 'CompTIA Global',
      skills: ['Mobile Devices & Networking', 'Hardware & Cloud Computing', 'Windows/Linux OS', 'Security Protocols'],
      badge: 'CompTIA Certified'
    },
    {
      title: 'AWS Certified Solutions Architect',
      category: 'Cloud Computing Infrastructure',
      score: '880 / 1000',
      provider: 'Amazon Web Services',
      skills: ['Resilient Architectures', 'High-Performing Compute & S3', 'VPC Security & IAM', 'Cost Optimization'],
      badge: 'AWS Certified'
    },
    {
      title: 'Google Cloud Professional Cloud Architect',
      category: 'Enterprise Cloud Architecture',
      score: 'Certified & Verified',
      provider: 'Google Cloud',
      skills: ['GCP Infrastructure Design', 'Kubernetes GKE', 'BigQuery & Data Pipelines', 'Compliance & IAM'],
      badge: 'GCP Certified'
    },
    {
      title: 'Microsoft Certified: Azure Administrator (AZ-104)',
      category: 'Microsoft Enterprise Cloud',
      score: '895 / 1000',
      provider: 'Microsoft Worldwide',
      skills: ['Azure Identities & Governance', 'Virtual Networks & Storage', 'Compute VMs & App Services', 'Monitor & Backup'],
      badge: 'Azure Certified'
    },
    {
      title: 'LinkedIn Skill Assessment Badges',
      category: 'Verified Technical Competencies',
      score: 'Top 5% Badge Earned',
      provider: 'LinkedIn Learning & Assessments',
      skills: ['Python 3', 'JavaScript & React', 'SQL Database Queries', 'Machine Learning', 'Financial Modeling'],
      badge: 'Top 5% Profile Badge'
    },
    {
      title: 'GMAT Focus Edition',
      category: 'Top MBA Business School Admissions',
      score: '735 Score (99th Percentile)',
      provider: 'GMAC Graduate Management',
      skills: ['Data Insights & Multi-Source', 'Quantitative Problem Solving', 'Verbal Reasoning Critical Thinking'],
      badge: 'M7 / Ivy MBA Tier'
    }
  ];

  const portalProofs = [
    {
      title: 'Canvas LMS by Instructure',
      type: 'University Course Management',
      features: ['SpeedGrader rubric alignment', 'Weekly discussion forum leadership', 'Quiz & proctored module guidance', 'Multi-week term tracking'],
      courses: ['College Algebra, Anatomy, Macroeconomics, Sociology, Computer Science']
    },
    {
      title: 'Blackboard Learn / Ultra',
      type: 'Higher Ed LMS Suite',
      features: ['SafeAssign originality adherence', 'Weekly discussion threads & replies', 'Case study submissions', 'Midterm & final exam review'],
      courses: ['Nursing Pharmacology, Business Law, US History, Psychology']
    },
    {
      title: 'Moodle Open Learning',
      type: 'Academic Portal System',
      features: ['Interactive H5P activities', 'Syllabus progression checklists', 'Peer workshop forums', 'Timed assessment mastery'],
      courses: ['Calculus I-III, Statistics, Physics Mechanics, Organic Chemistry']
    },
    {
      title: 'StraighterLine & Pearson MyLab',
      type: 'Accelerated & Lab Portals',
      features: ['Self-paced credit completion', 'MyMathLab algorithm mastery', 'Virtual science lab simulations', 'Direct credit transfer alignment'],
      courses: ['MyMathLab Algebra, BioLab, Chemistry, Microeconomics']
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/15 px-3 py-1 rounded-full border border-cyan-500/30">
            Proven Academic Results & Syllabi Mastery
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
            Verified Exam Success & Portal Proficiency
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Our educators possess deep curriculum familiarity across national exams, industry certifications, and top Canadian and US university portals.
          </p>
        </div>

        {/* 4-Tab Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveTab('exams')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              activeTab === 'exams'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>ATI TEAS, NCLEX, HESI & Exams</span>
          </button>

          <button
            onClick={() => setActiveTab('certs')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              activeTab === 'certs'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>CompTIA, AWS, Google, Azure & LinkedIn</span>
          </button>

          <button
            onClick={() => setActiveTab('portals')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              activeTab === 'portals'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Canvas, Blackboard & Moodle Portals</span>
          </button>

          <button
            onClick={() => setActiveTab('universities')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              activeTab === 'universities'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Famous US & Canadian Universities</span>
          </button>
        </div>

        {/* Tab 1: Standardized Exams & Healthcare */}
        {activeTab === 'exams' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
            {examProofs.map((ex, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                      {ex.category}
                    </span>
                    <span className="inline-flex items-center text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {ex.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1">
                    {ex.title}
                  </h3>

                  <div className="my-3 p-3 bg-slate-900 rounded-xl border border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Pass Benchmark</span>
                      <span className="text-sm font-extrabold text-cyan-300 font-mono">{ex.score}</span>
                    </div>
                    <span className="text-xs font-semibold text-emerald-400">{ex.percentile}</span>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Key Syllabus Modules:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {ex.topics.map((t, i) => (
                        <span key={i} className="text-[10px] text-slate-300 bg-slate-800/60 px-2 py-0.5 rounded border border-slate-700/50">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-400">1-on-1 Prep Available</span>
                  <button 
                    onClick={onOpenFindTutor}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                  >
                    Match Tutor →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: IT & Cloud Certifications */}
        {activeTab === 'certs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
            {certificationProofs.map((cert, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/50 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
                      {cert.provider}
                    </span>
                    <span className="inline-flex items-center text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <Check className="w-3 h-3 mr-1" />
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1">
                    {cert.title}
                  </h3>
                  <span className="text-xs text-slate-400 block mb-3">{cert.category}</span>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800/80 mb-3">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Verified Score</span>
                    <span className="text-sm font-extrabold text-blue-300 font-mono">{cert.score}</span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Tested Competencies:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((s, i) => (
                        <span key={i} className="text-[10px] text-slate-300 bg-slate-800/60 px-2 py-0.5 rounded border border-slate-700/50">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Targeted Exam Coaching</span>
                  <button 
                    onClick={onOpenFindTutor}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 cursor-pointer"
                  >
                    Find Specialist →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Portals & Course Completion */}
        {activeTab === 'portals' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
            {portalProofs.map((p, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/50 transition-all duration-200 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white flex items-center space-x-2">
                    <Laptop className="w-4 h-4 text-indigo-400" />
                    <span>{p.title}</span>
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                    {p.type}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-300 block">Syllabus Guidance Features:</span>
                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Comprehensive course coverage</span>
                  <button
                    onClick={onOpenFindTutor}
                    className="text-xs font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                  >
                    Request Tutor →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Universities Carousel Grid */}
        {activeTab === 'universities' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {universities.map((u, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-slate-900 text-cyan-400 flex items-center justify-center mb-3">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-white">{u.name}</h4>
                    <span className="text-[11px] text-slate-400 block mt-0.5">{u.location}</span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-cyan-400">{u.type}</span>
                    <span className="text-[10px] text-slate-500">Syllabi Ready</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-xs text-slate-400 pt-2">
              Our subject tutors support undergraduate and graduate syllabi across more than 200+ accredited institutions in North America.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
