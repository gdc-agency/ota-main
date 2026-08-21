import React, { useState } from 'react';
import { 
  X, 
  Search, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  GraduationCap, 
  Calendar, 
  Clock, 
  BookOpen, 
  Sparkles, 
  Star, 
  ShieldCheck, 
  MessageSquare, 
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { TUTORS_LIST } from '../data/mockData';
import { TutorProfile } from '../types';

interface FindTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTutor?: (tutor: TutorProfile) => void;
  initialSubject?: string;
}

export const FindTutorModal: React.FC<FindTutorModalProps> = ({
  isOpen,
  onClose,
  onSelectTutor,
  initialSubject = ''
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedSubject, setSelectedSubject] = useState(initialSubject || 'Mathematics');
  const [topicInput, setTopicInput] = useState('');
  const [academicLevel, setAcademicLevel] = useState('Undergraduate');
  const [supportType, setSupportType] = useState('1-on-1 Online Tutoring');
  const [urgency, setUrgency] = useState('Within 24 Hours');
  const [studentGoal, setStudentGoal] = useState('Concept Mastery & Exam Prep');
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [selectedTutorForBooking, setSelectedTutorForBooking] = useState<TutorProfile | null>(null);

  if (!isOpen) return null;

  const popularSubjects = [
    'Mathematics',
    'Statistics',
    'Physics',
    'Chemistry',
    'Biology',
    'Computer Science',
    'Nursing & Healthcare',
    'Business & Economics',
    'Accounting & Finance',
    'Engineering',
    'English & Writing',
    'Psychology'
  ];

  const levels = ['High School', 'Undergraduate', 'Graduate / Master\'s', 'PhD / Professional'];
  
  const supportOptions = [
    { title: '1-on-1 Online Tutoring', desc: 'Live video session with interactive whiteboard and real-time concept breakdown.' },
    { title: 'Homework & Problem Set Guidance', desc: 'Step-by-step guidance through complex equations and weekly problem sets.' },
    { title: 'Exam & Test Preparation', desc: 'High-yield revision, past exam walk-throughs, and time management strategies.' },
    { title: 'Writing & Research Support', desc: 'Thesis formulation, literature synthesis, citation polish, and structural review.' }
  ];

  const schedules = [
    'Immediate (Next 2 Hours)',
    'Within 24 Hours',
    'This Weekend',
    'Flexible / Recurring Weekly'
  ];

  // Filter realistic tutors based on subject
  const matchedTutors = TUTORS_LIST.filter(t => {
    if (!selectedSubject) return true;
    const subjectLower = selectedSubject.toLowerCase();
    return t.specialties.some(s => s.toLowerCase().includes(subjectLower)) ||
           t.degree.toLowerCase().includes(subjectLower) ||
           t.title.toLowerCase().includes(subjectLower);
  });

  const displayTutors = matchedTutors.length > 0 ? matchedTutors : TUTORS_LIST.slice(0, 3);

  const handleFinishMatch = (tutor: TutorProfile) => {
    setSelectedTutorForBooking(tutor);
    setStep(4);
  };

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
    setTimeout(() => {
      if (onSelectTutor && selectedTutorForBooking) {
        onSelectTutor(selectedTutorForBooking);
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header with Progress */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
              Personalized Matching Wizard
            </span>
            <h2 className="text-lg font-bold text-white">
              Find Your Ideal Subject Tutor
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="px-6 py-3 bg-slate-100/70 border-b border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-600 shrink-0">
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
            }`}>
              1
            </span>
            <span className={step >= 1 ? 'text-slate-900 font-bold' : 'text-slate-400'}>Subject & Topic</span>
          </div>

          <div className="w-8 h-0.5 bg-slate-200" />

          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
            }`}>
              2
            </span>
            <span className={step >= 2 ? 'text-slate-900 font-bold' : 'text-slate-400'}>Level & Format</span>
          </div>

          <div className="w-8 h-0.5 bg-slate-200" />

          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
            }`}>
              3
            </span>
            <span className={step >= 3 ? 'text-slate-900 font-bold' : 'text-slate-400'}>Schedule & Match</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-grow space-y-6">
          
          {/* STEP 1: SUBJECT & TOPIC */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  Select Your Subject Area
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {popularSubjects.map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setSelectedSubject(subj)}
                      className={`p-3 rounded-xl text-xs font-semibold text-left transition border cursor-pointer flex items-center justify-between ${
                        selectedSubject === subj
                          ? 'bg-blue-50/80 border-blue-500 text-blue-900 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{subj}</span>
                      {selectedSubject === subj && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 ml-1" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-1">
                  Specific Course, Topic, or Syllabus Unit (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Calculus II (Taylor Series), Organic Chemistry Mechanisms, Java Data Structures..."
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Providing specific topics helps our academic team match you with an educator specialized in that exact syllabus.
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: LEVEL & SUPPORT FORMAT */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  Academic Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {levels.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setAcademicLevel(lvl)}
                      className={`p-2.5 rounded-xl text-xs font-semibold text-center transition border cursor-pointer ${
                        academicLevel === lvl
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  Preferred Support Type
                </label>
                <div className="space-y-2.5">
                  {supportOptions.map((opt) => (
                    <div
                      key={opt.title}
                      onClick={() => setSupportType(opt.title)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition flex items-start space-x-3 ${
                        supportType === opt.title
                          ? 'bg-blue-50/80 border-blue-500 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                        supportType === opt.title ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
                      }`}>
                        {supportType === opt.title && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{opt.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SCHEDULE & MATCHED TUTOR SELECTION */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  When would you like to meet?
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {schedules.map((sch) => (
                    <button
                      key={sch}
                      type="button"
                      onClick={() => setUrgency(sch)}
                      className={`p-3 rounded-xl text-xs font-semibold text-left transition border cursor-pointer flex items-center justify-between ${
                        urgency === sch
                          ? 'bg-blue-50/80 border-blue-500 text-blue-900 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{sch}</span>
                      {urgency === sch && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-bold text-slate-900">
                    Recommended Tutors for {selectedSubject}
                  </label>
                  <span className="text-xs text-blue-600 font-semibold">
                    {displayTutors.length} Available Specialists
                  </span>
                </div>

                <div className="space-y-3">
                  {displayTutors.map((tutor) => (
                    <div 
                      key={tutor.id}
                      className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start space-x-3.5">
                        <img 
                          src={tutor.avatar} 
                          alt={tutor.name} 
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0" 
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="text-xs font-bold text-slate-900">{tutor.name}</h4>
                            <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                              <ShieldCheck className="w-3 h-3 mr-0.5 text-emerald-600" />
                              Verified
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 font-medium mt-0.5">{tutor.degree}</p>
                          <div className="flex items-center space-x-3 text-[11px] text-slate-600 mt-1">
                            <span className="flex items-center text-amber-500 font-bold">
                              <Star className="w-3 h-3 fill-amber-400 mr-1" />
                              {tutor.rating} ({tutor.reviewCount})
                            </span>
                            <span>•</span>
                            <span className="font-semibold text-slate-700">${tutor.hourlyRateUsd}/hr</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleFinishMatch(tutor)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer whitespace-nowrap self-end sm:self-center"
                      >
                        Select & Book Session →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: FINAL CONFIRMATION & CONTACT DETAILS */}
          {step === 4 && (
            <div className="space-y-5">
              {bookingConfirmed ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Tutoring Session Request Received!
                  </h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    We have reserved your slot with <strong>{selectedTutorForBooking?.name}</strong> for {selectedSubject} ({urgency}). Our academic coordinator has sent a confirmation email with virtual classroom link and calendar invitation.
                  </p>
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition"
                  >
                    Done & Return to Homepage
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCompleteBooking} className="space-y-4">
                  <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl flex items-center space-x-3">
                    <img 
                      src={selectedTutorForBooking?.avatar} 
                      alt="" 
                      className="w-11 h-11 rounded-lg object-cover border border-blue-300"
                    />
                    <div>
                      <div className="text-xs font-bold text-blue-950">
                        Selected Mentor: {selectedTutorForBooking?.name}
                      </div>
                      <div className="text-[11px] text-blue-800">
                        {selectedSubject} • {supportType} • {urgency}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Miller"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">
                      Student Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. j.miller@university.edu"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      We never share your email. Used exclusively for session links and tutor communication.
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-900 mb-1">
                      Main Learning Goal / Notes for Tutor
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. I need help understanding limits and derivatives before my midterm on Friday."
                      value={studentGoal}
                      onChange={(e) => setStudentGoal(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition shadow-md cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Confirm Session & Connect With Tutor</span>
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

        {/* Footer Navigation Controls */}
        {!bookingConfirmed && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev - 1) as any)}
                className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-white text-xs font-semibold rounded-xl transition flex items-center space-x-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 3 && (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev + 1) as any)}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition flex items-center space-x-1.5 shadow-xs cursor-pointer"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
