import React, { useState } from 'react';
import { 
  Quote, 
  FileSpreadsheet, 
  Calculator, 
  Copy, 
  Check, 
  BookOpen, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CitationStyle } from '../types';

export const StudentTools: React.FC<{ onOpenOrderModal: () => void }> = ({ onOpenOrderModal }) => {
  const [activeTab, setActiveTab] = useState<'citation' | 'words' | 'gpa'>('citation');

  // Citation Generator state
  const [sourceType, setSourceType] = useState<'journal' | 'book' | 'website'>('journal');
  const [citationFormat, setCitationFormat] = useState<CitationStyle>('APA 7th');
  const [authorName, setAuthorName] = useState('Smith, J. A., & Johnson, K. L.');
  const [sourceYear, setSourceYear] = useState('2024');
  const [articleTitle, setArticleTitle] = useState('Advances in Clinical Nursing Leadership and Evidence-Based Patient Outcomes');
  const [journalName, setJournalName] = useState('Journal of Advanced Nursing Practice');
  const [volumeIssue, setVolumeIssue] = useState('48(3), 112–129');
  const [doiUrl, setDoiUrl] = useState('https://doi.org/10.1016/j.janp.2024.03.011');
  const [copiedCitation, setCopiedCitation] = useState(false);

  // Words to Pages state
  const [inputWords, setInputWords] = useState<number>(1500);

  // GPA Calculator state
  const [courses, setCourses] = useState([
    { name: 'Research Methods & Biostatistics', credits: 4, grade: 'A' },
    { name: 'Advanced Clinical Pharmacology', credits: 3, grade: 'A-' },
    { name: 'Health Systems Leadership', credits: 3, grade: 'B+' },
    { name: 'Epidemiological Principles', credits: 3, grade: 'A' }
  ]);

  const gradePoints: Record<string, number> = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D': 1.0, 'F': 0.0
  };

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const totalQualityPoints = courses.reduce((sum, c) => sum + (c.credits * (gradePoints[c.grade] || 0)), 0);
  const calculatedGpa = totalCredits > 0 ? (totalQualityPoints / totalCredits).toFixed(2) : '0.00';

  // Format citation dynamically
  const generateFormattedCitation = () => {
    if (citationFormat === 'APA 7th') {
      return `${authorName} (${sourceYear}). ${articleTitle}. ${journalName}, ${volumeIssue}. ${doiUrl}`;
    } else if (citationFormat === 'MLA 9th') {
      return `${authorName}. "${articleTitle}." ${journalName}, vol. ${volumeIssue}, ${sourceYear}, ${doiUrl}.`;
    } else if (citationFormat === 'Harvard') {
      return `${authorName}, ${sourceYear}. ${articleTitle}. ${journalName}, ${volumeIssue}.`;
    } else {
      return `${authorName}. "${articleTitle}." ${journalName} ${volumeIssue} (${sourceYear}).`;
    }
  };

  const handleCopyCitation = () => {
    navigator.clipboard.writeText(generateFormattedCitation());
    setCopiedCitation(true);
    setTimeout(() => setCopiedCitation(false), 2000);
  };

  return (
    <section id="tools" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 mb-3">
            100% Free Academic Utilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            Free Student Academic Toolkit
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Instant online tools created by our academic board to assist with referencing, page length calculations, and GPA planning.
          </p>

          {/* Tool Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab('citation')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'citation'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Quote className="w-4 h-4" />
              <span>Instant Citation Generator</span>
            </button>

            <button
              onClick={() => setActiveTab('words')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'words'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Words-to-Pages Calculator</span>
            </button>

            <button
              onClick={() => setActiveTab('gpa')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'gpa'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Target GPA Estimator</span>
            </button>
          </div>
        </div>

        {/* Active Tool Content */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
          
          {/* 1. CITATION GENERATOR */}
          {activeTab === 'citation' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold font-['Outfit'] text-slate-900">
                    Scholarly Reference & Bibliography Formatter
                  </h3>
                  <p className="text-xs text-slate-500">
                    Supports APA 7th, MLA 9th, Harvard, and Chicago formatting rules
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  {(['APA 7th', 'MLA 9th', 'Harvard', 'Chicago / Turabian'] as CitationStyle[]).map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setCitationFormat(fmt)}
                      className={`px-3 py-1 text-xs font-bold rounded-lg border transition ${
                        citationFormat === fmt
                          ? 'bg-blue-50 border-blue-600 text-blue-700'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Author(s)</label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Publication Year</label>
                  <input
                    type="text"
                    value={sourceYear}
                    onChange={(e) => setSourceYear(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Article / Chapter Title</label>
                  <input
                    type="text"
                    value={articleTitle}
                    onChange={(e) => setArticleTitle(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Journal / Publisher</label>
                  <input
                    type="text"
                    value={journalName}
                    onChange={(e) => setJournalName(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Volume, Issue & Pages / DOI</label>
                  <input
                    type="text"
                    value={volumeIssue}
                    onChange={(e) => setVolumeIssue(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Formatted Output Box */}
              <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">
                    Formatted Citation ({citationFormat})
                  </span>
                  <button
                    onClick={handleCopyCitation}
                    className="inline-flex items-center space-x-1 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition"
                  >
                    {copiedCitation ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Citation</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="font-serif text-sm leading-relaxed text-slate-200 bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                  {generateFormattedCitation()}
                </p>
              </div>
            </div>
          )}

          {/* 2. WORDS TO PAGES CALCULATOR */}
          {activeTab === 'words' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold font-['Outfit'] text-slate-900">
                  Academic Word Count to Page Converter
                </h3>
                <p className="text-xs text-slate-500">
                  Standard university page formatting (Times New Roman / Arial, 12pt font, 1-inch margins)
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Enter Word Count: {inputWords} Words
                </label>
                <input
                  type="range"
                  min="250"
                  max="15000"
                  step="250"
                  value={inputWords}
                  onChange={(e) => setInputWords(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl text-center">
                  <span className="text-xs font-bold text-blue-800 block">Double Spaced</span>
                  <span className="text-2xl font-extrabold font-['Outfit'] text-blue-950 block my-1">
                    {(inputWords / 275).toFixed(1)} Pages
                  </span>
                  <span className="text-[11px] text-blue-600">275 words / page</span>
                </div>

                <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-2xl text-center">
                  <span className="text-xs font-bold text-indigo-800 block">Single Spaced</span>
                  <span className="text-2xl font-extrabold font-['Outfit'] text-indigo-950 block my-1">
                    {(inputWords / 550).toFixed(1)} Pages
                  </span>
                  <span className="text-[11px] text-indigo-600">550 words / page</span>
                </div>

                <div className="bg-slate-100 border border-slate-200 p-4 rounded-2xl text-center">
                  <span className="text-xs font-bold text-slate-700 block">Est. Reading Time</span>
                  <span className="text-2xl font-extrabold font-['Outfit'] text-slate-900 block my-1">
                    {Math.ceil(inputWords / 200)} Mins
                  </span>
                  <span className="text-[11px] text-slate-500">at 200 wpm speech</span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div className="text-xs text-slate-600">
                  Need a tutor to assist with your {inputWords}-word paper?
                </div>
                <button
                  onClick={() => onOpenOrderModal()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition"
                >
                  Order Tutor Assist
                </button>
              </div>
            </div>
          )}

          {/* 3. GPA CALCULATOR */}
          {activeTab === 'gpa' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold font-['Outfit'] text-slate-900">
                    Coursework & Term GPA Estimator
                  </h3>
                  <p className="text-xs text-slate-500">
                    Calculate your term GPA on the standard 4.0 university scale
                  </p>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-2xl text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                    Calculated GPA
                  </span>
                  <span className="text-2xl font-black font-['Outfit'] text-emerald-900">
                    {calculatedGpa} / 4.0
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {courses.map((c, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div className="col-span-6">
                      <span className="text-xs font-bold text-slate-800 block truncate">{c.name}</span>
                    </div>
                    <div className="col-span-3">
                      <span className="text-xs text-slate-500">{c.credits} Credits</span>
                    </div>
                    <div className="col-span-3">
                      <select
                        value={c.grade}
                        onChange={(e) => {
                          const updated = [...courses];
                          updated[idx].grade = e.target.value;
                          setCourses(updated);
                        }}
                        className="w-full text-xs font-bold p-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none"
                      >
                        {Object.keys(gradePoints).map((g) => (
                          <option key={g} value={g}>{g} ({gradePoints[g]})</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
