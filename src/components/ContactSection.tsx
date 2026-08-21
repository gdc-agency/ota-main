import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  GraduationCap, 
  FileUp, 
  Paperclip, 
  Trash2, 
  Sparkles,
  ExternalLink,
  MessageSquare,
  Zap,
  HelpCircle,
  Award
} from 'lucide-react';
import { AcademicLevel, ServiceType } from '../types';
import { SERVICES_LIST, SUBJECTS_LIST } from '../data/mockData';

interface ContactSectionProps {
  onOpenOrderModal: (initialData?: any) => void;
  onOpenLiveChat: () => void;
  onOpenTawkTo?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenOrderModal,
  onOpenLiveChat,
  onOpenTawkTo
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Online Courses & Portal Completion');
  const [service, setService] = useState<string>('Online Class & Full Course Completion');
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel>('Undergraduate');
  const [deadline, setDeadline] = useState('3 Days');
  const [message, setMessage] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [inquiryId, setInquiryId] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileName = e.target.files[0].name;
      setAttachedFiles((prev) => [...prev, fileName]);
    }
  };

  const removeFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert('Please provide your name, email address, and phone number so our academic coordinators can contact you.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const randomId = `INQ-${Math.floor(10000 + Math.random() * 90000)}`;
      setInquiryId(randomId);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const generateWhatsAppUrl = () => {
    const text = `Hello Online Tutors Assist! My name is ${name || 'Student'}. I need help with: ${service} in subject: ${subject}. Academic Level: ${academicLevel}. Deadline: ${deadline}. Phone: ${phone || 'N/A'}, Email: ${email || 'N/A'}. Details: ${message || 'Please review my coursework requirements.'}`;
    return `https://wa.me/18005550199?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-48 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>24/7 Rapid Response Coordinator Desk</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-white">
            Contact Our Academic Support & Tutor Triage
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            Leave your syllabus, assignment prompt, exam date, or learning portal details below. Our senior academic coordinators respond in under <strong>5 minutes</strong>.
          </p>
        </div>

        {/* Main Grid: Contact Info + Comprehensive Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column (5 Cols): Direct Hotlines, WhatsApp, Tawk.to, Office Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Action Channels Card */}
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6 sm:p-7 space-y-5">
              <h3 className="text-lg font-bold font-['Outfit'] text-white flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-blue-400" />
                <span>Immediate Support Channels</span>
              </h3>

              <div className="space-y-4 text-xs">
                {/* WhatsApp Direct */}
                <a
                  href="https://wa.me/18005550199?text=Hello%20Online%20Tutors%20Assist,%20I%20need%20urgent%20academic%20assistance"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/40 rounded-2xl transition group cursor-pointer"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">WhatsApp Priority Desk</h4>
                      <p className="text-emerald-300 text-[11px] mt-0.5">Instant chat with WhatsApp Coordinator</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-400 flex items-center space-x-1">
                    <span>Chat Now</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>

                {/* Live Chat / Tawk.to */}
                <button
                  type="button"
                  onClick={onOpenLiveChat}
                  className="w-full flex items-center justify-between p-4 bg-blue-950/40 hover:bg-blue-900/50 border border-blue-500/40 rounded-2xl transition group text-left"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">24/7 Live Web Chat</h4>
                      <p className="text-blue-300 text-[11px] mt-0.5">Real-time student coordinator (Avg &lt;1 min)</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-blue-400 flex items-center space-x-1">
                    <span>Start Chat</span>
                    <Zap className="w-3.5 h-3.5" />
                  </span>
                </button>

                {/* Email Desk */}
                <div className="p-4 bg-slate-900/70 border border-slate-700/60 rounded-2xl flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">Official Email Desk</h4>
                    <p className="text-slate-400 font-mono text-[11px]">support@onlinetutorsassist.com</p>
                  </div>
                </div>

                {/* Phone Hotline */}
                <div className="p-4 bg-slate-900/70 border border-slate-700/60 rounded-2xl flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">24/7 Toll-Free Hotline</h4>
                    <p className="text-slate-400 font-mono text-[11px]">+1 (800) 555-0199 (USA & Canada)</p>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 text-blue-400 mr-1.5" />
                  Avg Reply: 3 mins
                </span>
                <span className="flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 mr-1.5" />
                  100% Confidential
                </span>
              </div>
            </div>

            {/* Office Locations */}
            <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 text-xs text-slate-400 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>Academic Faculty Hubs</span>
              </h4>
              <p className="leading-relaxed">
                <strong>USA:</strong> 100 Cambridge St, Suite 1400, Boston, MA 02114<br />
                <strong>Canada:</strong> 200 Bay St, South Tower, Toronto, ON M5J 2J2
              </p>
            </div>

          </div>

          {/* Right Column (7 Cols): Comprehensive Contact Form */}
          <div className="lg:col-span-7 bg-slate-800 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            
            {isSubmitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                    Contact Form Received
                  </span>
                  <h3 className="text-2xl font-black font-['Outfit'] text-white mt-3">
                    Thank You, {name}!
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
                    Your coursework request has been dispatched to our faculty triage team. Your tracking inquiry ID is <strong className="text-white font-mono bg-slate-900 px-2 py-0.5 rounded border border-slate-700">{inquiryId}</strong>. We will review your materials and contact you via email at <strong>{email}</strong> and WhatsApp/phone at <strong>{phone}</strong> within 5 minutes.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open in WhatsApp for Faster Reply</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                      setAttachedFiles([]);
                    }}
                    className="w-full sm:w-auto px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold rounded-xl transition"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                <div className="border-b border-slate-700 pb-3 mb-2 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold font-['Outfit'] text-white">
                      Request Coursework Assistance or Consultation
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Fill out your requirements for an immediate quote & faculty match
                    </p>
                  </div>
                  <span className="text-[10px] font-extrabold bg-blue-500/20 text-blue-300 px-2.5 py-1 rounded-full border border-blue-500/30">
                    20% Promo Applied: FIRST20
                  </span>
                </div>

                {/* Name & Phone Number (Crucial contact fields) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Full Name / Student Alias *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jessica Miller"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs font-medium p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (555) 345-6789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs font-medium p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email Address & Academic Target Level */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. jessica.student@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs font-medium p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Academic Level / Category
                    </label>
                    <select
                      value={academicLevel}
                      onChange={(e) => setAcademicLevel(e.target.value as AcademicLevel)}
                      className="w-full text-xs font-medium p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                      <option value="Undergraduate">Undergraduate (College / Bachelor's)</option>
                      <option value="Master's">Master's / Postgraduate</option>
                      <option value="PhD / Doctoral">PhD / Doctoral</option>
                      <option value="High School">High School / AP</option>
                      <option value="Professional">Professional Licensure / Certs</option>
                    </select>
                  </div>
                </div>

                {/* Subject & Service Needed (Crucial requested fields) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Subject / Discipline Area *
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full text-xs font-medium p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                      {SUBJECTS_LIST.map((sub) => (
                        <option key={sub.id} value={sub.name}>{sub.name}</option>
                      ))}
                      <option value="Online Courses & LMS Portals">Online Courses & LMS Portals</option>
                      <option value="Nursing & NCLEX Prep">Nursing & NCLEX Prep</option>
                      <option value="Other Custom Discipline">Other Custom Discipline</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Service You Need *
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full text-xs font-medium p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                      {SERVICES_LIST.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                      <option value="Canvas / Blackboard Full Course Help">Canvas / Blackboard Full Course Help</option>
                      <option value="Honorlock / Proctorio Timed Exam Help">Honorlock / Proctorio Timed Exam Help</option>
                      <option value="GED / NCLEX / Real Estate Cert Help">GED / NCLEX / Real Estate Cert Help</option>
                      <option value="Urgent 6-Hour Emergency Assist">Urgent 6-Hour Emergency Assist</option>
                    </select>
                  </div>
                </div>

                {/* Timeline Deadline */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Timeline / Exam Date / Coursework Deadline
                  </label>
                  <select
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full text-xs font-medium p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="6 Hours">6 Hours (Emergency Express)</option>
                    <option value="12 Hours">12 Hours</option>
                    <option value="24 Hours">24 Hours</option>
                    <option value="2 Days">2 Days</option>
                    <option value="3 Days">3 Days</option>
                    <option value="5 Days">5 Days</option>
                    <option value="7 Days">7 Days</option>
                    <option value="Full Semester (8-16 Weeks)">Full Semester (8-16 Weeks)</option>
                  </select>
                </div>

                {/* Message / Coursework Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Coursework Notes, Syllabus Link, or Specific Rubrics
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your portal login (Canvas, Blackboard, etc.), weekly discussion requirements, upcoming exam chapters, paper length, or grading criteria..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
                  />
                </div>

                {/* File Upload Box */}
                <div className="border border-dashed border-slate-700 hover:border-blue-500 bg-slate-900/50 rounded-2xl p-3.5 text-center transition">
                  <input
                    type="file"
                    id="contact-file-upload"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label htmlFor="contact-file-upload" className="cursor-pointer block">
                    <FileUp className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                    <span className="text-xs font-bold text-slate-300 block">
                      Attach Syllabus, Rubric, Lab Instructions, or Practice Test (Optional)
                    </span>
                    <span className="text-[10px] text-slate-500">
                      PDF, DOCX, XLSX, PPTX, ZIP (Up to 100MB)
                    </span>
                  </label>

                  {attachedFiles.length > 0 && (
                    <div className="mt-2 space-y-1 text-left pt-2 border-t border-slate-800">
                      {attachedFiles.map((f, fIndex) => (
                        <div key={fIndex} className="flex items-center justify-between bg-slate-800 px-2.5 py-1 rounded-lg text-[11px] border border-slate-700">
                          <div className="flex items-center space-x-1.5 truncate">
                            <Paperclip className="w-3 h-3 text-blue-400 shrink-0" />
                            <span className="text-slate-300 truncate">{f}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(fIndex)}
                            className="text-rose-400 hover:text-rose-300 p-0.5"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:flex-1 py-3 px-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center space-x-2 transition disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Dispatching to Tutors...' : 'Submit Contact Request (5-Min Reply)'}</span>
                  </button>

                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center space-x-1.5 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>

                <p className="text-[10px] text-slate-500 text-center pt-1">
                  🔒 Strictly Confidential & Encrypted. Your identity is never shared with third parties or university systems.
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
