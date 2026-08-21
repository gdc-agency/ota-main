import React, { useState } from 'react';
import { 
  Search, 
  Stethoscope, 
  Cpu, 
  Briefcase, 
  LineChart, 
  Brain, 
  Scale, 
  Wrench, 
  FlaskConical, 
  BookMarked,
  ArrowRight,
  Sparkles,
  Laptop,
  Award,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { SubjectItem } from '../types';
import { SUBJECTS_LIST } from '../data/mockData';

interface SubjectDirectoryProps {
  onOpenOrderModal: (initialData?: any) => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Laptop,
  Award,
  ShieldCheck,
  CheckCircle2,
  Stethoscope,
  Cpu,
  Briefcase,
  LineChart,
  Brain,
  Scale,
  Wrench,
  FlaskConical,
  BookMarked,
};

export const SubjectDirectory: React.FC<SubjectDirectoryProps> = ({
  onOpenOrderModal,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Online Portals & LMS',
    'Certifications & Licensure',
    'Exams & Quizzes',
    'Health & Nursing',
    'Computer Science & IT',
    'Business & Economics',
    'STEM & Engineering',
    'Law & Legal Studies'
  ];

  const filteredSubjects = SUBJECTS_LIST.filter((subj) => {
    const matchesSearch = subj.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subj.popularTopics.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || subj.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="subjects" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 mb-3">
            50+ Academic & Certification Disciplines
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            Explore Subjects, Portals & Specialized Fields
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Find certified professors and subject matter specialists in your exact course, portal, or licensure area.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="max-w-3xl mx-auto mb-10 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by subject, portal or certification (e.g., Canvas, GED, NCLEX, CompTIA, BioLab, Calculus)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((subj) => {
            const IconComp = iconMap[subj.icon] || BookMarked;

            return (
              <div
                key={subj.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md hover:border-blue-300 transition group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {subj.tutorCount} Tutors Available
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-['Outfit'] text-slate-900 group-hover:text-blue-600 transition-colors">
                    {subj.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {subj.popularTopics.map((topic, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    {subj.category}
                  </span>
                  <button
                    onClick={() => onOpenOrderModal({ subject: subj.name, topic: `${subj.name} Assistance` })}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
                  >
                    <span>Get Help</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
