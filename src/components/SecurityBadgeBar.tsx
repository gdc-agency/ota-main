import React from 'react';
import { ShieldCheck, Lock, CheckCircle2 } from 'lucide-react';

export const SecurityBadgeBar: React.FC = () => {
  return (
    <section className="py-8 bg-slate-50 border-b border-slate-200/80 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Text on left */}
          <div className="flex items-center space-x-2 text-slate-800 font-bold text-sm sm:text-base">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <span>Safe. Secure. Guaranteed.</span>
          </div>

          {/* Security & Payment Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-bold text-slate-600">
            
            {/* DMCA Protected */}
            <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs flex items-center space-x-1.5 text-[11px] text-emerald-700">
              <span className="font-black bg-emerald-600 text-white px-1 rounded text-[9px]">DMCA</span>
              <span>PROTECTED</span>
            </div>

            {/* SSL Secure */}
            <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs flex items-center space-x-1.5 text-[11px] text-slate-800">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>256-BIT SSL</span>
            </div>

            {/* Norton Secured */}
            <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs flex items-center space-x-1 text-[11px] text-amber-700">
              <div className="w-3.5 h-3.5 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 text-[8px] font-bold">✓</div>
              <span className="font-bold">Norton</span>
              <span className="text-[9px] text-slate-400 font-normal">SECURED</span>
            </div>

            {/* Stripe */}
            <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs font-extrabold text-indigo-600 text-xs font-sans">
              stripe
            </div>

            {/* PayPal */}
            <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs font-extrabold text-sky-700 text-xs italic font-serif">
              PayPal
            </div>

            {/* VISA */}
            <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs font-black text-blue-900 text-xs italic">
              VISA
            </div>

            {/* MasterCard */}
            <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs flex items-center space-x-1 text-xs">
              <div className="flex -space-x-1.5">
                <div className="w-3.5 h-3.5 rounded-full bg-red-500 opacity-90" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-400 opacity-90" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">Mastercard</span>
            </div>

            {/* Amex */}
            <div className="px-2.5 py-1.5 rounded-lg bg-[#006fcf] text-white font-bold text-[10px] shadow-2xs">
              AMEX
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
