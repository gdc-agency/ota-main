import React, { useState } from 'react';
import { Star, Plus, Minus, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';

interface ReviewsAndFaqSectionProps {
  onOpenOrderModal: () => void;
  onOpenFaqModal?: () => void;
}

export const ReviewsAndFaqSection: React.FC<ReviewsAndFaqSectionProps> = ({
  onOpenOrderModal,
  onOpenFaqModal
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeReviewPage, setActiveReviewPage] = useState(0);

  const reviews = [
    {
      id: 1,
      name: 'Jessica M.',
      university: 'University of California, USA',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
      text: 'Amazing service! Got my assignment 2 days before the deadline and scored an A+. Highly professional and trustworthy.'
    },
    {
      id: 2,
      name: 'David R.',
      university: 'University of Toronto, Canada',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
      text: 'The online exam help was a lifesaver. Highly professional and thoroughly explained every single concept.'
    },
    {
      id: 3,
      name: 'Sophia L.',
      university: 'McGill University, Canada',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80',
      text: 'Excellent communication and original work. Will definitely use again for my next semester classes!'
    }
  ];

  const faqs = [
    {
      q: 'Is OnlineTutorsAssist legit?',
      a: 'Yes, OnlineTutorsAssist is a 100% legal, registered academic assistance platform in the USA and Canada. We provide customized tutoring, concept explanations, and model solutions designed to assist students with their coursework according to university standards.'
    },
    {
      q: 'Do you provide plagiarism reports?',
      a: 'Absolutely. Every assignment and paper includes a comprehensive Turnitin originality report showing 0% AI and 0% plagiarism free of charge.'
    },
    {
      q: 'Can you help with urgent assignments or exams?',
      a: 'Yes! Our express subject specialist team is active 24/7 and can complete assignments or assist with exam preparation in as little as 6 to 12 hours.'
    },
    {
      q: 'Who will work on my order?',
      a: 'All orders are matched with verified PhD and Master’s degree educators from top US and Canadian institutions who specialize specifically in your discipline.'
    },
    {
      q: 'Do you offer revisions?',
      a: 'Yes, we provide 100% free unlimited revisions until you are completely satisfied with your work, along with a full money-back guarantee.'
    },
    {
      q: 'What subjects do you cover?',
      a: 'We cover over 50+ academic fields including Nursing & Health Sciences, Business & Finance, Computer Science, Engineering, Mathematics, Law, and Humanities.'
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white border-b border-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: What Our Students Say */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                What Our Students Say
              </h2>
            </div>

            {/* 3 Review Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between hover:shadow-md transition"
                >
                  <div>
                    {/* 5 Stars */}
                    <div className="flex items-center space-x-0.5 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="text-xs text-slate-700 leading-relaxed italic mb-4">
                      "{rev.text}"
                    </p>
                  </div>

                  {/* Student Avatar + Name + University */}
                  <div className="flex items-center space-x-2.5 pt-3 border-t border-slate-200/60">
                    <img
                      src={rev.avatar}
                      alt={rev.name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-300 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {rev.name}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {rev.university}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center space-x-2 pt-2">
              <button 
                onClick={() => setActiveReviewPage(0)}
                className={`w-2 h-2 rounded-full transition-all ${activeReviewPage === 0 ? 'bg-blue-600 w-4' : 'bg-slate-300'}`} 
                aria-label="Review page 1"
              />
              <button 
                onClick={() => setActiveReviewPage(1)}
                className={`w-2 h-2 rounded-full transition-all ${activeReviewPage === 1 ? 'bg-blue-600 w-4' : 'bg-slate-300'}`} 
                aria-label="Review page 2"
              />
              <button 
                onClick={() => setActiveReviewPage(2)}
                className={`w-2 h-2 rounded-full transition-all ${activeReviewPage === 2 ? 'bg-blue-600 w-4' : 'bg-slate-300'}`} 
                aria-label="Review page 3"
              />
            </div>
          </div>

          {/* Right Column: Frequently Asked Questions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            {/* FAQ Accordion List */}
            <div className="space-y-2.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200/90 rounded-xl overflow-hidden bg-white shadow-2xs"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-slate-50 transition cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-bold text-slate-800 pr-4">
                        {faq.q}
                      </span>
                      <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* View All FAQs Link */}
            <div className="pt-2 text-right">
              <button
                onClick={onOpenFaqModal}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center space-x-1 cursor-pointer"
              >
                <span>View all FAQs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
