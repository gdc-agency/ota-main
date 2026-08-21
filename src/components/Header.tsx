import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  Menu, 
  X, 
  Headphones, 
  GraduationCap,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  UserCheck,
  Award
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type AppPage = 'home' | 'about' | 'contact' | 'teas-help' | 'ged-help' | 'homework-help' | 'assignment-help' | 'essay-help';

interface HeaderProps {
  activeTab: AppPage;
  onNavigateTab: (tab: AppPage, sectionId?: string) => void;
  onOpenOrderModal: (service?: string) => void;
  onOpenQuoteModal: () => void;
  onOpenLiveChat: () => void;
  onOpenStudentPortal: () => void;
  onOpenDesignSystem?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigateTab,
  onOpenOrderModal,
  onOpenQuoteModal,
  onOpenLiveChat,
  onOpenStudentPortal,
  onOpenDesignSystem
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const servicesList = [
    { name: 'Homework Help', desc: 'Math, CS, Science & Engineering step-by-step', startingPrice: '$12', page: 'homework-help' },
    { name: 'Assignment Help', desc: 'Case studies, lab reports & capstones', startingPrice: '$14', page: 'assignment-help' },
    { name: 'Essay Help', desc: '100% human-written, 0% AI, peer-reviewed', startingPrice: '$14', page: 'essay-help' },
    { name: 'ATI TEAS 7 Help', desc: 'Guaranteed 90%+ Exemplary score (Proctored/Remote)', startingPrice: '$29', page: 'teas-help' },
    { name: 'GED Exam Help', desc: 'Pass all 4 subjects in 24-48 hrs (165+ College Ready)', startingPrice: '$25', page: 'ged-help' },
    { name: 'Online Exam Help', desc: 'Midterms, finals & proctored quizzes', startingPrice: '$25' },
    { name: 'Online Classes Help', desc: 'Weekly portal attendance & coursework', startingPrice: '$15/hr' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-xs font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* 1. Top Mini Announcement & Contact Bar */}
      <div className="bg-[#0b192c] text-slate-300 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: USA & Canada Flags */}
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs">
            <span className="text-base leading-none">🇺🇸 🇨🇦</span>
            <span className="font-semibold text-slate-200">
              USA & Canada's Trusted Academic Support Platform
            </span>
          </div>

          {/* Right: 24/7 Live Support, Phone, WhatsApp */}
          <div className="flex items-center space-x-4 sm:space-x-6 text-[11px] sm:text-xs">
            <button
              onClick={onOpenLiveChat}
              className="hidden sm:flex items-center space-x-1 text-slate-300 hover:text-blue-400 transition cursor-pointer"
            >
              <Headphones className="w-3.5 h-3.5 text-cyan-400" />
              <span>24/7 Live Support</span>
            </button>

            <a
              href="tel:+18884094995"
              className="flex items-center space-x-1.5 text-slate-200 hover:text-white font-semibold transition"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>+1 (888) 409-4995</span>
            </a>

            <a
              href="https://wa.me/18884094995?text=Hello%20OnlineTutorsAssist,%20I%20need%20academic%20assistance."
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center space-x-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>

        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <BrandLogo 
              size="md"
              showSubtitle={true}
              onClick={() => onNavigateTab('home')}
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-sm font-semibold text-slate-700">
            <button
              onClick={() => onNavigateTab('home')}
              className={`px-3 py-2 rounded-lg transition cursor-pointer ${
                activeTab === 'home' 
                  ? 'text-blue-600 font-bold bg-blue-50/80' 
                  : 'hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            {/* Services Dropdown */}
            <div className="relative" onMouseLeave={() => setServicesDropdownOpen(false)}>
              <button
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onClick={() => onNavigateTab('home', 'services')}
                className="px-3 py-2 rounded-lg hover:text-blue-600 hover:bg-slate-50 flex items-center space-x-1 transition cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {servicesDropdownOpen && (
                <div 
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                  className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 animate-in fade-in slide-in-from-top-2 duration-150 z-50"
                >
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1 mb-1">
                    Popular Services
                  </div>
                  {servicesList.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setServicesDropdownOpen(false);
                        if (s.page) {
                          onNavigateTab(s.page as AppPage);
                        } else {
                          onOpenOrderModal(s.name);
                        }
                      }}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 transition flex items-center justify-between group cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-blue-600 flex items-center space-x-1.5">
                          <span>{s.name}</span>
                          {s.page === 'teas-help' && (
                            <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-800 text-[9px] font-black rounded uppercase">
                              90%+ Guarantee
                            </span>
                          )}
                          {s.page === 'ged-help' && (
                            <span className="px-1.5 py-0.2 bg-blue-100 text-blue-800 text-[9px] font-black rounded uppercase">
                              24-48h Pass
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500">{s.desc}</div>
                      </div>
                      <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                        {s.startingPrice}
                      </span>
                    </button>
                  ))}
                  <div className="mt-2 pt-2 border-t border-slate-100 px-3">
                    <button 
                      onClick={() => {
                        setServicesDropdownOpen(false);
                        onNavigateTab('home', 'services');
                      }}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
                    >
                      <span>Explore all academic services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => onNavigateTab('homework-help')}
              className={`px-3 py-2 rounded-lg font-bold text-xs transition cursor-pointer flex items-center space-x-1 ${
                activeTab === 'homework-help'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              <span>Homework Help</span>
            </button>

            <button
              onClick={() => onNavigateTab('assignment-help')}
              className={`px-3 py-2 rounded-lg font-bold text-xs transition cursor-pointer flex items-center space-x-1 ${
                activeTab === 'assignment-help'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              <span>Assignment Help</span>
            </button>

            <button
              onClick={() => onNavigateTab('essay-help')}
              className={`px-3 py-2 rounded-lg font-bold text-xs transition cursor-pointer flex items-center space-x-1 ${
                activeTab === 'essay-help'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              <span>Essay Help</span>
            </button>

            <button
              onClick={() => onNavigateTab('teas-help')}
              className={`px-3 py-2 rounded-lg font-bold text-xs transition cursor-pointer flex items-center space-x-1 ${
                activeTab === 'teas-help'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>TEAS Help</span>
              <span className="bg-emerald-500 text-white text-[9px] px-1.5 py-0.2 rounded-full font-black ml-0.5">
                90%+
              </span>
            </button>

            <button
              onClick={() => onNavigateTab('ged-help')}
              className={`px-3 py-2 rounded-lg font-bold text-xs transition cursor-pointer flex items-center space-x-1 ${
                activeTab === 'ged-help'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200/80'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-sky-600" />
              <span>GED Help</span>
              <span className="bg-sky-600 text-white text-[9px] px-1.5 py-0.2 rounded-full font-black ml-0.5">
                Pass
              </span>
            </button>

            <button
              onClick={() => onNavigateTab('home', 'tutors')}
              className="px-3 py-2 rounded-lg text-blue-700 bg-blue-50/60 hover:bg-blue-100/70 font-bold transition flex items-center space-x-1 cursor-pointer"
            >
              <span>Hire a Tutor</span>
            </button>

            <button
              onClick={() => onNavigateTab('home', 'how-it-works')}
              className="px-3 py-2 rounded-lg hover:text-blue-600 hover:bg-slate-50 transition cursor-pointer"
            >
              How It Works
            </button>

            <button
              onClick={() => onNavigateTab('home', 'reviews')}
              className="px-3 py-2 rounded-lg hover:text-blue-600 hover:bg-slate-50 transition cursor-pointer"
            >
              Reviews
            </button>

            <button
              onClick={() => onNavigateTab('contact')}
              className={`px-3 py-2 rounded-lg transition cursor-pointer ${
                activeTab === 'contact' 
                  ? 'text-blue-600 font-bold bg-blue-50/80' 
                  : 'hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={onOpenStudentPortal}
              className="px-4 py-2 text-xs font-bold text-blue-700 bg-blue-50/80 hover:bg-blue-100/80 rounded-xl border border-blue-200/80 transition cursor-pointer"
            >
              Log In
            </button>

            <button
              onClick={() => onOpenOrderModal()}
              className="px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md shadow-blue-600/25 transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              Order Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => onOpenOrderModal()}
              className="px-3 py-1.5 text-xs font-bold text-white bg-blue-600 rounded-lg shadow-sm"
            >
              Order Now
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2 duration-150">
          <button
            onClick={() => {
              onNavigateTab('home');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-bold text-slate-900 rounded-lg hover:bg-slate-50"
          >
            Home
          </button>
          <button
            onClick={() => {
              onNavigateTab('homework-help');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-bold text-blue-700 bg-blue-50/70 rounded-lg flex items-center justify-between"
          >
            <span>Homework Help</span>
            <span className="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-black rounded-full">
              Step-by-Step
            </span>
          </button>
          <button
            onClick={() => {
              onNavigateTab('assignment-help');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-bold text-blue-700 bg-blue-50/70 rounded-lg flex items-center justify-between"
          >
            <span>Assignment Help</span>
            <span className="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-black rounded-full">
              Rubrics
            </span>
          </button>
          <button
            onClick={() => {
              onNavigateTab('essay-help');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-bold text-blue-700 bg-blue-50/70 rounded-lg flex items-center justify-between"
          >
            <span>Essay Help</span>
            <span className="px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-black rounded-full">
              0% AI
            </span>
          </button>
          <button
            onClick={() => {
              onNavigateTab('teas-help');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-bold text-emerald-700 bg-emerald-50 rounded-lg flex items-center justify-between"
          >
            <span>ATI TEAS 7 Exam Help</span>
            <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-black rounded-full">
              90%+ Guarantee
            </span>
          </button>
          <button
            onClick={() => {
              onNavigateTab('ged-help');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-bold text-sky-700 bg-sky-50 rounded-lg flex items-center justify-between"
          >
            <span>GED Exam Help</span>
            <span className="px-2 py-0.5 bg-sky-600 text-white text-[10px] font-black rounded-full">
              24-48h Pass
            </span>
          </button>
          <button
            onClick={() => {
              onNavigateTab('home', 'tutors');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 rounded-lg hover:bg-slate-50"
          >
            Hire a Tutor
          </button>
          <button
            onClick={() => {
              onNavigateTab('home', 'services');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 rounded-lg hover:bg-slate-50"
          >
            All Services
          </button>
          <button
            onClick={() => {
              onNavigateTab('home', 'how-it-works');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 rounded-lg hover:bg-slate-50"
          >
            How It Works
          </button>
          <button
            onClick={() => {
              onNavigateTab('home', 'reviews');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 rounded-lg hover:bg-slate-50"
          >
            Reviews
          </button>
          <button
            onClick={() => {
              onNavigateTab('contact');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 rounded-lg hover:bg-slate-50"
          >
            Contact Us
          </button>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStudentPortal();
              }}
              className="w-full py-2.5 text-xs font-bold text-blue-700 bg-blue-50 rounded-xl text-center"
            >
              Log In to Student Portal
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrderModal();
              }}
              className="w-full py-2.5 text-xs font-bold text-white bg-blue-600 rounded-xl text-center shadow-md"
            >
              Order Now
            </button>
          </div>
        </div>
      )}

    </header>
  );
};
