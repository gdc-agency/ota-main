import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Headphones, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Zap, 
  ExternalLink,
  ShieldCheck,
  Settings,
  Globe,
  RefreshCw,
  HelpCircle,
  MessageSquare
} from 'lucide-react';

interface LiveChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  onOpenOrderModal: () => void;
}

export const LiveChatWidget: React.FC<LiveChatWidgetProps> = ({
  isOpen,
  onClose,
  onOpen,
  onOpenOrderModal
}) => {
  const [activeTab, setActiveTab] = useState<'instant' | 'tawk' | 'whatsapp'>('instant');
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: 'Hi there! 👋 Welcome to Online Tutors Assist (www.onlinetutorsassist.com). I am Dr. Sarah Jennings, Senior Academic Coordinator. How can I help with your online courses, exams, or tutor match today?',
      time: 'Just now'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Tawk.to Configuration State
  const [tawkPropertyId, setTawkPropertyId] = useState('64b8a21f94cf5d49dc651fa2'); // Default / customizable property ID
  const [tawkWidgetId, setTawkWidgetId] = useState('1h5r4c8km'); // Default / customizable widget ID
  const [isTawkLoaded, setIsTawkLoaded] = useState(false);
  const [tawkConnecting, setTawkConnecting] = useState(false);
  const [showTawkSettings, setShowTawkSettings] = useState(false);

  // Load Tawk.to Script dynamically on demand
  const initializeTawkTo = (propertyId: string, widgetId: string) => {
    if (!propertyId || !widgetId) return;

    setTawkConnecting(true);

    try {
      // Remove any existing tawk scripts
      const existingScript = document.getElementById('tawk-to-script');
      if (existingScript) {
        existingScript.remove();
      }

      // @ts-ignore
      window.Tawk_API = window.Tawk_API || {};
      // @ts-ignore
      window.Tawk_LoadStart = new Date();

      const s1 = document.createElement('script');
      s1.id = 'tawk-to-script';
      s1.async = true;
      s1.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
      s1.charset = 'UTF-8';
      s1.setAttribute('crossorigin', '*');

      s1.onload = () => {
        setIsTawkLoaded(true);
        setTawkConnecting(false);
        // @ts-ignore
        if (window.Tawk_API && typeof window.Tawk_API.maximize === 'function') {
          // @ts-ignore
          window.Tawk_API.maximize();
        }
      };

      s1.onerror = () => {
        setTawkConnecting(false);
        // Fallback gracefully
      };

      document.head.appendChild(s1);
    } catch (err) {
      console.warn('Tawk.to initialization notice:', err);
      setTawkConnecting(false);
    }
  };

  const quickPrompts = [
    'How much for a 4-page undergraduate essay in 3 days?',
    'Can you help with my Canvas / Blackboard full course?',
    'How do you assist with Honorlock / Proctorio exams?',
    'Is your work 100% original with 0% AI on Turnitin?'
  ];

  const handleSend = (userText: string) => {
    if (!userText.trim()) return;

    const userMsg = {
      sender: 'user',
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = 'Thank you for reaching out! Our academic coordinators are available 24/7. We can match you with a vetted Master\'s or PhD specialist right away. You can also calculate your exact price with code FIRST20 for 20% off!';
      
      const lower = userText.toLowerCase();
      if (lower.includes('urgent') || lower.includes('6-hour') || lower.includes('hour') || lower.includes('deadline')) {
        reply = '⚡ Yes! We offer express 6-hour and 12-hour turnaround with our overnight emergency academic team. Select "6 Hours" on the calculator to get an instant tutor assignment!';
      } else if (lower.includes('canvas') || lower.includes('blackboard') || lower.includes('portal') || lower.includes('straighterline') || lower.includes('course')) {
        reply = '🎓 We specialize in full course completion on Canvas, Blackboard, StraighterLine, MyMathLab, and BioLab! Our faculty manages weekly discussion boards, assignments, labs, and quizzes with a Grade A (90%+) guarantee.';
      } else if (lower.includes('exam') || lower.includes('quiz') || lower.includes('honorlock') || lower.includes('proctorio') || lower.includes('proctor')) {
        reply = '🛡️ For monitored tests (Honorlock, Proctorio, Respondus, ProctorU), we provide comprehensive exam drill kits, high-yield cheat sheets, and 1-on-1 strategy coaching so you score 90%+ with zero stress.';
      } else if (lower.includes('original') || lower.includes('ai') || lower.includes('turnitin') || lower.includes('plagiarism')) {
        reply = '🛡️ Every order comes with a complimentary official Turnitin similarity and AI report (0% similarity & 0% AI). All work is 100% human-crafted by our PhD scholars!';
      } else if (lower.includes('how much') || lower.includes('price') || lower.includes('cost') || lower.includes('rate')) {
        reply = '💰 Our rates start from just $10.99/page for high school, $12.99/page for undergraduate, and $16.99/page for Master\'s. Use coupon FIRST20 at checkout for an instant 20% discount!';
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <>
      {/* Floating Widget Launcher Button on Bottom Right */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center space-x-3">
          <div 
            onClick={onOpen}
            className="hidden sm:flex items-center space-x-2 bg-slate-900 text-white text-xs font-bold py-2.5 px-4 rounded-2xl shadow-xl border border-slate-800 cursor-pointer hover:bg-slate-800 transition"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
            <span>24/7 Live Support & Tawk.to</span>
          </div>

          <button
            onClick={onOpen}
            className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition duration-150 relative group ring-4 ring-blue-600/20"
            aria-label="Open 24/7 live chat"
          >
            <MessageSquare className="w-7 h-7 text-white" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full ring-2 ring-white" />
          </button>
        </div>
      )}

      {/* Live Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-50 w-[95vw] sm:w-[420px] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[580px] animate-fade-in text-slate-800">
          
          {/* Drawer Header */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80"
                  alt="Coordinator"
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-500"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-slate-900" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="text-sm font-bold font-['Outfit'] text-white">
                    Dr. Sarah Jennings
                  </h4>
                  <span className="text-[10px] font-bold bg-blue-500/30 text-blue-300 px-1.5 py-0.2 rounded border border-blue-400/30">
                    Faculty Desk
                  </span>
                </div>
                <p className="text-[11px] text-emerald-400 flex items-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1 inline-block animate-pulse"></span>
                  Senior Academic Coordinator (Online)
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={() => setShowTawkSettings(!showTawkSettings)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                title="Tawk.to Integration Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat Channel Switcher Tabs */}
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center justify-between text-xs font-bold">
            <button
              onClick={() => {
                setActiveTab('instant');
                setShowTawkSettings(false);
              }}
              className={`px-3 py-1 rounded-xl transition flex items-center space-x-1.5 ${
                activeTab === 'instant'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Instant AI / Coordinator</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('tawk');
                if (!isTawkLoaded) {
                  initializeTawkTo(tawkPropertyId, tawkWidgetId);
                }
              }}
              className={`px-3 py-1 rounded-xl transition flex items-center space-x-1.5 ${
                activeTab === 'tawk'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Tawk.to Live</span>
            </button>

            <a
              href="https://wa.me/18005550199?text=Hello%20Online%20Tutors%20Assist,%20I%20need%20academic%20assistance"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1 rounded-xl text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition flex items-center space-x-1"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Tawk.to Settings Overlay */}
          {showTawkSettings && (
            <div className="p-4 bg-slate-900 text-white text-xs space-y-3 border-b border-slate-800">
              <div className="flex items-center justify-between">
                <span className="font-bold font-['Outfit'] text-sm text-blue-400">
                  Tawk.to Live Chat Configuration
                </span>
                <span className="text-[10px] text-slate-400">API Embed Ready</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Connect your official Tawk.to account Property ID & Widget ID to engage directly with your human agents in real-time.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Property ID
                  </label>
                  <input
                    type="text"
                    value={tawkPropertyId}
                    onChange={(e) => setTawkPropertyId(e.target.value)}
                    placeholder="e.g. 64b8a21f..."
                    className="w-full text-xs p-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Widget ID
                  </label>
                  <input
                    type="text"
                    value={tawkWidgetId}
                    onChange={(e) => setTawkWidgetId(e.target.value)}
                    placeholder="e.g. default / 1h5r4c8km"
                    className="w-full text-xs p-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => {
                    initializeTawkTo(tawkPropertyId, tawkWidgetId);
                    setActiveTab('tawk');
                    setShowTawkSettings(false);
                  }}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs flex items-center space-x-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Connect Tawk.to Script</span>
                </button>
                <button
                  onClick={() => setShowTawkSettings(false)}
                  className="text-slate-400 hover:text-white text-xs underline"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* ================= TAB 1: INSTANT AI / COORDINATOR ================= */}
          {activeTab === 'instant' && (
            <>
              {/* Trust Banner inside Chat */}
              <div className="bg-blue-50 px-4 py-1.5 text-[11px] text-blue-900 flex items-center justify-between border-b border-blue-100 shrink-0">
                <span className="font-semibold flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-blue-600" />
                  100% Confidential & Encrypted
                </span>
                <span className="font-bold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded">
                  Active Faculty Online
                </span>
              </div>

              {/* Chat Messages Area */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-blue-600 text-white rounded-br-none shadow-sm'
                          : 'bg-white text-slate-800 rounded-bl-none border border-slate-200 shadow-sm'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span className={`text-[9px] block mt-1 ${
                        msg.sender === 'user' ? 'text-blue-200 text-right' : 'text-slate-400'
                      }`}>
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center space-x-1.5 bg-white p-3 rounded-2xl rounded-bl-none border border-slate-200 w-24">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse delay-200"></span>
                  </div>
                )}
              </div>

              {/* Quick Prompts Carousel */}
              <div className="p-2 bg-white border-t border-slate-100 flex items-center space-x-1.5 overflow-x-auto scrollbar-none shrink-0">
                {quickPrompts.map((prompt, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="text-[11px] font-semibold bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 px-3 py-1 rounded-full whitespace-nowrap border border-slate-200 transition"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Chat Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputVal);
                }}
                className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2 shrink-0"
              >
                <input
                  type="text"
                  placeholder="Type your message or question..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="flex-1 text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

          {/* ================= TAB 2: TAWK.TO LIVE AGENT ================= */}
          {activeTab === 'tawk' && (
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center bg-slate-50 space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-md">
                <Globe className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-100 px-2.5 py-0.5 rounded-full">
                  Tawk.to Live Integration
                </span>
                <h3 className="text-lg font-bold font-['Outfit'] text-slate-900 mt-2">
                  Official Tawk.to Support Agent Channel
                </h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
                  Real-time live chat powered by Tawk.to. Our dedicated human academic advisors are standing by for course syllabi, exam dates, and tutor matching.
                </p>
              </div>

              <div className="p-3 bg-white border border-slate-200 rounded-2xl w-full max-w-xs text-left text-xs space-y-2">
                <div className="flex items-center justify-between text-slate-500">
                  <span>Status:</span>
                  <span className="font-bold text-emerald-600 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
                    {isTawkLoaded ? 'Tawk.to Connected' : 'Ready to Connect'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Property ID:</span>
                  <span className="font-mono text-[11px] text-slate-700">{tawkPropertyId.slice(0, 12)}...</span>
                </div>
              </div>

              <div className="w-full max-w-xs space-y-2">
                <button
                  type="button"
                  onClick={() => initializeTawkTo(tawkPropertyId, tawkWidgetId)}
                  disabled={tawkConnecting}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                >
                  <RefreshCw className={`w-4 h-4 ${tawkConnecting ? 'animate-spin' : ''}`} />
                  <span>{tawkConnecting ? 'Connecting to Tawk.to...' : (isTawkLoaded ? 'Re-open Tawk.to Widget' : 'Launch Tawk.to Live Agent')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTawkSettings(true)}
                  className="w-full py-2 text-xs text-slate-500 hover:text-slate-800 font-semibold"
                >
                  Configure Custom Tawk.to Property ID
                </button>
              </div>
            </div>
          )}

          {/* Drawer Footer Actions */}
          <div className="bg-slate-100 px-4 py-2.5 border-t border-slate-200 flex items-center justify-between text-[11px] shrink-0">
            <a
              href="https://wa.me/18005550199?text=Hello%20Online%20Tutors%20Assist,%20I%20need%20urgent%20academic%20assistance"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-700 font-bold hover:underline flex items-center"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1" />
              <span>WhatsApp Direct Hotline</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onOpenOrderModal();
              }}
              className="text-blue-700 font-bold hover:underline"
            >
              Open Order Form →
            </button>
          </div>

        </div>
      )}
    </>
  );
};
