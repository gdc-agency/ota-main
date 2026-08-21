import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';

export const UniversityBanners: React.FC = () => {
  const universities = [
    {
      name: 'HARVARD',
      sub: 'UNIVERSITY',
      color: '#A51C30',
      tag: 'Ivy League',
      badge: 'VERITAS'
    },
    {
      name: 'Stanford',
      sub: 'University',
      color: '#8C1515',
      tag: 'Redwood',
      badge: 'STANFORD'
    },
    {
      name: 'MIT',
      sub: 'Massachusetts Institute of Technology',
      color: '#A31F34',
      tag: 'STEM Leader',
      badge: 'MIT'
    },
    {
      name: 'Yale University',
      sub: '',
      color: '#00356B',
      tag: 'Ivy League',
      badge: 'YALE'
    },
    {
      name: 'UCLA',
      sub: 'University of California, Los Angeles',
      color: '#2774AE',
      tag: 'Public Ivy',
      badge: 'UCLA'
    },
    {
      name: 'UNIVERSITY OF TORONTO',
      sub: '',
      color: '#002A5C',
      tag: 'U15 Canada',
      badge: 'U of T'
    },
    {
      name: 'McGill',
      sub: 'UNIVERSITY',
      color: '#ED1B2F',
      tag: 'U15 Canada',
      badge: 'MCGILL'
    },
    {
      name: 'UBC',
      sub: 'THE UNIVERSITY OF BRITISH COLUMBIA',
      color: '#002145',
      tag: 'U15 Canada',
      badge: 'UBC'
    }
  ];

  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? universities.length - 4 : Math.max(0, prev - 1)));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= universities.length - 4 ? 0 : prev + 1));
  };

  return (
    <section id="universities" className="py-12 bg-white border-b border-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title with Arrow Controls */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 transition cursor-pointer"
            aria-label="Previous Universities"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <h3 className="text-sm sm:text-base font-bold text-slate-800 tracking-wide text-center">
            Trusted by Students from Top Universities in USA & Canada
          </h3>

          <button
            onClick={handleNext}
            className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 transition cursor-pointer"
            aria-label="Next Universities"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Universities Logos Carousel Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6 items-center justify-center">
          {universities.map((uni, idx) => (
            <div 
              key={idx}
              className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-slate-50 transition group cursor-default text-center"
            >
              {/* Crest / Shield Icon */}
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-xs shadow-xs mb-2 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${uni.color}15`, color: uni.color, border: `1.5px solid ${uni.color}30` }}
              >
                {uni.badge}
              </div>

              {/* University Title */}
              <div 
                className="text-xs font-black tracking-tight leading-tight uppercase font-serif"
                style={{ color: uni.color }}
              >
                {uni.name}
              </div>
              {uni.sub && (
                <div className="text-[8px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5 truncate max-w-[110px]">
                  {uni.sub}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
