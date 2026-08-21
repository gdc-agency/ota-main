import React, { useState, useEffect } from 'react';
import { 
  X, 
  FileText, 
  BookOpen, 
  HelpCircle, 
  GraduationCap, 
  Laptop, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  Award, 
  ArrowRight, 
  Zap, 
  FileCheck2, 
  CheckCheck,
  Star,
  Download,
  DollarSign,
  ChevronRight
} from 'lucide-react';

export type ServicePageKey = 'assignment' | 'homework' | 'exam' | 'onlineclass';

interface DedicatedServicePagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: ServicePageKey;
  onOpenOrderModal: (initialData?: any) => void;
  onOpenLiveChat: () => void;
}

export const DedicatedServicePagesModal: React.FC<DedicatedServicePagesModalProps> = ({
  isOpen,
  onClose,
  initialService = 'assignment',
  onOpenOrderModal,
  onOpenLiveChat
}) => {
  const [activeTab, setActiveTab] = useState<ServicePageKey>(initialService);

  useEffect(() => {
    if (initialService) {
      setActiveTab(initialService);
    }
  }, [initialService]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-slate-900 w-full max-w-5xl rounded-3xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col my-6 max-h-[92vh] text-white">
        
        {/* Top Header */}
        <div className="p-5 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              {activeTab === 'assignment' && <FileText className="w-5 h-5" />}
              {activeTab === 'homework' && <BookOpen className="w-5 h-5" />}
              {activeTab === 'exam' && <GraduationCap className="w-5 h-5" />}
              {activeTab === 'onlineclass' && <Laptop className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base sm:text-lg font-bold font-['Outfit'] text-white">
                  Online Tutors Assist • Flagship Academic Services
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/30">
                  Grade A (90%+) Guarantee
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                USA & Canada Faculty Support • 24/7 Rapid Turnaround
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs for the 4 Dedicated Service Pages */}
        <div className="bg-slate-950/90 px-4 sm:px-6 py-2.5 border-b border-slate-800 flex items-center space-x-2 overflow-x-auto shrink-0 text-xs font-bold scrollbar-none">
          
          <button
            onClick={() => setActiveTab('assignment')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'assignment'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Assignment Help</span>
          </button>

          <button
            onClick={() => setActiveTab('homework')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'homework'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Homework Help</span>
          </button>

          <button
            onClick={() => setActiveTab('exam')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'exam'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Exam & Test Help</span>
          </button>

          <button
            onClick={() => setActiveTab('onlineclass')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'onlineclass'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Online Class & Full Course Help</span>
          </button>

        </div>

        {/* Scrollable Content Body for Active Service */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-slate-300 text-xs sm:text-sm leading-relaxed">
          
          {/* ============================================================== */}
          {/* PAGE 1: ASSIGNMENT HELP                                       */}
          {/* ============================================================== */}
          {activeTab === 'assignment' && (
            <div className="space-y-6">
              
              {/* Hero Banner inside Page */}
              <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-6 rounded-3xl border border-blue-500/30 space-y-3">
                <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Comprehensive Research, Essay & Technical Writing</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                  University Assignment Help from Verified USA & Canada PhD Faculty
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  From undergraduate essays to 40-page doctoral dissertations, programming architectures, and clinical evidence reviews, our subject specialists craft 100% human-written, rubric-compliant assignments that earn top grades.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
                  <span className="flex items-center text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    0% AI & 0% Turnitin Guaranteed
                  </span>
                  <span className="flex items-center text-blue-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    14-Day Free Revisions
                  </span>
                  <span className="flex items-center text-amber-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Express 6-Hour Delivery
                  </span>
                </div>
              </div>

              {/* Assignment Formats Covered */}
              <div className="space-y-3">
                <h3 className="text-base font-bold font-['Outfit'] text-white flex items-center space-x-2">
                  <FileCheck2 className="w-4 h-4 text-blue-400" />
                  <span>All Assignment Types & Formats Supported</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Essays & Term Papers</h4>
                    <p className="text-slate-400 text-[11px]">Argumentative, analytical, narrative, expository, literature reviews, and synthesis papers.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Dissertations & Theses</h4>
                    <p className="text-slate-400 text-[11px]">Proposal defense, methodology, literature review, SPSS data analysis, and full defense.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Case Studies & Business Reports</h4>
                    <p className="text-slate-400 text-[11px]">Harvard Business School cases, SWOT/PESTLE analysis, financial modeling, and marketing plans.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Coding & Lab Reports</h4>
                    <p className="text-slate-400 text-[11px]">Python, Java, C++, SQL databases, MATLAB scripts, BioLab/ChemLab experiment write-ups.</p>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Assignment Workflow */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-3xl space-y-4">
                <h3 className="text-base font-bold font-['Outfit'] text-white">
                  Our 5-Stage Assignment Quality Protocol
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center text-xs">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center mx-auto">1</span>
                    <h5 className="font-bold text-white">Rubric Audit</h5>
                    <p className="text-[10px] text-slate-400">Deconstructing instructions & grading criteria.</p>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center mx-auto">2</span>
                    <h5 className="font-bold text-white">PhD Match</h5>
                    <p className="text-[10px] text-slate-400">Assigned to a US/Canada subject scholar.</p>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center mx-auto">3</span>
                    <h5 className="font-bold text-white">Original Draft</h5>
                    <p className="text-[10px] text-slate-400">100% human-crafted with peer-reviewed sources.</p>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center mx-auto">4</span>
                    <h5 className="font-bold text-white">Turnitin Check</h5>
                    <p className="text-[10px] text-slate-400">0% Plagiarism & 0% AI detection verified.</p>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center mx-auto">5</span>
                    <h5 className="font-bold text-white">Final Delivery</h5>
                    <p className="text-[10px] text-slate-400">Delivered on time with 14-day free revisions.</p>
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">Ready to delegate your assignment?</h4>
                  <p className="text-xs text-slate-300">Rates from $10.99/page. Use code <strong>FIRST20</strong> for 20% off.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOrderModal({ serviceType: 'Assignment / Essay / Research Writing' });
                  }}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow transition whitespace-nowrap"
                >
                  Order Assignment Help Now →
                </button>
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* PAGE 2: HOMEWORK HELP                                         */}
          {/* ============================================================== */}
          {activeTab === 'homework' && (
            <div className="space-y-6">
              
              <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 p-6 rounded-3xl border border-emerald-500/30 space-y-3">
                <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Step-by-Step STEM & Problem Set Solutions</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                  24/7 Daily Homework & Problem Set Assistance
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Never get stuck on complex problem sets again. Our tutors provide step-by-step mathematical derivations, formula breakdowns, code comments, and 100% correct answers for all digital homework portals.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
                  <span className="flex items-center text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    100% Correct Answers Guarantee
                  </span>
                  <span className="flex items-center text-teal-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Full Step-by-Step Derivations
                  </span>
                  <span className="flex items-center text-amber-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Rapid &lt;6 Hour Turnaround
                  </span>
                </div>
              </div>

              {/* Digital Homework Platforms Supported */}
              <div className="space-y-3">
                <h3 className="text-base font-bold font-['Outfit'] text-white flex items-center space-x-2">
                  <Laptop className="w-4 h-4 text-emerald-400" />
                  <span>Supported Digital Homework & Learning Systems</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
                  {[
                    { name: 'WebAssign', desc: 'Calculus, Physics, Statistics problem sets' },
                    { name: 'McGraw Hill Connect', desc: 'Accounting, Economics, Bio, Chemistry' },
                    { name: 'Pearson MyMathLab', desc: 'Algebra, Differential Equations, Geometry' },
                    { name: 'WileyPLUS', desc: 'Engineering Mechanics, Organic Chem, Finance' },
                    { name: 'ALEKS Math & Chem', desc: 'Pie mastery & knowledge check completion' },
                    { name: 'Cengage MindTap', desc: 'Business Law, Psychology, Sociology sets' },
                    { name: 'ZyBooks & GitHub', desc: 'Computer Science, C++, Java, Python autograders' },
                    { name: 'Hawkes Learning', desc: 'Pre-Calculus, Probability, English grammar' }
                  ].map((p, idx) => (
                    <div key={idx} className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                      <h4 className="font-bold text-white text-xs">{p.name}</h4>
                      <p className="text-[10px] text-slate-400">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subjects Breakdown */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-3xl space-y-3">
                <h3 className="text-base font-bold font-['Outfit'] text-white">
                  STEM, Business & Humanities Homework Coverage
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <h5 className="font-bold text-emerald-400">Mathematics & Physics</h5>
                    <p className="text-[11px] text-slate-400">Calculus I/II/III, Linear Algebra, Statistics, Thermodynamics, Classical Mechanics, Quantum Physics.</p>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <h5 className="font-bold text-blue-400">Chemistry & Biology</h5>
                    <p className="text-[11px] text-slate-400">General Chem, Organic Chem I/II mechanisms, Biochemistry, Cellular Bio, Genetics, Anatomy & Physiology.</p>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <h5 className="font-bold text-purple-400">Accounting & Economics</h5>
                    <p className="text-[11px] text-slate-400">Financial Accounting, Managerial Cost Accounting, Micro/Macro Economics, Corporate Finance, Econometrics.</p>
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              <div className="p-4 bg-emerald-600/10 border border-emerald-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">Need emergency homework answers tonight?</h4>
                  <p className="text-xs text-slate-300">Upload your problem set for a quote in under 3 minutes.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOrderModal({ serviceType: 'Homework & Problem Sets (STEM/Coding)' });
                  }}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition whitespace-nowrap"
                >
                  Get Homework Help Now →
                </button>
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* PAGE 3: EXAM & TEST HELP                                      */}
          {/* ============================================================== */}
          {activeTab === 'exam' && (
            <div className="space-y-6">
              
              <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 p-6 rounded-3xl border border-purple-500/30 space-y-3">
                <div className="inline-flex items-center space-x-2 bg-purple-500/20 text-purple-300 text-xs font-bold px-3 py-1 rounded-full border border-purple-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Proctored Exams, Midterms, Finals & Board Tests</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                  Exam, Quiz & Proctored Test Assistance (Grade A / 90%+ Guarantee)
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Overcome exam anxiety with our verified exam specialists. Whether it's an online timed quiz, midterm, comprehensive final, or proctored certification exam, we ensure 100% clean passes with flying colors.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
                  <span className="flex items-center text-purple-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Honorlock & Proctorio Clean Protocols
                  </span>
                  <span className="flex items-center text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Grade A (90%+) Guaranteed Score
                  </span>
                  <span className="flex items-center text-amber-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    1-on-1 PhD Faculty Live Support
                  </span>
                </div>
              </div>

              {/* Proctored Systems Covered */}
              <div className="space-y-3">
                <h3 className="text-base font-bold font-['Outfit'] text-white flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  <span>Proctored Software & Test Center Platforms</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Honorlock Exams</h4>
                    <p className="text-slate-400 text-[11px]">Room scan preparation, multi-device sync, timed formula calculations, zero flag logs.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Proctorio & Respondus</h4>
                    <p className="text-slate-400 text-[11px]">LockDown Browser tests, webcam AI monitoring, timed multiple choice and short essays.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">ProctorU & Guardian</h4>
                    <p className="text-slate-400 text-[11px]">WGU Objective Assessments (OAs), StraighterLine proctored finals, live invigilators.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Pearson VUE / ETS</h4>
                    <p className="text-slate-400 text-[11px]">NCLEX-RN, GED, CompTIA, AWS, GRE, GMAT, Praxis, TEAS 7, HESI A2 nursing exams.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Canvas & Blackboard Quizzes</h4>
                    <p className="text-slate-400 text-[11px]">Weekly chapter quizzes, timed midterms, randomized question banks, instant A+.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Emergency Overnight Triage</h4>
                    <p className="text-slate-400 text-[11px]">Available 24/7 for tests starting in &lt;6 hours. Instant faculty assignment.</p>
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              <div className="p-4 bg-purple-600/10 border border-purple-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">Have an upcoming exam or quiz this week?</h4>
                  <p className="text-xs text-slate-300">Book your test date now to secure a PhD specialist.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOrderModal({ serviceType: 'Exam, Quiz & Proctored Test Help' });
                  }}
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl shadow transition whitespace-nowrap"
                >
                  Book Exam Assistance Now →
                </button>
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* PAGE 4: ONLINE CLASS & FULL COURSE HELP                       */}
          {/* ============================================================== */}
          {activeTab === 'onlineclass' && (
            <div className="space-y-6">
              
              <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-orange-950 p-6 rounded-3xl border border-amber-500/30 space-y-3">
                <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Full Semester 8–16 Week Course Management</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                  Full Online Class & Semester Portal Takeover (Grade A Guaranteed)
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  Too busy working full-time or balancing family? Hand over your Canvas, Blackboard, StraighterLine, WGU, or SNHU portal. Our faculty manages your entire syllabus from Week 1 to Week 16 with guaranteed A grades.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
                  <span className="flex items-center text-amber-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Weekly Discussion Posts & Peer Replies
                  </span>
                  <span className="flex items-center text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    All Assignments, Labs, Midterms & Finals
                  </span>
                  <span className="flex items-center text-blue-400">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Weekly Gradebook Email Updates
                  </span>
                </div>
              </div>

              {/* What We Manage in Your Portal */}
              <div className="space-y-3">
                <h3 className="text-base font-bold font-['Outfit'] text-white flex items-center space-x-2">
                  <Laptop className="w-4 h-4 text-amber-400" />
                  <span>What Our Faculty Manages Every Single Week</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Discussion Boards</h4>
                    <p className="text-slate-400 text-[11px]">Primary response posts + 2–3 required peer replies with academic citations.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Weekly Module Assignments</h4>
                    <p className="text-slate-400 text-[11px]">Case studies, essays, worksheets, SPSS labs, and code submissions.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Quizzes & Proctored Tests</h4>
                    <p className="text-slate-400 text-[11px]">Timed weekly assessments, chapter tests, midterms, and final proctored exams.</p>
                  </div>
                  <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-1">
                    <h4 className="font-bold text-white">Group Projects & Portfolios</h4>
                    <p className="text-slate-400 text-[11px]">Collaborative assignments, PowerPoint slide decks, and capstone submissions.</p>
                  </div>
                </div>
              </div>

              {/* Supported Online Universities */}
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-3xl space-y-3">
                <h3 className="text-base font-bold font-['Outfit'] text-white">
                  Top Online Universities We Specialize In
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  WGU (Western Governors University), SNHU (Southern New Hampshire), GCU (Grand Canyon University), Walden University, Capella University, StraighterLine, Sophia Learning, Excelsior, Purdue Global, University of Phoenix, Liberty University, Athabasca, and all community colleges nationwide.
                </p>
              </div>

              {/* Action Banner */}
              <div className="p-4 bg-amber-600/10 border border-amber-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">Ready for stress-free straight A's this semester?</h4>
                  <p className="text-xs text-slate-300">Flexible installment payments available. 20% off with <strong>FIRST20</strong>.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOrderModal({ serviceType: 'Online Class & Full Course Completion' });
                  }}
                  className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl shadow transition whitespace-nowrap"
                >
                  Enroll Your Course Today →
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-3 text-xs text-slate-400">
            <span className="flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-400" />
              100% Confidential & Anonymous
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center">
              <Star className="w-3.5 h-3.5 mr-1 text-amber-400" />
              Grade A (90%+) or Full Refund
            </span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOpenLiveChat();
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition w-full sm:w-auto"
            >
              Ask Advisor on Live Chat
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow transition w-full sm:w-auto"
            >
              Close Service Viewer
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
