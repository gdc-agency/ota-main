import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, Laptop } from 'lucide-react';

export const PortalsSection: React.FC = () => {
  const platforms = [
    {
      name: 'canvas',
      color: '#E02424',
      badgeBg: 'bg-red-50',
      textColor: 'text-red-700',
      iconStyle: 'circle-red',
      desc: 'SpeedGrader, Discussions, Quizzes'
    },
    {
      name: 'moodle',
      color: '#F97316',
      badgeBg: 'bg-orange-50',
      textColor: 'text-orange-600',
      iconStyle: 'hat-orange',
      desc: 'Workshops, Quizzes, H5P'
    },
    {
      name: 'CENGAGE',
      color: '#0284C7',
      badgeBg: 'bg-sky-50',
      textColor: 'text-sky-700',
      iconStyle: 'cengage-sun',
      desc: 'MindTap & SAM Projects'
    },
    {
      name: 'Blackboard',
      color: '#1E293B',
      badgeBg: 'bg-slate-100',
      textColor: 'text-slate-900',
      iconStyle: 'blackboard-box',
      desc: 'Learn & Ultra Submissions'
    },
    {
      name: 'Pearson',
      color: '#0D9488',
      badgeBg: 'bg-teal-50',
      textColor: 'text-teal-700',
      iconStyle: 'pearson-p',
      desc: 'MyLab & Mastering Courses'
    },
    {
      name: 'Mc Graw Hill',
      color: '#DC2626',
      badgeBg: 'bg-red-600 text-white',
      textColor: 'text-white',
      iconStyle: 'mcgraw-block',
      desc: 'Connect & ALEKS Integration'
    },
    {
      name: 'ALEKS®',
      color: '#2563EB',
      badgeBg: 'bg-blue-50',
      textColor: 'text-blue-700',
      iconStyle: 'aleks-pie',
      desc: 'Math Pie Mastery (100%)'
    },
    {
      name: 'WileyPLUS',
      color: '#0F172A',
      badgeBg: 'bg-slate-50',
      textColor: 'text-slate-800',
      iconStyle: 'wiley-w',
      desc: 'Accounting & Science Labs'
    }
  ];

  const [startIndex, setStartIndex] = useState(0);

  return (
    <section className="py-10 bg-slate-50/70 border-b border-slate-200/80 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Controls */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setStartIndex((prev) => (prev === 0 ? platforms.length - 4 : prev - 1))}
            className="p-1.5 rounded-full border border-slate-300 hover:bg-white text-slate-600 transition cursor-pointer"
            aria-label="Previous Platforms"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <h3 className="text-sm font-bold text-slate-800 tracking-wide text-center">
            We Work On Leading Platforms
          </h3>

          <button
            onClick={() => setStartIndex((prev) => (prev >= platforms.length - 4 ? 0 : prev + 1))}
            className="p-1.5 rounded-full border border-slate-300 hover:bg-white text-slate-600 transition cursor-pointer"
            aria-label="Next Platforms"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Platform Badges Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 items-center">
          {platforms.map((plat, idx) => (
            <div 
              key={idx}
              className="p-3 bg-white rounded-xl border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition flex flex-col items-center justify-center text-center group cursor-default"
            >
              {/* Custom SVG/Styled Badge */}
              <div className="h-7 flex items-center justify-center mb-1">
                {plat.name === 'Mc Graw Hill' ? (
                  <div className="bg-red-600 text-white font-black text-[9px] px-1.5 py-0.5 rounded leading-none flex flex-col items-center">
                    <span>Mc</span>
                    <span>Graw</span>
                  </div>
                ) : plat.name === 'canvas' ? (
                  <div className="flex items-center space-x-1">
                    <div className="w-3.5 h-3.5 rounded-full bg-red-600 flex items-center justify-center text-white text-[8px] font-bold">c</div>
                    <span className="font-extrabold text-xs text-slate-900 font-sans tracking-tight">canvas</span>
                  </div>
                ) : plat.name === 'moodle' ? (
                  <div className="flex items-center space-x-1 text-orange-600 font-extrabold text-xs">
                    <span>moodle</span>
                  </div>
                ) : plat.name === 'CENGAGE' ? (
                  <span className="text-[11px] font-black text-sky-700 tracking-wider">CENGAGE</span>
                ) : plat.name === 'Blackboard' ? (
                  <span className="text-[11px] font-black text-slate-900 font-sans">Blackboard</span>
                ) : plat.name === 'Pearson' ? (
                  <div className="flex items-center space-x-1">
                    <div className="w-3.5 h-3.5 rounded-full bg-teal-600 text-white flex items-center justify-center text-[8px] font-bold">P</div>
                    <span className="text-[11px] font-bold text-teal-800">Pearson</span>
                  </div>
                ) : plat.name === 'ALEKS®' ? (
                  <span className="text-xs font-black text-blue-700 tracking-wider">ALEKS®</span>
                ) : (
                  <span className="text-xs font-bold text-slate-900 italic font-serif">WileyPLUS</span>
                )}
              </div>

              <div className="text-[10px] text-slate-500 font-medium truncate max-w-full">
                {plat.desc}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
