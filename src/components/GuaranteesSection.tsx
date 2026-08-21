import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  RotateCcw, 
  Lock, 
  Award, 
  Headphones, 
  CheckCircle2,
  FileCheck2,
  AlertCircle
} from 'lucide-react';

export const GuaranteesSection: React.FC = () => {
  const guarantees = [
    {
      title: 'Zero Plagiarism & 0% AI Guarantee',
      desc: 'Every model paper and solution is composed from scratch according to your specific prompt. We provide a full Turnitin / Copyleaks originality and AI verification report with every file.',
      icon: FileCheck2,
      badge: 'Turnitin Verified',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      title: 'Strict Confidentiality & Privacy',
      desc: 'We strictly protect your identity under 256-bit bank-grade encryption. Your personal details, email, and university affiliation are never disclosed to tutors, third parties, or search engines.',
      icon: Lock,
      badge: '256-bit SSL',
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: '100% On-Time Delivery',
      desc: 'We treat your assignment deadlines with uncompromising urgency. Whether your deadline is in 6 hours or 14 days, your completed work arrives on or ahead of time.',
      icon: Clock,
      badge: '99.4% Punctuality',
      color: 'text-indigo-600',
      bg: 'bg-indigo-50'
    },
    {
      title: '30-Day Free Unlimited Revisions',
      desc: 'If your instructor provides feedback or any aspect of your initial prompt needs refinement, your assigned tutor will update the work promptly at no additional charge.',
      icon: RotateCcw,
      badge: 'Zero Extra Cost',
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    },
    {
      title: '100% Money-Back Assurance',
      desc: 'We are committed to your total academic satisfaction. If our deliverable fails to adhere to your stated instructions and cannot be corrected, you are entitled to a full refund.',
      icon: ShieldCheck,
      badge: 'Risk-Free',
      color: 'text-rose-600',
      bg: 'bg-rose-50'
    },
    {
      title: '24/7 Human Academic Support',
      desc: 'Our academic coordinators and technical support team are active 24/7 across US, UK, Canadian, and Australian time zones via live chat, phone, and WhatsApp.',
      icon: Headphones,
      badge: 'Avg. 3-Min Response',
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 mb-3">
            Our Commitments to You
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            6 Ironclad Academic Guarantees
          </h2>
          <p className="mt-3 text-base text-slate-600">
            We hold ourselves to the highest standards of academic integrity, confidentiality, and scholarly excellence.
          </p>
        </div>

        {/* Guarantees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-['Outfit'] text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center text-[11px] font-bold text-slate-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mr-1.5" />
                  <span>Backed by Online Tutors Assist Charter</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ethical Learning Statement Box */}
        <div className="mt-12 bg-blue-50/60 border border-blue-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 mt-1">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-blue-950 font-['Outfit']">
                Ethical Mentorship & Academic Integrity Statement
              </h4>
              <p className="text-xs text-blue-900/80 mt-1 leading-relaxed max-w-3xl">
                Online Tutors Assist operates strictly as a personalized academic mentorship, study assistance, and editorial advisory service. All model research, custom outlines, problem set walkthroughs, and dissertation coaching are provided to guide students in mastering their coursework and formatting their own independent academic submissions.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
