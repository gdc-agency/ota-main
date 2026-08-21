import React from 'react';
import { Star, GraduationCap, Users, ShieldCheck, Headphones, Award } from 'lucide-react';

export const TrustStats: React.FC = () => {
  return (
    <section className="bg-white py-6 border-y border-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6 items-center justify-items-center md:justify-items-stretch">
          
          {/* 1. Trustpilot Rating Box */}
          <div className="col-span-2 sm:col-span-1 flex flex-col items-center md:items-start justify-center p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 w-full">
            <div className="flex items-center space-x-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-4 h-4 bg-[#00b67a] flex items-center justify-center rounded-[2px]">
                  <Star className="w-3 h-3 fill-white text-white" />
                </div>
              ))}
              <span className="text-xs font-bold text-slate-800 ml-1">4.9/5</span>
            </div>
            <div className="flex items-center space-x-1 text-[11px] text-slate-600">
              <span>Based on 1,845 reviews</span>
              <span className="font-bold text-slate-900 flex items-center ml-1">
                <Star className="w-3 h-3 fill-[#00b67a] text-[#00b67a] mr-0.5 inline" />
                Trustpilot
              </span>
            </div>
          </div>

          {/* 2. 10,000+ A+ Grades Delivered */}
          <div className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50 transition w-full">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                10,000+
              </div>
              <div className="text-[11px] text-slate-500 font-medium">
                A+ Grades Delivered
              </div>
            </div>
          </div>

          {/* 3. 3,000+ Happy Students */}
          <div className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50 transition w-full">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                3,000+
              </div>
              <div className="text-[11px] text-slate-500 font-medium">
                Happy Students
              </div>
            </div>
          </div>

          {/* 4. 100% Plagiarism Free */}
          <div className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50 transition w-full">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                100%
              </div>
              <div className="text-[11px] text-slate-500 font-medium">
                Plagiarism Free
              </div>
            </div>
          </div>

          {/* 5. 24/7 Live Support */}
          <div className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50 transition w-full">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                24/7
              </div>
              <div className="text-[11px] text-slate-500 font-medium">
                Live Support
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
