import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  CheckCircle2, 
  FileUp, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  GraduationCap, 
  ArrowRight, 
  ArrowLeft, 
  CreditCard, 
  Lock, 
  Check, 
  AlertCircle,
  Tag,
  Paperclip,
  Trash2,
  Calendar,
  Layers,
  Search,
  Laptop,
  Award,
  Zap,
  HelpCircle
} from 'lucide-react';
import { 
  AcademicLevel, 
  ServiceType, 
  DeadlineOption, 
  CitationStyle, 
  CurrencyCode,
  OrderData 
} from '../types';
import { 
  SERVICES_LIST, 
  CURRENCIES, 
  BASE_RATES_PER_PAGE, 
  SUBJECTS_LIST,
  LMS_PORTALS,
  CERTIFICATION_PROGRAMS,
  PROCTORED_PLATFORMS
} from '../data/mockData';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCurrency: CurrencyCode;
  initialData?: any;
  onOrderCreated: (order: OrderData) => void;
  onOpenTrackerModal: (orderId?: string) => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  selectedCurrency,
  initialData,
  onOrderCreated,
  onOpenTrackerModal
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel>('Undergraduate');
  const [serviceType, setServiceType] = useState<ServiceType>('Online Class & Full Course Completion');
  const [subject, setSubject] = useState<string>('Online Courses & Portal Completion');
  const [portalOrPlatform, setPortalOrPlatform] = useState<string>('Canvas LMS');
  const [certificationTarget, setCertificationTarget] = useState<string>('GED® Comprehensive');
  const [examType, setExamType] = useState<string>('Honorlock Monitored Exam');
  const [topic, setTopic] = useState<string>('');
  const [instructions, setInstructions] = useState<string>('');
  const [pages, setPages] = useState<number>(3);
  const [spacing, setSpacing] = useState<'double' | 'single'>('double');
  const [deadline, setDeadline] = useState<DeadlineOption>('3 Days');
  const [citationStyle, setCitationStyle] = useState<CitationStyle>('APA 7th');
  const [sourcesCount, setSourcesCount] = useState<number>(4);
  const [expertTier, setExpertTier] = useState<'standard' | 'top10' | 'phd'>('standard');
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  
  // Addons
  const [plagiarismReport, setPlagiarismReport] = useState<boolean>(true);
  const [summarySheet, setSummarySheet] = useState<boolean>(false);
  const [prioritySupport, setPrioritySupport] = useState<boolean>(false);
  const [zoomWalkthrough, setZoomWalkthrough] = useState<boolean>(false);
  const [weeklyModuleUpdates, setWeeklyModuleUpdates] = useState<boolean>(false);
  const [proctoredPrepPack, setProctoredPrepPack] = useState<boolean>(false);

  // Student Info
  const [studentName, setStudentName] = useState<string>('');
  const [studentEmail, setStudentEmail] = useState<string>('');
  const [studentPhone, setStudentPhone] = useState<string>('');
  const [promoCode, setPromoCode] = useState<string>('FIRST20');
  const [promoDiscount, setPromoDiscount] = useState<number>(0.20);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'applepay'>('card');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [createdOrder, setCreatedOrder] = useState<OrderData | null>(null);

  // Sync initial data if passed from Hero, Services, Portals, Certs, or Tutors
  useEffect(() => {
    if (initialData) {
      if (initialData.academicLevel) setAcademicLevel(initialData.academicLevel);
      if (initialData.serviceType) setServiceType(initialData.serviceType);
      if (initialData.subject) setSubject(initialData.subject);
      if (initialData.portalOrPlatform) setPortalOrPlatform(initialData.portalOrPlatform);
      if (initialData.certificationTarget) setCertificationTarget(initialData.certificationTarget);
      if (initialData.examType) setExamType(initialData.examType);
      if (initialData.topic) setTopic(initialData.topic);
      if (initialData.instructions) setInstructions(initialData.instructions);
      if (initialData.deadline) setDeadline(initialData.deadline);
      if (initialData.pages) setPages(initialData.pages);
      if (initialData.spacing) setSpacing(initialData.spacing);
      if (initialData.expertTier) setExpertTier(initialData.expertTier);
      if (initialData.addOns) {
        if (initialData.addOns.summarySheet !== undefined) setSummarySheet(initialData.addOns.summarySheet);
        if (initialData.addOns.prioritySupport !== undefined) setPrioritySupport(initialData.addOns.prioritySupport);
        if (initialData.addOns.weeklyModuleUpdates !== undefined) setWeeklyModuleUpdates(initialData.addOns.weeklyModuleUpdates);
        if (initialData.addOns.proctoredPrepPack !== undefined) setProctoredPrepPack(initialData.addOns.proctoredPrepPack);
      }
    }
  }, [initialData]);

  if (!isOpen) return null;

  const currencyObj = CURRENCIES[selectedCurrency] || CURRENCIES.USD;

  // Price calculations
  const baseRate = (BASE_RATES_PER_PAGE[academicLevel] && BASE_RATES_PER_PAGE[academicLevel][deadline])
    ? BASE_RATES_PER_PAGE[academicLevel][deadline]
    : 16.5;

  const spacingMultiplier = spacing === 'single' ? 1.8 : 1.0;
  const rawPageSubtotal = baseRate * pages * spacingMultiplier;

  // Tier multiplier
  let tierMultiplier = 0;
  if (expertTier === 'top10') tierMultiplier = 0.15;
  if (expertTier === 'phd') tierMultiplier = 0.25;

  const tierSurcharge = rawPageSubtotal * tierMultiplier;
  const summaryCost = summarySheet ? 14.99 : 0;
  const priorityCost = prioritySupport ? 9.99 : 0;
  const zoomCost = zoomWalkthrough ? 24.99 : 0;
  const weeklyCost = weeklyModuleUpdates ? 19.99 : 0;
  const prepPackCost = proctoredPrepPack ? 19.99 : 0;

  const grossSubtotalUsd = rawPageSubtotal + tierSurcharge + summaryCost + priorityCost + zoomCost + weeklyCost + prepPackCost;
  const discountAmountUsd = grossSubtotalUsd * promoDiscount;
  const netTotalUsd = grossSubtotalUsd - discountAmountUsd;

  const convertedOriginal = (grossSubtotalUsd * currencyObj.rate).toFixed(2);
  const convertedNet = (netTotalUsd * currencyObj.rate).toFixed(2);
  const convertedDiscount = (discountAmountUsd * currencyObj.rate).toFixed(2);
  const wordsCount = spacing === 'double' ? pages * 275 : pages * 550;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileName = e.target.files[0].name;
      setAttachedFiles((prev) => [...prev, fileName]);
    }
  };

  const removeFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'FIRST20' || promoCode.trim().toUpperCase() === 'STUDENT20') {
      setPromoDiscount(0.20);
    } else {
      alert('Invalid promo code. Use FIRST20 for 20% off.');
    }
  };

  const isPortalService = serviceType === 'Online Class & Full Course Completion' || serviceType === 'Discussion Board & Weekly Module Assistance';
  const isCertificationService = serviceType === 'Certification Mastery (GED, NCLEX, CompTIA, AWS, Real Estate)';
  const isExamService = serviceType === 'Online Exams, Quizzes & Proctored Tests';

  const handleSubmitOrder = () => {
    if (!studentName.trim() || !studentEmail.trim()) {
      alert('Please provide your name and email address to receive your completed coursework & mentor match.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newOrderId = `OTA-${Math.floor(1000 + Math.random() * 9000)}`;
      const orderPayload: OrderData = {
        orderId: newOrderId,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        academicLevel,
        serviceType,
        subject,
        portalOrPlatform: isPortalService ? portalOrPlatform : undefined,
        certificationTarget: isCertificationService ? certificationTarget : undefined,
        examType: isExamService ? examType : undefined,
        topic: topic || `${serviceType} - Assistance`,
        instructions: instructions || 'Follow course syllabus, rubric guidelines, and academic excellence standards.',
        pages,
        spacing,
        deadline,
        citationStyle,
        sourcesCount,
        expertTier,
        addOns: {
          plagiarismReport,
          summarySheet,
          prioritySupport,
          zoomWalkthrough,
          weeklyModuleUpdates,
          proctoredPrepPack
        },
        studentName,
        studentEmail,
        studentPhone: studentPhone || 'Not provided',
        promoCode,
        discountAmount: discountAmountUsd,
        totalPriceUsd: netTotalUsd,
        currency: selectedCurrency,
        finalPriceConverted: parseFloat(convertedNet),
        status: 'Tutor Assigned',
        assignedTutor: initialData?.assignedTutor || {
          name: 'Dr. Elena Rostova',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80',
          degree: 'PhD in Biomedical & Public Health, Harvard & Oxford'
        },
        filesAttached: attachedFiles
      };

      setCreatedOrder(orderPayload);
      onOrderCreated(orderPayload);
      setIsSubmitting(false);
      setStep(4);

      // Fire celebratory confetti!
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe fallback
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8">
        
        {/* Modal Top Bar */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold font-['Outfit'] text-white">
                  Academic Assistance & Course Wizard
                </h3>
                <span className="text-[11px] font-bold bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/30">
                  Step {step} of 3
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Online Tutors Assist • USA & Canada PhD Mentors • Grade A Guarantee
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

        {/* Step Indicator Progress Bar */}
        {step < 4 && (
          <div className="bg-slate-100 px-6 py-3 border-b border-slate-200 flex items-center justify-between text-xs font-bold text-slate-600">
            <div className={`flex items-center space-x-1.5 ${step >= 1 ? 'text-blue-600' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-700'}`}>1</span>
              <span>Course / Exam Details</span>
            </div>
            <div className="h-0.5 w-12 bg-slate-200"></div>
            <div className={`flex items-center space-x-1.5 ${step >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-700'}`}>2</span>
              <span>Faculty Tier & Add-ons</span>
            </div>
            <div className="h-0.5 w-12 bg-slate-200"></div>
            <div className={`flex items-center space-x-1.5 ${step >= 3 ? 'text-blue-600' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-700'}`}>3</span>
              <span>Secure Allocation</span>
            </div>
          </div>
        )}

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 max-h-[72vh] overflow-y-auto space-y-6">
          
          {/* ================= STEP 1: REQUIREMENTS ================= */}
          {step === 1 && (
            <div className="space-y-5">
              
              {/* Academic Level & Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Academic Level / Target
                  </label>
                  <select
                    value={academicLevel}
                    onChange={(e) => setAcademicLevel(e.target.value as AcademicLevel)}
                    className="w-full text-xs font-semibold p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    <option value="Undergraduate">Undergraduate (College / Bachelor's)</option>
                    <option value="Master's">Master's / Postgraduate</option>
                    <option value="PhD / Doctoral">PhD / Doctoral</option>
                    <option value="High School">High School / AP</option>
                    <option value="Professional">Professional Certification / Licensure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Type of Service
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value as ServiceType)}
                    className="w-full text-xs font-semibold p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    {SERVICES_LIST.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dynamic Sub-Selections based on Service Type */}
              {isPortalService && (
                <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl space-y-2">
                  <label className="block text-xs font-bold text-blue-900">
                    <Laptop className="w-3.5 h-3.5 inline mr-1 text-blue-600" />
                    Select Target LMS Portal / Learning System:
                  </label>
                  <select
                    value={portalOrPlatform}
                    onChange={(e) => setPortalOrPlatform(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-white border border-blue-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    {LMS_PORTALS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} — ({p.category})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {isCertificationService && (
                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
                  <label className="block text-xs font-bold text-amber-900">
                    <Award className="w-3.5 h-3.5 inline mr-1 text-amber-600" />
                    Select Certification / Licensure Examination:
                  </label>
                  <select
                    value={certificationTarget}
                    onChange={(e) => setCertificationTarget(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-white border border-amber-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    {CERTIFICATION_PROGRAMS.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name} ({c.code}) — {c.passRate} Pass Rate
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {isExamService && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
                  <label className="block text-xs font-bold text-emerald-900">
                    <ShieldCheck className="w-3.5 h-3.5 inline mr-1 text-emerald-600" />
                    Testing Environment / Proctoring Software:
                  </label>
                  <select
                    value={examType}
                    onChange={(e) => setExamType(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-white border border-emerald-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    {PROCTORED_PLATFORMS.map((plat) => (
                      <option key={plat.id} value={plat.name}>
                        {plat.name} ({plat.detectionType})
                      </option>
                    ))}
                    <option value="Canvas / Blackboard Timed Quiz">Canvas / Blackboard Standard Timed Quiz</option>
                    <option value="Pearson MyMathLab Exam">Pearson MyMathLab / ALEKS Timed Exam</option>
                  </select>
                </div>
              )}

              {/* Subject Discipline & Assignment Topic */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Subject Field / Discipline
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    {SUBJECTS_LIST.map((sub) => (
                      <option key={sub.id} value={sub.name}>{sub.name}</option>
                    ))}
                    <option value="Other Customized Subject">Other Customized Subject</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Course Code / Topic / Exam Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. StraighterLine BIO101, NCLEX Prep, Python 3 Data Structures"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Detailed Instructions & Prompts */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Coursework Instructions / Syllabus Milestones
                </label>
                <textarea
                  rows={3}
                  placeholder="Paste your specific syllabus tasks, weekly module deadlines, exam schedule, instructor rubrics, or portal details..."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none leading-relaxed"
                />
              </div>

              {/* File Attachment Drag & Drop Simulation */}
              <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/70 rounded-2xl p-4 text-center transition">
                <input
                  type="file"
                  id="file-upload-input"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="file-upload-input" className="cursor-pointer block">
                  <FileUp className="w-7 h-7 text-blue-600 mx-auto mb-1.5" />
                  <span className="text-xs font-bold text-slate-800 block">
                    Upload Syllabus, Rubric, Lab Files, or Practice Exams
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Supports PDF, DOCX, XLSX, PPTX, ZIP (Up to 100MB)
                  </span>
                </label>

                {attachedFiles.length > 0 && (
                  <div className="mt-3 space-y-1.5 pt-2 border-t border-slate-200 text-left">
                    {attachedFiles.map((file, fIdx) => (
                      <div key={fIdx} className="flex items-center justify-between bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs">
                        <div className="flex items-center space-x-2 truncate">
                          <Paperclip className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span className="font-semibold text-slate-700 truncate">{file}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(fIdx)}
                          className="text-rose-500 hover:text-rose-700 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pages/Units, Spacing, Deadline, Citation Format */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Units / Pages ({wordsCount}w)
                  </label>
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50">
                    <button
                      type="button"
                      onClick={() => setPages(p => Math.max(1, p - 1))}
                      className="px-2.5 py-2 text-slate-600 font-bold hover:bg-slate-200 rounded-l-xl"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={pages}
                      onChange={(e) => setPages(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full text-center text-xs font-bold bg-transparent focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setPages(p => p + 1)}
                      className="px-2.5 py-2 text-slate-600 font-bold hover:bg-slate-200 rounded-r-xl"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Format / Spacing
                  </label>
                  <select
                    value={spacing}
                    onChange={(e) => setSpacing(e.target.value as 'double' | 'single')}
                    className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  >
                    <option value="double">Standard (275w / Unit)</option>
                    <option value="single">Dense (550w / Unit)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Timeline / Deadline
                  </label>
                  <select
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value as DeadlineOption)}
                    className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  >
                    <option value="6 Hours">6 Hours (Urgent Express)</option>
                    <option value="12 Hours">12 Hours</option>
                    <option value="24 Hours">24 Hours</option>
                    <option value="2 Days">2 Days</option>
                    <option value="3 Days">3 Days</option>
                    <option value="5 Days">5 Days</option>
                    <option value="7 Days">7 Days</option>
                    <option value="14 Days">14 Days</option>
                    <option value="Full Semester (8-16 Wks)">Full Semester (8-16 Weeks)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Citation / Guidelines
                  </label>
                  <select
                    value={citationStyle}
                    onChange={(e) => setCitationStyle(e.target.value as CitationStyle)}
                    className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  >
                    <option value="APA 7th">APA 7th</option>
                    <option value="MLA 9th">MLA 9th</option>
                    <option value="Harvard">Harvard</option>
                    <option value="Chicago / Turabian">Chicago</option>
                    <option value="IEEE">IEEE</option>
                    <option value="Vancouver">Vancouver</option>
                    <option value="Not Required">Not Required / Portal Rubric</option>
                  </select>
                </div>
              </div>

            </div>
          )}

          {/* ================= STEP 2: EXPERT TIER & ADD-ONS ================= */}
          {step === 2 && (
            <div className="space-y-6">
              
              {/* Expert Tier Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Choose Expert Faculty Quality Tier (USA & Canada Mentors)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  
                  {/* Standard */}
                  <div
                    onClick={() => setExpertTier('standard')}
                    className={`p-4 rounded-2xl border cursor-pointer transition ${
                      expertTier === 'standard'
                        ? 'bg-blue-50/70 border-blue-600 ring-2 ring-blue-600'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-900 block font-['Outfit']">
                      Verified Academic Mentor
                    </span>
                    <span className="text-[11px] text-slate-500 block mt-1">
                      Master’s degree holder & vetted course specialist.
                    </span>
                    <span className="text-xs font-extrabold text-blue-600 block mt-3">
                      Included ($0.00)
                    </span>
                  </div>

                  {/* Top 10% */}
                  <div
                    onClick={() => setExpertTier('top10')}
                    className={`p-4 rounded-2xl border cursor-pointer transition ${
                      expertTier === 'top10'
                        ? 'bg-blue-50/70 border-blue-600 ring-2 ring-blue-600'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 block font-['Outfit']">
                        Top 10% Senior Scholar
                      </span>
                      <span className="text-[9px] font-extrabold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                        Most Popular
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 block mt-1">
                      4.98+ rating with 600+ completed student courses & exams.
                    </span>
                    <span className="text-xs font-extrabold text-slate-900 block mt-3">
                      +15% to base
                    </span>
                  </div>

                  {/* PhD Specialist */}
                  <div
                    onClick={() => setExpertTier('phd')}
                    className={`p-4 rounded-2xl border cursor-pointer transition ${
                      expertTier === 'phd'
                        ? 'bg-blue-50/70 border-blue-600 ring-2 ring-blue-600'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-900 block font-['Outfit']">
                      PhD / University Faculty
                    </span>
                    <span className="text-[11px] text-slate-500 block mt-1">
                      Harvard, MIT, Stanford, U of T, McGill professors & doctoral researchers.
                    </span>
                    <span className="text-xs font-extrabold text-slate-900 block mt-3">
                      +25% to base
                    </span>
                  </div>

                </div>
              </div>

              {/* Add-ons List */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Academic Add-Ons & Preparation Packs
                </label>
                <div className="space-y-2.5">
                  
                  {/* Turnitin Report (FREE) */}
                  <div className="flex items-center justify-between p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/60">
                    <div className="flex items-center space-x-3">
                      <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-emerald-950 block">
                          Turnitin 0% AI & Originality Report
                        </span>
                        <span className="text-[11px] text-emerald-700">
                          Comprehensive official similarity scan certificate & human-authored guarantee
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold bg-emerald-600 text-white px-2 py-0.5 rounded">
                      FREE ($15 Value)
                    </span>
                  </div>

                  {/* Weekly Module Updates */}
                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={weeklyModuleUpdates}
                        onChange={(e) => setWeeklyModuleUpdates(e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          Weekly Discussion & Module Progress Digest
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Real-time SMS/Email summaries for discussion board replies and quiz submissions
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      +{currencyObj.symbol}{(19.99 * currencyObj.rate).toFixed(2)}
                    </span>
                  </label>

                  {/* Proctored Prep Pack */}
                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={proctoredPrepPack}
                        onChange={(e) => setProctoredPrepPack(e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          Proctored Exam Study Drill & Cheat Sheet Kit
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Concise 2-page formula summary, practice questions, and software setup guide
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      +{currencyObj.symbol}{(19.99 * currencyObj.rate).toFixed(2)}
                    </span>
                  </label>

                  {/* Summary Sheet */}
                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={summarySheet}
                        onChange={(e) => setSummarySheet(e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          1-Page Executive Summary Sheet
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Key arguments, methodology takeaways, and defense notes
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      +{currencyObj.symbol}{(14.99 * currencyObj.rate).toFixed(2)}
                    </span>
                  </label>

                  {/* VIP Support */}
                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={prioritySupport}
                        onChange={(e) => setPrioritySupport(e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          VIP Priority Dispatch & Dedicated WhatsApp Supervisor
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Instant triage and guaranteed 5-minute coordinator hotline
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      +{currencyObj.symbol}{(9.99 * currencyObj.rate).toFixed(2)}
                    </span>
                  </label>

                  {/* Zoom Walkthrough */}
                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={zoomWalkthrough}
                        onChange={(e) => setZoomWalkthrough(e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          1-on-1 Zoom Walkthrough Session (30 Mins)
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Direct live screen share with your faculty tutor to explain every section
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      +{currencyObj.symbol}{(24.99 * currencyObj.rate).toFixed(2)}
                    </span>
                  </label>

                </div>
              </div>

            </div>
          )}

          {/* ================= STEP 3: STUDENT DETAILS & CHECKOUT ================= */}
          {step === 3 && (
            <div className="space-y-6">
              
              {/* Contact Information */}
              <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Where Should We Deliver Your Order & Drafts?
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Full Name / Student Alias *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Morgan"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full text-xs font-semibold p-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Delivery Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. alex.student@university.edu"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      className="w-full text-xs font-semibold p-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      WhatsApp / Phone (For Instant SMS & Grade Notifications)
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 (555) 234-5678"
                      value={studentPhone}
                      onChange={(e) => setStudentPhone(e.target.value)}
                      className="w-full text-xs font-semibold p-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Coupon Code Section */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter Coupon Code"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-800 uppercase focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2.5 bg-slate-800 text-white text-xs font-bold rounded-xl hover:bg-slate-700 transition"
                >
                  Apply Promo
                </button>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Encrypted Payment Gateway
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-3 px-2 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
                      paymentMethod === 'card'
                        ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Credit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`py-3 px-2 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
                      paymentMethod === 'paypal'
                        ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span>PayPal</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('applepay')}
                    className={`py-3 px-2 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
                      paymentMethod === 'applepay'
                        ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span>Apple Pay</span>
                  </button>
                </div>
              </div>

              {/* Financial Breakdown Box */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>{pages} Units/Pages • {academicLevel} • {deadline}</span>
                  <span>{currencyObj.symbol}{(rawPageSubtotal * currencyObj.rate).toFixed(2)}</span>
                </div>

                {tierMultiplier > 0 && (
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Expert Tier ({expertTier.toUpperCase()})</span>
                    <span>+{currencyObj.symbol}{(tierSurcharge * currencyObj.rate).toFixed(2)}</span>
                  </div>
                )}

                {weeklyModuleUpdates && (
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Weekly Module Updates Digest</span>
                    <span>+{currencyObj.symbol}{(weeklyCost * currencyObj.rate).toFixed(2)}</span>
                  </div>
                )}

                {proctoredPrepPack && (
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Proctored Exam Study Drill Kit</span>
                    <span>+{currencyObj.symbol}{(prepPackCost * currencyObj.rate).toFixed(2)}</span>
                  </div>
                )}

                {summarySheet && (
                  <div className="flex items-center justify-between text-slate-400">
                    <span>1-Page Executive Summary</span>
                    <span>+{currencyObj.symbol}{(summaryCost * currencyObj.rate).toFixed(2)}</span>
                  </div>
                )}

                {prioritySupport && (
                  <div className="flex items-center justify-between text-slate-400">
                    <span>VIP Priority Dispatch</span>
                    <span>+{currencyObj.symbol}{(priorityCost * currencyObj.rate).toFixed(2)}</span>
                  </div>
                )}

                {zoomWalkthrough && (
                  <div className="flex items-center justify-between text-slate-400">
                    <span>30-Min Zoom Walkthrough</span>
                    <span>+{currencyObj.symbol}{(zoomCost * currencyObj.rate).toFixed(2)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-emerald-400 font-semibold pt-2 border-t border-slate-800">
                  <span>Student Promo Discount (FIRST20):</span>
                  <span>-{currencyObj.symbol}{convertedDiscount}</span>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-sm font-bold text-white">Grand Total:</span>
                  <div className="text-right">
                    <span className="text-2xl font-black font-['Outfit'] text-white">
                      {currencyObj.symbol}{convertedNet}
                    </span>
                    <span className="text-xs text-slate-400 ml-1">({selectedCurrency})</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ================= STEP 4: SUCCESS CONFIRMATION ================= */}
          {step === 4 && createdOrder && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Order Successfully Dispatched!
                </span>
                <h3 className="text-2xl font-extrabold font-['Outfit'] text-slate-900 mt-3">
                  Your Dedicated Faculty Tutor is Assigned
                </h3>
                <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">
                  A confirmation receipt, syllabus roadmap, and private student portal link have been dispatched to <strong>{createdOrder.studentEmail}</strong>.
                </p>
              </div>

              {/* Order Info Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left max-w-md mx-auto space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-bold">Order Tracking ID:</span>
                  <span className="font-mono font-black text-blue-600 text-sm bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {createdOrder.orderId}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-bold text-slate-800 truncate max-w-[200px]">{createdOrder.serviceType}</span>
                </div>

                {createdOrder.portalOrPlatform && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">LMS Portal:</span>
                    <span className="font-bold text-blue-700">{createdOrder.portalOrPlatform}</span>
                  </div>
                )}

                {createdOrder.certificationTarget && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Certification Target:</span>
                    <span className="font-bold text-amber-700">{createdOrder.certificationTarget}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Guaranteed Deadline:</span>
                  <span className="font-bold text-emerald-700">{createdOrder.deadline}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Assigned Specialist:</span>
                  <span className="font-bold text-slate-800">{createdOrder.assignedTutor?.name || 'Dr. Elena Rostova'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTrackerModal(createdOrder.orderId);
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-lg flex items-center justify-center space-x-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Open Live Order Tracker</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Navigation */}
        {step < 4 && (
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                className="px-4 py-2.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 rounded-xl flex items-center space-x-1.5 transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div className="text-xs text-slate-500 flex items-center space-x-1">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>256-bit SSL Protected • Grade A Guarantee</span>
              </div>
            )}

            <div className="flex items-center space-x-3">
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md flex items-center space-x-1.5 transition"
                >
                  <span>Continue to Step {step + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleSubmitOrder}
                  className="px-8 py-3 text-xs font-extrabold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-95 rounded-xl shadow-lg shadow-blue-600/30 flex items-center space-x-2 transition disabled:opacity-50"
                  id="modal-final-checkout-btn"
                >
                  {isSubmitting ? (
                    <span>Allocating Faculty Tutor...</span>
                  ) : (
                    <>
                      <span>Confirm & Match Mentor</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
