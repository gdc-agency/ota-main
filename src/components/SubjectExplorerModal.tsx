import React, { useState } from 'react';
import { 
  X, 
  Search, 
  BookOpen, 
  ArrowRight, 
  Check, 
  GraduationCap, 
  ChevronRight,
  Sparkles,
  Layers
} from 'lucide-react';

interface SubjectExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSubjectForTutor: (subjectName: string) => void;
}

export const ALL_EXPANDED_SUBJECTS = [
  { name: 'Mathematics', category: 'STEM & Math', topics: ['Calculus I, II & III', 'Linear Algebra', 'Differential Equations', 'Discrete Math', 'Statistics & Probability'], tutorsAvailable: 48 },
  { name: 'Statistics', category: 'STEM & Math', topics: ['Biostatistics', 'Business Statistics', 'Hypothesis Testing', 'Regression Analysis', 'R & SPSS'], tutorsAvailable: 34 },
  { name: 'Physics', category: 'STEM & Math', topics: ['Classical Mechanics', 'Electromagnetism', 'Quantum Physics', 'Thermodynamics', 'AP Physics C'], tutorsAvailable: 29 },
  { name: 'Chemistry', category: 'STEM & Math', topics: ['Organic Chemistry I & II', 'General Chemistry', 'Biochemistry', 'Physical Chemistry', 'Analytical Chemistry'], tutorsAvailable: 31 },
  { name: 'Biology', category: 'STEM & Math', topics: ['Cellular Biology', 'Genetics', 'Microbiology', 'Anatomy & Physiology', 'Ecology'], tutorsAvailable: 36 },
  { name: 'Computer Science', category: 'Technology', topics: ['Python & Java', 'Data Structures & Algorithms', 'C / C++', 'Web Development', 'Databases & SQL', 'AI & Machine Learning'], tutorsAvailable: 52 },
  { name: 'Business', category: 'Business & Management', topics: ['Strategic Management', 'Marketing Strategy', 'Organizational Behavior', 'Supply Chain', 'HBR Case Studies'], tutorsAvailable: 41 },
  { name: 'Accounting', category: 'Business & Management', topics: ['Financial Accounting', 'Managerial Accounting', 'Cost Accounting', 'Auditing', 'Taxation'], tutorsAvailable: 28 },
  { name: 'Economics', category: 'Business & Management', topics: ['Microeconomics', 'Macroeconomics', 'Econometrics', 'International Trade', 'Game Theory'], tutorsAvailable: 30 },
  { name: 'Finance', category: 'Business & Management', topics: ['Corporate Finance', 'Investment Analysis', 'Valuation & DCF', 'Financial Markets', 'Risk Management'], tutorsAvailable: 27 },
  { name: 'Psychology', category: 'Social Sciences', topics: ['Cognitive Psychology', 'Developmental Psychology', 'Abnormal Psychology', 'Research Methods', 'Neuroscience'], tutorsAvailable: 25 },
  { name: 'Nursing', category: 'Healthcare', topics: ['Evidence-Based Practice', 'Pathophysiology', 'Pharmacology', 'Med-Surg Nursing', 'Care Plans & SOAP Notes'], tutorsAvailable: 44 },
  { name: 'Engineering', category: 'STEM & Math', topics: ['Mechanical Engineering', 'Electrical Circuits', 'Civil Engineering', 'Chemical Engineering', 'MATLAB & CAD'], tutorsAvailable: 26 },
  { name: 'English', category: 'Humanities & Writing', topics: ['Literature Analysis', 'Academic Composition', 'Rhetorical Analysis', 'Creative Writing', 'Grammar & Syntax'], tutorsAvailable: 38 },
  { name: 'History', category: 'Humanities & Writing', topics: ['US History', 'European History', 'World History', 'Historiography', 'Primary Source Analysis'], tutorsAvailable: 22 },
  { name: 'Marketing', category: 'Business & Management', topics: ['Digital Marketing', 'Consumer Behavior', 'Brand Management', 'Market Research', 'SEO & Analytics'], tutorsAvailable: 24 },
  { name: 'Law', category: 'Law & Legal Studies', topics: ['Constitutional Law', 'Contract Law', 'Criminal Law', 'Legal IRAC Briefs', 'Torts & Civil Procedure'], tutorsAvailable: 19 },
  { name: 'Social Sciences', category: 'Social Sciences', topics: ['Sociology', 'Political Science', 'Anthropology', 'International Relations', 'Public Policy'], tutorsAvailable: 23 }
];

export const SubjectExplorerModal: React.FC<SubjectExplorerModalProps> = ({
  isOpen,
  onClose,
  onSelectSubjectForTutor
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const categories = ['All', 'STEM & Math', 'Technology', 'Business & Management', 'Healthcare', 'Humanities & Writing', 'Social Sciences', 'Law & Legal Studies'];

  const filteredSubjects = ALL_EXPANDED_SUBJECTS.filter((s) => {
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
              Comprehensive Course Directory
            </span>
            <h2 className="text-lg font-bold text-white">
              Explore Academic Subjects & Specialized Tutoring Fields
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-6 pb-3 bg-slate-50 border-b border-slate-200 space-y-3 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by subject name or specific topic (e.g., Organic Chemistry, Linear Algebra, Macroeconomics)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs font-semibold">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Subjects */}
        <div className="p-6 overflow-y-auto flex-grow">
          {filteredSubjects.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No subjects matched "{searchQuery}". Try searching a different term or browse All categories.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSubjects.map((subj) => (
                <div
                  key={subj.name}
                  className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        {subj.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {subj.tutorsAvailable} Tutors
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition">
                      {subj.name}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {subj.topics.slice(0, 3).map((topic, i) => (
                        <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                          {topic}
                        </span>
                      ))}
                      {subj.topics.length > 3 && (
                        <span className="text-[10px] text-slate-400 px-1 py-0.5">
                          +{subj.topics.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectSubjectForTutor(subj.name);
                    }}
                    className="mt-4 w-full py-2 bg-slate-50 group-hover:bg-blue-600 text-slate-700 group-hover:text-white text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1.5 cursor-pointer border border-slate-200 group-hover:border-blue-600"
                  >
                    <span>Match Tutor for {subj.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500">
            Showing {filteredSubjects.length} of {ALL_EXPANDED_SUBJECTS.length} academic subject tracks
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition cursor-pointer"
          >
            Close Directory
          </button>
        </div>

      </div>
    </div>
  );
};
