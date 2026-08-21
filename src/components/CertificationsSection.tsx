import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  BookOpen, 
  Zap, 
  Sparkles,
  Search,
  FileCheck
} from 'lucide-react';
import { CERTIFICATION_PROGRAMS } from '../data/mockData';
import { CertificationProgram, CurrencyCode } from '../types';

interface CertificationsSectionProps {
  selectedCurrency: CurrencyCode;
  onOpenOrderModal: (initialData?: any) => void;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  selectedCurrency,
  onOpenOrderModal
}) => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Nursing & Healthcare',
    'IT, Cloud & Tech',
    'Admissions & Standardized',
    'Vocational & Licensing',
    'Business & Career'
  ];

  const filteredPrograms = CERTIFICATION_PROGRAMS.filter((cert) => {
    const matchesCategory = activeTab === 'All' || cert.category === activeTab;
    const matchesSearch = cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cert.keyTopics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          cert.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBookCert = (cert: CertificationProgram) => {
    onOpenOrderModal({
      serviceType: 'Certification Mastery (GED, NCLEX, CompTIA, AWS, Real Estate)',
      certificationTarget: cert.name,
      subject: 'Certifications, Licensure & High-Stakes Tests',
      topic: `${cert.name} (${cert.code}) - Guaranteed Pass Program`,
      instructions: `I need prep coaching and study assistance for ${cert.name}. Target pass rate / score target: ${cert.passRate}.`
    });
  };

  return (
    <section id="certifications" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b20_1px,transparent_1px),linear-gradient(to_bottom,#1e293b20_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-bold mb-3">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>High-Stakes Academic & Professional Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-white tracking-tight">
            Certification & Licensure Mastery with Guaranteed Passing
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-3 leading-relaxed">
            Ace your GED, NCLEX, CompTIA A++, AWS, Real Estate Exam, Driving License Tests, and LinkedIn Badges coached by certified industry authorities and university professors.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="max-w-4xl mx-auto mb-12 space-y-4">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search certifications (e.g., GED, NCLEX, CompTIA A+, Real Estate, AWS, GMAT, Driving)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-800/90 border border-slate-700 rounded-2xl text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition duration-150 ${
                  activeTab === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {filteredPrograms.map((cert) => (
            <div
              key={cert.id}
              className="bg-slate-800/90 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/80 hover:border-blue-500/80 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Badge Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border ${cert.badgeColor}`}>
                    {cert.code}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    {cert.passRate}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold font-['Outfit'] text-white group-hover:text-blue-400 transition-colors mb-2">
                  {cert.name}
                </h3>

                {/* Mentor Qualification */}
                <div className="text-xs text-slate-400 mb-4 flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">{cert.specialistDegree}</span>
                </div>

                {/* Exam Formats */}
                <div className="mb-4">
                  <span className="text-[11px] font-bold text-slate-300 block mb-1.5">
                    Exam Format & Modules:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.examFormats.map((fmt, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-medium bg-slate-900/80 text-slate-300 px-2 py-0.5 rounded border border-slate-700/50"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Topics */}
                <div className="mb-4">
                  <span className="text-[11px] font-bold text-slate-300 block mb-1.5">
                    High-Yield Focus Areas:
                  </span>
                  <div className="space-y-1">
                    {cert.keyTopics.map((topic, i) => (
                      <div key={i} className="flex items-center space-x-1.5 text-xs text-slate-400">
                        <CheckCircle2 className="w-3 h-3 text-blue-400 shrink-0" />
                        <span className="truncate">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between">
                <div className="text-xs text-slate-400">
                  <Clock className="w-3.5 h-3.5 inline mr-1 text-slate-500" />
                  <span>{cert.durationAvg}</span>
                </div>

                <button
                  onClick={() => handleBookCert(cert)}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-xs transition duration-150"
                >
                  <span>Get Pass Prep</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="bg-gradient-to-r from-amber-500/15 via-blue-500/15 to-indigo-500/15 border border-amber-400/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold font-['Outfit'] text-white">
              100% First-Time Pass Guarantee or Full Refund
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              We stand behind our preparation with vetted mock tests, rationales, and 1-on-1 strategy sessions. If you don't pass your certification exam, your money is 100% refunded.
            </p>
          </div>

          <button
            onClick={() => onOpenOrderModal({
              serviceType: 'Certification Mastery (GED, NCLEX, CompTIA, AWS, Real Estate)',
              subject: 'Certifications, Licensure & High-Stakes Tests'
            })}
            className="shrink-0 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition duration-150"
          >
            Start Certification Coaching
          </button>
        </div>

      </div>
    </section>
  );
};
