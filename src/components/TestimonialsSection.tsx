import React, { useState } from 'react';
import { 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  GraduationCap,
  User
} from 'lucide-react';
import { REVIEWS_LIST } from '../data/mockData';

export const TestimonialsSection: React.FC = () => {
  const [activePage, setActivePage] = useState(0);

  // Group testimonials in chunks of 3 for carousel/grid
  const pageSize = 3;
  const totalPages = Math.ceil(REVIEWS_LIST.length / pageSize);
  const currentReviews = REVIEWS_LIST.slice(activePage * pageSize, (activePage + 1) * pageSize);

  const defaultAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=160&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=160&auto=format&fit=crop&q=80'
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Student Experiences
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
              What Students Say
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Real feedback from undergraduate and graduate students who achieved their learning goals with our subject specialists.
            </p>
          </div>

          <div className="flex items-center space-x-2 self-start md:self-auto shrink-0">
            <button
              onClick={() => setActivePage((prev) => (prev === 0 ? totalPages - 1 : prev - 1))}
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition cursor-pointer"
              aria-label="Previous Testimonials"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-500 px-2">
              {activePage + 1} / {totalPages}
            </span>
            <button
              onClick={() => setActivePage((prev) => (prev === totalPages - 1 ? 0 : prev + 1))}
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition cursor-pointer"
              aria-label="Next Testimonials"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentReviews.map((rev, idx) => (
            <div 
              key={rev.id}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 mr-0.5 text-emerald-600" />
                    Verified Student
                  </span>
                </div>

                <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-2">
                  {rev.subject} • {rev.serviceType}
                </div>

                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center space-x-3">
                <img 
                  src={defaultAvatars[idx % defaultAvatars.length]} 
                  alt={rev.studentName} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-300 shrink-0" 
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{rev.studentName}</h4>
                  <div className="text-[10px] text-slate-500 flex items-center space-x-1">
                    <GraduationCap className="w-3 h-3 text-slate-400" />
                    <span>{rev.university}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
