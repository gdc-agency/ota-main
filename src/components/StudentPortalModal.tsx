import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Mail, 
  GraduationCap, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Calendar,
  MessageCircle,
  FileText,
  Clock
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface StudentPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFindTutor?: () => void;
}

export const StudentPortalModal: React.FC<StudentPortalModalProps> = ({
  isOpen,
  onClose,
  onOpenFindTutor
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'demo-dashboard'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  if (!isOpen) return null;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMode('demo-dashboard');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 text-white flex items-center justify-between border-b border-slate-800">
          <BrandLogo variant="compact" size="sm" isReversed={true} />
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {authMode === 'demo-dashboard' ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                  JD
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Jordan Davis</h3>
                  <span className="text-[11px] text-emerald-600 font-semibold flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Student Account Active
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Upcoming 1-on-1 Sessions
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-blue-950">
                    <span>Calculus II (Taylor Series)</span>
                    <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded">Tomorrow 3:00 PM</span>
                  </div>
                  <p className="text-[11px] text-blue-800">Mentor: Dr. Liam MacLeod, PhD</p>
                  <div className="pt-2 flex items-center space-x-2">
                    <button className="px-3 py-1 bg-blue-600 text-white text-[11px] font-bold rounded-lg hover:bg-blue-500 transition cursor-pointer">
                      Join Virtual Classroom
                    </button>
                    <button className="px-3 py-1 bg-white border border-blue-200 text-blue-700 text-[11px] font-semibold rounded-lg hover:bg-blue-50 transition cursor-pointer">
                      View Whiteboard Notes
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onClose();
                    if (onOpenFindTutor) onOpenFindTutor();
                  }}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Book Another Subject Session</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {authMode === 'login' ? 'Student Sign In' : 'Create Student Account'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {authMode === 'login' 
                    ? 'Access your scheduled tutoring sessions, chat with your mentors, and view whiteboard notes.' 
                    : 'Join thousands of students building academic confidence with qualified 1-on-1 tutors.'}
                </p>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">
                    Student Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      placeholder="student@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center space-x-1.5 text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Remember me</span>
                  </label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Password reset link sent to demo account.'); }} className="text-blue-600 hover:underline">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>{authMode === 'login' ? 'Sign In to Portal' : 'Create Free Account'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="pt-2 text-center text-xs text-slate-500">
                {authMode === 'login' ? (
                  <span>
                    New student?{' '}
                    <button
                      onClick={() => setAuthMode('signup')}
                      className="text-blue-600 font-bold hover:underline cursor-pointer"
                    >
                      Create an account
                    </button>
                  </span>
                ) : (
                  <span>
                    Already registered?{' '}
                    <button
                      onClick={() => setAuthMode('login')}
                      className="text-blue-600 font-bold hover:underline cursor-pointer"
                    >
                      Sign in here
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
