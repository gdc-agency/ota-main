import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ArrowRight, 
  Star, 
  Laptop, 
  Eye, 
  Lock, 
  HelpCircle, 
  FileSpreadsheet,
  Zap
} from 'lucide-react';
import { PROCTORED_PLATFORMS } from '../data/mockData';
import { ProctoredPlatform, CurrencyCode } from '../types';

interface ExamsSectionProps {
  selectedCurrency: CurrencyCode;
  onOpenOrderModal: (initialData?: any) => void;
}

export const ExamsSection: React.FC<ExamsSectionProps> = ({
  selectedCurrency,
  onOpenOrderModal
}) => {
  const [selectedPlatform, setSelectedPlatform] = useState<ProctoredPlatform>(PROCTORED_PLATFORMS[0]);

  const handleBookExam = (platformName?: string) => {
    onOpenOrderModal({
      serviceType: 'Online Exams, Quizzes & Proctored Tests',
      examType: platformName || 'Timed Quiz / Proctored Midterm',
      subject: 'Online Exams, Quizzes & Proctored Tests',
      topic: `${platformName ? platformName + ' - ' : ''}Exam / Quiz Preparation Assistance`,
      instructions: `Need urgent academic assistance with upcoming timed exam / quiz. Subject area requires high score guarantee (90%+).`
    });
  };

  return (
    <section id="exams" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Timed Exams, Quizzes & Proctored Tests</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            Stress-Free Exam & Quiz Preparation with High-Score Guarantees
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
            Master your timed chapter quizzes, midterms, and finals with confidence. Complete preparation and strategic coaching for all major proctored software platforms.
          </p>
        </div>

        {/* Proctored Platforms Showcase & Interactive Tab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left: Platform Selector List */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select Proctored Testing Environment:
            </h3>
            {PROCTORED_PLATFORMS.map((plat) => (
              <div
                key={plat.id}
                onClick={() => setSelectedPlatform(plat)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 ${
                  selectedPlatform.id === plat.id
                    ? 'bg-blue-50/70 border-blue-600 shadow-md ring-1 ring-blue-600/30'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-slate-100/70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                      selectedPlatform.id === plat.id ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                    }`}>
                      <Lock className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{plat.name}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{plat.detectionType}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {plat.prepSuccessRate}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Detailed Platform Deep-Dive Card */}
          <div className="lg:col-span-7 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute right-0 bottom-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-1">
                    Environment Analysis & Protocol
                  </span>
                  <h3 className="text-2xl font-black font-['Outfit'] text-white">
                    {selectedPlatform.name}
                  </h3>
                </div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{selectedPlatform.prepSuccessRate} Average Score</span>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-slate-400 block mb-1">
                    Monitoring Type:
                  </span>
                  <p className="text-sm text-slate-200 bg-slate-800/80 p-3 rounded-xl border border-slate-700/80">
                    {selectedPlatform.detectionType}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-400 block mb-1">
                    Coaching & Preparation Strategy:
                  </span>
                  <p className="text-sm text-slate-200 bg-slate-800/80 p-3 rounded-xl border border-slate-700/80">
                    {selectedPlatform.coachingScope}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-400 block mb-2">
                    Key Preparation Deliverables:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedPlatform.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300 bg-slate-800/40 p-2.5 rounded-lg border border-slate-700/50">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA Inside Dark Card */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-400 text-center sm:text-left">
                  <span className="font-bold text-white block">Ready in under 15 minutes</span>
                  <span>Emergency 24/7 express dispatch available</span>
                </div>

                <button
                  onClick={() => handleBookExam(selectedPlatform.name)}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-600/30 transition duration-150"
                >
                  <Zap className="w-4 h-4 text-amber-300" />
                  <span>Book {selectedPlatform.name.split(' ')[0]} Prep</span>
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Timed Quizzes & Tests</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Rapid response solutions for 30-minute to 2-hour timed assessments across Canvas, Blackboard, Moodle, and MyMathLab with precision accuracy.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900">High-Yield Study Kits</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Receive concise 2-page formula cheat sheets, past examination question walkthroughs, and key concept summaries tailored to your professor’s rubric.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900">90%+ Score Guarantee</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We stand behind our academic mentors with an ironclad grade guarantee: achieve a high passing mark or receive a 100% full refund with zero questions asked.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
