import React from 'react';
import { Flame, Calendar, CheckCircle2, Play, Trophy } from 'lucide-react';
import type { ActiveQuizConfig, Question, UserProgress, UserSettings } from '../types';
import { buildDailyChallengeQuestions } from '../utils/quizEngine';
import { getTodayDateString } from '../utils/storage';
import { formatDuration } from '../utils/analytics';

interface DailyChallengeViewProps {
  allQuestions: Question[];
  progress: UserProgress;
  settings: UserSettings;
  streak: { current: number; longest: number };
  onStartQuiz: (config: ActiveQuizConfig) => void;
}

export const DailyChallengeView: React.FC<DailyChallengeViewProps> = ({
  allQuestions,
  progress,
  settings,
  streak,
  onStartQuiz,
}) => {
  const today = getTodayDateString();
  const todayRecord = progress.dailyChallenges[today];
  const history = Object.values(progress.dailyChallenges).sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const handleStartDaily = () => {
    const questions = buildDailyChallengeQuestions(
      allQuestions,
      today,
      settings.randomizeAnswers
    );
    onStartQuiz({
      mode: 'daily-challenge',
      title: `Daily 20-Question Hard Challenge (${today})`,
      questions,
      isExam: false,
      dailyDate: today,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Daily 20-Question Challenge
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          A deterministic set of 20 Hard & Very Hard questions refreshed every day across Information Technology (5), Investments & Securities (5), Business Concepts (5), and Cybersecurity (5).
        </p>
      </div>

      {/* Hero Card */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 p-6 sm:p-8 text-white shadow-lg shadow-indigo-600/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" /> {today}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">
              {todayRecord ? 'Today\'s Challenge Completed!' : 'Today\'s Nationals Drill is Ready'}
            </h2>
            <p className="text-sm text-indigo-100 mt-1.5 max-w-xl">
              {todayRecord
                ? `You scored ${todayRecord.score}/${todayRecord.total} (${todayRecord.accuracy}%) in ${formatDuration(todayRecord.durationSeconds)}. You can replay anytime to sharpen weak concepts.`
                : 'Build an unbreakable daily habit with 20 high-difficulty FBLA questions spanning all three of your events.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="px-4 py-3 rounded-xl bg-white/15 backdrop-blur-xs text-center min-w-[110px]">
              <div className="flex items-center justify-center gap-1 text-amber-300 font-extrabold text-2xl">
                <Flame className="w-5 h-5" />
                {streak.current}
              </div>
              <div className="text-[11px] text-indigo-100">Current Streak</div>
            </div>
            <button
              onClick={handleStartDaily}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-sm shadow-md transition-colors"
            >
              <Play className="w-4 h-4" />
              {todayRecord ? 'Replay Today\'s 20' : 'Start Daily Challenge'}
            </button>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          Completed Daily Challenges ({history.length})
        </h3>
        {history.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
            No daily challenges completed yet. Start today&apos;s challenge above to begin your streak!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {history.map((rec) => (
              <div
                key={rec.date}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-sm text-slate-900 dark:text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    {rec.date}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {formatDuration(rec.durationSeconds)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                    {rec.accuracy}%
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {rec.score}/{rec.total}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
