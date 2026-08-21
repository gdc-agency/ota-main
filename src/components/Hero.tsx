import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  BookOpen, 
  Award, 
  Calendar, 
  Bell, 
  Search, 
  Layers, 
  User, 
  Clock,
  HelpCircle,
  FolderKanban,
  Check
} from 'lucide-react';

interface HeroProps {
  onOpenOrderModal: () => void;
  onOpenQuoteModal: () => void;
  onOpenLiveChat: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenOrderModal,
  onOpenQuoteModal,
  onOpenLiveChat
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-white pt-10 sm:pt-16 pb-14 sm:pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Soft Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-blue-200/40 via-cyan-100/30 to-indigo-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-bold shadow-xs">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
              <span>#1 Academic Help Platform in USA & Canada</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-slate-950 tracking-tight leading-[1.12]">
              Expert Academic Help.<br />
              <span className="text-blue-600">Better Grades.</span> Less Stress.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
              Get professional academic assistance from PhD experts. Plagiarism-free, on-time delivery, and 24/7 support you can count on.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onOpenOrderModal()}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base rounded-2xl shadow-xl shadow-blue-600/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>Order Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto px-7 py-4 bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-300 hover:border-blue-600 hover:text-blue-600 font-bold text-base rounded-2xl shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span>Hire a Tutor</span>
              </button>
            </div>

            {/* Micro reassurance */}
            <div className="flex items-center justify-center lg:justify-start space-x-4 text-xs font-semibold text-slate-500 pt-1">
              <div className="flex items-center space-x-1">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Privacy Guaranteed</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>250+ PhD Tutors</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Laptop + Smartphone Mockup (Canvas LMS & Grade 92% A+) */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            
            {/* Background Device Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/20 to-cyan-300/20 rounded-3xl blur-2xl transform scale-95" />

            {/* Laptop Mockup Container */}
            <div className="relative w-full max-w-[540px] bg-slate-950 rounded-2xl p-2 sm:p-2.5 shadow-2xl border border-slate-800">
              
              {/* Laptop Screen Bezel */}
              <div className="bg-[#18191c] rounded-xl overflow-hidden text-slate-200 text-xs font-sans shadow-inner">
                
                {/* Canvas Top Bar */}
                <div className="bg-[#24272c] px-3 py-2 flex items-center justify-between border-b border-slate-700/60">
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-[10px]">
                      c
                    </div>
                    <span className="font-bold text-white text-[11px] tracking-wide">canvas</span>
                    <span className="text-slate-400 text-[10px]">|</span>
                    <span className="text-slate-300 font-semibold text-[11px]">Dashboard</span>
                  </div>

                  <div className="flex items-center space-x-3 text-slate-400">
                    <Search className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
                    <Bell className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
                    <div className="w-5 h-5 rounded-full bg-blue-500/30 border border-blue-400 flex items-center justify-center text-blue-300 text-[9px] font-bold">
                      OTA
                    </div>
                  </div>
                </div>

                {/* Canvas Split Layout: Sidebar + Main Content */}
                <div className="flex min-h-[260px] sm:min-h-[290px]">
                  
                  {/* Canvas Left Navigation */}
                  <div className="w-14 sm:w-16 bg-[#1f2126] border-r border-slate-800 py-3 flex flex-col items-center space-y-4 text-[9px] text-slate-400 select-none">
                    <div className="flex flex-col items-center space-y-0.5 hover:text-slate-200 cursor-pointer">
                      <User className="w-3.5 h-3.5" />
                      <span>Account</span>
                    </div>
                    <div className="flex flex-col items-center space-y-0.5 text-blue-400 font-bold bg-slate-800/80 w-full py-1.5 border-l-2 border-blue-500 cursor-pointer">
                      <FolderKanban className="w-3.5 h-3.5" />
                      <span>Dashboard</span>
                    </div>
                    <div className="flex flex-col items-center space-y-0.5 hover:text-slate-200 cursor-pointer">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Courses</span>
                    </div>
                    <div className="flex flex-col items-center space-y-0.5 hover:text-slate-200 cursor-pointer">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Calendar</span>
                    </div>
                    <div className="flex flex-col items-center space-y-0.5 hover:text-slate-200 cursor-pointer">
                      <Clock className="w-3.5 h-3.5" />
                      <span>History</span>
                    </div>
                    <div className="flex flex-col items-center space-y-0.5 hover:text-slate-200 cursor-pointer">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Help</span>
                    </div>
                  </div>

                  {/* Canvas Main Dashboard Content */}
                  <div className="flex-1 p-3.5 sm:p-4 space-y-3 sm:space-y-4 bg-[#141518]">
                    
                    {/* Courses Header */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white tracking-wide">My Courses</span>
                      <span className="text-[10px] text-blue-400 font-semibold">Semester 2026</span>
                    </div>

                    {/* 3 Course Cards */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                      
                      {/* Course 1: Business Law */}
                      <div className="bg-[#1e2025] rounded-lg overflow-hidden border border-slate-700/60 shadow-sm">
                        <div className="h-10 sm:h-12 bg-gradient-to-r from-blue-700 to-indigo-800 flex items-end p-1.5">
                          <span className="text-[9px] font-bold text-white bg-black/40 px-1 rounded">LAW-301</span>
                        </div>
                        <div className="p-1.5 sm:p-2">
                          <div className="text-[10px] font-bold text-slate-200 truncate">Business Law</div>
                          <div className="text-[9px] text-emerald-400 font-semibold mt-0.5">Grade: 94% (A)</div>
                        </div>
                      </div>

                      {/* Course 2: Financial Accounting */}
                      <div className="bg-[#1e2025] rounded-lg overflow-hidden border border-slate-700/60 shadow-sm">
                        <div className="h-10 sm:h-12 bg-gradient-to-r from-cyan-700 to-blue-800 flex items-end p-1.5">
                          <span className="text-[9px] font-bold text-white bg-black/40 px-1 rounded">ACC-210</span>
                        </div>
                        <div className="p-1.5 sm:p-2">
                          <div className="text-[10px] font-bold text-slate-200 truncate">Fin. Accounting</div>
                          <div className="text-[9px] text-emerald-400 font-semibold mt-0.5">Grade: 96% (A+)</div>
                        </div>
                      </div>

                      {/* Course 3: Nursing Fundamentals */}
                      <div className="bg-[#1e2025] rounded-lg overflow-hidden border border-slate-700/60 shadow-sm">
                        <div className="h-10 sm:h-12 bg-gradient-to-r from-teal-700 to-emerald-800 flex items-end p-1.5">
                          <span className="text-[9px] font-bold text-white bg-black/40 px-1 rounded">NUR-105</span>
                        </div>
                        <div className="p-1.5 sm:p-2">
                          <div className="text-[10px] font-bold text-slate-200 truncate">Nursing Fund.</div>
                          <div className="text-[9px] text-emerald-400 font-semibold mt-0.5">Grade: 92% (A)</div>
                        </div>
                      </div>

                    </div>

                    {/* Canvas "To Do" Items */}
                    <div className="bg-[#1a1c21] rounded-lg p-2.5 border border-slate-800 space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block">To Do List (All Clear)</span>
                      
                      <div className="flex items-center justify-between text-[9px] text-slate-300 py-0.5 border-b border-slate-800/80">
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span className="truncate">Assignment - Marketing Plan</span>
                        </div>
                        <span className="text-slate-400 font-mono">100/100 pts</span>
                      </div>

                      <div className="flex items-center justify-between text-[9px] text-slate-300 py-0.5 border-b border-slate-800/80">
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span className="truncate">Quiz - Chapter 5 Calculus</span>
                        </div>
                        <span className="text-slate-400 font-mono">50/50 pts</span>
                      </div>

                      <div className="flex items-center justify-between text-[9px] text-slate-300 py-0.5">
                        <div className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span className="truncate">Discussion - Week 4 Forum</span>
                        </div>
                        <span className="text-slate-400 font-mono">25/25 pts</span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* Floating Smartphone Mockup (Current Grade 92% A+ with Chart) */}
            <div className="absolute -bottom-6 -right-2 sm:-right-4 w-36 sm:w-44 bg-white rounded-2xl p-2.5 sm:p-3 shadow-2xl border border-slate-200/90 transform rotate-1 hover:rotate-0 transition-transform duration-300 z-20">
              
              {/* Phone Speaker Notch */}
              <div className="w-8 h-1 bg-slate-300 rounded-full mx-auto mb-2" />

              <div className="space-y-2 text-center">
                <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  Current Grade
                </span>

                {/* Score Badge */}
                <div className="w-16 h-16 sm:w-18 sm:h-18 mx-auto rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 flex flex-col items-center justify-center text-white shadow-lg shadow-blue-500/30">
                  <span className="text-sm sm:text-base font-black leading-none">92%</span>
                  <span className="text-[10px] font-bold text-cyan-200 mt-0.5">A+</span>
                </div>

                <div className="flex items-center justify-center space-x-1 text-emerald-600 text-[10px] font-bold">
                  <TrendingUp className="w-3 h-3" />
                  <span>+18% GPA Growth</span>
                </div>

                {/* Mini Graph Indicator */}
                <div className="h-6 w-full flex items-end justify-between gap-1 px-1 pt-1">
                  <div className="w-full bg-blue-100 rounded-t h-[40%]" />
                  <div className="w-full bg-blue-200 rounded-t h-[60%]" />
                  <div className="w-full bg-blue-300 rounded-t h-[75%]" />
                  <div className="w-full bg-blue-500 rounded-t h-[90%]" />
                  <div className="w-full bg-blue-600 rounded-t h-[100%]" />
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
