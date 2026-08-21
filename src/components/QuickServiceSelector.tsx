import React from 'react';
import { 
  BookOpen, 
  Video, 
  GraduationCap, 
  Atom, 
  FileText, 
  Search, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface QuickServiceSelectorProps {
  onSelectService: (serviceName: string) => void;
}

export const QuickServiceSelector: React.FC<QuickServiceSelectorProps> = ({
  onSelectService
}) => {
  const services = [
    {
      id: 'homework-help',
      title: 'Homework Help',
      desc: 'Step-by-step guidance through complex problem sets, equations, assignments, and weekly coursework.',
      icon: BookOpen,
      colorClass: 'bg-blue-50 text-blue-600 border-blue-200 group-hover:bg-blue-600 group-hover:text-white',
      badge: 'Step-by-Step'
    },
    {
      id: 'online-tutoring',
      title: 'Online Tutoring',
      desc: '1-on-1 personalized live video sessions with dedicated subject specialists tailored to your learning pace.',
      icon: Video,
      colorClass: 'bg-indigo-50 text-indigo-600 border-indigo-200 group-hover:bg-indigo-600 group-hover:text-white',
      badge: '1-on-1 Video'
    },
    {
      id: 'exam-prep',
      title: 'Exam Preparation',
      desc: 'High-yield study strategies, timed practice problem walkthroughs, and deep conceptual reviews before midterms.',
      icon: GraduationCap,
      colorClass: 'bg-sky-50 text-sky-600 border-sky-200 group-hover:bg-sky-600 group-hover:text-white',
      badge: 'Targeted Review'
    },
    {
      id: 'math-science',
      title: 'Math & Science',
      desc: 'Mastery in Calculus, Linear Algebra, Organic Chemistry, Classical Mechanics, Statistics, and Engineering.',
      icon: Atom,
      colorClass: 'bg-teal-50 text-teal-600 border-teal-200 group-hover:bg-teal-600 group-hover:text-white',
      badge: 'STEM Focused'
    },
    {
      id: 'writing-support',
      title: 'Writing Support',
      desc: 'Guidance on thesis formulation, essay structural outlining, argumentation flow, grammar, and APA/MLA citations.',
      icon: FileText,
      colorClass: 'bg-amber-50 text-amber-700 border-amber-200 group-hover:bg-amber-600 group-hover:text-white',
      badge: 'Composition & Polish'
    },
    {
      id: 'research-guidance',
      title: 'Research Guidance',
      desc: 'Mentorship on literature reviews, research methodology design, statistical interpretation, and capstone projects.',
      icon: Search,
      colorClass: 'bg-purple-50 text-purple-600 border-purple-200 group-hover:bg-purple-600 group-hover:text-white',
      badge: 'Advanced Academic'
    }
  ];

  return (
    <section id="services" className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Tailored Academic Services
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
            What Do You Need Help With?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Select an academic support track to match with specialized mentors ready to accelerate your understanding.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                onClick={() => onSelectService(srv.title)}
                className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors duration-200 ${srv.colorClass}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
                  <span>Get {srv.title}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
