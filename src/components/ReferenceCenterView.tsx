import React, { useState, useMemo } from 'react';
import { Search, Library, Calculator, Cpu, Briefcase, Shield, CheckCircle2 } from 'lucide-react';
import { REFERENCE_ITEMS, type ReferenceItem } from '../data/referenceData';

export const ReferenceCenterView: React.FC = () => {
  const [category, setCategory] = useState<'all' | ReferenceItem['category']>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return REFERENCE_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.formula && item.formula.toLowerCase().includes(q)) ||
        item.keyPoints.some((kp) => kp.toLowerCase().includes(q))
      );
    });
  }, [category, search]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Formula & Concept Reference Center
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Searchable high-yield cheat sheets for Investments & Securities calculations, IT protocols/security/algorithms, and Business accounting, economics, marketing & law.
        </p>
      </div>

      {/* Search & Category Tabs */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search formulas (e.g., APY, T-Bill, Break-Even, OSI, EOQ, Big-O, CAPM)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'All Guides', Library],
              ['investments', 'Investments & Formulas', Calculator],
              ['information-technology', 'Information Tech', Cpu],
              ['business-concepts', 'Business Concepts', Briefcase],
              ['cybersecurity', 'Cybersecurity', Shield],
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                category === key
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Reference Cards */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
            No reference entries match &ldquo;{search}&rdquo;.
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {item.subcategory}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    {item.title}
                  </h2>
                </div>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                    item.category === 'investments'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : item.category === 'information-technology'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                      : item.category === 'cybersecurity'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                      : 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300'
                  }`}
                >
                  {item.category === 'investments'
                    ? 'Investments & Securities'
                    : item.category === 'information-technology'
                    ? 'Information Technology'
                    : item.category === 'cybersecurity'
                    ? 'Cybersecurity'
                    : 'Business Concepts'}
                </span>
              </div>

              {item.formula && (
                <div className="p-3.5 rounded-xl bg-slate-900 dark:bg-slate-950 text-indigo-300 font-mono text-xs sm:text-sm overflow-x-auto border border-slate-800">
                  {item.formula}
                </div>
              )}

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {item.summary}
              </p>

              {item.example && (
                <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/50 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200">
                  <strong className="font-bold">Worked Example: </strong>
                  {item.example}
                </div>
              )}

              <ul className="space-y-1.5 pt-1">
                {item.keyPoints.map((kp, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{kp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
