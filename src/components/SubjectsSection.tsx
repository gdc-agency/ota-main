import React from 'react';
import { 
  Calculator, 
  BarChart3, 
  Atom, 
  FlaskConical, 
  Dna, 
  Code2, 
  Briefcase, 
  DollarSign, 
  TrendingUp, 
  PieChart, 
  Brain, 
  Stethoscope, 
  Cpu, 
  BookOpen, 
  Landmark, 
  Megaphone, 
  Scale, 
  Globe2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface SubjectsSectionProps {
  onSelectSubject: (subjectName: string) => void;
  onOpenSubjectExplorer: () => void;
}

export const SubjectsSection: React.FC<SubjectsSectionProps> = ({
  onSelectSubject,
  onOpenSubjectExplorer
}) => {
  const subjects = [
    { name: 'Mathematics', icon: Calculator, desc: 'Calculus, Linear Algebra, Diff Eq, Discrete Math', count: '48 Tutors' },
    { name: 'Statistics', icon: BarChart3, desc: 'Hypothesis Testing, Regression, Biostatistics, R', count: '34 Tutors' },
    { name: 'Physics', icon: Atom, desc: 'Mechanics, Electromagnetism, Quantum Physics', count: '29 Tutors' },
    { name: 'Chemistry', icon: FlaskConical, desc: 'Organic Chemistry, General Chem, Biochemistry', count: '31 Tutors' },
    { name: 'Biology', icon: Dna, desc: 'Genetics, Cellular Bio, Anatomy & Physiology', count: '36 Tutors' },
    { name: 'Computer Science', icon: Code2, desc: 'Python, Java, Data Structures, Algorithms, SQL', count: '52 Tutors' },
    { name: 'Business', icon: Briefcase, desc: 'Management, Org Behavior, Case Analysis', count: '41 Tutors' },
    { name: 'Accounting', icon: DollarSign, desc: 'Financial, Managerial, Cost Accounting, Tax', count: '28 Tutors' },
    { name: 'Economics', icon: TrendingUp, desc: 'Micro, Macro, Econometrics, Game Theory', count: '30 Tutors' },
    { name: 'Finance', icon: PieChart, desc: 'Corporate Finance, DCF Valuation, Markets', count: '27 Tutors' },
    { name: 'Psychology', icon: Brain, desc: 'Cognitive, Developmental, Research Methods', count: '25 Tutors' },
    { name: 'Nursing', icon: Stethoscope, desc: 'Pathophysiology, Pharmacology, Care Plans', count: '44 Tutors' },
    { name: 'Engineering', icon: Cpu, desc: 'Mechanical, Electrical, Civil, MATLAB & CAD', count: '26 Tutors' },
    { name: 'English', icon: BookOpen, desc: 'Literary Analysis, Composition, Rhetoric', count: '38 Tutors' },
    { name: 'History', icon: Landmark, desc: 'US, European, World History, Primary Sources', count: '22 Tutors' },
    { name: 'Marketing', icon: Megaphone, desc: 'Digital Strategy, Consumer Behavior, SEO', count: '24 Tutors' },
    { name: 'Law', icon: Scale, desc: 'Constitutional, Contracts, IRAC Legal Briefs', count: '19 Tutors' },
    { name: 'Social Sciences', icon: Globe2, desc: 'Sociology, Political Science, Anthropology', count: '23 Tutors' }
  ];

  return (
    <section id="subjects" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Academic Disciplines
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
              Expert Support Across Your Subjects
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              From foundational freshman coursework to advanced graduate seminars, find dedicated mentors specialized in your exact curriculum.
            </p>
          </div>

          <button
            onClick={onOpenSubjectExplorer}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition flex items-center space-x-1.5 cursor-pointer self-start md:self-auto shrink-0 shadow-xs"
          >
            <span>View All Subjects Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 18 Subjects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {subjects.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                onClick={() => onSelectSubject(s.name)}
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {s.name}
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-semibold text-slate-400 group-hover:text-blue-600">
                  <span>{s.count}</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
