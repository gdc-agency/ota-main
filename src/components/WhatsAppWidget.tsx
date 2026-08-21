import React, { useState } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  CheckCheck, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink, 
  QrCode,
  GraduationCap,
  Clock,
  Zap
} from 'lucide-react';

interface WhatsAppWidgetProps {
  onOpenOrderModal?: () => void;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ onOpenOrderModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');
  const [showQr, setShowQr] = useState(false);

  const phoneFormatted = "+1 (888) 409-4995";
  const whatsappNum = "18884094995";

  const quickQuestions = [
    {
      title: "Online Class & Portal Help",
      desc: "Canvas, Blackboard, StraighterLine full course completion",
      msg: "Hello! I need help completing my online class portal (Canvas/Blackboard). Can you provide a tutor quote?"
    },
    {
      title: "Proctored Exam Assistance",
      desc: "Honorlock, Proctorio, Respondus, Pearson VUE prep",
      msg: "Hello! I have an upcoming proctored exam/quiz. What is your preparation & coaching process?"
    },
    {
      title: "Certification Mastery (GED / NCLEX)",
      desc: "NCLEX, GED, CompTIA, Real Estate Licensing, TEAS",
      msg: "Hello! I am preparing for my professional certification exam and would like guaranteed pass guidance."
    },
    {
      title: "Urgent 6-Hour Emergency Order",
      desc: "Overnight dispatch with PhD faculty",
      msg: "Hello! I have an urgent academic deadline within 6 to 12 hours. Are tutors available immediately?"
    }
  ];

  const handleSendWhatsApp = (textToSend?: string) => {
    const text = textToSend || customMsg || "Hello Online Tutors Assist! I would like to speak with an academic coordinator regarding tutoring assistance.";
    const url = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      
      {/* Floating Action Button */}
      {!isOpen && (
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => setIsOpen(true)}
            className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/30 transition-all duration-200 group relative ring-4 ring-emerald-500/20"
            aria-label="Open WhatsApp Chat"
          >
            <MessageCircle className="w-7 h-7 text-white fill-white/10" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-300 rounded-full ring-2 ring-white animate-pulse" />
          </button>

          <div
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center space-x-2 bg-slate-900/90 backdrop-blur-md text-white text-xs font-semibold py-2 px-3.5 rounded-2xl shadow-lg border border-slate-800 cursor-pointer hover:bg-slate-800 transition"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>WhatsApp Coordinator Online</span>
          </div>
        </div>
      )}

      {/* WhatsApp Dialog Box */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-fade-in text-slate-800">
          
          {/* Header */}
          <div className="p-4 bg-emerald-600 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white ring-2 ring-white/50">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-300 rounded-full ring-2 ring-emerald-600" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-['Outfit'] text-white">
                  Online Tutors Assist WhatsApp
                </h4>
                <p className="text-[11px] text-emerald-100 flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  Typically replies within 2 minutes
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={() => setShowQr(!showQr)}
                className="p-1.5 text-emerald-100 hover:text-white hover:bg-emerald-700 rounded-lg transition"
                title="Scan QR Code"
              >
                <QrCode className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-emerald-100 hover:text-white hover:bg-emerald-700 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* QR Code view toggle */}
          {showQr ? (
            <div className="p-6 bg-slate-50 text-center space-y-3">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 inline-block">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https%3A%2F%2Fwa.me%2F18005550199%3Ftext%3DHello%20Online%20Tutors%20Assist"
                  alt="WhatsApp QR Code"
                  className="w-36 h-36 mx-auto rounded-lg"
                />
              </div>
              <p className="text-xs font-bold text-slate-800">
                Scan with your phone's camera to chat directly on WhatsApp
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                {phoneFormatted}
              </p>
              <button
                onClick={() => setShowQr(false)}
                className="text-xs text-emerald-600 font-bold hover:underline"
              >
                ← Back to quick topics
              </button>
            </div>
          ) : (
            /* Chat Content & Quick Selectors */
            <div className="p-4 space-y-3 max-h-[380px] overflow-y-auto bg-slate-50">
              
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm text-xs space-y-2">
                <p className="text-slate-700 leading-relaxed">
                  👋 <strong>Welcome to Online Tutors Assist!</strong> Our academic faculty & triage coordinators are ready on WhatsApp 24/7. Select a topic or type your custom coursework inquiry:
                </p>
                <div className="flex items-center text-[10px] text-slate-400 justify-end space-x-1">
                  <span>Verified WhatsApp Business</span>
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />
                </div>
              </div>

              {/* Quick Questions List */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block px-1">
                  Popular WhatsApp Inquiries:
                </span>
                {quickQuestions.map((q, qIdx) => (
                  <button
                    key={qIdx}
                    onClick={() => handleSendWhatsApp(q.msg)}
                    className="w-full text-left p-2.5 bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-300 rounded-xl transition group text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 group-hover:text-emerald-700">{q.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600" />
                    </div>
                    <span className="text-[11px] text-slate-500 block mt-0.5">{q.desc}</span>
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="pt-2">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Type a custom message for WhatsApp..."
                    value={customMsg}
                    onChange={(e) => setCustomMsg(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSendWhatsApp();
                    }}
                    className="w-full text-xs p-2.5 pr-10 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                  <button
                    onClick={() => handleSendWhatsApp()}
                    className="absolute right-1.5 p-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition"
                    title="Send to WhatsApp"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* Footer Bar */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1" />
              End-to-End Encrypted
            </span>
            <button
              onClick={() => {
                setIsOpen(false);
                if (onOpenOrderModal) onOpenOrderModal();
              }}
              className="text-blue-600 font-bold hover:underline"
            >
              Online Order Form →
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
