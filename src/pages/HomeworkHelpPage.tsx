import React, { useState } from 'react';
import { 
  CheckCircle, 
  ShieldCheck, 
  Clock, 
  Award, 
  Sparkles, 
  ArrowRight, 
  Calculator, 
  Code, 
  Cpu, 
  Binary, 
  BarChart3, 
  Atom, 
  FlaskConical, 
  BookOpen, 
  Check, 
  HelpCircle, 
  Star, 
  Users, 
  FileCheck, 
  Zap, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  TrendingUp,
  Percent,
  Layers,
  ArrowLeft
} from 'lucide-react';
import { AppPage } from '../components/Header';

interface HomeworkHelpPageProps {
  onOpenOrderModal: (service?: string) => void;
  onOpenQuoteModal: () => void;
  onOpenLiveChat: () => void;
  onNavigateHome: () => void;
  onNavigateTab?: (tab: AppPage) => void;
}

export const HomeworkHelpPage: React.FC<HomeworkHelpPageProps> = ({
  onOpenOrderModal,
  onOpenQuoteModal,
  onOpenLiveChat,
  onNavigateHome,
  onNavigateTab
}) => {
  // Calculator state
  const [subject, setSubject] = useState('Mathematics & Calculus');
  const [academicLevel, setAcademicLevel] = useState<'college' | 'highschool' | 'master' | 'phd'>('college');
  const [urgency, setUrgency] = useState<'24h' | '48h' | '3d' | '7d'>('48h');
  const [problemCount, setProblemCount] = useState(5);

  // Dynamic price calculation
  const getCalculatedPrice = () => {
    let baseRatePerProblem = 8;
    if (academicLevel === 'highschool') baseRatePerProblem = 6;
    if (academicLevel === 'college') baseRatePerProblem = 9;
    if (academicLevel === 'master') baseRatePerProblem = 13;
    if (academicLevel === 'phd') baseRatePerProblem = 18;

    let multiplier = 1.0;
    if (urgency === '24h') multiplier = 1.35;
    if (urgency === '48h') multiplier = 1.15;
    if (urgency === '3d') multiplier = 1.0;
    if (urgency === '7d') multiplier = 0.85;

    return Math.round(problemCount * baseRatePerProblem * multiplier);
  };

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const homeworkSubjects = [
    {
      id: 'math',
      title: 'Mathematics & Calculus',
      icon: <Calculator className="w-6 h-6 text-blue-600" />,
      topics: ['Algebra & Pre-Calculus', 'Calculus I, II & III', 'Differential Equations', 'Linear Algebra & Vectors', 'Discrete Math', 'Geometry & Trigonometry'],
      badge: '98% A+ Rate'
    },
    {
      id: 'stats',
      title: 'Statistics & Data Analysis',
      icon: <BarChart3 className="w-6 h-6 text-emerald-600" />,
      topics: ['SPSS, R-Studio & STATA', 'Probability Distributions', 'Hypothesis Testing & ANOVA', 'Regression Analysis', 'Business Analytics', 'Data Visualization'],
      badge: 'Expert Tutors'
    },
    {
      id: 'cs',
      title: 'Computer Science & Coding',
      icon: <Code className="w-6 h-6 text-indigo-600" />,
      topics: ['Python, Java & C++', 'Data Structures & Algorithms', 'SQL & Database Design', 'Web Dev (HTML/CSS/JS/React)', 'Machine Learning Models', 'Assembly & OS Architecture'],
      badge: 'Tested Code'
    },
    {
      id: 'physics',
      title: 'Physics & Engineering',
      icon: <Atom className="w-6 h-6 text-amber-600" />,
      topics: ['Classical Mechanics & Kinematics', 'Electromagnetism & Circuits', 'Thermodynamics & Heat Transfer', 'Fluid Mechanics', 'Statics & Dynamics', 'MATLAB & LabVIEW'],
      badge: 'Step-by-Step'
    },
    {
      id: 'chemistry',
      title: 'Chemistry & Biology',
      icon: <FlaskConical className="w-6 h-6 text-purple-600" />,
      topics: ['General & Organic Chemistry', 'Reaction Mechanisms & Synthesis', 'Biochemistry & Molecular Bio', 'Genetics & Cellular Biology', 'Anatomy & Physiology', 'Lab Calculations'],
      badge: 'Formula Verified'
    },
    {
      id: 'business',
      title: 'Accounting, Finance & Econ',
      icon: <TrendingUp className="w-6 h-6 text-teal-600" />,
      topics: ['Financial & Managerial Accounting', 'Corporate Finance & Valuation', 'Micro & Macroeconomics', 'Cost Accounting & Balance Sheets', 'Excel Financial Modeling', 'Econometrics'],
      badge: '100% Accuracy'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Submit Homework Details',
      desc: 'Upload your assignment files, problem sets, rubrics, or LMS instructions. Specify your deadline and required formatting.'
    },
    {
      num: '02',
      title: 'Expert Solves Step-by-Step',
      desc: 'A verified master’s/PhD specialist in your exact subject solves every problem with detailed explanations and clear steps.'
    },
    {
      num: '03',
      title: 'Download 100% Correct Solutions',
      desc: 'Receive your error-free solutions before your deadline with free explanations, unlimited revisions, and guaranteed top grades.'
    }
  ];

  const faqs = [
    {
      q: 'How fast can you do my homework?',
      a: 'We handle urgent homework assignments with deadlines as short as 3 to 6 hours. For complex problem sets or programming projects, we recommend submitting at least 12–24 hours in advance to guarantee thorough verification and testing.'
    },
    {
      q: 'Do you provide step-by-step explanations?',
      a: 'Yes! Unlike automated calculators or raw answers, our verified subject experts provide complete, legible, step-by-step workings and explanations so you understand the concepts and can answer any follow-up questions from your professor.'
    },
    {
      q: 'What if I need revisions or have questions about the solution?',
      a: 'We offer 100% free unlimited revisions within 14 days of delivery. If you need any step clarified or formatted differently according to your professor’s rubric, your tutor will update it immediately at zero extra cost.'
    },
    {
      q: 'Is your online homework help service confidential?',
      a: '100% confidential. We use bank-level 256-bit SSL encryption. We never share your personal data, school name, or files with third parties. All expert interactions are strictly anonymous.'
    },
    {
      q: 'What score or grade do you guarantee?',
      a: 'We guarantee an A or B grade (minimum 85%+ score) on all homework, problem sets, and weekly assignments. If we ever fail to meet the guaranteed grade standard, you are protected by our 100% money-back guarantee.'
    }
  ];

  const proofSamples = [
    {
      subject: 'Calculus III (Multivariable)',
      topic: 'Triple Integrals in Cylindrical & Spherical Coordinates',
      score: '100 / 100',
      grade: 'Grade: A+ (100%)',
      feedback: '"Flawless work on bounding surfaces and Jacobian transformations. Exemplary step-by-step logic."'
    },
    {
      subject: 'Organic Chemistry II',
      topic: 'Retrosynthetic Analysis & Grignard Reagents',
      score: '49.5 / 50',
      grade: 'Grade: A (99%)',
      feedback: '"All reaction mechanisms, arrow-pushing steps, and stereochemistry were accurately illustrated."'
    },
    {
      subject: 'Python Data Structures',
      topic: 'Binary Search Tree & Dijkstra Shortest Path Algorithm',
      score: '100 / 100',
      grade: 'Grade: A+ (100%)',
      feedback: '"Clean, PEP-8 compliant code with zero bugs. All test cases passed with optimal O(log n) complexity."'
    }
  ];

  return (
    <div className="bg-slate-50 font-['Plus_Jakarta_Sans',sans-serif] min-h-screen text-slate-900 pb-16">
      
      {/* Breadcrumb & Navigation Header */}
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
            <span className="text-blue-600 font-bold">Online Homework Help</span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <button 
              onClick={onOpenLiveChat} 
              className="text-slate-600 hover:text-blue-600 font-semibold flex items-center space-x-1"
            >
              <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
              <span>Talk to Homework Expert</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section with Interactive Calculator */}
      <section className="bg-gradient-to-b from-[#0b192c] via-[#0f2442] to-[#122b52] text-white pt-12 pb-16 relative overflow-hidden">
        {/* Background Accent glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Hero Text & Trust Badges */}
            <div className="lg:col-span-7 space-y-5 text-left">
              
              <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>#1 Trusted Homework Assistance in USA & Canada</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-['Outfit'] tracking-tight text-white leading-tight">
                Get Top Grades with <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Expert Homework Help</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Stuck on complex math problems, coding assignments, lab worksheets, or finance cases? Our vetted PhD and Master's tutors provide <strong>100% accurate, step-by-step solutions</strong> with fast turnaround and an A/B grade guarantee.
              </p>

              {/* Guarantees List */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Correct Solutions</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>On-Time Delivery (3h+)</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Confidentiality</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Grade A/B Guarantee</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <FileCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Free Step Explanations</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-slate-200">
                  <Percent className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Money-Back Guarantee</span>
                </div>
              </div>

              {/* Reviews rating pill */}
              <div className="flex items-center space-x-4 pt-3 text-xs text-slate-300">
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white">4.96/5 Rating</span>
                <span className="text-slate-400">|</span>
                <span>14,500+ Solved Homework Sets</span>
              </div>

            </div>

            {/* Right Column: Interactive Instant Homework Quote Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Instant Homework Calculator</h3>
                    <p className="text-xs text-slate-500">Calculate estimated cost & book your tutor</p>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full border border-emerald-200">
                    25% Off New Orders
                  </span>
                </div>

                <div className="space-y-4 text-left">
                  
                  {/* Select Subject */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Subject Area
                    </label>
                    <select 
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    >
                      <option value="Mathematics & Calculus">Mathematics & Calculus</option>
                      <option value="Statistics & Probability">Statistics & Probability</option>
                      <option value="Computer Science & Python">Computer Science & Python/Java</option>
                      <option value="Physics & Engineering">Physics & Engineering</option>
                      <option value="Chemistry & Biology">Chemistry & Biology</option>
                      <option value="Accounting & Finance">Accounting & Finance</option>
                      <option value="Economics & Business">Economics & Business</option>
                      <option value="Nursing & Health Science">Nursing & Health Science</option>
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

                  {/* Problem / Question Count Slider */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-bold text-slate-700">
                        Number of Problems / Questions
                      </label>
                      <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                        {problemCount} {problemCount === 1 ? 'Problem' : 'Problems'}
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="30" 
                      value={problemCount}
                      onChange={(e) => setProblemCount(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                      <span>1 problem</span>
                      <span>15 problems</span>
                      <span>30 problems</span>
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
                      onClick={() => onOpenOrderModal(`Homework Help - ${subject}`)}
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg shadow-blue-500/25 transition flex items-center space-x-1.5 cursor-pointer"
                    >
                      <span>Get Homework Done</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-400 text-center">
                    🔒 No upfront commitment required to request a free quote.
                  </p>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-2.5">
            <Zap className="w-3.5 h-3.5" />
            <span>Comprehensive Subject Coverage</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            Subjects We Provide Expert Homework Solutions For
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Our network of 250+ US and Canadian professors and subject matter specialists cover every undergraduate and graduate course discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {homeworkSubjects.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    {item.icon}
                  </div>
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-extrabold rounded-full">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                <ul className="space-y-1.5 mb-6 text-xs text-slate-600">
                  {item.topics.map((t, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenOrderModal(`Homework Help - ${item.title}`)}
                className="w-full py-2.5 px-3 bg-slate-50 hover:bg-blue-600 text-slate-700 hover:text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer border border-slate-200 hover:border-blue-600"
              >
                <span>Request {item.title.split(' ')[0]} Help</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works - 3 Steps */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900">
              How to Get Homework Done in 3 Simple Steps
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Fast, anonymous, and effortless homework assistance tailored to your syllabus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 relative">
                <div className="text-3xl font-black text-blue-600/30 font-mono mb-2">
                  {s.num}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => onOpenOrderModal('Homework Help')}
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-md transition inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>Submit Your Homework Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Real Grade Proofs & Samples Showcase */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            <span>Proven Academic Results</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900">
            Real Graded Problem Sets & Homework Solutions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            See the quality and professor feedback from our recent student submissions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {proofSamples.map((p, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                    {p.subject}
                  </span>
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {p.grade}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">
                  {p.topic}
                </h4>
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs text-slate-600 italic">
                  {p.feedback}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-semibold text-emerald-600 flex items-center space-x-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified Score: {p.score}</span>
                </span>
                <span className="text-slate-400">USA University Portal</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-slate-900">
              Frequently Asked Questions About Homework Help
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Everything you need to know about our homework assistance process.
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

      {/* Bottom CTA Banner */}
      <section className="py-12 bg-gradient-to-r from-blue-700 to-indigo-800 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit']">
            Ready to Ace Your Homework Today?
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto">
            Upload your homework questions now and get a certified subject specialist working on your step-by-step solutions within minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onOpenOrderModal('Homework Help')}
              className="px-7 py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-xl text-xs sm:text-sm shadow-lg transition cursor-pointer"
            >
              Get Homework Solutions Now
            </button>
            <button
              onClick={onOpenLiveChat}
              className="px-7 py-3.5 bg-blue-900/60 hover:bg-blue-900 text-white font-bold rounded-xl text-xs sm:text-sm border border-blue-400/40 transition cursor-pointer"
            >
              Chat With an Expert (24/7)
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
