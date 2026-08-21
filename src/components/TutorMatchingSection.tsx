import React, { useState } from 'react';
import { 
  Star, 
  ShieldCheck, 
  GraduationCap, 
  ArrowRight, 
  Filter, 
  Calendar, 
  MessageSquare,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { TUTORS_LIST } from '../data/mockData';
import { TutorProfile } from '../types';

interface TutorMatchingSectionProps {
  onViewTutorProfile: (tutor: TutorProfile) => void;
  onBookTutor: (tutor: TutorProfile) => void;
  onOpenFindTutor: () => void;
}

export const TutorMatchingSection: React.FC<TutorMatchingSectionProps> = ({
  onViewTutorProfile,
  onBookTutor,
  onOpenFindTutor
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Mathematics',
    'Computer Science',
    'Nursing & Healthcare',
    'Business & Economics',
    'Writing & Humanities'
  ];

  const filteredTutors = TUTORS_LIST.filter((t) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Mathematics') return t.specialties.some(s => s.toLowerCase().includes('calculus') || s.toLowerCase().includes('math') || s.toLowerCase().includes('algebra') || s.toLowerCase().includes('statistics'));
    if (activeCategory === 'Computer Science') return t.specialties.some(s => s.toLowerCase().includes('python') || s.toLowerCase().includes('computer') || s.toLowerCase().includes('data') || s.toLowerCase().includes('c++') || s.toLowerCase().includes('software'));
    if (activeCategory === 'Nursing & Healthcare') return t.specialties.some(s => s.toLowerCase().includes('nursing') || s.toLowerCase().includes('pharmacology') || s.toLowerCase().includes('health') || s.toLowerCase().includes('anatomy'));
    if (activeCategory === 'Business & Economics') return t.specialties.some(s => s.toLowerCase().includes('accounting') || s.toLowerCase().includes('finance') || s.toLowerCase().includes('economics') || s.toLowerCase().includes('business') || s.toLowerCase().includes('marketing'));
    if (activeCategory === 'Writing & Humanities') return t.specialties.some(s => s.toLowerCase().includes('writing') || s.toLowerCase().includes('literature') || s.toLowerCase().includes('history') || s.toLowerCase().includes('english') || s.toLowerCase().includes('law'));
    return true;
  });

  return (
    <section id="tutors" className="py-16 sm:py-24 bg-white border-b border-slate-200/80 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Verified Academic Mentors
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
              Meet the Right Tutor for Your Subject
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Connect 1-on-1 with experienced subject specialists for personalized guidance across every academic level.
            </p>
          </div>

          <button
            onClick={onOpenFindTutor}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition flex items-center space-x-1.5 cursor-pointer self-start md:self-auto shrink-0"
          >
            <span>Match With Tutor Wizard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-8 text-xs font-semibold">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl whitespace-nowrap transition cursor-pointer ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tutors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => (
            <div 
              key={tutor.id}
              className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-xl transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Tutor Card Header */}
                <div className="flex items-start space-x-4 mb-4">
                  <div className="relative shrink-0">
                    <img 
                      src={tutor.avatar} 
                      alt={tutor.name} 
                      className="w-16 h-16 rounded-2xl object-cover border border-slate-200 group-hover:border-blue-400 transition-colors"
                    />
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" title="Active & Accepting Students" />
                  </div>

                  <div className="flex-grow space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {tutor.name}
                      </h3>
                      <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <ShieldCheck className="w-3 h-3 mr-0.5 text-emerald-600" />
                        Verified
                      </span>
                    </div>

                    <p className="text-xs text-blue-600 font-medium line-clamp-1">{tutor.title}</p>

                    <div className="flex items-center space-x-2 text-xs text-slate-500 pt-0.5">
                      <span className="flex items-center text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                        {tutor.rating}
                      </span>
                      <span>({tutor.reviewCount})</span>
                      <span>•</span>
                      <span className="font-bold text-slate-900">${tutor.hourlyRateUsd}/hr</span>
                    </div>
                  </div>
                </div>

                {/* Degree & Institution */}
                <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 space-y-1 mb-4 border border-slate-100">
                  <div className="flex items-center space-x-1.5 font-semibold text-slate-900">
                    <GraduationCap className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="truncate">{tutor.degree}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate pl-5">
                    {tutor.institution}
                  </div>
                </div>

                {/* Bio Excerpt */}
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                  {tutor.bio}
                </p>

                {/* Specialties tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {tutor.specialties.slice(0, 3).map((spec, i) => (
                    <span 
                      key={i}
                      className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-semibold rounded-md border border-blue-100"
                    >
                      {spec}
                    </span>
                  ))}
                  {tutor.specialties.length > 3 && (
                    <span className="px-1.5 py-0.5 text-slate-400 text-[10px]">
                      +{tutor.specialties.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => onViewTutorProfile(tutor)}
                  className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition text-center cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  onClick={() => onBookTutor(tutor)}
                  className="flex-1 py-2 px-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition text-center shadow-xs cursor-pointer"
                >
                  Book Session
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
