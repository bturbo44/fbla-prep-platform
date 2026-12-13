import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';
import { BarChart3, Clock, Trophy, Award } from 'lucide-react';
import type { UserProgress } from '../types';
import { EVENT_MAP } from '../data/events';
import { computeAnalytics, formatDuration } from '../utils/analytics';

interface StatisticsViewProps {
  analytics: ReturnType<typeof computeAnalytics>;
  progress: UserProgress;
}

export const StatisticsView: React.FC<StatisticsViewProps> = ({ analytics, progress }) => {
  const eventChartData = analytics.eventStats.map((s) => ({
    name: EVENT_MAP[s.event]?.shortName ?? s.event,
    accuracy: s.accuracy ?? 0,
    attempted: s.attemptedUnique,
  }));

  const diffChartData = analytics.difficultyStats.map((d) => ({
    name: d.difficulty,
    accuracy: d.accuracy ?? 0,
    attempted: d.attemptedUnique,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Performance Analytics & History
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          100% live statistics calculated directly from your local study sessions and question attempts.
        </p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-indigo-500" /> Total Sessions
          </div>
          <div className="text-2xl font-extrabold mt-1 text-slate-900 dark:text-white">
            {analytics.totalSessions}
          </div>
          <div className="text-[11px] text-slate-400">
            Avg score: {analytics.avgSessionScore !== null ? `${analytics.avgSessionScore}%` : '—'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-emerald-500" /> Strongest Event
          </div>
          <div className="text-base font-extrabold mt-1.5 text-slate-900 dark:text-white truncate">
            {analytics.strongestEvent
              ? EVENT_MAP[analytics.strongestEvent.event]?.shortName
              : '—'}
          </div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
            {analytics.strongestEvent ? `${analytics.strongestEvent.accuracy}% accuracy` : 'Practice to unlock'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-500" /> Weakest Event
          </div>
          <div className="text-base font-extrabold mt-1.5 text-slate-900 dark:text-white truncate">
            {analytics.weakestEvent ? EVENT_MAP[analytics.weakestEvent.event]?.shortName : '—'}
          </div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
            {analytics.weakestEvent ? `${analytics.weakestEvent.accuracy}% accuracy` : 'Practice to unlock'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-purple-500" /> Cumulative Time
          </div>
          <div className="text-2xl font-extrabold mt-1 text-slate-900 dark:text-white">
            {formatDuration(analytics.totalStudySeconds)}
          </div>
          <div className="text-[11px] text-slate-400">
            {analytics.totalAttempts} total answers graded
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Accuracy by FBLA Event (%)
          </h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={eventChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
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
                <Bar dataKey="accuracy" fill="#6366f1" radius={[8, 8, 0, 0]} name="Accuracy %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Accuracy by Difficulty Tier (%)
          </h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={diffChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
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
                <Bar dataKey="accuracy" fill="#10b981" radius={[8, 8, 0, 0]} name="Accuracy %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Session Progress Over Time */}
      {analytics.sessionTrend.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Session Accuracy History (Last {analytics.sessionTrend.length} Sessions)
          </h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.sessionTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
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
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                  name="Accuracy %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Full Topic Performance Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 overflow-x-auto">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
          All {analytics.topicStats.length} FBLA Topics — Detailed Breakdown
        </h2>
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[11px]">
              <th className="py-2.5 pr-4">Topic</th>
              <th className="py-2.5 pr-4">Event</th>
              <th className="py-2.5 pr-4 text-right">Attempted</th>
              <th className="py-2.5 pr-4 text-right">Correct</th>
              <th className="py-2.5 text-right">Accuracy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
            {analytics.topicStats.map((t) => (
              <tr key={`${t.event}-${t.topic}`}>
                <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">
                  {t.topic}
                </td>
                <td className="py-2.5 pr-4 text-slate-500 dark:text-slate-400">
                  {EVENT_MAP[t.event]?.shortName}
                </td>
                <td className="py-2.5 pr-4 text-right text-slate-600 dark:text-slate-300">
                  {t.attemptedUnique}/{t.totalAvailable}
                </td>
                <td className="py-2.5 pr-4 text-right text-slate-600 dark:text-slate-300">
                  {t.totalCorrect}/{t.totalAttempts}
                </td>
                <td className="py-2.5 text-right font-bold">
                  {t.accuracy !== null ? (
                    <span
                      className={
                        t.accuracy >= 85
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : t.accuracy >= 70
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }
                    >
                      {t.accuracy}%
                    </span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Session History Log */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
          Completed Sessions ({progress.sessions.length})
        </h2>
        {progress.sessions.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-6">
            No completed sessions yet. Finish any quiz or exam simulation to record it here.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {progress.sessions.slice(0, 30).map((s) => (
              <div
                key={s.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">{s.title}</div>
                  <div className="text-xs text-slate-400">
                    {new Date(s.completedAt).toLocaleString()} • {formatDuration(s.durationSeconds)} •{' '}
                    {s.isExam ? 'Competition Exam' : 'Practice'}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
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
        )}
      </div>
    </div>
  );
};
