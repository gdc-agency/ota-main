import React from 'react';
import { ArrowRight, GraduationCap, BookOpen, Sparkles } from 'lucide-react';

interface CtaSectionProps {
  onOpenOrderModal: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="py-12 bg-white font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Deep Blue Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-8 sm:p-12 overflow-hidden shadow-2xl text-white">
          
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Left/Center Visual & Text */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
              
              {/* 3D Stack of Books & Graduation Cap Graphic */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex flex-col items-center justify-center text-white shadow-xl">
                  <GraduationCap className="w-10 h-10 text-amber-300 drop-shadow" />
                  <div className="flex space-x-0.5 mt-1">
                    <div className="w-3 h-1.5 bg-cyan-300 rounded-xs" />
                    <div className="w-3 h-1.5 bg-blue-200 rounded-xs" />
                    <div className="w-3 h-1.5 bg-white rounded-xs" />
                  </div>
                </div>
              </div>

              {/* Headline & Subtitle */}
              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                  Need Help Before Your Deadline?
                </h2>
                <p className="text-sm sm:text-base text-blue-100 font-normal leading-relaxed">
                  Get matched with a US/Canada academic expert today and achieve the grades you deserve.
                </p>
              </div>

            </div>

            {/* Right Action Button */}
            <div className="shrink-0">
              <button
                onClick={onOpenOrderModal}
                className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 font-bold text-sm sm:text-base rounded-2xl shadow-xl transition-all transform hover:scale-105 flex items-center space-x-2 group cursor-pointer"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
