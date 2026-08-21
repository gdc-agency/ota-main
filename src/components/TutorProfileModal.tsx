import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShieldCheck, 
  GraduationCap, 
  MapPin, 
  Calendar, 
  Clock, 
  BookOpen, 
  CheckCircle2, 
  MessageCircle, 
  Award,
  Video,
  Send
} from 'lucide-react';
import { TutorProfile } from '../types';

interface TutorProfileModalProps {
  tutor: TutorProfile | null;
  isOpen: boolean;
  onClose: () => void;
  onBookSession?: (tutor: TutorProfile) => void;
}

export const TutorProfileModal: React.FC<TutorProfileModalProps> = ({
  tutor,
  isOpen,
  onClose,
  onBookSession
}) => {
  const [selectedSlot, setSelectedSlot] = useState<string>('Tomorrow • 3:00 PM EST');
  const [messageText, setMessageText] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  if (!isOpen || !tutor) return null;

  const availableSlots = [
    'Today • 6:00 PM EST',
    'Tomorrow • 11:00 AM EST',
    'Tomorrow • 3:00 PM EST',
    'Thursday • 5:30 PM EST',
    'Friday • 2:00 PM EST',
    'Saturday • 1:00 PM EST'
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    setMessageSent(true);
    setTimeout(() => {
      setMessageSent(false);
      setMessageText('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Cover / Header */}
        <div className="relative bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 px-6 pt-6 pb-5 text-white shrink-0 border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-5">
            <div className="relative">
              <img 
                src={tutor.avatar} 
                alt={tutor.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-white/20 shadow-xl"
              />
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 w-4 h-4 rounded-full border-2 border-slate-900" title="Online & Available Now" />
            </div>

            <div className="space-y-1.5 flex-grow">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold text-white">{tutor.name}</h2>
                <span className="inline-flex items-center text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                  Verified Faculty Mentor
                </span>
              </div>
              
              <p className="text-xs text-blue-300 font-medium">{tutor.title}</p>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 pt-1">
                <span className="flex items-center text-amber-400 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                  {tutor.rating} ({tutor.reviewCount} student ratings)
                </span>
                <span className="flex items-center text-slate-400">
                  <GraduationCap className="w-3.5 h-3.5 mr-1 text-blue-400" />
                  {tutor.institution}
                </span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/15 text-center shrink-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-300 block font-semibold">Tutoring Rate</span>
              <div className="text-2xl font-extrabold text-white">${tutor.hourlyRateUsd}</div>
              <span className="text-[10px] text-slate-300">per 60-min session</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-grow">
          
          {/* Bio & Teaching Philosophy */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              About the Tutor & Teaching Philosophy
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              {tutor.bio}
            </p>
          </div>

          {/* Academic Background & Qualifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h4 className="text-xs font-bold text-slate-900 mb-1.5 flex items-center space-x-1.5">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>Academic Degree</span>
              </h4>
              <p className="text-xs text-slate-700 font-semibold">{tutor.degree}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{tutor.institution}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h4 className="text-xs font-bold text-slate-900 mb-1.5 flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-blue-600" />
                <span>Verified Experience</span>
              </h4>
              <p className="text-xs text-slate-700 font-semibold">{tutor.completedOrders}+ Completed Tutoring Sessions</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Top 1% subject specialist on platform</p>
            </div>
          </div>

          {/* Specialized Subject Fields */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Primary Subject Specialties & Courses
            </h3>
            <div className="flex flex-wrap gap-2">
              {tutor.specialties.map((spec, i) => (
                <span 
                  key={i}
                  className="px-3 py-1 bg-blue-50 text-blue-800 text-xs font-semibold rounded-lg border border-blue-200"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Booking & Available Slots */}
          <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-blue-950 flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>Select an Upcoming 1-on-1 Time Slot</span>
              </h3>
              <span className="text-[11px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                Instant Confirmation
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {availableSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-2.5 text-xs font-medium rounded-lg border transition text-center cursor-pointer ${
                    selectedSlot === slot
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Message to Tutor */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Send a Pre-Session Inquiry to {tutor.name.split(',')[0]}
            </h3>
            <form onSubmit={handleSendMessage} className="space-y-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ask a question about your syllabus, homework assignment, or prep goals..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="w-full px-3.5 py-2.5 pr-24 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!messageText.trim()}
                  className="absolute right-1.5 top-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition cursor-pointer flex items-center space-x-1"
                >
                  <Send className="w-3 h-3" />
                  <span>Send</span>
                </button>
              </div>
              {messageSent && (
                <p className="text-[11px] text-emerald-600 font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Inquiry sent to tutor! Response typically arrives in &lt;10 minutes.</span>
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="text-xs text-slate-500">
            Selected: <strong className="text-slate-900">{selectedSlot}</strong>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-white text-xs font-semibold rounded-xl transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onClose();
                if (onBookSession) onBookSession(tutor);
              }}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition shadow-md flex items-center space-x-1.5 cursor-pointer"
            >
              <Video className="w-4 h-4" />
              <span>Book Session (${tutor.hourlyRateUsd})</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
