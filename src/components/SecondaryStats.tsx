import React from 'react';
import { FileCheck, Target, Users, Award, Clock } from 'lucide-react';

export const SecondaryStats: React.FC = () => {
  return (
    <section className="py-8 bg-slate-50 border-y border-slate-200/70 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          
          {/* Stat 1 */}
          <div className="flex items-center justify-center space-x-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-blue-100/70 text-blue-600 flex items-center justify-center shrink-0">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                10,000+
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Assignments Completed
              </div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center justify-center space-x-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-blue-100/70 text-blue-600 flex items-center justify-center shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                98%
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Success Rate
              </div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center justify-center space-x-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-blue-100/70 text-blue-600 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                250+
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Subject Experts
              </div>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex items-center justify-center space-x-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-blue-100/70 text-blue-600 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                24/7
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Support Available
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
