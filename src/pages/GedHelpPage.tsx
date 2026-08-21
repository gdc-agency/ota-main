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
  Calculator, 
  Check, 
  Star, 
  Lock, 
  Zap, 
  ChevronRight,
  TrendingUp,
  Percent,
  CheckCircle,
  FileText,
  FileCheck2,
  BadgeCheck
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

interface GedHelpPageProps {
  onOpenOrderModal: (service?: string) => void;
  onOpenQuoteModal: () => void;
  onOpenLiveChat: () => void;
  onNavigateHome: () => void;
}

export const GedHelpPage: React.FC<GedHelpPageProps> = ({
  onOpenOrderModal,
  onOpenQuoteModal,
  onOpenLiveChat,
  onNavigateHome
}) => {
  const [selectedSubjectsCount, setSelectedSubjectsCount] = useState<number>(4);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const gedSubjects = [
    {
      id: 'math',
      title: 'Mathematical Reasoning',
      time: '115 Minutes',
      questions: '46 Questions',
      topics: ['Quantitative Problem Solving', 'Linear Equations & Quadratics', 'Geometry & Formulas', 'Functions & Graphing'],
      passingAverage: '168 / 200 (College Ready)',
      badge: 'Most Requested'
    },
    {
      id: 'rla',
      title: 'Reasoning Through Language Arts (RLA)',
      time: '150 Minutes',
      questions: 'Section 1, 2 + Extended Response Essay',
      topics: ['Reading Comprehension', 'Grammar & Mechanics', 'Argumentative Essay Writing', 'Textual Evidence'],
      passingAverage: '172 / 200 (Honors Score)',
      badge: 'Essay Included'
    },
    {
      id: 'science',
      title: 'Science',
      time: '90 Minutes',
      questions: '35 Questions',
      topics: ['Life Science & Biology', 'Physical Science & Energy', 'Earth & Space Systems', 'Scientific Experiments'],
      passingAverage: '170 / 200 (College Ready)',
      badge: 'High Accuracy'
    },
    {
      id: 'social',
      title: 'Social Studies',
      time: '70 Minutes',
      questions: '30 Questions',
      topics: ['U.S. Civics & Government', 'American History & Documents', 'Basic Economics', 'World Geography & Maps'],
      passingAverage: '174 / 200 (Honors Score)',
      badge: 'Fast Completion'
    }
  ];

  const gedScorecards = [
    {
      student: 'Marcus T.',
      state: 'Texas (TX GED Credential)',
      status: 'Passed All 4 Subjects (174 Avg)',
      math: '171 (College Ready)',
      rla: '176 (Honors + Credit)',
      science: '172 (College Ready)',
      social: '177 (Honors + Credit)',
      delivery: 'Completed in 48 Hours'
    },
    {
      student: 'Ashley R.',
      state: 'Florida (FL High School Diploma)',
      status: 'Passed All 4 Subjects (169 Avg)',
      math: '167 (College Ready)',
      rla: '170 (College Ready)',
      science: '168 (College Ready)',
      social: '171 (College Ready)',
      delivery: 'Completed in 24 Hours'
    },
    {
      student: 'Devon W.',
      state: 'California (CA HSE Credential)',
      status: 'Passed All 4 Subjects (172 Avg)',
      math: '174 (Honors + Credit)',
      rla: '169 (College Ready)',
      science: '171 (College Ready)',
      social: '175 (Honors + Credit)',
      delivery: 'Completed in 3 Days'
    }
  ];

  const faqs = [
    {
      q: 'Can you help me take the GED test online at home via OnVUE?',
      a: 'Yes! Pearson VUE offers the official OnVUE online proctored GED test. Our subject specialists provide safe, confidential, and seamless test-day assistance so you pass with top scores without stress.'
    },
    {
      q: 'What score is guaranteed on each GED subject?',
      a: 'The official minimum passing score is 145/200. We guarantee a score of 165+ to 175+ on every subject ("GED College Ready" and "GED College Ready + Credit" honors tiers). If you do not pass, you receive a 100% full refund.'
    },
    {
      q: 'How quickly can I earn my complete GED Diploma?',
      a: 'You can complete all 4 subjects in as fast as 24 to 72 hours, depending on your appointment availability on GED.com. Individual subjects can be completed in a single 1-2 hour session.'
    },
    {
      q: 'Do you help with GED Ready official practice tests?',
      a: 'Yes. To take the online proctored GED exam, GED.com requires a "Green" score on the official GED Ready practice test. We help you pass all 4 GED Ready tests with Green status in minutes.'
    },
    {
      q: 'Will my official high school diploma and transcripts be valid?',
      a: 'Yes. Everything is administered directly through the official GED.com state testing system. Your diploma and transcripts are issued by your state department of education and are 100% accredited for colleges, trade schools, military enlistment, and employment.'
    }
  ];

  return (
    <div className="bg-white text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-blue-600 selection:text-white">
      
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-b from-[#091524] via-[#0B192C] to-[#0d213a] text-white pt-14 pb-20 overflow-hidden border-b border-slate-800">
        
        {/* Ambient Glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 mb-6">
            <button onClick={onNavigateHome} className="hover:text-white transition cursor-pointer">Home</button>
            <span>/</span>
            <span className="text-emerald-400">High School Equivalency</span>
            <span>/</span>
            <span className="text-slate-200 font-bold">GED Exam Help & Pass Guarantee</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-black uppercase tracking-wider">
                <BadgeCheck className="w-3.5 h-3.5" />
                <span>165+ College Ready Passing Guarantee</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-['Outfit'] tracking-tight leading-[1.15] text-white">
                Pass Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">GED Exam</span> in 24-48 Hours Guaranteed
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-medium">
                Get your official state-issued High School Diploma fast. Our certified GED master instructors assist with all 4 subjects (Math, Language Arts, Science & Social Studies) with guaranteed <strong>165-175+ passing scores</strong>.
              </p>

              {/* Guarantees Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                  <div className="flex items-center space-x-1.5 text-emerald-400 text-xs font-bold mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Passing Score</span>
                  </div>
                  <div className="text-base font-black text-white">165+ / 200</div>
                  <div className="text-[11px] text-slate-400">College Ready Tier</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                  <div className="flex items-center space-x-1.5 text-blue-400 text-xs font-bold mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Turnaround</span>
                  </div>
                  <div className="text-base font-black text-white">24 - 48 Hours</div>
                  <div className="text-[11px] text-slate-400">Fast Credentialing</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 col-span-2 sm:col-span-1">
                  <div className="flex items-center space-x-1.5 text-amber-400 text-xs font-bold mb-1">
                    <Lock className="w-4 h-4" />
                    <span>Safety</span>
                  </div>
                  <div className="text-base font-black text-white">100% Risk-Free</div>
                  <div className="text-[11px] text-slate-400">Money-Back Pledge</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <button
                  onClick={() => onOpenOrderModal('GED Full 4-Subject Passing Assistance (165+ College Ready Guaranteed)')}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-emerald-600/30 transition flex items-center justify-center space-x-2 cursor-pointer group"
                >
                  <span>Pass My GED Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </button>

                <button
                  onClick={onOpenLiveChat}
                  className="w-full sm:w-auto px-7 py-4 bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 font-bold text-base rounded-2xl transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                  <span>Chat with GED Advisor</span>
                </button>
              </div>

            </div>

            {/* Right Card: Instant GED Subject Selector (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 rounded-3xl border-2 border-emerald-500/40 p-6 sm:p-7 shadow-2xl relative">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                  <div className="flex items-center space-x-2">
                    <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-black text-sm shadow-md">
                      GED
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white font-['Outfit']">GED Pass Package Calculator</h2>
                      <span className="text-xs text-emerald-400 font-medium flex items-center space-x-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Instant OnVUE & In-Person Booking</span>
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold">
                    Official GED.com
                  </span>
                </div>

                {/* Subject Count Selector */}
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-2">
                      1. How many GED subjects do you need to pass?
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {[1, 2, 3, 4].map((cnt) => (
                        <button
                          key={cnt}
                          onClick={() => setSelectedSubjectsCount(cnt)}
                          className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                            selectedSubjectsCount === cnt
                              ? 'bg-emerald-600/20 border-emerald-500 text-white shadow-xs'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div className="text-sm font-black">{cnt} {cnt === 1 ? 'Subject' : 'Subjects'}</div>
                          <div className="text-[10px] text-emerald-400 font-semibold">
                            {cnt === 4 ? 'Full Diploma' : 'Single Test'}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
                    <div className="flex items-center space-x-2 text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Includes GED Ready "Green" Practice Test Pass</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Guaranteed 165+ College Ready / Credit Score</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Official State High School Transcript & Diploma</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenOrderModal(`GED Assistance: ${selectedSubjectsCount} Subject(s) (165+ Guaranteed)`)}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm rounded-xl shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Get Guaranteed GED Diploma</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <span className="text-[11px] text-slate-400">
                      🔒 100% Pass or 100% Full Refund Guarantee
                    </span>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Real GED Passing Proofs Strip */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Verified GED.com Transcripts
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-slate-900 mt-2">
              Recent Client GED Score Reports & Credentials
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Official scores achieved for our students across Pearson VUE OnVUE online testing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gedScorecards.map((card, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl border-2 border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                    <span className="text-xs font-bold text-slate-500 font-mono">{card.delivery}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black">
                      PASSED (165+)
                    </span>
                  </div>

                  <div className="mb-4">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Candidate & Credential</span>
                    <span className="text-lg font-black text-slate-900 font-['Outfit'] block">
                      {card.student} • {card.state}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 block mt-0.5">
                      {card.status}
                    </span>
                  </div>

                  {/* Section breakdown */}
                  <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Mathematical Reasoning:</span>
                      <span className="font-mono font-bold text-emerald-700">{card.math}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Language Arts (RLA):</span>
                      <span className="font-mono font-bold text-slate-800">{card.rla}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Science:</span>
                      <span className="font-mono font-bold text-slate-800">{card.science}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Social Studies:</span>
                      <span className="font-mono font-bold text-slate-800">{card.social}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenOrderModal(`GED Full Passing Assistance like ${card.student}`)}
                  className="mt-4 w-full py-2.5 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Pass My GED in 24-48 Hours</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Breakdown of all 4 GED Subject Modules */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Complete GED Curriculum
            </span>
            <h2 className="text-3xl font-black font-['Outfit'] text-slate-900 mt-2">
              All 4 GED Subjects Handled By Specialists
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Whether you need help with just the challenging Math section or all 4 subjects together, we guarantee top scores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gedSubjects.map((sec) => (
              <div 
                key={sec.id}
                className="bg-white rounded-3xl border-2 border-slate-200/90 p-7 shadow-xs hover:shadow-lg hover:border-emerald-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-xs font-black text-emerald-700 uppercase tracking-wider">{sec.badge}</span>
                      <h3 className="text-xl font-bold font-['Outfit'] text-slate-900 mt-0.5">{sec.title}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-slate-400 block">Average Score</span>
                      <span className="text-lg font-black text-emerald-600 font-mono">{sec.passingAverage}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs font-semibold text-slate-500 pb-4 border-b border-slate-100">
                    <span className="flex items-center space-x-1">
                      <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{sec.questions}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{sec.time}</span>
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Tested Subject Concepts:</span>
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
                  <span className="text-xs text-slate-500 font-medium">165+ College Ready Guaranteed</span>
                  <button
                    onClick={() => onOpenOrderModal(`GED - ${sec.title} Passing Help`)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Request This Subject</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. How GED Assistance Works */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-black text-emerald-400 bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
              Step-by-Step Pathway
            </span>
            <h2 className="text-3xl font-black font-['Outfit'] text-white mt-2">
              How to Earn Your GED Diploma in 3 Steps
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              From scheduling your GED Ready test to downloading your state high school diploma.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Schedule Your Test Appointment',
                desc: 'Select your test dates on GED.com for OnVUE online testing or an authorized local Pearson VUE test center.'
              },
              {
                step: '02',
                title: 'Pass with Master Tutor',
                desc: 'Your dedicated GED instructor assists you on exam day, ensuring every question is solved accurately.'
              },
              {
                step: '03',
                title: 'Download Official Diploma',
                desc: 'Access your official state high school transcript and diploma within 24 hours on GED.com.'
              }
            ].map((st, idx) => (
              <div key={idx} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 relative">
                <span className="text-3xl font-black font-['Outfit'] text-emerald-500/40 block mb-2">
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
              onClick={() => onOpenOrderModal('GED Full 4-Subject Passing Assistance')}
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base rounded-2xl shadow-xl transition inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Get Your High School Diploma Today</span>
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
              Frequently Asked Questions About GED Help
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Everything you need to know about earning your GED High School Equivalency credential.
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
                      activeFaq === idx ? 'rotate-90 text-emerald-600' : ''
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
      <section className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-black font-['Outfit'] mb-3">
            Unlock Better Jobs & College Admissions Today
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base max-w-2xl mx-auto mb-6">
            Get your state-certified High School Diploma with a guaranteed passing score in as little as 24-48 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenOrderModal('GED Exam Passing Assistance')}
              className="px-8 py-4 bg-white text-emerald-900 hover:bg-slate-100 font-extrabold text-sm sm:text-base rounded-2xl shadow-xl transition cursor-pointer"
            >
              Start My GED Pass Guarantee
            </button>
            <button
              onClick={onOpenLiveChat}
              className="px-7 py-4 bg-emerald-950/60 hover:bg-emerald-950 text-white border border-emerald-400/40 font-bold text-sm sm:text-base rounded-2xl transition cursor-pointer"
            >
              Chat with GED Specialist (24/7)
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
