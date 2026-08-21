import React from 'react';
import { 
  FileEdit, 
  FileCheck2, 
  GraduationCap, 
  Monitor, 
  Check, 
  ArrowRight,
  Sparkles,
  Award,
  ShieldCheck,
  BookOpen,
  PenTool,
  Library
} from 'lucide-react';
import { AppPage } from './Header';

interface ServicesSectionProps {
  onOpenOrderModal: (service?: string) => void;
  onNavigateTab?: (tab: AppPage) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenOrderModal, onNavigateTab }) => {
  const services = [
    {
      id: 'homework-help',
      title: 'Homework Help',
      price: '$12',
      priceUnit: '',
      icon: BookOpen,
      page: 'homework-help' as AppPage,
      features: [
        'Step-by-Step Solutions',
        'Math, CS, Science & Stats',
        '100% Correctness Guaranteed',
        'Express 1-Hour Delivery'
      ]
    },
    {
      id: 'assignment-help',
      title: 'Assignment Help',
      price: '$14',
      priceUnit: '',
      icon: FileEdit,
      page: 'assignment-help' as AppPage,
      features: [
        'Case Studies & Lab Reports',
        'Rubric Alignment & Formatting',
        'Free Turnitin Similarity Report',
        'Unlimited Free Revisions'
      ]
    },
    {
      id: 'essay-help',
      title: 'Essay Help',
      price: '$14',
      priceUnit: '',
      icon: PenTool,
      page: 'essay-help' as AppPage,
      features: [
        '100% Human Written (0% AI)',
        'Peer-Reviewed Scholarly Sources',
        'APA, MLA, Harvard & Chicago',
        'Grade A / Exemplary Thesis'
      ]
    },
    {
      id: 'online-exam-help',
      title: 'Online Exam Help',
      price: '$25',
      priceUnit: '',
      icon: FileCheck2,
      features: [
        'Midterms, Finals & Quizzes',
        'Lockdown Browser & Proctorio',
        'Grade A/B Score Guarantee',
        '24/7 On-Demand Proctor Match'
      ]
    },
    {
      id: 'online-classes-help',
      title: 'Online Classes Help',
      price: '$15',
      priceUnit: ' /hr',
      icon: Monitor,
      features: [
        'Full Course & Weekly Modules',
        'Discussion Boards & Quizzes',
        'Canvas, Blackboard, Brightspace',
        'Weekly Progress Reports'
      ]
    },
    {
      id: 'course-help',
      title: 'Nursing & Health Care',
      price: '$22',
      priceUnit: '',
      icon: GraduationCap,
      features: [
        'TEAS, HESI A2 & NCLEX-RN',
        'Shadow Health & Care Plans',
        'DNP & MSN Specialist Writers',
        'Clinical Case Studies'
      ]
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-20 bg-white border-b border-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left mb-8">
          <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Standard & Specialized Academic Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Our Most Popular Services & Specialized Exam Programs
          </h2>
        </div>

        {/* Specialized Exam Programs Banner Grid (TEAS & GED) */}
        {onNavigateTab && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            
            {/* TEAS Help Banner */}
            <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 p-5 sm:p-6 rounded-2xl border-2 border-emerald-500/40 shadow-lg flex flex-col justify-between text-white group hover:border-emerald-400 transition">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-black uppercase">
                    Nursing Entrance Specialist
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-300">ATI TEAS Version 7.0</span>
                </div>
                <h3 className="text-xl font-bold font-['Outfit'] text-white group-hover:text-emerald-300 transition">
                  ATI TEAS 7 Exam Assistance
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Guaranteed <strong>90%+ Exemplary score</strong> on remote proctored exams (Proctorio, Lockdown Browser). Covers Reading, Math, Science & English.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Passing Guarantee</span>
                </span>
                <button
                  onClick={() => onNavigateTab('teas-help')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer shadow-md"
                >
                  <span>Explore TEAS Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* GED Help Banner */}
            <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950 p-5 sm:p-6 rounded-2xl border-2 border-sky-500/40 shadow-lg flex flex-col justify-between text-white group hover:border-sky-400 transition">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/30 text-[11px] font-black uppercase">
                    High School Equivalency
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-300">Fast 24-48h Completion</span>
                </div>
                <h3 className="text-xl font-bold font-['Outfit'] text-white group-hover:text-sky-300 transition">
                  GED Exam Pass Guarantee
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Earn your official state high school diploma with guaranteed <strong>165+ College Ready scores</strong> across all 4 subjects (Math, RLA, Science & Social Studies).
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-sky-400 flex items-center space-x-1">
                  <Award className="w-4 h-4" />
                  <span>OnVUE Online & Testing Center</span>
                </span>
                <button
                  onClick={() => onNavigateTab('ged-help')}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer shadow-md"
                >
                  <span>Explore GED Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        )}

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => {
            const IconComponent = srv.icon;
            return (
              <div
                key={srv.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon in Light Blue Rounded Box */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    {srv.page && (
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-full">
                        Dedicated Service
                      </span>
                    )}
                  </div>

                  {/* Service Title */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {srv.title}
                  </h3>

                  {/* Price Tag */}
                  <div className="mb-5">
                    <span className="text-xs text-slate-500 font-medium block">Starting from</span>
                    <div className="flex items-baseline">
                      <span className="text-2xl font-black text-slate-900">{srv.price}</span>
                      {srv.priceUnit && (
                        <span className="text-sm font-semibold text-slate-600 ml-1">{srv.priceUnit}</span>
                      )}
                    </div>
                  </div>

                  {/* Checklist */}
                  <ul className="space-y-2.5 mb-6">
                    {srv.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions: View Details or Order Now */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {srv.page && onNavigateTab ? (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onNavigateTab(srv.page!)}
                        className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-200 transition cursor-pointer text-center flex items-center justify-center space-x-1"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => onOpenOrderModal(srv.title)}
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer text-center"
                      >
                        Order Now
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onOpenOrderModal(srv.title)}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-600/20 transition cursor-pointer text-center"
                    >
                      Order Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
