import React, { useState, useMemo } from 'react';
import { Play, Flame, Zap, Clock, CheckSquare, Square } from 'lucide-react';
import type { ActiveQuizConfig, Difficulty, EventId, Question, UserSettings } from '../types';
import { EVENTS, EVENT_MAP } from '../data/events';
import { selectUniqueQuestions } from '../utils/quizEngine';

interface PracticeViewProps {
  allQuestions: Question[];
  settings: UserSettings;
  onStartQuiz: (config: ActiveQuizConfig) => void;
}

const ALL_DIFFS: Difficulty[] = ['Easy', 'Medium', 'Hard', 'Very Hard'];

export const PracticeView: React.FC<PracticeViewProps> = ({
  allQuestions,
  settings,
  onStartQuiz,
}) => {
  const [selectedEvent, setSelectedEvent] = useState<EventId>('information-technology');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedDiffs, setSelectedDiffs] = useState<Difficulty[]>(['Easy', 'Medium', 'Hard', 'Very Hard']);
  const [questionCount, setQuestionCount] = useState<number>(settings.defaultQuestionCount);
  const [timed, setTimed] = useState<boolean>(false);
  const [timeMinutes, setTimeMinutes] = useState<number>(20);

  const currentEventMeta = EVENT_MAP[selectedEvent];

  const matchingPool = useMemo(() => {
    return allQuestions.filter((q) => {
      if (q.event !== selectedEvent) return false;
      if (selectedTopics.length > 0 && !selectedTopics.includes(q.topic)) return false;
      if (selectedDiffs.length > 0 && !selectedDiffs.includes(q.difficulty)) return false;
      return true;
    });
  }, [allQuestions, selectedEvent, selectedTopics, selectedDiffs]);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const toggleDiff = (d: Difficulty) => {
    setSelectedDiffs((prev) =>
      prev.includes(d)
        ? prev.length > 1
          ? prev.filter((x) => x !== d)
          : prev
        : [...prev, d]
    );
  };

  const handleLaunch = (overridePool?: Question[], overrideCount?: number, customTitle?: string, hardMode?: boolean) => {
    const pool = overridePool ?? matchingPool;
    const count = Math.min(overrideCount ?? questionCount, pool.length);
    if (count === 0) return;

    const prepared = selectUniqueQuestions(pool, count, settings.randomizeAnswers);
    onStartQuiz({
      mode: hardMode ? 'hard-only' : selectedTopics.length > 0 ? 'topic-specific' : 'single-event',
      title:
        customTitle ??
        `${currentEventMeta.shortName} — ${
          selectedTopics.length === 1
            ? selectedTopics[0]
            : selectedTopics.length > 1
            ? `${selectedTopics.length} Topics`
            : 'All Topics'
        }`,
      questions: prepared,
      isExam: false,
      timeLimitSeconds: timed ? timeMinutes * 60 : undefined,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Practice Modes
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Build targeted single-event, topic-specific, quick, or Hard/Very Hard drills with instant explanations.
        </p>
      </div>

      {/* Instant Preset Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <button
          onClick={() => {
            const hardPool = allQuestions.filter(
              (q) => q.difficulty === 'Hard' || q.difficulty === 'Very Hard'
            );
            handleLaunch(hardPool, 25, 'Hard & Very Hard Gauntlet (All Events)', true);
          }}
          className="p-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 text-white text-left flex items-center justify-between hover:brightness-105 transition-all"
        >
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-100">
              <Flame className="w-4 h-4" /> Nationals Difficulty
            </div>
            <div className="font-bold text-base mt-1">Hard & Very Hard Only (25 Qs)</div>
            <div className="text-xs text-rose-100 mt-0.5">
              1,008 national-caliber questions across all four events
            </div>
          </div>
          <Play className="w-5 h-5 shrink-0" />
        </button>

        <button
          onClick={() => {
            handleLaunch(allQuestions, 15, 'Quick Practice — 15 Mixed Questions');
          }}
          className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 text-left flex items-center justify-between transition-all"
        >
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500">
              <Zap className="w-4 h-4" /> 5-Minute Sprint
            </div>
            <div className="font-bold text-base text-slate-900 dark:text-white mt-1">
              Quick Practice (15 Qs)
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Fast untimed mixed drill for daily momentum
            </div>
          </div>
          <Play className="w-5 h-5 text-indigo-600 shrink-0" />
        </button>
      </div>

      {/* Main Builder */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6">
        {/* Step 1: Select Event */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
            1. Select FBLA Event
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {EVENTS.map((ev) => {
              const active = selectedEvent === ev.id;
              return (
                <button
                  key={ev.id}
                  onClick={() => {
                    setSelectedEvent(ev.id);
                    setSelectedTopics([]);
                  }}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    active
                      ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {ev.shortName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {ev.topics.length} topics • 420 questions
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Topic Selection */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              2. Filter by Topic (leave empty for all topics)
            </label>
            {selectedTopics.length > 0 && (
              <button
                onClick={() => setSelectedTopics([])}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Clear ({selectedTopics.length})
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {currentEventMeta.topics.map((topic) => {
              const checked = selectedTopics.includes(topic);
              const topicCount = allQuestions.filter(
                (q) => q.event === selectedEvent && q.topic === topic
              ).length;
              return (
                <button
                  key={topic}
                  onClick={() => toggleTopic(topic)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-medium flex items-center justify-between transition-colors ${
                    checked
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-indigo-600 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className="truncate">{topic}</span>
                  </span>
                  <span className="text-[11px] text-slate-400 ml-2 shrink-0">{topicCount}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Difficulty & Session Length */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              3. Difficulty Levels
            </label>
            <div className="flex flex-wrap gap-2">
              {ALL_DIFFS.map((d) => {
                const active = selectedDiffs.includes(d);
                return (
                  <button
                    key={d}
                    onClick={() => toggleDiff(d)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      active
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
              <button
                onClick={() => setSelectedDiffs(['Hard', 'Very Hard'])}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300"
              >
                Hard Only
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              4. Question Count & Timer
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {[10, 15, 25, 50, 100].map((n) => (
                <button
                  key={n}
                  onClick={() => setQuestionCount(n)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    questionCount === n
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {n}
                </button>
              ))}
              <input
                type="number"
                min={1}
                max={Math.max(1, matchingPool.length)}
                value={questionCount}
                onChange={(e) => setQuestionCount(Math.max(1, Number(e.target.value) || 1))}
                className="w-20 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                onClick={() => setTimed((t) => !t)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  timed
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {timed ? 'Timed Practice' : 'Untimed Practice'}
              </button>
              {timed && (
                <div className="flex items-center gap-1.5 text-xs">
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={timeMinutes}
                    onChange={(e) => setTimeMinutes(Math.max(1, Number(e.target.value) || 1))}
                    className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
                  />
                  <span className="text-slate-500">minutes</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Launch */}
        <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-slate-600 dark:text-slate-300">
            Matching pool:{' '}
            <strong className="text-slate-900 dark:text-white">
              {matchingPool.length} questions
            </strong>{' '}
            available
          </div>
          <button
            onClick={() => handleLaunch()}
            disabled={matchingPool.length === 0}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-sm font-bold shadow-sm shadow-indigo-600/20 transition-colors"
          >
            <Play className="w-4 h-4" />
            Start Practice ({Math.min(questionCount, matchingPool.length)} Qs)
          </button>
        </div>
      </div>
    </div>
  );
};
