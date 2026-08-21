import React, { useState } from 'react';
import { 
  CheckCircle, 
  ShieldCheck, 
  Clock, 
  Award, 
  Sparkles, 
  ArrowRight, 
  FileText, 
  BookOpen, 
  Check, 
  Star, 
  FileCheck, 
  Percent, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Layers, 
  FileCode2, 
  Presentation, 
  ClipboardList, 
  FlaskConical, 
  HeartHandshake, 
  BadgePercent,
  ArrowLeft,
  SearchCheck,
  RefreshCw
} from 'lucide-react';
import { AppPage } from '../components/Header';

interface AssignmentHelpPageProps {
  onOpenOrderModal: (service?: string) => void;
  onOpenQuoteModal: () => void;
  onOpenLiveChat: () => void;
  onNavigateHome: () => void;
  onNavigateTab?: (tab: AppPage) => void;
}

export const AssignmentHelpPage: React.FC<AssignmentHelpPageProps> = ({
  onOpenOrderModal,
  onOpenQuoteModal,
  onOpenLiveChat,
  onNavigateHome,
  onNavigateTab
}) => {
  // Calculator state
  const [assignmentType, setAssignmentType] = useState('Case Study & Analysis');
  const [academicLevel, setAcademicLevel] = useState<'college' | 'highschool' | 'master' | 'phd'>('college');
  const [urgency, setUrgency] = useState<'24h' | '48h' | '3d' | '7d'>('48h');
  const [pageCount, setPageCount] = useState(3);

  // Dynamic price calculation
  const getCalculatedPrice = () => {
    let baseRatePerPage = 14;
    if (academicLevel === 'highschool') baseRatePerPage = 11;
    if (academicLevel === 'college') baseRatePerPage = 15;
    if (academicLevel === 'master') baseRatePerPage = 20;
    if (academicLevel === 'phd') baseRatePerPage = 27;

    let multiplier = 1.0;
    if (urgency === '24h') multiplier = 1.35;
    if (urgency === '48h') multiplier = 1.15;
    if (urgency === '3d') multiplier = 1.0;
    if (urgency === '7d') multiplier = 0.85;

    return Math.round(pageCount * baseRatePerPage * multiplier);
  };

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const assignmentCategories = [
    {
      id: 'case-study',
      title: 'Case Studies & Business Reports',
      icon: <ClipboardList className="w-6 h-6 text-blue-600" />,
      desc: 'In-depth SWOT, PESTLE, Porter’s 5 Forces, financial ratio analysis, and executive strategic recommendations.',
      features: ['Executive Summary Included', 'Real Financial & Market Data', 'Harvard & APA 7th Format', 'Actionable Recommendations'],
      badge: 'Most Requested'
    },
    {
      id: 'lab-reports',
      title: 'Science & Engineering Lab Reports',
      icon: <FlaskConical className="w-6 h-6 text-emerald-600" />,
      desc: 'Complete experimental write-ups, error analysis, hypothesis testing, MATLAB graphs, and raw data interpretations.',
      features: ['Methodology & Apparatus', 'Calculations & Error Bounds', 'Data Plots & Graphing', 'Discussion & Conclusion'],
      badge: 'Data Verified'
    },
    {
      id: 'presentations',
      title: 'PowerPoint Presentations + Notes',
      icon: <Presentation className="w-6 h-6 text-amber-600" />,
      desc: 'Professionally styled slide decks with comprehensive speaker notes for oral defenses and class presentations.',
      features: ['Visual Infographics & Layouts', 'Word-for-Word Speaker Notes', 'Interactive Animations', 'Q&A Prep Sheet'],
      badge: 'Defense Ready'
    },
    {
      id: 'nursing-care',
      title: 'Nursing Care Plans & SOAP Notes',
      icon: <HeartHandshake className="w-6 h-6 text-rose-600" />,
      desc: 'NANDA-I nursing diagnoses, SMART goals, evidence-based interventions, and pathophysiological rationales.',
      features: ['NANDA-I Nursing Diagnoses', 'Evidence-Based Interventions', 'Concept Mapping', 'APA 7th References'],
      badge: 'RN & MSN Tutors'
    },
    {
      id: 'coding-projects',
      title: 'Programming & CS Assignments',
      icon: <FileCode2 className="w-6 h-6 text-indigo-600" />,
      desc: 'Full-stack software projects, database schemas, algorithm implementations, and unit test suites.',
      features: ['Tested & Bug-Free Code', 'Detailed Comments & Readme', 'UML Architecture Diagrams', 'Git Repository Ready'],
      badge: '100% Passing Tests'
    },
    {
      id: 'capstone',
      title: 'Capstone & Term Research Projects',
      icon: <Layers className="w-6 h-6 text-purple-600" />,
      desc: 'Multi-chapter research capstones, literature syntheses, empirical methodology, and final project deliverables.',
      features: ['Chapter-by-Chapter Drafts', 'Peer-Reviewed Bibliography', 'Free Similarity Report', 'Defense Coaching'],
      badge: 'PhD Level'
    }
  ];

  const faqs = [
    {
      q: 'Will my assignment be 100% plagiarism-free and AI-free?',
      a: 'Yes, 100%. Every single assignment is written from scratch by a verified academic specialist. We run every submission through official Turnitin and advanced AI detectors (Copyleaks, Turnitin AI) to guarantee 0% AI and 0% unauthorized similarity before delivery.'
    },
    {
      q: 'Can you follow my professor’s rubric and formatting guidelines?',
      a: 'Absolutely. When you submit your assignment, attach your syllabus, grading rubric, and lecture notes. Our experts follow your rubric criterion-by-criterion to ensure maximum points across all scoring categories.'
    },
    {
      q: 'What citation styles and formatting do you support?',
      a: 'We support all standard academic formats: APA (6th & 7th ed.), MLA (8th & 9th ed.), Chicago / Turabian (Notes & Author-Date), Harvard, IEEE, AMA, and Vancouver. Formatting, title pages, and reference lists are included completely free.'
    },
    {
      q: 'What if I need adjustments after receiving my completed assignment?',
      a: 'We provide unlimited free revisions within 14 days of delivery. If your professor requests tweaks or if you want minor changes, our specialist will modify it promptly at no additional charge.'
    },
    {
      q: 'How do you handle urgent deadlines for complex assignments?',
      a: 'We have dedicated rapid-response subject teams capable of completing urgent assignments in as little as 6 to 12 hours without compromising academic rigor or citation depth.'
    }
  ];

  const standards = [
    {
      title: '100% Human Written',
      desc: 'Zero generic AI text. Written by vetted subject researchers with deep discipline knowledge.'
    },
    {
      title: 'Free Turnitin Report',
      desc: 'Every file comes with an official similarity report confirming originality.'
    },
    {
      title: 'Strict Rubric Adherence',
      desc: 'Every criterion of your grading rubric is directly addressed and emphasized.'
    },
    {
      title: 'Unlimited Revisions',
      desc: 'Enjoy 14 days of free amendments until you are completely satisfied with the result.'
    }
  ];

  return (
    <div className="bg-slate-50 font-['Plus_Jakarta_Sans',sans-serif] min-h-screen text-slate-900 pb-16">
      
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
            <button onClick={onNavigateHome} className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span>/</span>
            <span className="text-slate-400">Services</span>
            <span>/</span>
            <span className="text-blue-600 font-bold">Online Assignment Help</span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <button 
              onClick={onOpenLiveChat} 
              className="text-slate-600 hover:text-blue-600 font-semibold flex items-center space-x-1"
            >
              <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
              <span>Chat with Assignment Expert</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section with Interactive Calculator */}
      <section className="bg-gradient-to-b from-[#0b192c] via-[#0f2545] to-[#112e58] text-white pt-12 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Hero Text */}
            <div className="lg:col-span-7 space-y-5 text-left">
              
              <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Scholarly-Grade Custom Assignment Solutions</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-['Outfit'] tracking-tight text-white leading-tight">
                Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Assignment Help</span> Across All Academic Disciplines
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Tackling complex case studies, engineering lab reports, capstones, or weekly Canvas assignments? Our verified PhD and Master’s specialists deliver <strong>100% custom-written, rubric-aligned papers</strong> guaranteed to earn top marks.
              </p>

              {/* Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <SearchCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Free Turnitin Report</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Strict Rubric Alignment</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Guaranteed On-Time</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Anonymity</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <RefreshCw className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Free 14-Day Revisions</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Award className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Grade A/B Guarantee</span>
                </div>
              </div>

              {/* Reviews rating pill */}
              <div className="flex items-center space-x-4 pt-3 text-xs text-slate-300">
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white">4.97/5 Overall Student Rating</span>
                <span className="text-slate-400">|</span>
                <span>28,000+ Assignments Delivered</span>
              </div>

            </div>

            {/* Right Column: Interactive Instant Assignment Calculator */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Assignment Price Estimator</h3>
                    <p className="text-xs text-slate-500">Calculate instant price based on pages & urgency</p>
                  </div>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full border border-blue-200">
                    25% Off
                  </span>
                </div>

                <div className="space-y-4 text-left">
                  
                  {/* Select Assignment Type */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Assignment Format / Type
                    </label>
                    <select 
                      value={assignmentType}
                      onChange={(e) => setAssignmentType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    >
                      <option value="Case Study & Analysis">Case Study & Business Report</option>
                      <option value="Science / Engineering Lab Report">Science / Engineering Lab Report</option>
                      <option value="PowerPoint + Speaker Notes">PowerPoint + Speaker Notes</option>
                      <option value="Nursing Care Plan / SOAP Note">Nursing Care Plan / SOAP Note</option>
                      <option value="Research & Term Paper">Research & Term Paper</option>
                      <option value="Programming / Code Assignment">Programming & Coding Project</option>
                      <option value="Discussion Board Post & Replies">Discussion Board Post & Replies</option>
                      <option value="Capstone & Final Project">Capstone & Final Project</option>
                    </select>
                  </div>

                  {/* Academic Level */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Academic Level
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { id: 'highschool', label: 'High Sch.' },
                        { id: 'college', label: 'College' },
                        { id: 'master', label: 'Master’s' },
                        { id: 'phd', label: 'PhD' }
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setAcademicLevel(lvl.id as any)}
                          className={`py-2 px-1 text-[11px] font-bold rounded-lg border text-center transition cursor-pointer ${
                            academicLevel === lvl.id
                              ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Page Count Slider */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-slate-700">
                        Length / Page Count
                      </label>
                      <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                        {pageCount} {pageCount === 1 ? 'Page' : 'Pages'} (~{pageCount * 275} words)
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="25" 
                      value={pageCount}
                      onChange={(e) => setPageCount(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                      <span>1 page (275w)</span>
                      <span>12 pages</span>
                      <span>25 pages (6875w)</span>
                    </div>
                  </div>

                  {/* Deadline Urgency */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Deadline Urgency
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { id: '24h', label: '24 Hours' },
                        { id: '48h', label: '48 Hours' },
                        { id: '3d', label: '3 Days' },
                        { id: '7d', label: '7+ Days' }
                      ].map((urg) => (
                        <button
                          key={urg.id}
                          type="button"
                          onClick={() => setUrgency(urg.id as any)}
                          className={`py-1.5 px-1 text-[11px] font-bold rounded-lg border text-center transition cursor-pointer ${
                            urgency === urg.id
                              ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {urg.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Display & Order Button */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Estimated Total</div>
                      <div className="text-2xl font-black text-slate-900 font-['Outfit']">
                        ${getCalculatedPrice()}
                        <span className="text-xs text-slate-400 font-normal ml-1 line-through">
                          ${Math.round(getCalculatedPrice() * 1.3)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenOrderModal(`Assignment Help - ${assignmentType}`)}
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg shadow-blue-500/25 transition flex items-center space-x-1.5 cursor-pointer"
                    >
                      <span>Order Assignment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-400 text-center">
                    ✨ Free Title Page, Abstract, Bibliography & Similarity Report included.
                  </p>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Assignment Formats Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-2.5">
            <Layers className="w-3.5 h-3.5" />
            <span>Specialized Assignment Types</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            We Handle Every Complex Assignment Format
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Whether it's a quantitative analysis, nursing care plan, or slide deck defense, our experts follow exact rubrics and citation standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assignmentCategories.map((cat) => (
            <div 
              key={cat.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    {cat.icon}
                  </div>
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-extrabold rounded-full">
                    {cat.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  {cat.desc}
                </p>

                <ul className="space-y-1.5 mb-6 text-xs text-slate-600">
                  {cat.features.map((f, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenOrderModal(`Assignment Help - ${cat.title}`)}
                className="w-full py-2.5 px-3 bg-slate-50 hover:bg-blue-600 text-slate-700 hover:text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer border border-slate-200 hover:border-blue-600"
              >
                <span>Order {cat.title.split(' ')[0]}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Quality Guarantees Banner */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900">
              Our Scholarly Quality Commitments
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Every assignment goes through a rigorous two-tier review before release.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {standards.map((std, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs mb-3">
                  0{idx + 1}
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                  {std.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {std.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900">
              Frequently Asked Questions About Assignment Help
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Clear answers regarding rubrics, Turnitin checks, and revisions.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-xs sm:text-sm text-slate-900 cursor-pointer hover:text-blue-600"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-blue-600 shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-gradient-to-r from-blue-700 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit']">
            Get Your Assignment Handled by Top Academic Specialists
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto">
            Share your prompt and rubric today to secure your guaranteed grade and on-time submission.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onOpenOrderModal('Assignment Help')}
              className="px-7 py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-xl text-xs sm:text-sm shadow-lg transition cursor-pointer"
            >
              Order Assignment Help Now
            </button>
            <button
              onClick={onOpenLiveChat}
              className="px-7 py-3.5 bg-blue-900/60 hover:bg-blue-900 text-white font-bold rounded-xl text-xs sm:text-sm border border-blue-400/40 transition cursor-pointer"
            >
              24/7 Live Support Chat
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
