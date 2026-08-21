import React from 'react';
import { 
  FileText, 
  UserCheck, 
  PenTool, 
  CheckCircle, 
  Trophy,
  ArrowRight
} from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '1',
      title: 'Submit Your Order',
      desc: 'Fill out the order form with your requirements.',
      icon: FileText
    },
    {
      num: '2',
      title: 'Get Expert Assigned',
      desc: 'We assign the best expert for your subject.',
      icon: UserCheck
    },
    {
      num: '3',
      title: 'Work In Progress',
      desc: 'Expert works and shares updates with you.',
      icon: PenTool
    },
    {
      num: '4',
      title: 'Review & Request Changes',
      desc: 'You review the work and request revisions if needed.',
      icon: CheckCircle
    },
    {
      num: '5',
      title: 'Receive Final Work',
      desc: 'Get the final work on time and ace your grades.',
      icon: Trophy
    }
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-slate-50/60 border-b border-slate-200/80 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            How It Works
          </h2>
        </div>

        {/* 5-Step Connected Timeline */}
        <div className="relative">
          
          {/* Dotted Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-5 left-[10%] right-[10%] border-t-2 border-dashed border-blue-300 -z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((st, idx) => {
              const IconComp = st.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center group">
                  
                  {/* Numbered Pill / Circle */}
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center shadow-md shadow-blue-500/25 mb-4 group-hover:scale-110 transition-transform">
                    {st.num}
                  </div>

                  {/* Step Icon */}
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-700 group-hover:text-blue-600 group-hover:border-blue-300 flex items-center justify-center shadow-xs mb-3 transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>

                  {/* Step Title */}
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1.5 leading-snug">
                    {st.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-xs text-slate-500 leading-relaxed max-w-[200px]">
                    {st.desc}
                  </p>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
