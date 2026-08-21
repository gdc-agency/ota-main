import React, { useState } from 'react';
import { 
  Calculator, 
  Check, 
  Gift, 
  Clock, 
  Zap, 
  ArrowRight, 
  HelpCircle, 
  ShieldCheck,
  Percent
} from 'lucide-react';
import { AcademicLevel, DeadlineOption, CurrencyCode } from '../types';
import { CURRENCIES, BASE_RATES_PER_PAGE } from '../data/mockData';

interface PricingProps {
  selectedCurrency: CurrencyCode;
  onOpenOrderModal: (initialData?: any) => void;
}

export const PricingCalculatorSection: React.FC<PricingProps> = ({
  selectedCurrency,
  onOpenOrderModal
}) => {
  const [level, setLevel] = useState<AcademicLevel>('Undergraduate');
  const [deadline, setDeadline] = useState<DeadlineOption>('3 Days');
  const [pages, setPages] = useState<number>(4);
  const [spacing, setSpacing] = useState<'double' | 'single'>('double');
  const [includePlagiarismReport, setIncludePlagiarismReport] = useState<boolean>(true);
  const [includeSummary, setIncludeSummary] = useState<boolean>(false);
  const [includePriority, setIncludePriority] = useState<boolean>(false);

  const currencyObj = CURRENCIES[selectedCurrency] || CURRENCIES.USD;
  const baseRate = (BASE_RATES_PER_PAGE[level] && BASE_RATES_PER_PAGE[level][deadline]) 
    ? BASE_RATES_PER_PAGE[level][deadline] 
    : 16.5;

  const multiplier = spacing === 'single' ? 1.8 : 1.0;
  const rawPageSubtotal = baseRate * pages * multiplier;

  // Add-on costs
  const summaryCost = includeSummary ? 14.99 : 0;
  const priorityCost = includePriority ? 9.99 : 0;
  const rawTotalUsd = rawPageSubtotal + summaryCost + priorityCost;

  // Promo calculation
  const discount20Usd = rawTotalUsd * 0.20;
  const discountedTotalUsd = rawTotalUsd - discount20Usd;

  const convertedOriginal = (rawTotalUsd * currencyObj.rate).toFixed(2);
  const convertedDiscounted = (discountedTotalUsd * currencyObj.rate).toFixed(2);
  const convertedSavings = (discount20Usd * currencyObj.rate).toFixed(2);
  const wordsCount = spacing === 'double' ? pages * 275 : pages * 550;

  const freePerks = [
    { title: 'Turnitin Originality Report', value: '$15.00', free: 'FREE' },
    { title: 'Scholarly Bibliography & Citations', value: '$12.00', free: 'FREE' },
    { title: 'Custom Title & Formatting Page', value: '$8.00', free: 'FREE' },
    { title: '30-Day Unlimited Revisions', value: '$20.00', free: 'FREE' },
    { title: '24/7 Dedicated Support Agent', value: '$10.00', free: 'FREE' },
  ];

  const handleOrder = () => {
    onOpenOrderModal({
      academicLevel: level,
      deadline,
      pages,
      spacing,
      addOns: {
        plagiarismReport: includePlagiarismReport,
        summarySheet: includeSummary,
        prioritySupport: includePriority,
        zoomWalkthrough: false
      },
      promoCode: 'FIRST20',
      discountAmount: discount20Usd,
      totalPriceUsd: discountedTotalUsd,
      currency: selectedCurrency
    });
  };

  return (
    <section id="pricing" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 mb-3">
            Transparent Pricing Matrix
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-slate-900 tracking-tight">
            Clear, Upfront Rates with Zero Hidden Surcharges
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Calculate your exact price based on deadline and academic rigor. All orders include over $65 worth of complimentary academic perks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Calculator Controls */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
            
            {/* Academic Level */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                1. Select Academic Level
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['High School', 'Undergraduate', 'Master\'s', 'PhD / Doctoral'] as AcademicLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevel(lvl)}
                    className={`py-3 px-2 text-xs font-bold rounded-xl border transition text-center ${
                      level === lvl
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Deadline Grid */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                2. Select Urgency / Turnaround Time
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['6 Hours', '12 Hours', '24 Hours', '2 Days', '3 Days', '5 Days', '7 Days', '14 Days'] as DeadlineOption[]).map((dl) => (
                  <button
                    key={dl}
                    type="button"
                    onClick={() => setDeadline(dl)}
                    className={`py-2.5 px-2 text-xs font-bold rounded-xl border transition ${
                      deadline === dl
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {dl}
                  </button>
                ))}
              </div>
            </div>

            {/* Pages and Spacing Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  3. Assignment Length
                </label>
                <div className="text-xs font-semibold text-blue-600">
                  {pages} Page{pages > 1 ? 's' : ''} ({wordsCount} words)
                </div>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="1"
                max="50"
                value={pages}
                onChange={(e) => setPages(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mb-4"
              />

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSpacing('double')}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                    spacing === 'double'
                      ? 'bg-blue-50 border-blue-500 text-blue-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <span>Double Spaced</span>
                  <span className="text-[11px] font-normal text-slate-500">275 words / page</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSpacing('single')}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                    spacing === 'single'
                      ? 'bg-blue-50 border-blue-500 text-blue-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <span>Single Spaced</span>
                  <span className="text-[11px] font-normal text-slate-500">550 words / page</span>
                </button>
              </div>
            </div>

            {/* Optional Value-Add Upgrades */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                4. Optional Academic Add-Ons
              </label>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={includeSummary}
                      onChange={(e) => setIncludeSummary(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">
                        1-Page Executive Summary Sheet
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Condensed overview of key arguments, findings, and methodology
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    +{currencyObj.symbol}{(14.99 * currencyObj.rate).toFixed(2)}
                  </span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={includePriority}
                      onChange={(e) => setIncludePriority(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                    />
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">
                        VIP Priority Dispatch & Coordinator Direct Line
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Instant queue bump & dedicated WhatsApp supervisor
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    +{currencyObj.symbol}{(9.99 * currencyObj.rate).toFixed(2)}
                  </span>
                </label>
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary & Included Perks */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Price Box */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs uppercase font-bold tracking-widest text-slate-400">
                  Total Investment
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <Percent className="w-3 h-3 mr-1" />
                  20% Off Applied
                </span>
              </div>

              {/* Price Calculation */}
              <div className="py-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{pages} Page{pages > 1 ? 's' : ''} ({level})</span>
                  <span>{currencyObj.symbol}{(rawPageSubtotal * currencyObj.rate).toFixed(2)}</span>
                </div>

                {includeSummary && (
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Executive Summary Sheet</span>
                    <span>{currencyObj.symbol}{(summaryCost * currencyObj.rate).toFixed(2)}</span>
                  </div>
                )}

                {includePriority && (
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>VIP Priority Dispatch</span>
                    <span>{currencyObj.symbol}{(priorityCost * currencyObj.rate).toFixed(2)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold pt-2 border-t border-slate-800">
                  <span>Student Promo (FIRST20):</span>
                  <span>-{currencyObj.symbol}{convertedSavings}</span>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-slate-200">Final Price:</span>
                  <div className="text-right">
                    <span className="text-3xl font-black font-['Outfit'] text-white">
                      {currencyObj.symbol}{convertedDiscounted}
                    </span>
                    <span className="text-xs text-slate-400 ml-1">({selectedCurrency})</span>
                  </div>
                </div>
              </div>

              {/* Order Button */}
              <button
                type="button"
                onClick={handleOrder}
                className="w-full py-4 px-4 bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-blue-600/30 flex items-center justify-center space-x-2 transition"
                id="pricing-order-btn"
              >
                <span>Book This Tutor / Order Now</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <p className="text-center text-[10px] text-slate-400 pt-3">
                Zero risk • Full money back guarantee • 256-bit encrypted
              </p>
            </div>

            {/* Included Free Perks Box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200">
              <div className="flex items-center space-x-2 mb-4">
                <Gift className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold font-['Outfit'] text-slate-900">
                  Free Perks Included With Every Order ($65 Value)
                </h3>
              </div>

              <div className="space-y-2.5 text-xs text-slate-700">
                {freePerks.map((perk, pIdx) => (
                  <div key={pIdx} className="flex items-center justify-between py-1 border-b border-slate-100 last:border-0">
                    <div className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{perk.title}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-400 line-through text-[11px]">{perk.value}</span>
                      <span className="font-extrabold text-emerald-600 text-[11px] bg-emerald-50 px-1.5 py-0.5 rounded">
                        {perk.free}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
