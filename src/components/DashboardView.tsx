import React from 'react';
import {
  Flame,
  Target,
  Award,
  Zap,
  Clock,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import type { EventId, NavPage, UserProgress } from '../types';
import { EVENTS, EVENT_MAP } from '../data/events';
import { computeAnalytics, formatDuration } from '../utils/analytics';
import { getTodayDateString } from '../utils/storage';

interface DashboardViewProps {
  analytics: ReturnType<typeof computeAnalytics>;
  progress: UserProgress;
  onNavigate: (page: NavPage) => void;
  onQuickStart: (
    kind: 'daily' | 'adaptive' | 'quick-15' | 'exam-100' | 'event',
    eventId?: EventId
  ) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  analytics,
  progress,
  onNavigate,
  onQuickStart,
}) => {
  const today = getTodayDateString();
  const dailyDone = Boolean(progress.dailyChallenges[today]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Competition Command Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Personal FBLA Training Platform • {analytics.totalAvailable.toLocaleString()} original questions across {EVENTS.length} events
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onQuickStart('quick-15')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors"
          >
            <Zap className="w-4 h-4 text-amber-500" />
            Quick 15
          </button>
          <button
            onClick={() => onQuickStart('daily')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-colors"
          >
            <Flame className="w-4 h-4" />
            {dailyDone ? 'Daily Complete ✓' : 'Daily 20 Challenge'}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Question Bank
          </div>
          <div className="text-2xl font-extrabold mt-1.5 text-slate-900 dark:text-white">
            {analytics.totalAvailable.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">420 per event</div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Attempted
          </div>
          <div className="text-2xl font-extrabold mt-1.5 text-slate-900 dark:text-white">
            {analytics.totalUniqueAttempted}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {Math.round((analytics.totalUniqueAttempted / Math.max(1, analytics.totalAvailable)) * 100)}% of bank covered
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-blue-500" /> Overall Accuracy
          </div>
          <div className="text-2xl font-extrabold mt-1.5 text-slate-900 dark:text-white">
            {analytics.overallAccuracy !== null ? `${analytics.overallAccuracy}%` : '—'}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {analytics.totalAttempts > 0
              ? `${analytics.totalCorrect}/${analytics.totalAttempts} answers`
              : 'No attempts yet'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500" /> Study Streak
          </div>
          <div className="text-2xl font-extrabold mt-1.5 text-slate-900 dark:text-white">
            {analytics.streak.current}d
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            Best: {analytics.streak.longest} day{analytics.streak.longest === 1 ? '' : 's'}
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-purple-500" /> Study Time
          </div>
          <div className="text-2xl font-extrabold mt-1.5 text-slate-900 dark:text-white">
            {formatDuration(analytics.totalStudySeconds)}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {analytics.totalSessions} session{analytics.totalSessions === 1 ? '' : 's'} logged
          </div>
        </div>
      </div>

      {/* Quick Action Mode Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => onQuickStart('adaptive')}
          className="text-left p-5 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/15 hover:brightness-105 transition-all group"
        >
          <div className="flex items-center justify-between">
            <Target className="w-6 h-6 text-indigo-100" />
            <ArrowRight className="w-4 h-4 opacity-75 group-hover:translate-x-0.5 transition-transform" />
          </div>
          <div className="mt-3 font-bold text-base">Adaptive Weak-Area Drill</div>
          <p className="text-xs text-indigo-100 mt-1">
            Automatically targets your lowest-scoring topics, missed questions, and unmastered hard problems.
          </p>
        </button>

        <button
          onClick={() => onQuickStart('exam-100')}
          className="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition-all group"
        >
          <div className="flex items-center justify-between">
            <Award className="w-6 h-6 text-amber-500" />
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
          <div className="mt-3 font-bold text-base text-slate-900 dark:text-white">
            100-Q Competition Simulation
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            50-minute timed FBLA exam across all {EVENTS.length} events with flagging, review screen, and post-submit grading.
          </p>
        </button>

        <button
          onClick={() => onNavigate('combined')}
          className="text-left p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 transition-all group"
        >
          <div className="flex items-center justify-between">
            <Zap className="w-6 h-6 text-emerald-500" />
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
          <div className="mt-3 font-bold text-base text-slate-900 dark:text-white">
            Custom Multi-Event Mix
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Combine IT, Investments, Business & Cybersecurity with equal split, random mix, or custom event percentages.
          </p>
        </button>
      </div>

      {/* 4 Event Mastery Cards */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Your {EVENTS.length} FBLA Events
          </h2>
          <button
            onClick={() => onNavigate('practice')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Configure topic practice →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {EVENTS.map((ev) => {
            const stat = analytics.eventStats.find((s) => s.event === ev.id)!;
            const coveragePct = Math.round((stat.attemptedUnique / Math.max(1, stat.totalAvailable)) * 100);
            return (
              <div
                key={ev.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${ev.badgeClass}`}>
                      {ev.shortName}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {stat.totalAvailable} Qs
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mt-3 text-sm leading-snug">
                    {ev.name}
                  </h3>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <div className="text-xs text-slate-400">Accuracy</div>
                      <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                        {stat.accuracy !== null ? `${stat.accuracy}%` : '—'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-400">Bank Coverage</div>
                      <div className="text-sm font-bold text-slate-700 dark:text-slate-300">
                        {stat.attemptedUnique}/{stat.totalAvailable} ({coveragePct}%)
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-2.5">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${coveragePct}%`, backgroundColor: ev.accentColor }}
                    />
                  </div>
                </div>
                <button
                  onClick={() => onQuickStart('event', ev.id)}
                  className="mt-4 w-full py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 transition-colors"
                >
                  Practice 25 Questions
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Split: Recommendations & Session Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Data-Driven Recommendations */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
            Recommended Next Steps
          </h2>
          <div className="space-y-3">
            {progress.missedIds.length > 0 && (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 flex items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <div className="font-bold text-rose-900 dark:text-rose-200">
                      {progress.missedIds.length} Missed Question{progress.missedIds.length > 1 ? 's' : ''} Waiting
                    </div>
                    <div className="text-rose-700 dark:text-rose-300 mt-0.5">
                      Reviewing missed concepts is the fastest way to jump from 75% to 90%+.
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('missed')}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold shrink-0"
                >
                  Review
                </button>
              </div>
            )}

            {analytics.weakTopics.slice(0, 3).map((t) => (
              <div
                key={`${t.event}-${t.topic}`}
                className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 flex items-center justify-between gap-3"
              >
                <div className="text-xs">
                  <div className="font-bold text-slate-900 dark:text-white">
                    Strengthen: {t.topic}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                    {EVENT_MAP[t.event]?.shortName} • Current accuracy: <strong className="text-amber-700 dark:text-amber-300">{t.accuracy}%</strong>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('weak-areas')}
                  className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold shrink-0"
                >
                  Drill
                </button>
              </div>
            ))}

            {analytics.weakTopics.length === 0 && progress.missedIds.length === 0 && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {analytics.totalSessions === 0
                  ? 'Start with a Quick 15 practice session, the Daily 20 Hard Challenge, or a single-event baseline quiz. Personalized weak-area recommendations will appear here automatically based on your real performance.'
                  : 'Great work — all practiced topics are currently at or above 75% accuracy! Challenge yourself with Hard/Very Hard mode or a full 100-question Competition Simulation.'}
              </div>
            )}
          </div>
        </div>

        {/* Recent Score Trend */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Score Trend
            </h2>
            <button
              onClick={() => onNavigate('statistics')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Full analytics →
            </button>
          </div>
          {analytics.sessionTrend.length >= 2 ? (
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.sessionTrend}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
                  <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '10px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#scoreGrad)"
                    name="Accuracy %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-48 flex flex-col items-center justify-center text-center px-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <TrendingUp className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Complete at least 2 practice sessions to plot your live accuracy trend chart.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
