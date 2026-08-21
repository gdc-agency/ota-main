import React, { useState, useEffect } from 'react';
import { 
  FileCheck2, 
  ShieldCheck, 
  BookOpen, 
  Eye, 
  Download, 
  CheckCircle2, 
  GraduationCap,
  Sparkles,
  X,
  FileText,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';
import { SamplePaper } from '../types';
import { SAMPLE_PAPERS } from '../data/mockData';

interface SamplesProps {
  onOpenOrderModal: (initialData?: any) => void;
}

export const SamplesSection: React.FC<SamplesProps> = ({ onOpenOrderModal }) => {
  const [activeSample, setActiveSample] = useState<SamplePaper | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [activeLevel, setActiveLevel] = useState<string>('All');

  const filteredSamples = activeLevel === 'All'
    ? SAMPLE_PAPERS
    : SAMPLE_PAPERS.filter(s => s.academicLevel.toLowerCase().includes(activeLevel.toLowerCase()) || s.subject.toLowerCase().includes(activeLevel.toLowerCase()));

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeLevel]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || filteredSamples.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredSamples.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered, filteredSamples.length]);

  return (
    <section id="samples" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
            <span>Academic Excellence Showcases & Model Papers</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            Review Our Model Papers & Turnitin Reports
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Inspect our research depth, scholarly formatting, and flawless Turnitin 0% originality certifications before booking.
          </p>
        </div>

        {/* Filter & Carousel Controls Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-2">
            {['All', 'Master', 'Doctoral', 'Undergraduate', 'Nursing', 'Engineering'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setActiveLevel(lvl)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeLevel === lvl
                    ? 'bg-slate-900 text-white shadow-sm scale-105'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {lvl === 'All' ? 'All Samples' : `${lvl} Level`}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2 bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-2xl shrink-0">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="inline-flex items-center space-x-1 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:text-slate-900 bg-white rounded-lg transition shadow-xs"
              title={isAutoPlaying ? 'Pause automatic scrolling' : 'Resume auto scroll'}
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

            <div className="h-4 w-px bg-slate-300"></div>

            <button
              onClick={() => setCurrentIndex((prev) => (prev === 0 ? Math.max(0, filteredSamples.length - 1) : prev - 1))}
              className="p-1.5 bg-white hover:bg-blue-600 hover:text-white text-slate-700 rounded-lg transition active:scale-95 cursor-pointer shadow-xs"
              aria-label="Previous sample"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono font-bold text-slate-700 px-1">
              {filteredSamples.length > 0 ? currentIndex + 1 : 0} / {filteredSamples.length}
            </span>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % filteredSamples.length)}
              className="p-1.5 bg-white hover:bg-blue-600 hover:text-white text-slate-700 rounded-lg transition active:scale-95 cursor-pointer shadow-xs"
              aria-label="Next sample"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Showcase */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              if (filteredSamples.length === 0) return null;
              const itemIndex = (currentIndex + offset) % filteredSamples.length;
              const sample = filteredSamples[itemIndex];
              if (!sample) return null;

              return (
                <div
                  key={`${sample.id}-${itemIndex}`}
                  className="bg-slate-50 rounded-3xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-xl hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-1 group"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-blue-700 bg-blue-100/70 px-2.5 py-1 rounded-xl">
                        {sample.academicLevel}
                      </span>
                      <div className="flex items-center space-x-1 text-emerald-600 bg-emerald-50 border border-emerald-200 text-[11px] font-extrabold px-2 py-0.5 rounded-full">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>0% AI Verified</span>
                      </div>
                    </div>

                    <h3 className="text-base font-bold font-['Outfit'] text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {sample.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-500 font-semibold">
                      {sample.subject} • {sample.citationStyle} • {sample.pages} Pages
                    </p>

                    {/* Excerpt preview box */}
                    <div className="mt-4 bg-white p-3.5 rounded-2xl border border-slate-200/80 text-xs text-slate-600 italic leading-relaxed line-clamp-3">
                      "{sample.excerpt}"
                    </div>

                    {/* Highlights */}
                    <div className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3">
                      {sample.keyHighlights.slice(0, 2).map((item, idx) => (
                        <div key={idx} className="flex items-center text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mr-1.5 shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>

                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveSample(sample)}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-700 hover:text-blue-600 transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Sample</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenOrderModal({ subject: sample.subject, academicLevel: sample.academicLevel })}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition cursor-pointer"
                    >
                      Order Similar
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Carousel Slide Indicator Dots */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            {filteredSamples.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx 
                    ? 'w-8 bg-blue-600 shadow-md shadow-blue-600/30' 
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Sample Detail Modal */}
      {activeSample && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-blue-300 uppercase tracking-wider">
                    {activeSample.academicLevel} • {activeSample.citationStyle}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold font-['Outfit'] text-white">
                    {activeSample.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActiveSample(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-5 text-slate-700 text-sm">
              
              {/* Turnitin Originality Certificate */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-emerald-900">
                      Official Turnitin & Copyleaks Originality Verified
                    </h4>
                    <p className="text-[11px] text-emerald-700">
                      Similarity Index: <strong>0.0%</strong> • AI Generated Content: <strong>0.0%</strong>
                    </p>
                  </div>
                </div>
                <span className="text-xs font-extrabold bg-emerald-600 text-white px-2.5 py-1 rounded-lg">
                  PASSED
                </span>
              </div>

              {/* Research Abstract */}
              <div>
                <h4 className="font-bold text-slate-900 mb-1.5">Abstract & Conceptual Summary</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {activeSample.summary}
                </p>
              </div>

              {/* Full Excerpt */}
              <div>
                <h4 className="font-bold text-slate-900 mb-1.5">Scholarly Excerpt</h4>
                <div className="bg-slate-900 text-slate-200 font-mono text-xs p-4 rounded-xl leading-relaxed">
                  {activeSample.excerpt}
                </div>
              </div>

              {/* Inclusions */}
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Key Quality Attributes</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeSample.keyHighlights.map((hl, i) => (
                    <div key={i} className="flex items-center text-xs text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveSample(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  const s = activeSample;
                  setActiveSample(null);
                  onOpenOrderModal({ subject: s.subject, academicLevel: s.academicLevel });
                }}
                className="px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md"
              >
                Order Assignment in This Style
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
