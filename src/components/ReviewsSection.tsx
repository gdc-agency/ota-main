import React, { useState, useEffect } from 'react';
import { 
  Star, 
  CheckCircle2, 
  GraduationCap, 
  MessageSquarePlus, 
  ThumbsUp,
  Award,
  Filter,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  ShieldCheck,
  MessageCircle,
  Quote,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { ReviewItem } from '../types';
import { REVIEWS_LIST } from '../data/mockData';

interface ReviewsSectionProps {
  onOpenLiveChat?: () => void;
  onOpenOrderModal?: (initialData?: any) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  onOpenLiveChat,
  onOpenOrderModal
}) => {
  const [filterSubject, setFilterSubject] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);

  const subjectFilters = ['All', 'Nursing Practice', 'Computer Science', 'Econometrics & Finance', 'Clinical Psychology', 'Commercial Law'];

  const filteredReviews = filterSubject === 'All'
    ? REVIEWS_LIST
    : REVIEWS_LIST.filter(r => r.subject.includes(filterSubject) || r.serviceType.includes(filterSubject));

  useEffect(() => {
    setCurrentIndex(0);
  }, [filterSubject]);

  // Autoplay carousel timer
  useEffect(() => {
    if (!isAutoPlaying || isHovered || filteredReviews.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered, filteredReviews.length]);

  return (
    <section id="reviews" className="py-20 bg-slate-50 border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Verified Student Testimonials & Outcomes</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            12,400+ Students Trust Our Academic Tutors
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Read authentic reviews from undergraduate, Master’s, nursing, and engineering students across USA and Canada universities.
          </p>
        </div>

        {/* ScholarlyHelp-Style Multi-Platform Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          
          {/* Trustpilot Box */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center space-x-3.5 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-base shrink-0 border border-emerald-100">
              ★
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-black font-['Outfit'] text-slate-900">Trustpilot</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-bold">4.8/5</span>
              </div>
              <div className="flex text-emerald-500 text-xs mt-0.5">
                {'★★★★★'}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">980+ Verified Ratings</span>
            </div>
          </div>

          {/* Sitejabber Box */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center space-x-3.5 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-sm shrink-0 border border-orange-100">
              SJ
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-black font-['Outfit'] text-slate-900">Sitejabber</span>
                <span className="text-[10px] bg-orange-100 text-orange-800 px-1.5 py-0.2 rounded font-bold">4.9/5</span>
              </div>
              <div className="flex text-amber-400 text-xs mt-0.5">
                {'★★★★★'}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">Excellent Academic Score</span>
            </div>
          </div>

          {/* Google Reviews Box */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center space-x-3.5 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0 border border-blue-100">
              G
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-black font-['Outfit'] text-slate-900">Google Reviews</span>
                <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.2 rounded font-bold">4.9/5</span>
              </div>
              <div className="flex text-amber-400 text-xs mt-0.5">
                {'★★★★★'}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">Verified Student Accounts</span>
            </div>
          </div>

          {/* Grade A Pass Guarantee Box */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center space-x-3.5 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold shrink-0 border border-purple-100">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-black font-['Outfit'] text-slate-900">Grade Guarantee</span>
                <span className="text-[10px] bg-purple-100 text-purple-800 px-1.5 py-0.2 rounded font-bold">A or B</span>
              </div>
              <span className="text-xs font-extrabold text-emerald-600 block mt-0.5">100% Refund Policy</span>
              <span className="text-[10px] text-slate-400 font-medium">Zero-Risk Protection</span>
            </div>
          </div>

        </div>

        {/* Carousel Filter & Navigation Bar */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 overflow-x-auto">
            {subjectFilters.map((subj) => (
              <button
                key={subj}
                onClick={() => setFilterSubject(subj)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  filterSubject === subj
                    ? 'bg-slate-900 text-white shadow-sm scale-105'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="inline-flex items-center space-x-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition"
              title={isAutoPlaying ? 'Pause review slider' : 'Play review slider'}
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="w-3 h-3 text-amber-600" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-emerald-600" />
                  <span>Auto-Play</span>
                </>
              )}
            </button>

            <button
              onClick={() => setCurrentIndex((prev) => (prev === 0 ? Math.max(0, filteredReviews.length - 1) : prev - 1))}
              className="p-2 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 rounded-xl transition active:scale-95 cursor-pointer shadow-sm"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono font-bold text-slate-700 px-1">
              {filteredReviews.length > 0 ? currentIndex + 1 : 0} / {filteredReviews.length}
            </span>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % filteredReviews.length)}
              className="p-2 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 rounded-xl transition active:scale-95 cursor-pointer shadow-sm"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Carousel Reviews Cards Window */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              if (filteredReviews.length === 0) return null;
              const itemIndex = (currentIndex + offset) % filteredReviews.length;
              const rev = filteredReviews[itemIndex];
              if (!rev) return null;

              return (
                <div
                  key={`${rev.id}-${itemIndex}`}
                  onClick={() => setSelectedReview(rev)}
                  className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-xl hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group relative overflow-hidden"
                >
                  {/* Subtle quote watermark */}
                  <Quote className="w-16 h-16 text-slate-100 absolute -bottom-2 -right-2 pointer-events-none group-hover:text-blue-50 transition" />

                  <div>
                    {/* Header with Name & Rating */}
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-bold font-['Outfit'] text-slate-900 group-hover:text-blue-600 transition">
                            {rev.studentName}
                          </span>
                          {rev.verified && (
                            <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3 mr-0.5 text-emerald-600" />
                              Verified Order
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-blue-700 font-semibold block mt-0.5">
                          {rev.university}
                        </span>
                      </div>

                      <div className="flex text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </div>

                    {/* Grade Badge */}
                    <div className="mb-3 flex items-center space-x-2">
                      <span className="inline-flex items-center text-xs font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-xl">
                        <Award className="w-3.5 h-3.5 text-blue-600 mr-1.5" />
                        {rev.gradeAchieved}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {rev.subject}
                      </span>
                    </div>

                    {/* Comment */}
                    <p className="text-xs text-slate-600 leading-relaxed italic line-clamp-4 relative z-10">
                      "{rev.comment}"
                    </p>

                  </div>

                  {/* Footer info */}
                  <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-medium text-slate-500">{rev.serviceType}</span>
                    <span>{rev.date}</span>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Carousel Slide Indicator Dots */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            {filteredReviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx 
                    ? 'w-8 bg-blue-600 shadow-md shadow-blue-600/30' 
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Review Inspection Modal */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative text-slate-900">
            
            <button
              onClick={() => setSelectedReview(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              ✕
            </button>

            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 inline-flex mb-4">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>VERIFIED ACADEMIC SUBMISSION</span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold font-['Outfit'] text-slate-900">
                  {selectedReview.studentName}
                </h3>
                <span className="text-xs text-blue-600 font-semibold block mt-0.5">
                  {selectedReview.university} • {selectedReview.subject}
                </span>
              </div>

              <div className="flex text-amber-400">
                {[...Array(selectedReview.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Service Completed:</span>
                <span className="text-xs font-bold text-slate-800">{selectedReview.serviceType}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Grade Outcome:</span>
                <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  {selectedReview.gradeAchieved}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed italic bg-blue-50/50 p-4 rounded-2xl border border-blue-100 mb-6">
              "{selectedReview.comment}"
            </p>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setSelectedReview(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 rounded-xl transition cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const rev = selectedReview;
                  setSelectedReview(null);
                  if (onOpenOrderModal) {
                    onOpenOrderModal({
                      subject: rev.subject,
                      serviceType: rev.serviceType
                    });
                  }
                }}
                className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition cursor-pointer"
              >
                Hire Tutor for Same Subject
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

