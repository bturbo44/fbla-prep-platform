import React, { useState } from 'react';
import { Layers, Play, Clock } from 'lucide-react';
import type { ActiveQuizConfig, Difficulty, EventId, Question, UserSettings } from '../types';
import { EVENTS } from '../data/events';
import { buildCombinedQuestions } from '../utils/quizEngine';

interface CombinedPracticeViewProps {
  allQuestions: Question[];
  settings: UserSettings;
  onStartQuiz: (config: ActiveQuizConfig) => void;
}

const ALL_DIFFS: Difficulty[] = ['Easy', 'Medium', 'Hard', 'Very Hard'];

export const CombinedPracticeView: React.FC<CombinedPracticeViewProps> = ({
  allQuestions,
  settings,
  onStartQuiz,
}) => {
  const [distribution, setDistribution] = useState<'equal' | 'random' | 'custom'>('equal');
  const [percentages, setPercentages] = useState<Record<EventId, number>>({
    'information-technology': 25,
    'investments-securities': 25,
    'business-concepts': 25,
    cybersecurity: 25,
  });
  const [difficulties, setDifficulties] = useState<Difficulty[]>(['Easy', 'Medium', 'Hard', 'Very Hard']);
  const [totalCount, setTotalCount] = useState<number>(30);
  const [timed, setTimed] = useState<boolean>(false);
  const [timeMinutes, setTimeMinutes] = useState<number>(25);

  const toggleDiff = (d: Difficulty) => {
    setDifficulties((prev) =>
      prev.includes(d)
        ? prev.length > 1
          ? prev.filter((x) => x !== d)
          : prev
        : [...prev, d]
    );
  };

  const pctSum =
    percentages['information-technology'] +
    percentages['investments-securities'] +
    percentages['business-concepts'] +
    percentages.cybersecurity;

  const handleStart = () => {
    const questions = buildCombinedQuestions(allQuestions, {
      totalCount,
      distribution,
      percentages,
      difficulties,
      randomizeAnswers: settings.randomizeAnswers,
    });
    if (questions.length === 0) return;

    onStartQuiz({
      mode: 'combined',
      title: `Combined 4-Event Practice (${distribution === 'equal' ? 'Equal Split' : distribution === 'random' ? 'Random Mix' : 'Custom Mix'})`,
      questions,
      isExam: false,
      timeLimitSeconds: timed ? timeMinutes * 60 : undefined,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Combined Multi-Event Practice
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Train mental agility across Information Technology, Investments & Securities, Business Concepts, and Cybersecurity in a single unified session.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6">
        {/* Distribution Mode */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
            1. Event Mixing Strategy
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(
              [
                ['equal', 'Equal 4-Way Split', 'Balanced 25% from each of the 4 events'],
                ['random', 'Pure Random Mix', 'Draws uniformly across all 1,680 questions'],
                ['custom', 'Custom Percentages', 'Choose your own weight for each event'],
              ] as const
            ).map(([key, label, desc]) => (
              <button
                key={key}
                onClick={() => setDistribution(key)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  distribution === key
                    ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/30'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="font-bold text-sm text-slate-900 dark:text-white">{label}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Sliders */}
        {distribution === 'custom' && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Custom Event Weights
              </span>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Total Weight: {pctSum}% (auto-normalized)
              </span>
            </div>
            {EVENTS.map((ev) => (
              <div key={ev.id} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-200">{ev.name}</span>
                  <span className="text-slate-900 dark:text-white">{percentages[ev.id]}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={percentages[ev.id]}
                  onChange={(e) =>
                    setPercentages((prev) => ({
                      ...prev,
                      [ev.id]: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-indigo-600"
                />
              </div>
            ))}
          </div>
        )}

        {/* Difficulty & Length */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              2. Difficulty Filter
            </label>
            <div className="flex flex-wrap gap-2">
              {ALL_DIFFS.map((d) => (
                <button
                  key={d}
                  onClick={() => toggleDiff(d)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    difficulties.includes(d)
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              3. Question Count & Timer
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {[15, 30, 50, 75, 100].map((n) => (
                <button
                  key={n}
                  onClick={() => setTotalCount(n)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    totalCount === n
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {n}
                </button>
              ))}
              <input
                type="number"
                min={3}
                max={300}
                value={totalCount}
                onChange={(e) => setTotalCount(Math.max(3, Math.min(300, Number(e.target.value) || 3)))}
                className="w-20 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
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
                {timed ? 'Timed' : 'Untimed'}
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

        <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Layers className="w-4 h-4 text-indigo-500" />
            Zero duplicate questions • Randomized answer order
          </div>
          <button
            onClick={handleStart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm shadow-indigo-600/20"
          >
            <Play className="w-4 h-4" />
            Start Combined Practice ({totalCount} Qs)
          </button>
        </div>
      </div>
    </div>
  );
};
