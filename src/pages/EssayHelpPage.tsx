import React, { useState } from 'react';
import { 
  CheckCircle, 
  ShieldCheck, 
  Clock, 
  Award, 
  Sparkles, 
  ArrowRight, 
  FileText, 
  BookOpen, 
  Check, 
  Star, 
  FileCheck, 
  Percent, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Layers, 
  PenTool, 
  GraduationCap, 
  Quote, 
  BookMarked, 
  SearchCheck, 
  ArrowLeft,
  Sparkle,
  Library,
  Feather
} from 'lucide-react';
import { AppPage } from '../components/Header';

interface EssayHelpPageProps {
  onOpenOrderModal: (service?: string) => void;
  onOpenQuoteModal: () => void;
  onOpenLiveChat: () => void;
  onNavigateHome: () => void;
  onNavigateTab?: (tab: AppPage) => void;
}

export const EssayHelpPage: React.FC<EssayHelpPageProps> = ({
  onOpenOrderModal,
  onOpenQuoteModal,
  onOpenLiveChat,
  onNavigateHome,
  onNavigateTab
}) => {
  // Calculator state
  const [essayType, setEssayType] = useState('Argumentative Essay');
  const [academicLevel, setAcademicLevel] = useState<'college' | 'highschool' | 'master' | 'phd'>('college');
  const [urgency, setUrgency] = useState<'24h' | '48h' | '3d' | '7d'>('48h');
  const [pageCount, setPageCount] = useState(3);

  // Dynamic price calculation
  const getCalculatedPrice = () => {
    let baseRatePerPage = 14;
    if (academicLevel === 'highschool') baseRatePerPage = 11;
    if (academicLevel === 'college') baseRatePerPage = 15;
    if (academicLevel === 'master') baseRatePerPage = 21;
    if (academicLevel === 'phd') baseRatePerPage = 28;

    let multiplier = 1.0;
    if (urgency === '24h') multiplier = 1.35;
    if (urgency === '48h') multiplier = 1.15;
    if (urgency === '3d') multiplier = 1.0;
    if (urgency === '7d') multiplier = 0.85;

    return Math.round(pageCount * baseRatePerPage * multiplier);
  };

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const essayTypes = [
    {
      id: 'argumentative',
      title: 'Argumentative & Persuasive Essays',
      icon: <PenTool className="w-6 h-6 text-blue-600" />,
      desc: 'Robust thesis statements, counter-argument rebuttals, empirical evidence, and persuasive rhetorical structure.',
      topics: ['Evidence-backed claims', 'Counter-argument refutation', 'Aristotelian/Toulmin logic', 'APA 7th/MLA 9th'],
      badge: 'Most Popular'
    },
    {
      id: 'analytical',
      title: 'Analytical & Literary Critiques',
      icon: <BookMarked className="w-6 h-6 text-emerald-600" />,
      desc: 'Deep textual, historical, and thematic deconstruction of novels, historical events, poetry, and philosophy.',
      topics: ['Close reading analysis', 'Thematic & motif evaluation', 'Critical theory integration', 'Direct textual citations'],
      badge: 'High Distinction'
    },
    {
      id: 'admission',
      title: 'College Admissions & Personal Statements',
      icon: <GraduationCap className="w-6 h-6 text-indigo-600" />,
      desc: 'Compelling personal narratives, purpose statements (SOP), and scholarship essays tailored to top US/Canadian universities.',
      topics: ['Unique personal voice', 'Impact-driven storytelling', 'Institutional alignment', 'Ivy & Top 50 track record'],
      badge: '98% Acceptance'
    },
    {
      id: 'literature-review',
      title: 'Literature Reviews & Syntheses',
      icon: <Library className="w-6 h-6 text-amber-600" />,
      desc: 'Comprehensive thematic synthesis of 15–50+ peer-reviewed scholarly articles, identifying research gaps.',
      topics: ['PubMed / JSTOR / Scopus', 'Methodological critiques', 'Matrix thematic synthesis', 'Scholarly gap analysis'],
      badge: 'PhD Level'
    },
    {
      id: 'reflective-nursing',
      title: 'Nursing & Healthcare Reflective Essays',
      icon: <Feather className="w-6 h-6 text-rose-600" />,
      desc: 'Gibbs Reflective Cycle, Driscoll models, clinical empathy reflections, ethical decision-making, and evidence rationales.',
      topics: ['Gibbs / Driscoll Frameworks', 'Clinical case reflections', 'Ethical dilemma critiques', 'Evidence-based practice'],
      badge: 'MSN & DNP Writers'
    },
    {
      id: 'expository',
      title: 'Expository & Cause-and-Effect Essays',
      icon: <Layers className="w-6 h-6 text-purple-600" />,
      desc: 'Clear, balanced, and illuminating analytical explanations of complex scientific, social, and economic phenomena.',
      topics: ['Objective analytical tone', 'Logical transition flow', 'Primary source data', 'Concise synthesis'],
      badge: 'Polished Structure'
    }
  ];

  const essaySamples = [
    {
      type: 'Argumentative Essay (APA 7th)',
      title: 'Ethical Implications of Autonomous Artificial Intelligence in Medical Diagnosis',
      thesis: '“While algorithmic diagnostics enhance triage efficiency, unsupervised clinical autonomy violates the principle of non-maleficence due to opaque training biases and unaccountable liability models.”',
      score: '98 / 100',
      grade: 'Grade: A+ (98%)'
    },
    {
      type: 'Literary Critique (MLA 9th)',
      title: 'The Fractured American Dream in The Great Gatsby: Spatial Symbolism in the Valley of Ashes',
      thesis: '“Fitzgerald establishes the Valley of Ashes not merely as an industrial wasteland, but as a moral purgatory exposing the grotesque human cost of unbridled aristocratic materialism.”',
      score: '96 / 100',
      grade: 'Grade: A (96%)'
    },
    {
      type: 'Nursing Reflective Essay (Gibbs Cycle)',
      title: 'De-escalating Agitated Geriatric Patients in Post-Operative Delirium',
      thesis: '“Employing person-centered non-pharmacological de-escalation significantly reduced patient agitation while preserving therapeutic alliance and autonomy.”',
      score: '100 / 100',
      grade: 'Grade: A+ (100%)'
    }
  ];

  const faqs = [
    {
      q: 'Are your essays guaranteed to be 100% human-written and pass AI detectors?',
      a: 'Yes, 100%. We strictly prohibit the use of AI generators (like ChatGPT or Jasper). Every paper is handwritten from scratch by a verified native English academic specialist with Master’s or PhD credentials. We verify every file with Turnitin AI detector and Copyleaks before delivery.'
    },
    {
      q: 'Do you provide credible, peer-reviewed academic citations?',
      a: 'Yes. All references come from reputable academic databases such as JSTOR, PubMed, ScienceDirect, IEEE Xplore, Google Scholar, and university library catalogs. Every in-text citation matches an entry in your reference list.'
    },
    {
      q: 'What is included for free with every custom essay?',
      a: 'You receive a free Title Page, Abstract (if required), Reference/Bibliography page, Plagiarism Similarity Report, and free unlimited revisions for 14 days.'
    },
    {
      q: 'How fast can I get my essay completed?',
      a: 'We accommodate express urgent deadlines starting from 3 hours up to several days. Even with urgent turnaround, your essay undergoes thorough proofreading and citation checks.'
    },
    {
      q: 'What if I want changes or adjustments to the draft?',
      a: 'Simply let us know! We offer unlimited free revisions within 14 days of delivery. Your dedicated writer will adjust tone, structure, or arguments to your exact preferences.'
    }
  ];

  return (
    <div className="bg-slate-50 font-['Plus_Jakarta_Sans',sans-serif] min-h-screen text-slate-900 pb-16">
      
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
            <button onClick={onNavigateHome} className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span>/</span>
            <span className="text-slate-400">Services</span>
            <span>/</span>
            <span className="text-blue-600 font-bold">Custom Essay Help</span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <button 
              onClick={onOpenLiveChat} 
              className="text-slate-600 hover:text-blue-600 font-semibold flex items-center space-x-1"
            >
              <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
              <span>Chat with Essay Specialist</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section with Interactive Calculator */}
      <section className="bg-gradient-to-b from-[#0b192c] via-[#10243e] to-[#122c4f] text-white pt-12 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Hero Text */}
            <div className="lg:col-span-7 space-y-5 text-left">
              
              <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>100% Original, Zero-AI Academic Essay Writing</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-['Outfit'] tracking-tight text-white leading-tight">
                Flawlessly Written <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Custom Essays</span> by Verified Scholars
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Need a compelling argumentative essay, analytical critique, or admission statement? Our vetted PhD and Master’s writers craft <strong>100% human-written, peer-reviewed essays</strong> with flawless citations, compelling thesis arguments, and guaranteed top grades.
              </p>

              {/* Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>0% AI & 0% Plagiarism</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Library className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Peer-Reviewed Sources</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Express 3-Hour Delivery</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Grade A Guarantee</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <SearchCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Free Turnitin Report</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Percent className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Free Unlimited Revisions</span>
                </div>
              </div>

              {/* Reviews rating pill */}
              <div className="flex items-center space-x-4 pt-3 text-xs text-slate-300">
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white">4.98/5 Essay Satisfaction</span>
                <span className="text-slate-400">|</span>
                <span>35,000+ Essays Crafted</span>
              </div>

            </div>

            {/* Right Column: Interactive Instant Essay Calculator */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Custom Essay Calculator</h3>
                    <p className="text-xs text-slate-500">Calculate instant quote & book your author</p>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full border border-emerald-200">
                    25% Off
                  </span>
                </div>

                <div className="space-y-4 text-left">
                  
                  {/* Select Essay Type */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Essay Genre / Type
                    </label>
                    <select 
                      value={essayType}
                      onChange={(e) => setEssayType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    >
                      <option value="Argumentative Essay">Argumentative & Persuasive Essay</option>
                      <option value="Analytical & Literary Critique">Analytical & Literary Critique</option>
                      <option value="College Admission / Personal Statement">College Admission / Personal Statement</option>
                      <option value="Literature Review & Synthesis">Literature Review & Synthesis</option>
                      <option value="Nursing Reflective Essay (Gibbs/Driscoll)">Nursing Reflective Essay (Gibbs/Driscoll)</option>
                      <option value="Expository & Cause-and-Effect">Expository & Cause-and-Effect</option>
                      <option value="Narrative & Descriptive Essay">Narrative & Descriptive Essay</option>
                      <option value="Philosophy / Ethics Essay">Philosophy & Ethics Essay</option>
                    </select>
                  </div>

                  {/* Academic Level */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Academic Level
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { id: 'highschool', label: 'High Sch.' },
                        { id: 'college', label: 'College' },
                        { id: 'master', label: 'Master’s' },
                        { id: 'phd', label: 'PhD' }
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setAcademicLevel(lvl.id as any)}
                          className={`py-2 px-1 text-[11px] font-bold rounded-lg border text-center transition cursor-pointer ${
                            academicLevel === lvl.id
                              ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Page Count Slider */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-slate-700">
                        Page Count
                      </label>
                      <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                        {pageCount} {pageCount === 1 ? 'Page' : 'Pages'} (~{pageCount * 275} words)
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="20" 
                      value={pageCount}
                      onChange={(e) => setPageCount(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                      <span>1 page (275w)</span>
                      <span>10 pages</span>
                      <span>20 pages (5500w)</span>
                    </div>
                  </div>

                  {/* Deadline Urgency */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Deadline Urgency
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { id: '24h', label: '24 Hours' },
                        { id: '48h', label: '48 Hours' },
                        { id: '3d', label: '3 Days' },
                        { id: '7d', label: '7+ Days' }
                      ].map((urg) => (
                        <button
                          key={urg.id}
                          type="button"
                          onClick={() => setUrgency(urg.id as any)}
                          className={`py-1.5 px-1 text-[11px] font-bold rounded-lg border text-center transition cursor-pointer ${
                            urgency === urg.id
                              ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {urg.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Display & Order Button */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Estimated Total</div>
                      <div className="text-2xl font-black text-slate-900 font-['Outfit']">
                        ${getCalculatedPrice()}
                        <span className="text-xs text-slate-400 font-normal ml-1 line-through">
                          ${Math.round(getCalculatedPrice() * 1.3)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenOrderModal(`Essay Help - ${essayType}`)}
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg shadow-blue-500/25 transition flex items-center space-x-1.5 cursor-pointer"
                    >
                      <span>Write My Essay</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-400 text-center">
                    📖 Includes Free Title Page, Outline, References & Turnitin AI Certificate.
                  </p>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Essay Genres Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-2.5">
            <PenTool className="w-3.5 h-3.5" />
            <span>Versatile Academic Writing</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            Every Essay Type Crafted to Scholarly Perfection
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Our writers hold graduate degrees from top institutions and are versed in APA, MLA, Chicago, and Harvard formatting standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {essayTypes.map((type) => (
            <div 
              key={type.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    {type.icon}
                  </div>
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-extrabold rounded-full">
                    {type.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {type.title}
                </h3>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  {type.desc}
                </p>

                <ul className="space-y-1.5 mb-6 text-xs text-slate-600">
                  {type.topics.map((t, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenOrderModal(`Essay Help - ${type.title}`)}
                className="w-full py-2.5 px-3 bg-slate-50 hover:bg-blue-600 text-slate-700 hover:text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer border border-slate-200 hover:border-blue-600"
              >
                <span>Order {type.title.split(' ')[0]}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Real Excerpts & Thesis Statements Showcase */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold mb-2">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span>Exemplary Scholarly Quality</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900">
              Sample Thesis Statements & Scored Excerpts
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Read sample openings and thesis formulations crafted by our specialist writers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {essaySamples.map((s, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-700 bg-blue-100/70 px-2 py-0.5 rounded">
                      {s.type}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                      {s.grade}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3">
                    {s.title}
                  </h4>
                  <div className="bg-white rounded-xl p-3.5 border border-slate-200/80 text-xs text-slate-700 italic leading-relaxed">
                    <Quote className="w-3.5 h-3.5 text-blue-500 mb-1 inline mr-1" />
                    {s.thesis}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-semibold text-emerald-600 flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Score: {s.score}</span>
                  </span>
                  <span className="text-slate-400">0% Plagiarism & AI</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900">
              Frequently Asked Questions About Essay Help
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Everything you need to know regarding originality, citations, and writer qualifications.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-xs sm:text-sm text-slate-900 cursor-pointer hover:text-blue-600"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-blue-600 shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit']">
            Order Your Custom Scholarly Essay Today
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto">
            Get matched with an expert writer in your field and receive a 100% original, A-grade paper before your deadline.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onOpenOrderModal('Essay Help')}
              className="px-7 py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-xl text-xs sm:text-sm shadow-lg transition cursor-pointer"
            >
              Order Custom Essay Now
            </button>
            <button
              onClick={onOpenLiveChat}
              className="px-7 py-3.5 bg-blue-900/60 hover:bg-blue-900 text-white font-bold rounded-xl text-xs sm:text-sm border border-blue-400/40 transition cursor-pointer"
            >
              Live Chat With an Author
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
