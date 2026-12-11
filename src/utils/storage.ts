import type {
  DailyChallengeRecord,
  SessionRecord,
  UserProgress,
  UserSettings,
} from '../types';

const STORAGE_KEY = 'fbla_prep_platform_progress_v1';

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'dark',
  defaultQuestionCount: 25,
  defaultExamTimeMinutes: 50,
  randomizeAnswers: true,
  showKeyboardShortcuts: true,
  removeMissedOnCorrect: false,
};

export function createEmptyProgress(): UserProgress {
  return {
    version: 1,
    questionStats: {},
    bookmarkedIds: [],
    missedIds: [],
    sessions: [],
    dailyChallenges: {},
    studyDates: [],
    totalStudySeconds: 0,
    settings: { ...DEFAULT_SETTINGS },
  };
}

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      version: 1,
      questionStats: parsed.questionStats ?? {},
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      dailyChallenges: parsed.dailyChallenges ?? {},
      studyDates: Array.isArray(parsed.studyDates) ? parsed.studyDates : [],
      totalStudySeconds: typeof parsed.totalStudySeconds === 'number' ? parsed.totalStudySeconds : 0,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save progress to localStorage:', err);
  }
}

export function recordSessionResult(
  prev: UserProgress,
  session: SessionRecord,
  dailyChallenge?: DailyChallengeRecord
): UserProgress {
  const nextStats = { ...prev.questionStats };
  const missedSet = new Set(prev.missedIds);
  const nowIso = session.completedAt;

  for (const ans of session.answers) {
    if (ans.selectedOriginalIndex === null) continue;
    const existing = nextStats[ans.questionId];
    nextStats[ans.questionId] = {
      attempts: (existing?.attempts ?? 0) + 1,
      correct: (existing?.correct ?? 0) + (ans.isCorrect ? 1 : 0),
      lastAttemptAt: nowIso,
      lastCorrect: ans.isCorrect,
    };
    if (!ans.isCorrect) {
      missedSet.add(ans.questionId);
    } else if (prev.settings.removeMissedOnCorrect) {
      missedSet.delete(ans.questionId);
    }
  }

  const today = getTodayDateString();
  const studyDates = prev.studyDates.includes(today)
    ? prev.studyDates
    : [...prev.studyDates, today].sort();

  const dailyChallenges = dailyChallenge
    ? { ...prev.dailyChallenges, [dailyChallenge.date]: dailyChallenge }
    : prev.dailyChallenges;

  const next: UserProgress = {
    ...prev,
    questionStats: nextStats,
    missedIds: Array.from(missedSet),
    sessions: [session, ...prev.sessions].slice(0, 500),
    dailyChallenges,
    studyDates,
    totalStudySeconds: prev.totalStudySeconds + session.durationSeconds,
  };

  saveProgress(next);
  return next;
}

export function exportProgressJson(progress: UserProgress): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      application: 'FBLA Competition Prep Platform',
      progress,
    },
    null,
    2
  );
}

export function parseImportedProgress(jsonText: string): UserProgress | null {
  try {
    const data = JSON.parse(jsonText);
    const candidate = data?.progress ?? data;
    if (!candidate || typeof candidate !== 'object') return null;
    if (typeof candidate.questionStats !== 'object') return null;
    return {
      version: 1,
      questionStats: candidate.questionStats ?? {},
      bookmarkedIds: Array.isArray(candidate.bookmarkedIds) ? candidate.bookmarkedIds : [],
      missedIds: Array.isArray(candidate.missedIds) ? candidate.missedIds : [],
      sessions: Array.isArray(candidate.sessions) ? candidate.sessions : [],
      dailyChallenges: candidate.dailyChallenges ?? {},
      studyDates: Array.isArray(candidate.studyDates) ? candidate.studyDates : [],
      totalStudySeconds: typeof candidate.totalStudySeconds === 'number' ? candidate.totalStudySeconds : 0,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(candidate.settings ?? {}),
      },
    };
  } catch {
    return null;
  }
}
