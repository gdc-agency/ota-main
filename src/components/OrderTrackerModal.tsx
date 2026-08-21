import React, { useState } from 'react';
import { 
  Search, 
  X, 
  CheckCircle2, 
  Clock, 
  Download, 
  ShieldCheck, 
  MessageSquare, 
  Send, 
  RotateCcw, 
  User, 
  GraduationCap, 
  FileText, 
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { DEMO_TRACKER_ORDERS } from '../data/mockData';
import { OrderData } from '../types';

interface TrackerProps {
  isOpen: boolean;
  onClose: () => void;
  ordersList: OrderData[];
  initialOrderId?: string;
}

export const OrderTrackerModal: React.FC<TrackerProps> = ({
  isOpen,
  onClose,
  ordersList,
  initialOrderId = 'OTA-8942'
}) => {
  const [searchId, setSearchId] = useState<string>(initialOrderId);
  const [activeTab, setActiveTab] = useState<'progress' | 'chat' | 'files'>('progress');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'tutor', text: 'Hello! I am Dr. Elena Rostova. I have synthesized 18 peer-reviewed clinical articles for your nursing analysis.', time: '10:15 AM' },
    { sender: 'student', text: 'Great! Please ensure APA 7th headers and PICOT question format are strictly followed.', time: '10:30 AM' },
    { sender: 'tutor', text: 'Confirmed! The conceptual framework and PRISMA diagram are fully integrated.', time: '01:45 PM' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [revisionRequested, setRevisionRequested] = useState(false);
  const [revisionNotes, setRevisionNotes] = useState('');
  const [showRevisionModal, setShowRevisionModal] = useState(false);

  if (!isOpen) return null;

  // Lookup order
  const foundUserOrder = ordersList.find(o => o.orderId.toUpperCase() === searchId.trim().toUpperCase());
  const foundDemoOrder = DEMO_TRACKER_ORDERS[searchId.trim().toUpperCase()] || (searchId.trim() === '' ? DEMO_TRACKER_ORDERS['OTA-8942'] : null);

  const activeOrder = foundUserOrder || foundDemoOrder || DEMO_TRACKER_ORDERS['OTA-8942'];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMsg = {
      sender: 'student',
      text: inputMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, newMsg]);
    setInputMessage('');

    // Tutor simulated automated reply
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'tutor',
          text: `Thank you for the update! I have logged your note: "${newMsg.text.slice(0, 40)}..." and am ensuring strict alignment with your rubric.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1000);
  };

  const handleSendRevision = () => {
    if (!revisionNotes.trim()) return;
    setRevisionRequested(true);
    setShowRevisionModal(false);
    alert('Your revision request has been forwarded to your assigned tutor with priority queue status.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8">
        
        {/* Modal Top Bar */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-['Outfit'] text-white">
                Live Student Portal & Order Tracker
              </h3>
              <p className="text-xs text-slate-400">
                Track milestones, chat with your assigned tutor, and download files
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Search & Selector Bar */}
        <div className="bg-slate-100 p-4 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-slate-600 shrink-0">Enter Order ID:</span>
            <div className="relative flex-1 sm:w-48">
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value.toUpperCase())}
                placeholder="e.g. OTA-8942"
                className="w-full text-xs font-mono font-bold py-1.5 px-3 bg-white border border-slate-300 rounded-lg text-slate-900 uppercase focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-500 hidden sm:inline">Try Demo:</span>
            <button
              onClick={() => setSearchId('OTA-8942')}
              className="px-2.5 py-1 bg-white border border-slate-300 rounded-lg font-mono font-bold text-blue-600 hover:bg-blue-50 transition"
            >
              OTA-8942
            </button>
            {ordersList.map(o => (
              <button
                key={o.orderId}
                onClick={() => setSearchId(o.orderId)}
                className="px-2.5 py-1 bg-blue-600 text-white rounded-lg font-mono font-bold hover:bg-blue-700 transition"
              >
                {o.orderId}
              </button>
            ))}
          </div>
        </div>

        {/* Active Order Details Banner */}
        <div className="p-6 bg-slate-50 border-b border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                  {activeOrder.academicLevel || 'Master\'s Level'}
                </span>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded flex items-center">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  0% AI / Originality Verified
                </span>
              </div>
              <h4 className="text-base font-bold font-['Outfit'] text-slate-900 mt-2">
                {activeOrder.topic || 'Nurse Retention Strategies in Intensive Care Units'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Subject: {activeOrder.subject || 'Nursing'} • {activeOrder.pages || 6} Pages • Deadline: {activeOrder.deadline || 'Tomorrow at 5:00 PM'}
              </p>
            </div>

            {/* Tutor Badge */}
            <div className="flex items-center space-x-3 bg-white p-3 rounded-2xl border border-slate-200 shrink-0">
              <img
                src={activeOrder.assignedTutor?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80'}
                alt="Tutor"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-500"
              />
              <div>
                <span className="text-xs font-bold text-slate-900 block">
                  {activeOrder.assignedTutor?.name || 'Dr. Elena Rostova'}
                </span>
                <span className="text-[11px] text-blue-600 font-medium block">
                  Assigned PhD Lead Tutor
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Tabs inside Portal */}
          <div className="flex items-center space-x-2 mt-6 border-b border-slate-200">
            <button
              onClick={() => setActiveTab('progress')}
              className={`pb-2 px-3 text-xs font-bold border-b-2 transition ${
                activeTab === 'progress'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Order Milestones & Timeline
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`pb-2 px-3 text-xs font-bold border-b-2 transition flex items-center space-x-1.5 ${
                activeTab === 'chat'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Direct Tutor Messaging ({chatMessages.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('files')}
              className={`pb-2 px-3 text-xs font-bold border-b-2 transition flex items-center space-x-1.5 ${
                activeTab === 'files'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Deliverables & Turnitin</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Progress Timeline */}
        {activeTab === 'progress' && (
          <div className="p-6 space-y-6 max-h-[50vh] overflow-y-auto">
            
            {/* Progress Percentage Bar */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
                <span>Overall Completion Status</span>
                <span className="text-blue-600 font-extrabold">{activeOrder.progressPercent || 85}% Completed</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500" 
                  style={{ width: `${activeOrder.progressPercent || 85}%` }}
                />
              </div>
            </div>

            {/* Milestone Steps */}
            <div className="space-y-4">
              {(activeOrder.steps || [
                { name: 'Order Received & Instructions Verified', completed: true, timestamp: 'Aug 14, 09:30 AM' },
                { name: 'Specialist PhD Tutor Allocated', completed: true, timestamp: 'Aug 14, 09:45 AM' },
                { name: 'Scholarly Literature Review & Outline Built', completed: true, timestamp: 'Aug 14, 01:15 PM' },
                { name: 'Coursework Drafting & Citation Synthesis', completed: true, timestamp: 'Aug 14, 06:40 PM' },
                { name: 'Turnitin Quality & Originality Certification', completed: true, timestamp: 'Aug 14, 08:20 PM' },
                { name: 'Final Sign-off & Student Download Delivery', completed: false, timestamp: 'Pending Final Inspection' }
              ]).map((st: any, idx: number) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    st.completed ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {st.completed ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-3.5 h-3.5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h5 className={`text-xs font-bold ${st.completed ? 'text-slate-900' : 'text-slate-500'}`}>
                        {st.name}
                      </h5>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {st.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Tab 2: Direct Tutor Chat */}
        {activeTab === 'chat' && (
          <div className="p-6 flex flex-col h-[400px]">
            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4">
              {chatMessages.map((msg, mIdx) => (
                <div
                  key={mIdx}
                  className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-md rounded-2xl px-4 py-2.5 text-xs ${
                      msg.sender === 'student'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <span className={`text-[10px] block mt-1 ${
                      msg.sender === 'student' ? 'text-blue-200 text-right' : 'text-slate-400'
                    }`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2 pt-2 border-t border-slate-200">
              <input
                type="text"
                placeholder="Ask Dr. Elena a question or provide extra notes..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
              <button
                type="submit"
                className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Deliverable Files */}
        {activeTab === 'files' && (
          <div className="p-6 space-y-4 max-h-[50vh] overflow-y-auto">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-7 h-7 text-emerald-600" />
                <div>
                  <h5 className="text-xs font-bold text-emerald-950">
                    Official Turnitin Originality Certificate
                  </h5>
                  <p className="text-[11px] text-emerald-700">
                    0.0% Similarity Index • 0.0% AI Detected
                  </p>
                </div>
              </div>
              <button
                onClick={() => alert('Downloading official Turnitin Plagiarism Certificate PDF...')}
                className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-emerald-700 flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>

            {/* Coursework Document */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="w-7 h-7 text-blue-600" />
                <div>
                  <h5 className="text-xs font-bold text-slate-900">
                    {activeOrder.orderId}_Final_Deliverable_APA7.docx
                  </h5>
                  <p className="text-[11px] text-slate-500">
                    Includes Cover Page, Abstract, Discussion, and References
                  </p>
                </div>
              </div>
              <button
                onClick={() => alert('Downloading completed coursework document (.docx)...')}
                className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-blue-700 flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>DOCX</span>
              </button>
            </div>

            {/* Revision Trigger */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div className="text-xs text-slate-600">
                Need edits or instructor rubric updates?
              </div>
              <button
                onClick={() => setShowRevisionModal(true)}
                className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Request Free Revision</span>
              </button>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            24/7 Coordinator Hotline: <strong>+1 (800) 555-0199</strong>
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl hover:bg-slate-700"
          >
            Close Portal
          </button>
        </div>

      </div>

      {/* Revision Request Submodal */}
      {showRevisionModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <h4 className="text-base font-bold font-['Outfit'] text-slate-900">
              Request Free Academic Revision
            </h4>
            <p className="text-xs text-slate-600">
              Please specify the exact section, instructor feedback, or formatting details you would like your tutor to update:
            </p>
            <textarea
              rows={4}
              placeholder="e.g. Please expand the qualitative methodology in Section 2 and add 3 additional 2025 citations..."
              value={revisionNotes}
              onChange={(e) => setRevisionNotes(e.target.value)}
              className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowRevisionModal(false)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button
                onClick={handleSendRevision}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm"
              >
                Submit Revision
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
