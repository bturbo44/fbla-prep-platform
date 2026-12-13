import React, { useState } from 'react';
import { Award, Clock, ShieldCheck, Play, Flag, CheckCircle2 } from 'lucide-react';
import type { ActiveQuizConfig, EventId, Question, SessionRecord, UserSettings } from '../types';
import { EVENTS, EVENT_MAP } from '../data/events';
import { buildCombinedQuestions, selectUniqueQuestions } from '../utils/quizEngine';
import { formatDuration } from '../utils/analytics';

interface ExamSimViewProps {
  allQuestions: Question[];
  sessions: SessionRecord[];
  settings: UserSettings;
  onStartQuiz: (config: ActiveQuizConfig) => void;
}

export const ExamSimView: React.FC<ExamSimViewProps> = ({
  allQuestions,
  sessions,
  settings,
  onStartQuiz,
}) => {
  const [scope, setScope] = useState<EventId | 'combined'>('combined');
  const [questionCount, setQuestionCount] = useState<number>(100);
  const [timed, setTimed] = useState<boolean>(true);
  const [timeMinutes, setTimeMinutes] = useState<number>(settings.defaultExamTimeMinutes);

  const pastExams = sessions.filter((s) => s.isExam).slice(0, 8);

  const handleCountPreset = (n: number) => {
    setQuestionCount(n);
    // Standard FBLA pace: 0.5 min per question (50 min for 100 Qs)
    setTimeMinutes(Math.max(15, Math.round(n * 0.5)));
  };

  const handleLaunchExam = () => {
    const questions =
      scope === 'combined'
        ? buildCombinedQuestions(allQuestions, {
            totalCount: questionCount,
            distribution: 'equal',
            percentages: {
              'information-technology': 25,
              'investments-securities': 25,
              'business-concepts': 25,
              cybersecurity: 25,
            },
            randomizeAnswers: settings.randomizeAnswers,
          })
        : selectUniqueQuestions(
            allQuestions.filter((q) => q.event === scope),
            questionCount,
            settings.randomizeAnswers
          );

    if (questions.length === 0) return;

    const scopeName = scope === 'combined' ? 'All 4 Events Combined' : EVENT_MAP[scope].shortName;
    onStartQuiz({
      mode: 'exam-simulation',
      title: `FBLA Competition Simulation — ${scopeName} (${questions.length} Qs)`,
      questions,
      isExam: true,
      timeLimitSeconds: timed ? timeMinutes * 60 : undefined,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Competition Exam Simulation
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Realistic FBLA District, State, and National objective test conditions — countdown timer, flagging, review screen, and explanations locked until final submission.
        </p>
      </div>

      {/* Rules Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
          <Clock className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
          <div className="text-xs">
            <div className="font-bold text-slate-900 dark:text-white">FBLA Official Pace</div>
            <div className="text-slate-500 dark:text-slate-400 mt-0.5">
              100 questions in 50 minutes (30s/question), with 5-min warning & auto-submit.
            </div>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
          <Flag className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="text-xs">
            <div className="font-bold text-slate-900 dark:text-white">Skip, Flag & Return</div>
            <div className="text-slate-500 dark:text-slate-400 mt-0.5">
              Jump freely across the navigator grid and review all flagged questions before submitting.
            </div>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          <div className="text-xs">
            <div className="font-bold text-slate-900 dark:text-white">Strict Grading</div>
            <div className="text-slate-500 dark:text-slate-400 mt-0.5">
              Answers and explanations remain hidden until you submit the full exam.
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Panel */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
            1. Exam Event Scope
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <button
              onClick={() => setScope('combined')}
              className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                scope === 'combined'
                  ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/30'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="font-bold text-sm text-slate-900 dark:text-white">All 4 Events</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Equal 4-way mix</div>
            </button>
            {EVENTS.map((ev) => (
              <button
                key={ev.id}
                onClick={() => setScope(ev.id)}
                className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                  scope === ev.id
                    ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/30'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="font-bold text-sm text-slate-900 dark:text-white">{ev.shortName}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">420 Q pool</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              2. Exam Length (Questions)
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {[50, 75, 100].map((n) => (
                <button
                  key={n}
                  onClick={() => handleCountPreset(n)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                    questionCount === n
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {n} Qs
                </button>
              ))}
              <input
                type="number"
                min={10}
                max={420}
                value={questionCount}
                onChange={(e) => setQuestionCount(Math.max(10, Math.min(420, Number(e.target.value) || 10)))}
                className="w-24 px-3 py-2.5 rounded-xl text-sm font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              3. Countdown Timer
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setTimed((t) => !t)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold border ${
                  timed
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500'
                }`}
              >
                {timed ? 'Timed Countdown ON' : 'Untimed Exam'}
              </button>
              {timed && (
                <div className="flex items-center gap-2 text-sm">
                  <input
                    type="number"
                    min={5}
                    max={240}
                    value={timeMinutes}
                    onChange={(e) => setTimeMinutes(Math.max(5, Number(e.target.value) || 5))}
                    className="w-20 px-3 py-2 rounded-xl font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                  <span className="text-xs text-slate-500">minutes</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={handleLaunchExam}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-600/20"
          >
            <Play className="w-4 h-4" />
            Begin Competition Simulation
          </button>
        </div>
      </div>

      {/* Past Simulations */}
      {pastExams.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            Recent Competition Simulation Scores
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {pastExams.map((s) => (
              <div key={s.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">{s.title}</div>
                  <div className="text-xs text-slate-400">
                    {new Date(s.completedAt).toLocaleDateString()} • {formatDuration(s.durationSeconds)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    {s.accuracy}%
                  </span>
                  <span className="text-xs text-slate-400">
                    ({s.correctCount}/{s.totalQuestions})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
