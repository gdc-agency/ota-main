import React from 'react';
import { 
  X, 
  BookOpen, 
  Clock, 
  Share2, 
  Bookmark, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  GraduationCap
} from 'lucide-react';

export interface ResourceArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
  publishedDate: string;
  author: string;
  authorRole: string;
  shortDesc: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    content: string;
  }[];
}

interface ResourceReaderModalProps {
  article: ResourceArticle | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenFindTutor?: () => void;
}

export const ResourceReaderModal: React.FC<ResourceReaderModalProps> = ({
  article,
  isOpen,
  onClose,
  onOpenFindTutor
}) => {
  if (!isOpen || !article) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 text-white flex items-start justify-between border-b border-slate-800 shrink-0">
          <div className="space-y-1 max-w-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/20 px-2.5 py-0.5 rounded-full border border-blue-400/30">
              {article.category}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
              {article.title}
            </h2>
            <div className="flex items-center space-x-3 text-xs text-slate-400 pt-1">
              <span className="flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                {article.readTime}
              </span>
              <span>•</span>
              <span>By {article.author} ({article.authorRole})</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-grow text-slate-800">
          
          {/* Key Takeaways Box */}
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-950 flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Key Takeaways & Study Action Items</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-blue-900">
              {article.keyTakeaways.map((takeaway, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Sections */}
          <div className="space-y-5">
            {article.sections.map((sec, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900">
                  {sec.heading}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>
              </div>
            ))}
          </div>

          {/* Tutor Connection CTA */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
            <div>
              <h4 className="text-sm font-bold text-white">Need 1-on-1 Guidance on This Topic?</h4>
              <p className="text-xs text-blue-100 mt-0.5">
                Our qualified subject tutors are available 24/7 to help you apply these study strategies.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                if (onOpenFindTutor) onOpenFindTutor();
              }}
              className="px-4 py-2.5 bg-white text-blue-700 hover:bg-blue-50 text-xs font-bold rounded-xl transition shadow-xs whitespace-nowrap cursor-pointer"
            >
              Find a Tutor Now →
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500">
            Published for educational mastery on Online Tutors Assist
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition cursor-pointer"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
