import React, { useState } from 'react';
import { Target, Play, Sparkles, AlertTriangle } from 'lucide-react';
import type { ActiveQuizConfig, EventId, Question, UserProgress, UserSettings } from '../types';
import { EVENTS, EVENT_MAP } from '../data/events';
import { buildAdaptiveQuestions, selectUniqueQuestions } from '../utils/quizEngine';
import { computeAnalytics } from '../utils/analytics';

interface WeakAreasViewProps {
  allQuestions: Question[];
  progress: UserProgress;
  analytics: ReturnType<typeof computeAnalytics>;
  settings: UserSettings;
  onStartQuiz: (config: ActiveQuizConfig) => void;
}

export const WeakAreasView: React.FC<WeakAreasViewProps> = ({
  allQuestions,
  progress,
  analytics,
  settings,
  onStartQuiz,
}) => {
  const [eventFilter, setEventFilter] = useState<EventId | 'all'>('all');
  const [count, setCount] = useState<number>(25);

  const handleStartAdaptive = () => {
    const questions = buildAdaptiveQuestions(
      allQuestions,
      progress,
      count,
      eventFilter,
      settings.randomizeAnswers
    );
    if (questions.length === 0) return;

    onStartQuiz({
      mode: 'adaptive',
      title: `Adaptive Weak-Area Session — ${
        eventFilter === 'all' ? 'All Events' : EVENT_MAP[eventFilter].shortName
      }`,
      questions,
      isExam: false,
    });
  };

  const handleDrillTopic = (event: EventId, topic: string) => {
    const pool = allQuestions.filter((q) => q.event === event && q.topic === topic);
    const questions = selectUniqueQuestions(pool, Math.min(20, pool.length), settings.randomizeAnswers);
    onStartQuiz({
      mode: 'topic-specific',
      title: `Topic Mastery Drill — ${topic}`,
      questions,
      isExam: false,
    });
  };

  const filteredTopics = analytics.topicStats
    .filter((t) => eventFilter === 'all' || t.event === eventFilter)
    .sort((a, b) => {
      if (a.accuracy === null && b.accuracy === null) return 0;
      if (a.accuracy === null) return 1;
      if (b.accuracy === null) return -1;
      return a.accuracy - b.accuracy;
    });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Adaptive Weak-Area Engine
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Automatically prioritizes topics below 75% accuracy, previously missed questions, unmastered Hard/Very Hard problems, and unpracticed areas.
        </p>
      </div>

      {/* Adaptive Launcher */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-4 h-4" /> Smart Prioritization
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setEventFilter('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  eventFilter === 'all'
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                All Events
              </button>
              {EVENTS.map((ev) => (
                <button
                  key={ev.id}
                  onClick={() => setEventFilter(ev.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                    eventFilter === ev.id
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {ev.shortName}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              {[15, 25, 40].map((n) => (
                <button
                  key={n}
                  onClick={() => setCount(n)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border ${
                    count === n
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {n} Qs
                </button>
              ))}
            </div>
            <button
              onClick={handleStartAdaptive}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm shadow-indigo-600/20"
            >
              <Play className="w-4 h-4" />
              Launch Adaptive Drill
            </button>
          </div>
        </div>
      </div>

      {/* Topic Mastery Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-rose-500" />
            Topic Mastery Matrix ({filteredTopics.length} Topics)
          </h2>
          <span className="text-xs text-slate-400">Sorted from weakest to strongest</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredTopics.map((t) => {
            const isWeak = t.accuracy !== null && t.accuracy < 75;
            const isStrong = t.accuracy !== null && t.accuracy >= 85;
            return (
              <div
                key={`${t.event}-${t.topic}`}
                className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${
                  isWeak
                    ? 'border-rose-200 dark:border-rose-900/50 bg-rose-50/30 dark:bg-rose-950/10'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {t.topic}
                    </span>
                    {isWeak && <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0" />}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {EVENT_MAP[t.event]?.shortName} • {t.attemptedUnique}/{t.totalAvailable} practiced
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-2">
                    <div
                      className={`h-full rounded-full ${
                        t.accuracy === null
                          ? 'bg-slate-300 dark:bg-slate-700'
                          : isStrong
                          ? 'bg-emerald-500'
                          : isWeak
                          ? 'bg-rose-500'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${t.accuracy ?? 0}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div
                      className={`text-base font-extrabold ${
                        t.accuracy === null
                          ? 'text-slate-400'
                          : isStrong
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : isWeak
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {t.accuracy !== null ? `${t.accuracy}%` : 'New'}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDrillTopic(t.event, t.topic)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    Drill
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
