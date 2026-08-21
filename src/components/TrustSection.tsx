import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Clock, 
  Target, 
  HeartHandshake, 
  Headphones, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustPoints = [
    {
      icon: ShieldCheck,
      title: 'Qualified Subject Tutors',
      desc: 'All tutors undergo multi-stage subject testing, credentials verification, and pedagogical interviews before joining our platform.',
      color: 'text-blue-600 bg-blue-50 border-blue-200'
    },
    {
      icon: Lock,
      title: 'Secure & Private Platform',
      desc: 'End-to-end encrypted classroom sessions and strict student data protection. Your personal details and coursework are never shared.',
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200'
    },
    {
      icon: Clock,
      title: 'Flexible 24/7 Availability',
      desc: 'Book instant sessions or schedule weeks ahead. Tutors are available across US, Canadian, UK, and Australian time zones.',
      color: 'text-teal-600 bg-teal-50 border-teal-200'
    },
    {
      icon: Target,
      title: 'Personalized Academic Guidance',
      desc: 'Every session is structured around your specific university syllabus, textbook problems, and upcoming assessment rubric.',
      color: 'text-sky-600 bg-sky-50 border-sky-200'
    },
    {
      icon: HeartHandshake,
      title: 'Student-Centered Honor Code',
      desc: 'We strictly uphold university academic integrity principles, coaching students toward authentic comprehension and independent mastery.',
      color: 'text-purple-600 bg-purple-50 border-purple-200'
    },
    {
      icon: Headphones,
      title: 'Responsive 24/7 Support',
      desc: 'Dedicated academic coordinators are online round-the-clock via live chat and email to assist with scheduling, matching, and questions.',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Trust & Academic Standards
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
            A Smarter, More Supportive Way to Study
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Built on a foundation of verified academic excellence, student privacy, and supportive pedagogical guidance.
          </p>
        </div>

        {/* Trust Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPoints.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200"
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
