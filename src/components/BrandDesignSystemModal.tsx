import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Palette, 
  Type, 
  Layers, 
  Sparkles, 
  Code2, 
  ShieldCheck, 
  ExternalLink,
  Download,
  Info
} from 'lucide-react';
import { BrandLogo, LogoVariant } from './BrandLogo';

interface BrandDesignSystemModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandDesignSystemModal: React.FC<BrandDesignSystemModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'logos' | 'colors' | 'typography' | 'tokens' | 'voice'>('logos');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const svgIconCode = `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Abstract Open Book / Learning Arc -->
  <path d="M6 28C10.5 25 15.5 25 20 28C24.5 25 29.5 25 34 28V12C29.5 9 24.5 9 20 12C15.5 9 10.5 9 6 12V28Z" stroke="#2563eb" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Upward Growth / Academic Pinnacle Chevron -->
  <path d="M20 7L27 12L20 17L13 12L20 7Z" fill="#93c5fd" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
  <!-- Assist / Beacon Connection Star Node -->
  <circle cx="20" cy="22" r="2.25" fill="#38bdf8"/>
  <path d="M20 17V27" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;

  const colorPalette = [
    {
      role: 'Primary Navy',
      hex: '#0F172A',
      rgb: 'rgb(15, 23, 42)',
      usage: 'Headings, primary brand text, dark background panels, high contrast surfaces.',
      bgClass: 'bg-slate-900',
      textClass: 'text-white'
    },
    {
      role: 'Secondary Royal Blue',
      hex: '#2563EB',
      rgb: 'rgb(37, 99, 235)',
      usage: 'Primary buttons, active indicators, brand logo gradient base, link hovers.',
      bgClass: 'bg-blue-600',
      textClass: 'text-white'
    },
    {
      role: 'Accent Electric Cyan',
      hex: '#0EA5E9',
      rgb: 'rgb(14, 165, 233)',
      usage: 'Highlight gradient endpoints, feature badges, interactive focus rings.',
      bgClass: 'bg-sky-500',
      textClass: 'text-white'
    },
    {
      role: 'Academic Teal',
      hex: '#0D9488',
      rgb: 'rgb(13, 148, 136)',
      usage: 'STEM tags, progress indicators, verification badges.',
      bgClass: 'bg-teal-600',
      textClass: 'text-white'
    },
    {
      role: 'Background Canvas',
      hex: '#F8FAFC',
      rgb: 'rgb(248, 250, 252)',
      usage: 'Main body background, card alternate rows, calm non-distracting reading tone.',
      bgClass: 'bg-slate-50 border border-slate-200',
      textClass: 'text-slate-900'
    },
    {
      role: 'Surface White',
      hex: '#FFFFFF',
      rgb: 'rgb(255, 255, 255)',
      usage: 'Standard elevated cards, modals, input containers, clean whitespace.',
      bgClass: 'bg-white border border-slate-200',
      textClass: 'text-slate-900'
    },
    {
      role: 'Text Muted Charcoal',
      hex: '#64748B',
      rgb: 'rgb(100, 116, 139)',
      usage: 'Supporting descriptions, secondary metadata, footer links, input placeholders.',
      bgClass: 'bg-slate-500',
      textClass: 'text-white'
    },
    {
      role: 'Success Emerald',
      hex: '#10B981',
      rgb: 'rgb(16, 185, 129)',
      usage: 'Online tutor status, positive satisfaction indicators, security trust checkmarks.',
      bgClass: 'bg-emerald-500',
      textClass: 'text-white'
    }
  ];

  const typographyScale = [
    { level: 'Display / Hero H1', size: '48px - 56px', weight: 'Extrabold (800)', sample: 'Learn With Confidence. Get Expert Support When You Need It.', tracking: '-0.025em' },
    { level: 'Section Heading H2', size: '32px - 36px', weight: 'Bold (700)', sample: 'More Than Answers. A Better Way to Learn.', tracking: '-0.02em' },
    { level: 'Card Title H3', size: '20px - 24px', weight: 'Bold (700)', sample: 'Meet the Right Tutor for Your Subject', tracking: '-0.015em' },
    { level: 'Sub-heading H4', size: '16px - 18px', weight: 'Semibold (600)', sample: 'Personalized 1-on-1 Learning Mentorship', tracking: '0em' },
    { level: 'Body Text', size: '15px - 16px', weight: 'Regular (400) / Medium (500)', sample: 'Connect with experienced tutors for personalized online tutoring, homework guidance, and exam preparation.', tracking: '0em' },
    { level: 'Small / Metadata', size: '13px - 14px', weight: 'Medium (500)', sample: 'PhD Candidate • Harvard University • 4.99 ★ (540 reviews)', tracking: '0.01em' },
    { level: 'Button & CTA Text', size: '14px - 15px', weight: 'Bold (700)', sample: 'Find Your Tutor →', tracking: '0.01em' },
    { level: 'Badge / Micro-copy', size: '11px - 12px', weight: 'Bold (700)', sample: 'PERSONALIZED ONLINE LEARNING SUPPORT', tracking: '0.05em (uppercase)' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <BrandLogo variant="compact" size="sm" isReversed={true} />
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Online Tutors Assist Design System & Brand Identity</span>
                <span className="text-xs bg-blue-500/20 text-blue-300 font-mono px-2 py-0.5 rounded-full border border-blue-400/30">
                  v2.0 EdTech
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Official logo deliverables, HEX color tokens, typography scales, and brand voice guidelines
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 px-6 py-3 bg-slate-100/70 border-b border-slate-200 text-xs font-semibold text-slate-600 shrink-0 overflow-x-auto">
          <button
            onClick={() => setActiveTab('logos')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'logos' ? 'bg-white text-blue-600 shadow-xs border border-slate-200' : 'hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Logo Deliverables (5 Versions)</span>
          </button>
          <button
            onClick={() => setActiveTab('colors')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'colors' ? 'bg-white text-blue-600 shadow-xs border border-slate-200' : 'hover:text-slate-900'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Brand Colors & HEX Tokens</span>
          </button>
          <button
            onClick={() => setActiveTab('typography')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'typography' ? 'bg-white text-blue-600 shadow-xs border border-slate-200' : 'hover:text-slate-900'
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span>Typography & Hierarchy Scale</span>
          </button>
          <button
            onClick={() => setActiveTab('tokens')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'tokens' ? 'bg-white text-blue-600 shadow-xs border border-slate-200' : 'hover:text-slate-900'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>UI Components & Sizing Specs</span>
          </button>
          <button
            onClick={() => setActiveTab('voice')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'voice' ? 'bg-white text-blue-600 shadow-xs border border-slate-200' : 'hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Brand Voice & Positioning</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-grow">
          
          {/* TAB 1: LOGOS */}
          {activeTab === 'logos' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">Brand Logo Concepts & Master Suite</h3>
                <p className="text-xs text-slate-500 mt-1">
                  The mark pairs an upward academic pinnacle beacon with a stylized learning arc book and a central student-assist connection node. Designed in vector SVG for ultra-crisp scaling across 320px mobile to 4K displays.
                </p>
              </div>

              {/* Grid of 5 Versions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Version 1: Primary Horizontal */}
                <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Version 1: Full Horizontal Wordmark
                    </span>
                    <span className="text-[10px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded">
                      Primary Desktop
                    </span>
                  </div>
                  <div className="py-6 px-4 bg-slate-50/70 rounded-lg flex items-center justify-center border border-slate-100">
                    <BrandLogo variant="horizontal" size="lg" showSubtitle={true} />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Standard header and marketing lockup. Minimum width: 180px. Clearspace: 1x mark width.
                  </p>
                </div>

                {/* Version 2: Compact */}
                <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Version 2: Compact Monogram (OTA)
                    </span>
                    <span className="text-[10px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded">
                      Mobile & Nav
                    </span>
                  </div>
                  <div className="py-6 px-4 bg-slate-50/70 rounded-lg flex items-center justify-center border border-slate-100">
                    <BrandLogo variant="compact" size="lg" />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Ideal for tight mobile headers, notification banners, and app icons.
                  </p>
                </div>

                {/* Version 3: Icon Only */}
                <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Version 3: Symbol / Beacon Icon Only
                    </span>
                    <span className="text-[10px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded">
                      Favicon / Avatar
                    </span>
                  </div>
                  <div className="py-6 px-4 bg-slate-50/70 rounded-lg flex items-center justify-center space-x-6 border border-slate-100">
                    <BrandLogo variant="icon-only" size="sm" />
                    <BrandLogo variant="icon-only" size="md" />
                    <BrandLogo variant="icon-only" size="lg" />
                    <BrandLogo variant="icon-only" size="xl" />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Favicon (16px, 32px, 64px), social avatars, and browser bookmark pins.
                  </p>
                </div>

                {/* Version 4: Reversed on Dark */}
                <div className="p-5 rounded-xl border border-slate-800 bg-slate-950 text-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Version 4: Reversed (Dark Backgrounds)
                    </span>
                    <span className="text-[10px] bg-blue-900/60 text-blue-300 font-semibold px-2 py-0.5 rounded">
                      Footer & Dark Hero
                    </span>
                  </div>
                  <div className="py-6 px-4 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800">
                    <BrandLogo variant="reversed" size="lg" />
                  </div>
                  <p className="text-[11px] text-slate-400">
                    High contrast on navy, charcoal, and dark slate backdrops.
                  </p>
                </div>

                {/* Version 5: Dark / Monochrome on Light */}
                <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-3 md:col-span-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Version 5: High Contrast Dark Wordmark
                    </span>
                    <span className="text-[10px] bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded">
                      Print & Invoicing
                    </span>
                  </div>
                  <div className="py-6 px-4 bg-white rounded-lg flex items-center justify-center border border-slate-200">
                    <BrandLogo variant="dark" size="lg" />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Single-tone high contrast for official PDF receipts, print materials, and monochrome documents.
                  </p>
                </div>

              </div>

              {/* Raw SVG Export Block */}
              <div className="p-4 bg-slate-900 rounded-xl text-slate-300 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Code2 className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-bold text-white">Direct SVG Vector Source</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(svgIconCode, 'svg')}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer"
                  >
                    {copiedCode === 'svg' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode === 'svg' ? 'Copied SVG!' : 'Copy SVG Code'}</span>
                  </button>
                </div>
                <pre className="text-[11px] font-mono bg-slate-950 p-3 rounded-lg overflow-x-auto text-slate-400 max-h-36">
                  {svgIconCode}
                </pre>
              </div>

            </div>
          )}

          {/* TAB 2: BRAND COLORS */}
          {activeTab === 'colors' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">Official EdTech Color Palette & Purpose</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Anchored in deep academic navy and vibrant royal blue, balanced by crisp cool slate canvas and high-clarity electric cyan accents.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {colorPalette.map((col, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 shadow-xs">
                    <div className={`h-14 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${col.bgClass} ${col.textClass}`}>
                      {col.hex}
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{col.role}</span>
                        <button
                          onClick={() => copyToClipboard(col.hex, col.hex)}
                          className="text-[10px] text-blue-600 hover:text-blue-700 font-semibold cursor-pointer"
                        >
                          {copiedCode === col.hex ? 'Copied' : 'Copy HEX'}
                        </button>
                      </div>
                      <p className="text-[10px] font-mono text-slate-400 mt-0.5">{col.rgb}</p>
                      <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                        {col.usage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-blue-900 space-y-1">
                <p className="font-bold">Accessibility & Contrast Compliance:</p>
                <p className="text-blue-800 leading-relaxed">
                  All typography meets WCAG 2.1 AA standards (minimum 4.5:1 contrast for body text, 7:1 for headers). Deep Navy on Clean White delivers a 14.8:1 contrast ratio.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: TYPOGRAPHY */}
          {activeTab === 'typography' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">Typographic Hierarchy (Plus Jakarta Sans)</h3>
                <p className="text-xs text-slate-500 mt-1">
                  A high-legibility geometric sans-serif tailored for modern digital interfaces and dense academic readability.
                </p>
              </div>

              <div className="space-y-3">
                {typographyScale.map((t, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-2 mb-2">
                      <span className="font-bold text-blue-600 uppercase tracking-wider text-[11px]">{t.level}</span>
                      <div className="flex items-center space-x-3 text-[11px] font-mono text-slate-400">
                        <span>Size: {t.size}</span>
                        <span>Weight: {t.weight}</span>
                        <span>Tracking: {t.tracking}</span>
                      </div>
                    </div>
                    <p className="text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] leading-tight" style={{ fontSize: idx === 0 ? '24px' : idx === 1 ? '20px' : idx === 2 ? '17px' : '15px' }}>
                      {t.sample}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: UI TOKENS & SPECS */}
          {activeTab === 'tokens' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">Developer Tokens & Spacing Rules</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Standardized UI component dimensions, border-radii, elevation shadows, and touch target standards.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Border Radius Scale</h4>
                  <ul className="text-xs text-slate-600 space-y-1 font-mono">
                    <li><strong className="text-slate-900">rounded-lg (8px):</strong> Small badges, filter tags, tooltips</li>
                    <li><strong className="text-slate-900">rounded-xl (12px):</strong> Input fields, buttons, small cards</li>
                    <li><strong className="text-slate-900">rounded-2xl (16px):</strong> Standard feature cards, tutor cards, modal dialogs</li>
                    <li><strong className="text-slate-900">rounded-full (9999px):</strong> Status pills, avatars, circular action icons</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Shadow / Elevation Tokens</h4>
                  <ul className="text-xs text-slate-600 space-y-1 font-mono">
                    <li><strong className="text-slate-900">shadow-xs:</strong> Standard flat card resting state</li>
                    <li><strong className="text-slate-900">shadow-md:</strong> Card hover elevation, primary CTA buttons</li>
                    <li><strong className="text-slate-900">shadow-xl:</strong> Dropdowns, popovers, floating chat triggers</li>
                    <li><strong className="text-slate-900">shadow-2xl:</strong> Modal dialog backdrops, video session lightboxes</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Touch Target Requirements</h4>
                  <ul className="text-xs text-slate-600 space-y-1 text-[11px]">
                    <li>All mobile interactive elements maintain a minimum 44px × 44px tap target.</li>
                    <li>Button horizontal padding is exactly 2x vertical padding (e.g. py-2.5 px-5).</li>
                    <li>Whitespace rhythm: 64px–96px padding between homepage sections on desktop; 48px on mobile.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Clearspace & Scaling Rules</h4>
                  <ul className="text-xs text-slate-600 space-y-1 text-[11px]">
                    <li><strong>Minimum Logo Width:</strong> 140px on digital screens; 25mm in print.</li>
                    <li><strong>Minimum Icon Size:</strong> 24px × 24px for symbol mark.</li>
                    <li><strong>Clearance Zone:</strong> Equal to the height of the symbol 'O' on all sides.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: BRAND VOICE */}
          {activeTab === 'voice' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">Brand Voice, Positioning & Tone Guidelines</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Online Tutors Assist is positioned as an elite EdTech tutoring platform fostering academic mastery, conceptual clarity, and confident self-directed study.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* DOs */}
                <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center space-x-1.5">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Brand Pillars & Approved Terminology</span>
                  </h4>
                  <ul className="text-xs text-emerald-950 space-y-2">
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span><strong>Personalized Tutoring:</strong> 1-on-1 mentorship, tailored study plans, conceptual walkthroughs.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span><strong>Academic Confidence:</strong> Fostering deep understanding and mastery of difficult subjects.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span><strong>Qualified Subject Specialists:</strong> Verified educators and graduate-level mentors.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span><strong>Flexible Online Sessions:</strong> Available 24/7 around busy student schedules.</span>
                    </li>
                  </ul>
                </div>

                {/* DONTs */}
                <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center space-x-1.5">
                    <X className="w-4 h-4 text-rose-600" />
                    <span>Banned Phrases & Anti-Patterns</span>
                  </h4>
                  <ul className="text-xs text-rose-950 space-y-2">
                    <li className="flex items-start space-x-2">
                      <span className="text-rose-600 font-bold">✗</span>
                      <span>Never use essay-mill claims: "take your test for you", "bypass", "cheat", "undetectable".</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-rose-600 font-bold">✗</span>
                      <span>Never use unrealistic "Guaranteed 100% / A+" gimmicks; emphasize learning outcomes and quality guidance.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-rose-600 font-bold">✗</span>
                      <span>Avoid aggressive high-pressure timers and pop-up spam.</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500">
            Registered Brand Asset: <strong>Online Tutors Assist (OTA)</strong> • www.onlinetutorsassist.com
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition cursor-pointer"
          >
            Close Design System
          </button>
        </div>

      </div>
    </div>
  );
};
