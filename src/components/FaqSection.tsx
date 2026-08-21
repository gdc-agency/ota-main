import React, { useState } from 'react';
import { 
  ChevronDown, 
  HelpCircle, 
  MessageSquare, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface FaqSectionProps {
  onOpenContact: () => void;
  onOpenFindTutor: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  onOpenContact,
  onOpenFindTutor
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What subjects do you offer tutoring for?',
      a: 'We offer comprehensive 1-on-1 tutoring across more than 50 academic subjects, including Mathematics (Calculus, Statistics, Linear Algebra), Sciences (Physics, Organic Chemistry, Biology), Computer Science (Python, Java, Algorithms), Business & Economics, Nursing & Healthcare, Engineering, and Writing & Composition.'
    },
    {
      q: 'How does online tutoring work?',
      a: 'Sessions take place inside our interactive virtual classroom. You and your tutor connect via live high-definition video and audio while collaborating in real time on an interactive digital whiteboard, document reviewer, or live coding environment. All session notes and whiteboard derivations are saved to your account for future review.'
    },
    {
      q: 'Can I choose my tutor?',
      a: 'Yes, absolutely. You can browse verified tutor profiles, view their academic credentials, read verified student reviews, and select the specific mentor who matches your course syllabus. Alternatively, you can use our instant Matching Wizard to let our academic coordinator pair you with a top-rated specialist.'
    },
    {
      q: 'Do you offer one-on-one tutoring?',
      a: 'Yes, all core tutoring sessions on Online Tutors Assist are strictly private, 1-on-1 personalized sessions. This ensures 100% of the mentor’s attention is dedicated to your questions, learning style, and specific course requirements.'
    },
    {
      q: 'Can I get help preparing for exams?',
      a: 'Yes. Our tutors specialize in high-yield exam preparation, midterm reviews, and standardized test coaching. We help you work through past practice exams, identify conceptual blind spots, master time-management strategies, and consolidate essential formula sheets.'
    },
    {
      q: 'How quickly can I connect with a tutor?',
      a: 'You can connect with a qualified tutor in as little as 15 to 30 minutes for urgent homework questions and same-day reviews. For ongoing weekly support, you can easily reserve recurring weekly slots with your preferred mentor.'
    },
    {
      q: 'Do you offer tutoring for college students?',
      a: 'Yes! Over 80% of our students are enrolled in undergraduate, master’s, and professional graduate programs. Our tutors possess advanced Master’s and PhD degrees from accredited universities, making them exceptionally qualified for upper-level college coursework.'
    },
    {
      q: 'Can tutoring sessions be scheduled around my availability?',
      a: 'Yes. Our global network of educators operates 24 hours a day, 7 days a week, 365 days a year. Whether you need early morning reviews before class, weekend deep-dives, or late-night study sessions, you will always find tutors available.'
    },
    {
      q: 'How much does online tutoring cost?',
      a: 'Hourly rates vary transparently based on the subject complexity and the tutor’s academic credentials, typically ranging from $25 to $65 per hour. There are no hidden subscription fees, no locked contracts, and no surprise charges—you only pay for the tutoring time you book.'
    },
    {
      q: 'How can I contact support?',
      a: 'Our academic support team is available 24/7 via live chat on our website, email at support@onlinetutorsassist.com, or through the Contact Us page. We respond to student inquiries in under 5 minutes.'
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 font-['Plus_Jakarta_Sans',sans-serif]">
            Everything You Need to Know
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Clear, straightforward answers about our 1-on-1 tutoring sessions, tutors, pricing, and scheduling.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className={`rounded-2xl border transition-all duration-150 overflow-hidden ${
                  isOpen 
                    ? 'bg-white border-blue-400 shadow-md' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between space-x-4 cursor-pointer"
                >
                  <span className="text-sm font-bold text-slate-900 flex items-center space-x-2.5">
                    <span className="text-blue-600 font-mono text-xs font-semibold shrink-0">
                      {(idx + 1).toString().padStart(2, '0')}.
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-blue-600' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pl-11">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
          <h3 className="text-sm font-bold text-slate-900">
            Still have a question about your subject or syllabus?
          </h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Our academic coordinators are online 24/7 to help you review course materials and match with the ideal specialist.
          </p>
          <div className="pt-2 flex items-center justify-center space-x-3">
            <button
              onClick={onOpenContact}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition cursor-pointer"
            >
              Contact Support Team
            </button>
            <button
              onClick={onOpenFindTutor}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition cursor-pointer"
            >
              Find Your Tutor →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
