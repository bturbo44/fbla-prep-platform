import type { Difficulty, EventId, Question, UserProgress } from '../types';
import { getTodayDateString } from './storage';

export interface TopicStatSummary {
  event: EventId;
  topic: string;
  totalAvailable: number;
  attemptedUnique: number;
  totalAttempts: number;
  totalCorrect: number;
  accuracy: number | null;
}

export interface EventStatSummary {
  event: EventId;
  totalAvailable: number;
  attemptedUnique: number;
  totalAttempts: number;
  totalCorrect: number;
  accuracy: number | null;
}

export interface DifficultyStatSummary {
  difficulty: Difficulty;
  totalAvailable: number;
  attemptedUnique: number;
  totalAttempts: number;
  totalCorrect: number;
  accuracy: number | null;
}

export function calculateStreak(studyDates: string[]): { current: number; longest: number } {
  if (studyDates.length === 0) return { current: 0, longest: 0 };
  const uniqueSorted = Array.from(new Set(studyDates)).sort();
  const dateSet = new Set(uniqueSorted);

  // Longest streak
  let longest = 1;
  let run = 1;
  for (let i = 1; i < uniqueSorted.length; i++) {
    const prev = new Date(uniqueSorted[i - 1] + 'T00:00:00');
    const curr = new Date(uniqueSorted[i] + 'T00:00:00');
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);
    if (diffDays === 1) {
      run++;
      if (run > longest) longest = run;
    } else if (diffDays > 1) {
      run = 1;
    }
  }

  // Current streak (includes today or yesterday)
  const todayStr = getTodayDateString();
  const todayDate = new Date(todayStr + 'T00:00:00');
  const yesterdayDate = new Date(todayDate.getTime() - 86400000);
  const yesterdayStr = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;

  let current = 0;
  let cursor = dateSet.has(todayStr)
    ? todayDate
    : dateSet.has(yesterdayStr)
    ? yesterdayDate
    : null;

  while (cursor) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (dateSet.has(key)) {
      current++;
      cursor = new Date(cursor.getTime() - 86400000);
    } else {
      break;
    }
  }

  return { current, longest };
}

export function computeAnalytics(allQuestions: Question[], progress: UserProgress) {
  const events: EventId[] = [
    'information-technology',
    'investments-securities',
    'business-concepts',
    'cybersecurity',
  ];
  const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard', 'Very Hard'];

  let totalAttempts = 0;
  let totalCorrect = 0;
  let totalUniqueAttempted = 0;

  const eventMap: Record<EventId, EventStatSummary> = {
    'information-technology': {
      event: 'information-technology',
      totalAvailable: 0,
      attemptedUnique: 0,
      totalAttempts: 0,
      totalCorrect: 0,
      accuracy: null,
    },
    'investments-securities': {
      event: 'investments-securities',
      totalAvailable: 0,
      attemptedUnique: 0,
      totalAttempts: 0,
      totalCorrect: 0,
      accuracy: null,
    },
    'business-concepts': {
      event: 'business-concepts',
      totalAvailable: 0,
      attemptedUnique: 0,
      totalAttempts: 0,
      totalCorrect: 0,
      accuracy: null,
    },
    cybersecurity: {
      event: 'cybersecurity',
      totalAvailable: 0,
      attemptedUnique: 0,
      totalAttempts: 0,
      totalCorrect: 0,
      accuracy: null,
    },
  };

  const diffMap: Record<Difficulty, DifficultyStatSummary> = {
    Easy: { difficulty: 'Easy', totalAvailable: 0, attemptedUnique: 0, totalAttempts: 0, totalCorrect: 0, accuracy: null },
    Medium: { difficulty: 'Medium', totalAvailable: 0, attemptedUnique: 0, totalAttempts: 0, totalCorrect: 0, accuracy: null },
    Hard: { difficulty: 'Hard', totalAvailable: 0, attemptedUnique: 0, totalAttempts: 0, totalCorrect: 0, accuracy: null },
    'Very Hard': { difficulty: 'Very Hard', totalAvailable: 0, attemptedUnique: 0, totalAttempts: 0, totalCorrect: 0, accuracy: null },
  };

  const topicMap = new Map<string, TopicStatSummary>();

  for (const q of allQuestions) {
    const st = progress.questionStats[q.id];
    const eSummary = eventMap[q.event];
    eSummary.totalAvailable++;

    const dSummary = diffMap[q.difficulty];
    dSummary.totalAvailable++;

    const tKey = `${q.event}::${q.topic}`;
    let tSummary = topicMap.get(tKey);
    if (!tSummary) {
      tSummary = {
        event: q.event,
        topic: q.topic,
        totalAvailable: 0,
        attemptedUnique: 0,
        totalAttempts: 0,
        totalCorrect: 0,
        accuracy: null,
      };
      topicMap.set(tKey, tSummary);
    }
    tSummary.totalAvailable++;

    if (st && st.attempts > 0) {
      totalUniqueAttempted++;
      totalAttempts += st.attempts;
      totalCorrect += st.correct;

      eSummary.attemptedUnique++;
      eSummary.totalAttempts += st.attempts;
      eSummary.totalCorrect += st.correct;

      dSummary.attemptedUnique++;
      dSummary.totalAttempts += st.attempts;
      dSummary.totalCorrect += st.correct;

      tSummary.attemptedUnique++;
      tSummary.totalAttempts += st.attempts;
      tSummary.totalCorrect += st.correct;
    }
  }

  for (const e of events) {
    const s = eventMap[e];
    s.accuracy = s.totalAttempts > 0 ? Math.round((s.totalCorrect / s.totalAttempts) * 100) : null;
  }
  for (const d of difficulties) {
    const s = diffMap[d];
    s.accuracy = s.totalAttempts > 0 ? Math.round((s.totalCorrect / s.totalAttempts) * 100) : null;
  }
  const topicStats: TopicStatSummary[] = [];
  for (const t of topicMap.values()) {
    t.accuracy = t.totalAttempts > 0 ? Math.round((t.totalCorrect / t.totalAttempts) * 100) : null;
    topicStats.push(t);
  }

  const attemptedEvents = events
    .map((e) => eventMap[e])
    .filter((s) => s.accuracy !== null);

  const strongestEvent =
    attemptedEvents.length > 0
      ? attemptedEvents.reduce((best, cur) => ((cur.accuracy ?? -1) > (best.accuracy ?? -1) ? cur : best))
      : null;

  const weakestEvent =
    attemptedEvents.length > 0
      ? attemptedEvents.reduce((worst, cur) => ((cur.accuracy ?? 101) < (worst.accuracy ?? 101) ? cur : worst))
      : null;

  const attemptedTopics = topicStats.filter((t) => t.accuracy !== null);
  const strongestTopics = [...attemptedTopics]
    .sort((a, b) => (b.accuracy ?? 0) - (a.accuracy ?? 0))
    .slice(0, 5);

  const weakTopics = [...attemptedTopics]
    .filter((t) => (t.accuracy ?? 100) < 75)
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0));

  const unpracticedTopics = topicStats.filter((t) => t.attemptedUnique === 0);

  const overallAccuracy =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;

  const avgSessionScore =
    progress.sessions.length > 0
      ? Math.round(
          progress.sessions.reduce((sum, s) => sum + s.accuracy, 0) /
            progress.sessions.length
        )
      : null;

  // Daily progress chart data
  const byDayMap = new Map<
    string,
    { date: string; questions: number; correct: number; sessions: number }
  >();
  for (const s of [...progress.sessions].reverse()) {
    const day = s.completedAt.slice(0, 10);
    const cur = byDayMap.get(day) ?? { date: day, questions: 0, correct: 0, sessions: 0 };
    cur.questions += s.totalQuestions;
    cur.correct += s.correctCount;
    cur.sessions += 1;
    byDayMap.set(day, cur);
  }
  const dailyProgress = Array.from(byDayMap.values()).map((d) => ({
    date: d.date.slice(5),
    fullDate: d.date,
    questions: d.questions,
    accuracy: d.questions > 0 ? Math.round((d.correct / d.questions) * 100) : 0,
    sessions: d.sessions,
  }));

  // Session trend (last 20 sessions chronological)
  const sessionTrend = [...progress.sessions]
    .slice(0, 20)
    .reverse()
    .map((s, idx) => ({
      label: `#${idx + 1}`,
      date: s.completedAt.slice(5, 10),
      accuracy: s.accuracy,
      questions: s.totalQuestions,
      title: s.title,
    }));

  const streak = calculateStreak(progress.studyDates);

  return {
    totalAvailable: allQuestions.length,
    totalUniqueAttempted,
    totalAttempts,
    totalCorrect,
    overallAccuracy,
    totalSessions: progress.sessions.length,
    avgSessionScore,
    totalStudySeconds: progress.totalStudySeconds,
    eventStats: events.map((e) => eventMap[e]),
    difficultyStats: difficulties.map((d) => diffMap[d]),
    topicStats,
    strongestEvent,
    weakestEvent,
    strongestTopics,
    weakTopics,
    unpracticedTopics,
    dailyProgress,
    sessionTrend,
    streak,
  };
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return secs > 0 && mins < 10 ? `${mins}m ${secs}s` : `${mins}m`;
}
