import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Send, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  GraduationCap, 
  Sparkles,
  MessageSquare,
  Search,
  Check,
  Headphones,
  Paperclip,
  Trash2,
  FileUp,
  ArrowRight
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

interface ContactPageProps {
  onOpenFindTutor: () => void;
  onNavigateHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onOpenFindTutor,
  onNavigateHome
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Mathematics & Statistics');
  const [supportType, setSupportType] = useState('1-on-1 Online Tutoring');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  // Callback Widget State
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSuccess, setCallbackSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const generatedId = `OTA-${Math.floor(10000 + Math.random() * 90000)}`;
      setTicketId(generatedId);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackPhone.trim()) return;
    setCallbackSuccess(true);
    setTimeout(() => {
      setCallbackPhone('');
    }, 4000);
  };

  return (
    <div className="bg-slate-50 text-slate-900 animate-in fade-in duration-200">
      
      {/* 1. Contact Hero */}
      <section className="py-16 bg-slate-950 text-white relative overflow-hidden border-b border-slate-800">
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-500/40 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Headphones className="w-4 h-4 text-cyan-400" />
            <span>24/7 Academic Advisory Desk</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
            Contact Our Academic Coordinators
          </h1>

          <p className="mt-4 text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Have questions about tutor availability, course syllabi, or personalized study plans? Our academic advisors respond promptly.
          </p>
        </div>
      </section>

      {/* 2. Main Form & Support Info */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column: Inquiry Form (7 cols) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xl">
              
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-['Plus_Jakarta_Sans',sans-serif]">
                    Send an Inquiry or Syllabus
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    We match your subject and academic level with the ideal tutor specialist.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full shrink-0">
                  Response &lt; 5 min
                </span>
              </div>

              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Inquiry Received!
                  </h3>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl max-w-md mx-auto">
                    <span className="text-xs font-bold text-slate-500 block font-mono">Reference Ticket:</span>
                    <span className="text-lg font-extrabold text-blue-600 font-mono">{ticketId}</span>
                  </div>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    Our academic coordinator has received your notes and will email you at <strong className="text-slate-900">{email}</strong> within minutes with recommended tutor profiles.
                  </p>
                  <div className="pt-4 flex items-center justify-center space-x-3">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition cursor-pointer"
                    >
                      Send Another Message
                    </button>
                    <button
                      onClick={onOpenFindTutor}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition shadow-xs cursor-pointer"
                    >
                      Use Tutor Matching Wizard →
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Morgan Bailey"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="morgan@university.edu"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Academic Subject Field
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition cursor-pointer"
                      >
                        <option value="Mathematics & Statistics">Mathematics & Statistics</option>
                        <option value="Computer Science & Programming">Computer Science & Programming</option>
                        <option value="Biology, Chemistry & Physics">Biology, Chemistry & Physics</option>
                        <option value="Business, Finance & Economics">Business, Finance & Economics</option>
                        <option value="Nursing & Health Sciences">Nursing & Health Sciences</option>
                        <option value="Humanities & Essay Writing">Humanities & Essay Writing</option>
                        <option value="Engineering & Design">Engineering & Design</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Support Type Needed
                      </label>
                      <select
                        value={supportType}
                        onChange={(e) => setSupportType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition cursor-pointer"
                      >
                        <option value="1-on-1 Online Tutoring">1-on-1 Online Tutoring</option>
                        <option value="Homework & Problem Set Guidance">Homework & Problem Set Guidance</option>
                        <option value="Exam & Midterm Preparation">Exam & Midterm Preparation</option>
                        <option value="Writing & Research Mentorship">Writing & Research Mentorship</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Tell us about your learning goals or upcoming deadlines
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g. I am taking Calculus II and need help preparing for series convergence and integration by parts before my midterm next Tuesday..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Submitting Inquiry...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Academic Advisor</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>

            {/* Right Column: Direct Channels & Instant Callback (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
                <h3 className="text-base font-bold flex items-center space-x-2">
                  <Headphones className="w-4 h-4 text-cyan-400" />
                  <span>Direct Advisory Channels</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Advisory Email:</span>
                      <span className="text-xs font-bold text-slate-200">support@onlinetutorsassist.com</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">&lt;5 min reply</span>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Hours of Operation:</span>
                      <span className="text-xs font-bold text-emerald-400">24 Hours / 7 Days a Week</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Always Active</span>
                  </div>
                </div>
              </div>

              {/* Instant Callback Box */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>Request a Quick Phone Consultation</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Prefer to speak with an advisor? Enter your number and we'll call you back.
                </p>

                {callbackSuccess ? (
                  <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-xs text-emerald-800 font-semibold flex items-center justify-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Callback requested! An advisor will call shortly.</span>
                  </div>
                ) : (
                  <form onSubmit={handleCallback} className="flex gap-2">
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      className="flex-grow bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition cursor-pointer shrink-0"
                    >
                      Call Me
                    </button>
                  </form>
                )}
              </div>

              {/* Matching Wizard Trigger */}
              <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl shadow-md space-y-3">
                <h3 className="text-sm font-bold">Know what subject you need?</h3>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Use our interactive matching wizard to review verified tutor profiles, hourly rates, and book your session instantly.
                </p>
                <button
                  onClick={onOpenFindTutor}
                  className="w-full py-2.5 bg-white text-blue-700 hover:bg-blue-50 text-xs font-bold rounded-xl transition shadow-xs cursor-pointer flex items-center justify-center space-x-1.5"
                >
                  <span>Launch Tutor Matching Wizard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
