import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  FileText, 
  RefreshCw, 
  Lock, 
  CheckCircle2, 
  Scale, 
  GraduationCap, 
  Mail, 
  Phone,
  AlertCircle,
  HelpCircle,
  Download
} from 'lucide-react';

export type LegalTab = 'privacy' | 'refund' | 'terms' | 'honorCode';

interface LegalPagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTab;
  onOpenContact?: () => void;
}

export const LegalPagesModal: React.FC<LegalPagesModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'privacy',
  onOpenContact
}) => {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8 max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              {activeTab === 'privacy' && <Lock className="w-5 h-5" />}
              {activeTab === 'refund' && <RefreshCw className="w-5 h-5" />}
              {activeTab === 'terms' && <FileText className="w-5 h-5" />}
              {activeTab === 'honorCode' && <Scale className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-lg font-bold font-['Outfit'] text-white">
                Online Tutors Assist • Legal & Policies
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                www.onlinetutorsassist.com • Official Policy Documentation
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-100 px-6 py-2 border-b border-slate-200 flex items-center space-x-2 overflow-x-auto shrink-0 text-xs font-bold">
          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'privacy'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Privacy Policy</span>
          </button>

          <button
            onClick={() => setActiveTab('refund')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'refund'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refund & Grade Guarantee</span>
          </button>

          <button
            onClick={() => setActiveTab('terms')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'terms'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Terms and Conditions</span>
          </button>

          <button
            onClick={() => setActiveTab('honorCode')}
            className={`px-4 py-2 rounded-xl transition flex items-center space-x-2 whitespace-nowrap ${
              activeTab === 'honorCode'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Academic Honor Code</span>
          </button>
        </div>

        {/* Scrollable Policy Body */}
        <div className="p-6 sm:p-8 overflow-y-auto text-slate-700 text-sm leading-relaxed space-y-6">
          
          {/* ================= 1. PRIVACY POLICY ================= */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                  Updated: August 2026 • Strict Student Anonymity
                </span>
                <h2 className="text-2xl font-black font-['Outfit'] text-slate-900 mt-2">
                  Student Privacy & Data Protection Policy
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  At Online Tutors Assist (www.onlinetutorsassist.com), student privacy, confidentiality, and institutional data security are our highest priorities.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 bg-blue-50/60 border border-blue-200 rounded-2xl">
                  <ShieldCheck className="w-5 h-5 text-blue-600 mb-1" />
                  <h4 className="text-xs font-bold text-slate-900">256-Bit SSL Encryption</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">All transmissions, files, and credentials are encrypted in transit and at rest.</p>
                </div>
                <div className="p-3.5 bg-emerald-50/60 border border-emerald-200 rounded-2xl">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mb-1" />
                  <h4 className="text-xs font-bold text-slate-900">Zero Repository Submissions</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">Drafts and model materials are never stored in public Turnitin or AI databases.</p>
                </div>
                <div className="p-3.5 bg-purple-50/60 border border-purple-200 rounded-2xl">
                  <Lock className="w-5 h-5 text-purple-600 mb-1" />
                  <h4 className="text-xs font-bold text-slate-900">Strict Non-Disclosure</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">All USA & Canada PhD mentors are bound by rigorous legal NDAs.</p>
                </div>
              </div>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">1. Information We Collect</h3>
                <p>
                  We collect information necessary to coordinate tutoring, portal completion, and exam preparation services:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                  <li><strong>Contact Details:</strong> Full name/student alias, email address, phone/WhatsApp number for delivery notifications.</li>
                  <li><strong>Academic Scope:</strong> Course syllabus, assignment rubrics, problem sets, exam dates, target grades, and LMS platform specifications.</li>
                  <li><strong>Payment Information:</strong> Financial transactions are processed via PCI-DSS compliant gateways (Stripe, PayPal). We never store raw credit card numbers.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">2. Non-Disclosure & Anti-Plagiarism Protocol</h3>
                <p>
                  We enforce a strict <strong>Zero Third-Party Sharing Policy</strong>. Your academic identity, university affiliation, and uploaded documents will never be sold, leased, or disclosed to university administrations, professors, or advertising networks.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">3. Data Deletion & Privacy Inquiries</h3>
                <p>
                  Students may request the permanent deletion of their order history, uploaded files, and student account records at any time by contacting our Privacy Officer at <span className="font-mono font-semibold text-blue-600">privacy@onlinetutorsassist.com</span>.
                </p>
              </section>
            </div>
          )}

          {/* ================= 2. REFUND POLICY ================= */}
          {activeTab === 'refund' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Grade A (90%+) Guarantee & Full Refund Protection
                </span>
                <h2 className="text-2xl font-black font-['Outfit'] text-slate-900 mt-2">
                  Refund, Revision & Satisfaction Guarantee Policy
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  We stand 100% behind the quality and academic rigor of our USA & Canada faculty.
                </p>
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <h4 className="text-sm font-bold text-emerald-950">Our 100% Grade A / 90%+ Commitment</h4>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  If an order delivered by our verified faculty fails to meet the provided grading rubric, score criteria, or pass thresholds on supported certifications/exams, you are fully entitled to free priority revisions or a structured refund according to our policy terms.
                </p>
              </div>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">1. 14-Day Free Unlimited Revision Window</h3>
                <p>
                  If you require adjustments to align with professor feedback, rubric milestones, or formatting nuances:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                  <li>Revisions are performed <strong>100% free of charge</strong> within 14 calendar days of final delivery.</li>
                  <li>Turnaround for standard revision requests is 12–24 hours (or 6 hours for emergency orders).</li>
                  <li>Revisions are handled directly by the original faculty scholar or escalated to a Senior Department Chair.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">2. Eligibility for Full / Partial Refunds</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                    <span className="font-bold text-slate-900 block">100% Full Refund:</span>
                    <p className="text-slate-600">Late delivery without prior mutual agreement, unresolvable quality failure, or tutor cancellation before assignment kickoff.</p>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                    <span className="font-bold text-slate-900 block">Partial / Pro-Rated Refund:</span>
                    <p className="text-slate-600">Multi-week LMS courses cancelled midway, partial grade discrepancies, or mutual adjustments during milestone reviews.</p>
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">3. Refund Processing Timeline</h3>
                <p>
                  Approved refunds are credited back to your original payment method (Credit Card, PayPal, Apple Pay) within <strong>3 to 5 business days</strong>. Submit claims directly to <span className="font-mono font-semibold text-blue-600">refunds@onlinetutorsassist.com</span>.
                </p>
              </section>
            </div>
          )}

          {/* ================= 3. TERMS & CONDITIONS ================= */}
          {activeTab === 'terms' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200">
                  Terms of Service & Usage Agreement
                </span>
                <h2 className="text-2xl font-black font-['Outfit'] text-slate-900 mt-2">
                  Terms & Conditions of Service
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  By accessing www.onlinetutorsassist.com or engaging our tutoring services, you agree to the following terms.
                </p>
              </div>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">1. Educational Assistance Scope</h3>
                <p>
                  Online Tutors Assist provides academic mentorship, coursework coaching, syllabus navigation, model solutions, exam preparation guides, and research advisory. All materials provided by our tutors are intended as instructional reference models to facilitate subject mastery.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">2. Account Information & Portal Security</h3>
                <p>
                  Students utilizing our full-course navigation or portal assistance services (e.g. Canvas, Blackboard, StraighterLine) are responsible for providing clear syllabus timelines. We adhere to enterprise-grade credential safeguards and will never share or alter unauthorized account parameters.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">3. Payment & Pricing Terms</h3>
                <p>
                  Prices are calculated transparently based on academic level, page/unit count, urgency deadline, and expert tier. Any custom add-ons or modifications requested outside the original brief may be subject to supplemental quotes.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">4. Intellectual Property & Originality</h3>
                <p>
                  Every draft, solution set, and study pack is written from scratch. We guarantee human-authored work verified against Turnitin similarity checks and AI detection systems.
                </p>
              </section>
            </div>
          )}

          {/* ================= 4. ACADEMIC HONOR CODE ================= */}
          {activeTab === 'honorCode' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-widest bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                  Ethical Educational Support Standards
                </span>
                <h2 className="text-2xl font-black font-['Outfit'] text-slate-900 mt-2">
                  Academic Integrity & Fair Use Honor Code
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Our commitment to academic excellence, ethical tutoring, and student empowerment.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Purpose of Our Educational Assistance
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Higher education is demanding, and students balance rigorous coursework with employment and personal obligations. Our mission is to bridge academic gaps, provide step-by-step guidance, and model scholarly excellence so students can succeed with confidence.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900">Honor Code Commitments:</h4>
                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Rigorous Pedagogy:</strong> Solutions include detailed explanations, formula derivations, and verified academic citations.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Originality First:</strong> 0% AI generation, 0% plagiarism, and authentic citations adhering to APA, MLA, Chicago, or Harvard standards.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Respect for Institutional Guidelines:</strong> We work to align with your instructor's specific rubrics and course outcomes.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-slate-100 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-4 text-xs text-slate-500">
            <span className="flex items-center">
              <Mail className="w-3.5 h-3.5 mr-1 text-blue-600" />
              support@onlinetutorsassist.com
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center">
              <Phone className="w-3.5 h-3.5 mr-1 text-blue-600" />
              +1 (800) 555-0199
            </span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            {onOpenContact && (
              <button
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-xl border border-slate-300 transition w-full sm:w-auto"
              >
                Contact Support
              </button>
            )}
            <button
              onClick={onClose}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow transition w-full sm:w-auto"
            >
              Close Policy Viewer
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
