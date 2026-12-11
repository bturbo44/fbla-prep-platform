import React, { useState, useMemo } from 'react';
import {
  Search,
  Play,
  Bookmark,
  Trash2,
  ChevronDown,
  ChevronUp,
  Calculator,
  AlertCircle,
} from 'lucide-react';
import type { ActiveQuizConfig, EventId, Question, UserSettings } from '../types';
import { EVENTS, EVENT_MAP } from '../data/events';
import { selectUniqueQuestions } from '../utils/quizEngine';

interface QuestionListViewProps {
  variant: 'missed' | 'bookmarked';
  questionIds: string[];
  questionMap: Map<string, Question>;
  settings: UserSettings;
  onRemoveId: (questionId: string) => void;
  onClearAll: () => void;
  onStartQuiz: (config: ActiveQuizConfig) => void;
}

export const QuestionListView: React.FC<QuestionListViewProps> = ({
  variant,
  questionIds,
  questionMap,
  settings,
  onRemoveId,
  onClearAll,
  onStartQuiz,
}) => {
  const [eventFilter, setEventFilter] = useState<EventId | 'all'>('all');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const items = useMemo(() => {
    const qList = questionIds
      .map((id) => questionMap.get(id))
      .filter((q): q is Question => Boolean(q));

    return qList.filter((q) => {
      if (eventFilter !== 'all' && q.event !== eventFilter) return false;
      if (search.trim()) {
        const s = search.toLowerCase();
        return (
          q.question.toLowerCase().includes(s) ||
          q.topic.toLowerCase().includes(s) ||
          q.explanation.toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [questionIds, questionMap, eventFilter, search]);

  const isMissed = variant === 'missed';

  const handlePracticeAll = () => {
    if (items.length === 0) return;
    const prepared = selectUniqueQuestions(items, items.length, settings.randomizeAnswers);
    onStartQuiz({
      mode: isMissed ? 'missed' : 'bookmarked',
      title: isMissed
        ? `Missed Questions Review (${prepared.length} Qs)`
        : `Bookmarked Questions Drill (${prepared.length} Qs)`,
      questions: prepared,
      isExam: false,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isMissed ? 'Missed Questions Queue' : 'Bookmarked Questions'}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isMissed
              ? 'Every question you missed is automatically tracked here until you clear or master it.'
              : 'High-yield formulas, tricky concepts, and questions you saved for rapid pre-competition review.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <button
              onClick={handlePracticeAll}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm shadow-indigo-600/20"
            >
              <Play className="w-4 h-4" />
              Practice ({items.length})
            </button>
          )}
          {questionIds.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm(`Clear all ${questionIds.length} ${variant} questions?`)) {
                  onClearAll();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by keyword, topic, or explanation..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setEventFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              eventFilter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            All ({questionIds.length})
          </button>
          {EVENTS.map((ev) => (
            <button
              key={ev.id}
              onClick={() => setEventFilter(ev.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                eventFilter === ev.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {ev.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {items.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          {isMissed ? (
            <AlertCircle className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          ) : (
            <Bookmark className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          )}
          <div className="font-bold text-slate-900 dark:text-white">
            {questionIds.length === 0
              ? isMissed
                ? 'No missed questions yet!'
                : 'No bookmarked questions yet'
              : 'No questions match your current filter'}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            {isMissed
              ? 'Questions you answer incorrectly in any practice session or exam simulation automatically appear here.'
              : 'Click "Save" on any question during practice or review to build your personal high-yield study deck.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((q) => {
            const isOpen = Boolean(expanded[q.id]);
            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center flex-wrap gap-2">
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${EVENT_MAP[q.event]?.badgeClass}`}>
                      {EVENT_MAP[q.event]?.shortName}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {q.topic} • {q.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() =>
                        setExpanded((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      {isOpen ? 'Hide Answer' : 'Show Answer'}
                      {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => onRemoveId(q.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      title={isMissed ? 'Mark mastered & remove' : 'Remove bookmark'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-2.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                  {q.question}
                </p>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 animate-fade-in">
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 text-sm text-emerald-900 dark:text-emerald-200">
                      <span className="font-bold">Correct Answer: </span>
                      {q.choices[q.correctIndex]}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {q.explanation}
                    </p>
                    {q.calculationSteps && q.calculationSteps.length > 0 && (
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                          <Calculator className="w-3.5 h-3.5" /> Calculation Steps
                        </div>
                        <ol className="list-decimal list-inside space-y-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                          {q.calculationSteps.map((s, idx) => (
                            <li key={idx}>{s}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
