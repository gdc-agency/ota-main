import React from 'react';
import { 
  BookOpen, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Calendar, 
  Calculator, 
  UserCheck, 
  GraduationCap, 
  Flame
} from 'lucide-react';
import { ResourceArticle } from './ResourceReaderModal';

interface FeaturedResourcesProps {
  onReadArticle: (article: ResourceArticle) => void;
}

export const ARTICLES_DATA: ResourceArticle[] = [
  {
    id: 'study-schedule',
    category: 'Time Management',
    title: 'How to Build an Effective Study Schedule',
    readTime: '6 min read',
    publishedDate: 'August 2026',
    author: 'Dr. Marcus Vance',
    authorRole: 'Academic Strategy Director',
    shortDesc: 'A systematic block-scheduling framework designed to eliminate cramming, balance heavy course loads, and optimize cognitive retention.',
    keyTakeaways: [
      'Use 50-minute focused blocks with 10-minute active recovery breaks.',
      'Prioritize difficult STEM/quantitative subjects during morning peak alertness.',
      'Schedule dedicated review intervals 24 hours, 3 days, and 7 days after lectures.'
    ],
    sections: [
      {
        heading: '1. The Cognitive Limits of Marathon Cramming',
        content: 'Research in cognitive neuroscience confirms that the human brain experiences sharp diminishing returns after 90 minutes of continuous high-intensity concentration. When students study in 6-hour marathon blocks without breaks, memory encoding drops by up to 65%.'
      },
      {
        heading: '2. Implementing Time-Blocking for College Semesters',
        content: 'Map your week into three distinct buckets: Deep Work (problem sets, essay drafting), Light Review (flashcards, reading), and Buffer Time (emergencies and office hours). Protect your Deep Work blocks fiercely.'
      },
      {
        heading: '3. Weekly Spaced-Repetition Audits',
        content: 'Every Sunday afternoon, dedicate 45 minutes to auditing what you learned across all subjects that week. Summarize core theorems or formulas on a single blank page from memory before checking your notes.'
      }
    ]
  },
  {
    id: 'online-exams',
    category: 'Exam Strategy',
    title: 'How to Prepare for Online Exams',
    readTime: '5 min read',
    publishedDate: 'August 2026',
    author: 'Elena Rostova, M.S.',
    authorRole: 'Senior STEM Mentor',
    shortDesc: 'Proven strategies for timed digital exams, handling formula scratchpads, managing test anxiety, and optimizing technical setups.',
    keyTakeaways: [
      'Simulate exam timing with past question banks 48 hours prior.',
      'Prepare an organized quick-reference formula summary sheet.',
      'Pre-test your digital webcam, lockdown browser, and internet connection.'
    ],
    sections: [
      {
        heading: '1. Setting Up Your Physical & Digital Testing Space',
        content: 'Ensure complete silence, adequate lighting, two charged backup devices, and zero desktop notification popups. A calm physical environment reduces cortisol and prevents panic during timed sections.'
      },
      {
        heading: '2. The Two-Pass Answering Technique',
        content: 'On your first pass, answer all high-confidence questions within the first 40% of the allocated time. Flag complex multi-step problems and return to them with the remaining time, knowing your baseline points are secured.'
      }
    ]
  },
  {
    id: 'math-skills',
    category: 'STEM Mastery',
    title: 'How to Improve Your Math Skills',
    readTime: '7 min read',
    publishedDate: 'August 2026',
    author: 'Dr. Liam MacLeod, PhD',
    authorRole: 'Mathematics Faculty Mentor',
    shortDesc: 'Overcoming math anxiety through conceptual visualization, deliberate error logging, and active theorem derivations.',
    keyTakeaways: [
      'Stop memorizing formulas; derive them once to understand the geometric intuition.',
      'Maintain an "Error Journal" documenting every missed step in homework.',
      'Teach the concept out loud using the Feynman Technique.'
    ],
    sections: [
      {
        heading: '1. Math Is a Language, Not a Formula Sheet',
        content: 'Mathematics builds sequentially like a pyramid. If you struggle with Calculus II integration, the root cause is almost always an unsolidified foundation in trigonometric identities or algebraic factoring.'
      },
      {
        heading: '2. The 3-Step Problem Solving Protocol',
        content: 'Before writing a single calculation: 1) State what is given, 2) State what is required, and 3) Draw a diagram or identify which underlying theorem bridges the two.'
      }
    ]
  },
  {
    id: 'find-tutor',
    category: 'Tutoring Guide',
    title: 'How to Find the Right Online Tutor',
    readTime: '4 min read',
    publishedDate: 'August 2026',
    author: 'Sarah Chen, M.S.',
    authorRole: 'Pedagogy Lead',
    shortDesc: 'What questions to ask, how to evaluate subject expertise, and how to maximize your return on 1-on-1 tutoring sessions.',
    keyTakeaways: [
      'Look for tutors with direct experience teaching your specific university syllabus.',
      'Send your lecture slides or problem sets 24 hours before the session.',
      'Prioritize educators who ask guiding questions rather than just lecturing.'
    ],
    sections: [
      {
        heading: '1. Evaluating Academic Qualifications vs. Teaching Ability',
        content: 'A brilliant researcher is not always an effective teacher. Look for mentors who have verified reviews highlighting patience, clear analogies, and active student participation.'
      },
      {
        heading: '2. Pre-Session Preparation Checklist',
        content: 'Identify exactly where you got stuck. Bring specific lines of code, derivations, or essay prompts to turn a generic session into a laser-focused breakthrough.'
      }
    ]
  },
  {
    id: 'college-tips',
    category: 'College Success',
    title: 'Study Tips for College Students',
    readTime: '8 min read',
    publishedDate: 'August 2026',
    author: 'Prof. Guillaume Tremblay',
    authorRole: 'Higher Ed Consultant',
    shortDesc: 'High-impact academic habits used by top 5% university students to maintain high GPAs without burnout.',
    keyTakeaways: [
      'Attend professor and TA office hours early in the semester.',
      'Form targeted 3-person peer study cohorts for weekly problem sets.',
      'Use active recall instead of passive textbook re-reading.'
    ],
    sections: [
      {
        heading: '1. The Illusion of Competence in Passive Reading',
        content: 'Highlighting textbook paragraphs creates a false sense of familiarity. True mastery only occurs when you close the book and attempt to solve an unguided problem from scratch.'
      },
      {
        heading: '2. Leveraging University Academic Resources',
        content: 'Top students frequently consult 1-on-1 tutors and academic coaches not because they are failing, but because expert guidance saves dozens of hours of trial and error.'
      }
    ]
  },
  {
    id: 'motivation-semester',
    category: 'Mindset & Habits',
    title: 'How to Stay Motivated During the Semester',
    readTime: '5 min read',
    publishedDate: 'August 2026',
    author: 'Maya Lin, M.Ed.',
    authorRole: 'Student Success Coach',
    shortDesc: 'Navigating mid-semester slumps, overcoming procrastination triggers, and sustaining academic momentum.',
    keyTakeaways: [
      'Lower the barrier to start: Commit to just 5 minutes on a difficult task.',
      'Tie daily assignments to long-term career and degree aspirations.',
      'Celebrate weekly micro-wins to maintain healthy dopamine cycles.'
    ],
    sections: [
      {
        heading: '1. The Psychology of the Week 7 Slump',
        content: 'Mid-semester fatigue is a biological response to accumulated cognitive load. Combat this by scheduling non-negotiable sleep, hydration, and short outdoor walks.'
      },
      {
        heading: '2. Re-Framing Academic Setbacks as Data Points',
        content: 'A disappointing quiz grade is not a measure of intelligence; it is diagnostic feedback revealing exactly which sub-topics require 30 minutes of targeted 1-on-1 tutoring.'
      }
    ]
  }
];

export const FeaturedResources: React.FC<FeaturedResourcesProps> = ({
  onReadArticle
}) => {
  return (
    <section id="resources" className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Study Smarter
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
            Featured Academic Resources
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Actionable study strategies, exam frameworks, and time-management guides written by our senior educators.
          </p>
        </div>

        {/* 6 Article Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES_DATA.map((art) => (
            <div
              key={art.id}
              onClick={() => onReadArticle(art)}
              className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                    {art.category}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {art.readTime}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                  {art.shortDesc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
