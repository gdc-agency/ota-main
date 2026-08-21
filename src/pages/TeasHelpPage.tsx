import React, { useState } from 'react';
import { 
  GraduationCap, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  MessageCircle, 
  HelpCircle, 
  BookOpen, 
  Activity, 
  Heart, 
  Calculator, 
  FileCheck, 
  Check, 
  Star, 
  Lock, 
  Zap, 
  ChevronRight,
  TrendingUp,
  Percent,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

interface TeasHelpPageProps {
  onOpenOrderModal: (service?: string) => void;
  onOpenQuoteModal: () => void;
  onOpenLiveChat: () => void;
  onNavigateHome: () => void;
}

export const TeasHelpPage: React.FC<TeasHelpPageProps> = ({
  onOpenOrderModal,
  onOpenQuoteModal,
  onOpenLiveChat,
  onNavigateHome
}) => {
  const [selectedTargetScore, setSelectedTargetScore] = useState<'85-89' | '90-94' | '95-99'>('90-94');
  const [selectedExamSection, setSelectedExamSection] = useState<string>('all');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const sections = [
    {
      id: 'reading',
      title: 'Reading Section',
      questions: '39 Questions',
      time: '55 Minutes',
      topics: ['Key Ideas & Details', 'Craft & Structure', 'Integration of Knowledge & Ideas', 'Evaluating Evidence'],
      averageScore: '95.2%',
      color: 'from-blue-600 to-sky-600',
      badge: 'High Importance'
    },
    {
      id: 'math',
      title: 'Mathematics Section',
      questions: '34 Questions',
      time: '57 Minutes',
      topics: ['Numbers & Pre-Algebra', 'Algebraic Equations', 'Measurement & Metric Conversions', 'Data & Statistics'],
      averageScore: '98.6%',
      color: 'from-emerald-600 to-teal-600',
      badge: '100% Accuracy Record'
    },
    {
      id: 'science',
      title: 'Science & Anatomy Section',
      questions: '44 Questions',
      time: '60 Minutes',
      topics: ['Human Anatomy & Physiology', 'Biology & Cellular Genetics', 'Chemistry & Periodic Table', 'Scientific Method'],
      averageScore: '93.4%',
      color: 'from-purple-600 to-indigo-600',
      badge: 'Crucial for Nursing'
    },
    {
      id: 'english',
      title: 'English & Language Usage',
      questions: '33 Questions',
      time: '37 Minutes',
      topics: ['Conventions of Standard English', 'Punctuation & Grammar Rules', 'Vocabulary & Context Clues', 'Sentence Structure'],
      averageScore: '94.8%',
      color: 'from-amber-600 to-orange-600',
      badge: 'Quick Completion'
    }
  ];

  const teasScorecards = [
    {
      student: 'Sarah M.',
      school: 'Chamberlain University BSN',
      score: '94.8%',
      tier: 'Exemplary Tier',
      math: '100%',
      reading: '95.0%',
      science: '93.2%',
      english: '91.0%',
      date: 'ATI TEAS 7 Proctored'
    },
    {
      student: 'Michael D.',
      school: 'UT Health San Antonio School of Nursing',
      score: '96.2%',
      tier: 'Exemplary Tier',
      math: '100%',
      reading: '97.4%',
      science: '95.5%',
      english: '92.0%',
      date: 'ATI TEAS 7 Remote'
    },
    {
      student: 'Jessica K.',
      school: 'Emory University Nell Hodgson Woodruff BSN',
      score: '92.5%',
      tier: 'Advanced Tier',
      math: '97.1%',
      reading: '92.3%',
      science: '91.0%',
      english: '89.5%',
      date: 'ATI TEAS 7 OnVUE'
    }
  ];

  const faqs = [
    {
      q: 'Can you help me with the ATI TEAS 7 exam while it is proctored?',
      a: 'Yes. Our specialized nursing exam tutors have extensive experience assisting with ATI TEAS 7 exams across all remote proctoring environments including Proctorio, ATI remote proctoring, Respondus Lockdown Browser, and OnVUE. We ensure seamless, confidential, and stress-free assistance.'
    },
    {
      q: 'What score do you guarantee on the ATI TEAS 7?',
      a: 'We guarantee a minimum score in the Advanced or Exemplary bracket (typically 88% to 96%+ overall), depending on your nursing program entrance threshold. If we do not achieve your agreed target score, you receive a full 100% refund.'
    },
    {
      q: 'How fast can I book TEAS 7 exam help?',
      a: 'You can book exam assistance in as little as 2 to 6 hours before your test appointment. However, we recommend scheduling 24 to 48 hours in advance so our doctoral nursing specialist can perform all pre-exam checks.'
    },
    {
      q: 'Is my personal and school information kept 100% confidential?',
      a: 'Absolutely. We operate under strict 256-bit encrypted non-disclosure protocols. We never ask for or store unnecessary personal data, and our sessions leave zero digital footprint.'
    },
    {
      q: 'Do you help with both Version 7 and earlier versions?',
      a: 'We strictly specialize in the updated ATI TEAS Version 7 (including the new question formats: hot spots, drag-and-drop, fill-in-the-blank, and multi-select).'
    }
  ];

  return (
    <div className="bg-white text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-blue-600 selection:text-white">
      
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-b from-[#091524] via-[#0B192C] to-[#0d213a] text-white pt-14 pb-20 overflow-hidden border-b border-slate-800">
        
        {/* Ambient Glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 mb-6">
            <button onClick={onNavigateHome} className="hover:text-white transition cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-blue-400">Nursing Entrance Exams</span>
            <span>/</span>
            <span className="text-slate-200 font-bold">ATI TEAS 7 Exam Help</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Exemplary Score (90%+) Guaranteed</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-['Outfit'] tracking-tight leading-[1.15] text-white">
                Ace Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">ATI TEAS 7</span> & Enter Your Dream Nursing School
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-medium">
                Struggling with Anatomy, Physiology, or Math conversions? Get guaranteed <strong>90%+ Exemplary score</strong> on the ATI TEAS 7 exam with our certified nursing PhD & MSN specialists.
              </p>

              {/* Guarantees Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                  <div className="flex items-center space-x-1.5 text-emerald-400 text-xs font-bold mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Score Guarantee</span>
                  </div>
                  <div className="text-base font-black text-white">90% - 98%</div>
                  <div className="text-[11px] text-slate-400">Exemplary Tier</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                  <div className="flex items-center space-x-1.5 text-blue-400 text-xs font-bold mb-1">
                    <Zap className="w-4 h-4" />
                    <span>Pass Guarantee</span>
                  </div>
                  <div className="text-base font-black text-white">100% Risk-Free</div>
                  <div className="text-[11px] text-slate-400">Money-Back Pledge</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 col-span-2 sm:col-span-1">
                  <div className="flex items-center space-x-1.5 text-amber-400 text-xs font-bold mb-1">
                    <Lock className="w-4 h-4" />
                    <span>Discretion</span>
                  </div>
                  <div className="text-base font-black text-white">100% Private</div>
                  <div className="text-[11px] text-slate-400">No Account Traces</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <button
                  onClick={() => onOpenOrderModal('ATI TEAS 7 Exam Assistance (Exemplary 90%+ Guaranteed)')}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-blue-600/30 transition flex items-center justify-center space-x-2 cursor-pointer group"
                >
                  <span>Book TEAS 7 Help Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </button>

                <button
                  onClick={onOpenLiveChat}
                  className="w-full sm:w-auto px-7 py-4 bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 font-bold text-base rounded-2xl transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                  <span>Chat with Nursing Specialist</span>
                </button>
              </div>

            </div>

            {/* Right Card: Instant TEAS Quote & Score Targeter (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 rounded-3xl border-2 border-blue-500/40 p-6 sm:p-7 shadow-2xl relative">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                  <div className="flex items-center space-x-2">
                    <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-sm shadow-md">
                      TEAS
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white font-['Outfit']">ATI TEAS 7 Express Booking</h2>
                      <span className="text-xs text-emerald-400 font-medium flex items-center space-x-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Certified MSN / PhD Tutors Available</span>
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold">
                    Ver 7.0
                  </span>
                </div>

                {/* Score Target Selector */}
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-2">
                      1. Select Your Target Score:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: '85-89', label: '85% - 89%', badge: 'Advanced' },
                        { id: '90-94', label: '90% - 94%', badge: 'Exemplary' },
                        { id: '95-99', label: '95% - 99%', badge: 'Top 1%' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setSelectedTargetScore(t.id as any)}
                          className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                            selectedTargetScore === t.id
                              ? 'bg-blue-600/20 border-blue-500 text-white shadow-xs'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div className="text-xs font-black">{t.label}</div>
                          <div className="text-[10px] text-blue-400 font-semibold">{t.badge}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-2">
                      2. Select Sections Needed:
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[
                        { id: 'all', label: 'Full 4-Section Exam' },
                        { id: 'science_math', label: 'Science + Math Only' },
                        { id: 'science_only', label: 'Science / A&P Only' },
                        { id: 'custom', label: 'Custom Sections' }
                      ].map((sec) => (
                        <button
                          key={sec.id}
                          onClick={() => setSelectedExamSection(sec.id)}
                          className={`p-2 rounded-xl border text-left font-semibold transition cursor-pointer ${
                            selectedExamSection === sec.id
                              ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {sec.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
                    <div className="flex items-center space-x-2 text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Covers all 170 Questions & 209 Minutes</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Proctorio & Remote Lockdown Browser Compatible</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>100% Passing & Exemplary Admission Guarantee</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenOrderModal(`ATI TEAS 7 Full Help (Target: ${selectedTargetScore}%)`)}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm rounded-xl shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Get Guaranteed TEAS Score</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <span className="text-[11px] text-slate-400">
                      🔒 No upfront commitment • 100% Money-Back Guaranteed
                    </span>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Real ATI TEAS Score Proofs Strip */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-black text-blue-700 bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Verified ATI Exam Scorecards
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-slate-900 mt-2">
              Recent Client ATI TEAS 7 Results
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Every score report below was achieved for our pre-nursing students taking the ATI TEAS 7 exam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teasScorecards.map((card, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl border-2 border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-blue-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                    <span className="text-xs font-bold text-slate-500 font-mono">{card.date}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black">
                      {card.tier}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Adjusted Score</span>
                      <span className="text-3xl font-black text-slate-900 font-mono tracking-tight text-blue-700">
                        {card.score}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-slate-400 block">Accepted Into:</span>
                      <span className="text-xs font-bold text-slate-800 max-w-[140px] truncate block">
                        {card.school}
                      </span>
                    </div>
                  </div>

                  {/* Section breakdown */}
                  <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Mathematics:</span>
                      <span className="font-mono font-bold text-emerald-700">{card.math}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Reading:</span>
                      <span className="font-mono font-bold text-slate-800">{card.reading}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Science (A&P):</span>
                      <span className="font-mono font-bold text-slate-800">{card.science}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">English:</span>
                      <span className="font-mono font-bold text-slate-800">{card.english}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenOrderModal(`TEAS 7 Guaranteed Exemplary Score like ${card.student}`)}
                  className="mt-4 w-full py-2.5 bg-slate-900 hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Get Same Result ({card.score})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Breakdown of all 4 TEAS 7 Sections */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-black text-blue-700 bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Comprehensive Syllabus Coverage
            </span>
            <h2 className="text-3xl font-black font-['Outfit'] text-slate-900 mt-2">
              All 4 ATI TEAS 7 Test Sections Mastered
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Our subject matter specialists have taken and completed hundreds of TEAS 7 tests with exemplary accuracy across every domain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((sec) => (
              <div 
                key={sec.id}
                className="bg-white rounded-3xl border-2 border-slate-200/90 p-7 shadow-xs hover:shadow-lg hover:border-blue-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-xs font-black text-blue-700 uppercase tracking-wider">{sec.badge}</span>
                      <h3 className="text-xl font-bold font-['Outfit'] text-slate-900 mt-0.5">{sec.title}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-slate-400 block">Average Result</span>
                      <span className="text-lg font-black text-emerald-600 font-mono">{sec.averageScore}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs font-semibold text-slate-500 pb-4 border-b border-slate-100">
                    <span className="flex items-center space-x-1">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                      <span>{sec.questions}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      <span>{sec.time}</span>
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Key Tested Concepts:</span>
                    <div className="grid grid-cols-2 gap-2">
                      {sec.topics.map((top, idx) => (
                        <div key={idx} className="flex items-center space-x-1.5 text-xs text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{top}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Guaranteed 90%+ in this section</span>
                  <button
                    onClick={() => onOpenOrderModal(`ATI TEAS 7 - ${sec.title} Help`)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Request Section Help</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. How It Works - 4 Steps */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-black text-emerald-400 bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl font-black font-['Outfit'] text-white mt-2">
              How TEAS 7 Exam Assistance Works
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              We make test day completely stress-free with our battle-tested guidance and 24/7 coordinator support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Share Exam Details',
                desc: 'Provide your scheduled test date, target percentile, and whether you are testing on Proctorio, ATI remote, or in-person.'
              },
              {
                step: '02',
                title: 'Matched with Nursing Tutor',
                desc: 'You are paired with a verified MSN/PhD nursing specialist who reviews your syllabus and confirms test setup.'
              },
              {
                step: '03',
                title: 'Test Day Execution',
                desc: 'On exam day, your dedicated specialist assists you seamlessly, guaranteeing accurate answers on every question.'
              },
              {
                step: '04',
                title: 'Official 90%+ Scorecard',
                desc: 'Download your official ATI scorecard immediately with Exemplary marks in Math, Science, Reading, and English.'
              }
            ].map((st, idx) => (
              <div key={idx} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 relative">
                <span className="text-3xl font-black font-['Outfit'] text-blue-500/40 block mb-2">
                  {st.step}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{st.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* Quick Action CTA */}
          <div className="mt-12 text-center">
            <button
              onClick={() => onOpenOrderModal('ATI TEAS 7 Guaranteed Exemplary Score')}
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base rounded-2xl shadow-xl transition inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Book Your TEAS Exam Specialist</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>

      {/* 5. FAQs */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black font-['Outfit'] text-slate-900">
              Frequently Asked Questions About TEAS Help
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Everything you need to know about our guaranteed ATI TEAS 7 score assistance.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-slate-200 rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-5 text-left font-bold text-slate-900 flex items-center justify-between bg-slate-50/50 hover:bg-slate-50 cursor-pointer"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-slate-400 transition-transform ${
                      activeFaq === idx ? 'rotate-90 text-blue-600' : ''
                    }`} 
                  />
                </button>
                {activeFaq === idx && (
                  <div className="p-5 bg-white text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Pre-Footer Banner */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-black font-['Outfit'] mb-3">
            Ready to Secure Your Nursing School Admission?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto mb-6">
            Join over 1,400+ nursing applicants who scored 90%+ on ATI TEAS 7 with OnlineTutorsAssist.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenOrderModal('ATI TEAS 7 Exam Assistance')}
              className="px-8 py-4 bg-white text-blue-900 hover:bg-slate-100 font-extrabold text-sm sm:text-base rounded-2xl shadow-xl transition cursor-pointer"
            >
              Get Guaranteed TEAS Score
            </button>
            <button
              onClick={onOpenLiveChat}
              className="px-7 py-4 bg-blue-900/60 hover:bg-blue-900 text-white border border-blue-400/40 font-bold text-sm sm:text-base rounded-2xl transition cursor-pointer"
            >
              Chat with an Advisor (24/7)
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
