import React from 'react';
import { 
  GraduationCap, 
  FileCheck2, 
  Headphones, 
  RotateCcw, 
  Lock, 
  ShieldCheck,
  BadgeDollarSign
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      title: 'US & Canada Experts',
      desc: 'Qualified professionals from top universities.',
      icon: GraduationCap
    },
    {
      title: 'AI & Plagiarism Report',
      desc: '100% original work with detailed reports.',
      icon: FileCheck2
    },
    {
      title: '24/7 Live Support',
      desc: "We're here anytime you need us.",
      icon: Headphones
    },
    {
      title: 'Unlimited Revisions',
      desc: "We work until you're satisfied.",
      icon: RotateCcw
    },
    {
      title: 'Confidential & Secure',
      desc: 'Your privacy is 100% protected.',
      icon: Lock
    },
    {
      title: 'Money Back Guarantee',
      desc: 'Not happy? Get your money back.',
      icon: BadgeDollarSign
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Students Choose OnlineTutorsAssist
          </h2>
        </div>

        {/* 6 Circular Items Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 text-center">
          {reasons.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="flex flex-col items-center group">
                {/* Circular Icon with double ring */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-50/70 border-2 border-blue-200/80 group-hover:border-blue-600 group-hover:bg-blue-600 transition-all duration-200 flex items-center justify-center text-blue-600 group-hover:text-white shadow-sm mb-4">
                  <IconComp className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>

                <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[180px]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
