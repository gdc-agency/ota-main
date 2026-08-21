import React from 'react';
import { 
  GraduationCap, 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  ShieldCheck,
  Award
} from 'lucide-react';
import { AppPage } from './Header';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigateTab: (tab: AppPage, sectionId?: string) => void;
  onOpenOrderModal: (service?: string) => void;
  onOpenLiveChat: () => void;
  onOpenLegalModal: (type: 'terms' | 'privacy' | 'refund') => void;
  onOpenDesignSystem?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateTab,
  onOpenOrderModal,
  onOpenLiveChat,
  onOpenLegalModal,
  onOpenDesignSystem
}) => {
  return (
    <footer className="bg-[#0B192C] text-slate-400 font-['Plus_Jakarta_Sans',sans-serif] pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-slate-800">
          
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Logo */}
            <BrandLogo
              variant="reversed"
              size="md"
              showSubtitle={true}
              onClick={() => onNavigateTab('home')}
            />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Helping students in the USA & Canada achieve academic excellence with expert support, on-time delivery, and 100% original work.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="#facebook" 
                aria-label="Facebook"
                className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#twitter" 
                aria-label="Twitter"
                className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-sky-500 text-slate-300 hover:text-white flex items-center justify-center transition"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="#instagram" 
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#linkedin" 
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-blue-700 text-slate-300 hover:text-white flex items-center justify-center transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="#youtube" 
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onNavigateTab('home')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('about')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('home', 'how-it-works')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('home', 'reviews')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('contact')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Academic Solutions (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Academic Help
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onNavigateTab('homework-help')}
                  className="hover:text-blue-400 font-semibold transition cursor-pointer"
                >
                  Homework Help
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('assignment-help')}
                  className="hover:text-blue-400 font-semibold transition cursor-pointer"
                >
                  Assignment Help
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('essay-help')}
                  className="hover:text-blue-400 font-semibold transition cursor-pointer"
                >
                  Essay Help
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('teas-help')}
                  className="text-emerald-400 hover:text-emerald-300 font-bold transition cursor-pointer flex items-center space-x-1"
                >
                  <span>ATI TEAS 7 Help (90%+)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('ged-help')}
                  className="text-sky-400 hover:text-sky-300 font-bold transition cursor-pointer flex items-center space-x-1"
                >
                  <span>GED Exam Help (24h)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenOrderModal('Online Exam Help')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Online Exam Help
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenOrderModal('Online Classes Help')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Online Classes Help
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Subjects & Tutors (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Subjects & Tutors
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onNavigateTab('home', 'tutors')}
                  className="text-blue-400 hover:text-blue-300 font-bold transition cursor-pointer"
                >
                  Hire a Tutor
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('home', 'subjects')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Nursing & Health Care
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('home', 'subjects')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Business & Accounting
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('home', 'subjects')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Computer Science & Coding
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('home', 'subjects')}
                  className="hover:text-blue-400 transition cursor-pointer"
                >
                  Math & Engineering
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateTab('home', 'services')}
                  className="text-slate-300 hover:text-white font-semibold transition cursor-pointer"
                >
                  All Academic Services
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Us (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a 
                  href="tel:+18884094995"
                  className="flex items-center space-x-2 text-slate-300 hover:text-white transition"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>+1 (888) 409-4995</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:support@onlinetutorsassist.com"
                  className="flex items-center space-x-2 text-slate-300 hover:text-white transition"
                >
                  <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">support@onlinetutorsassist.com</span>
                </a>
              </li>
              <li>
                <button 
                  onClick={onOpenLiveChat}
                  className="flex items-center space-x-2 text-slate-300 hover:text-cyan-400 transition text-left cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Live Chat 24/7</span>
                </button>
              </li>
              <li>
                <div className="flex items-center space-x-2 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>New York, USA</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © 2026 OnlineTutorsAssist.com | All Rights Reserved
          </div>

          <div className="flex items-center space-x-6 text-xs">
            <button
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onOpenLegalModal('refund')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              Refund Policy
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
