import { useState, useEffect, useMemo, useCallback } from 'react';
import type {
  ActiveQuizConfig,
  AuthUser,
  DailyChallengeRecord,
  EventId,
  NavPage,
  SessionRecord,
  UserProgress,
  UserSettings,
} from './types';
import { ALL_QUESTIONS, QUESTION_MAP } from './data/questions';
import { EVENT_MAP } from './data/events';
import {
  createEmptyProgress,
  DEFAULT_SETTINGS,
  getTodayDateString,
  recordSessionResult,
} from './utils/storage';
import {
  fetchCurrentUser,
  logoutAccount,
  syncProgressToServer,
} from './utils/api';
import { computeAnalytics } from './utils/analytics';
import {
  buildAdaptiveQuestions,
  buildCombinedQuestions,
  buildDailyChallengeQuestions,
  selectUniqueQuestions,
} from './utils/quizEngine';

import { AuthView } from './components/AuthView';
import { Layout } from './components/Layout';
import { QuizRunner } from './components/QuizRunner';
import { DashboardView } from './components/DashboardView';
import { PracticeView } from './components/PracticeView';
import { CombinedPracticeView } from './components/CombinedPracticeView';
import { ExamSimView } from './components/ExamSimView';
import { DailyChallengeView } from './components/DailyChallengeView';
import { WeakAreasView } from './components/WeakAreasView';
import { QuestionListView } from './components/QuestionListView';
import { ReferenceCenterView } from './components/ReferenceCenterView';
import { StatisticsView } from './components/StatisticsView';
import { SettingsView } from './components/SettingsView';

function normalizeProgress(raw: UserProgress | null): UserProgress {
  if (!raw || typeof raw !== 'object') return createEmptyProgress();
  return {
    ...createEmptyProgress(),
    ...raw,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(raw.settings || {}),
    },
  };
}

export function App() {
  const [authLoading, setAuthLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [progress, setProgress] = useState<UserProgress>(() => createEmptyProgress());
  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizConfig | null>(null);

  // Restore active session on page load
  useEffect(() => {
    let cancelled = false;
    fetchCurrentUser()
      .then((res) => {
        if (cancelled) return;
        if (res.user) {
          setUser(res.user);
          setProgress(normalizeProgress(res.progress));
        }
      })
      .catch(() => {
        // Stay signed out if server unreachable
      })
      .finally(() => {
        if (!cancelled) setAuthLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync dark/light theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (!user || progress.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [user, progress.settings.theme]);

  const persistProgress = useCallback((next: UserProgress) => {
    syncProgressToServer(next).catch((err) => {
      console.error('Failed to sync progress:', err);
    });
  }, []);

  const analytics = useMemo(
    () => computeAnalytics(ALL_QUESTIONS, progress),
    [progress]
  );

  const updateSettings = useCallback(
    (patch: Partial<UserSettings>) => {
      setProgress((prev) => {
        const next: UserProgress = {
          ...prev,
          settings: { ...prev.settings, ...patch },
        };
        persistProgress(next);
        return next;
      });
    },
    [persistProgress]
  );

  const toggleBookmark = useCallback(
    (questionId: string) => {
      setProgress((prev) => {
        const exists = prev.bookmarkedIds.includes(questionId);
        const bookmarkedIds = exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarkedIds];
        const next = { ...prev, bookmarkedIds };
        persistProgress(next);
        return next;
      });
    },
    [persistProgress]
  );

  const removeMissed = useCallback(
    (questionId: string) => {
      setProgress((prev) => {
        const next = {
          ...prev,
          missedIds: prev.missedIds.filter((id) => id !== questionId),
        };
        persistProgress(next);
        return next;
      });
    },
    [persistProgress]
  );

  const handleCompleteQuiz = useCallback(
    (session: SessionRecord, dailyChallenge?: DailyChallengeRecord) => {
      setProgress((prev) => {
        const next = recordSessionResult(prev, session, dailyChallenge);
        persistProgress(next);
        return next;
      });
    },
    [persistProgress]
  );

  const handleAuthenticated = useCallback(
    (authedUser: AuthUser, serverProgress: UserProgress | null) => {
      setUser(authedUser);
      setProgress(normalizeProgress(serverProgress));
      setActiveQuiz(null);
      setActivePage('dashboard');
    },
    []
  );

  const handleLogout = useCallback(async () => {
    try {
      await logoutAccount();
    } catch {
      // Ignore network errors on logout
    }
    setUser(null);
    setActiveQuiz(null);
    setActivePage('dashboard');
    setProgress(createEmptyProgress());
  }, []);

  const handleQuickStart = useCallback(
    (
      kind: 'daily' | 'adaptive' | 'quick-15' | 'exam-100' | 'event',
      eventId?: EventId
    ) => {
      const rand = progress.settings.randomizeAnswers;
      if (kind === 'daily') {
        const today = getTodayDateString();
        setActiveQuiz({
          mode: 'daily-challenge',
          title: `Daily 20-Question Hard Challenge (${today})`,
          questions: buildDailyChallengeQuestions(ALL_QUESTIONS, today, rand),
          isExam: false,
          dailyDate: today,
        });
      } else if (kind === 'adaptive') {
        setActiveQuiz({
          mode: 'adaptive',
          title: 'Adaptive Weak-Area Drill (25 Qs)',
          questions: buildAdaptiveQuestions(ALL_QUESTIONS, progress, 25, 'all', rand),
          isExam: false,
        });
      } else if (kind === 'quick-15') {
        setActiveQuiz({
          mode: 'quick-practice',
          title: 'Quick 15 — Mixed Practice',
          questions: selectUniqueQuestions(ALL_QUESTIONS, 15, rand),
          isExam: false,
        });
      } else if (kind === 'exam-100') {
        setActiveQuiz({
          mode: 'exam-simulation',
          title: 'FBLA Competition Simulation — All 4 Events (100 Qs)',
          questions: buildCombinedQuestions(ALL_QUESTIONS, {
            totalCount: 100,
            distribution: 'equal',
            percentages: {
              'information-technology': 25,
              'investments-securities': 25,
              'business-concepts': 25,
              cybersecurity: 25,
            },
            randomizeAnswers: rand,
          }),
          isExam: true,
          timeLimitSeconds: progress.settings.defaultExamTimeMinutes * 60,
        });
      } else if (kind === 'event' && eventId) {
        const pool = ALL_QUESTIONS.filter((q) => q.event === eventId);
        setActiveQuiz({
          mode: 'single-event',
          title: `${EVENT_MAP[eventId].shortName} — 25 Question Practice`,
          questions: selectUniqueQuestions(pool, 25, rand),
          isExam: false,
        });
      }
    },
    [progress]
  );

  const handlePracticeMissedIds = useCallback(
    (ids: string[]) => {
      const pool = ids
        .map((id) => QUESTION_MAP.get(id))
        .filter((q): q is NonNullable<typeof q> => Boolean(q));
      if (pool.length === 0) return;
      setActiveQuiz({
        mode: 'missed',
        title: `Retry Missed Questions (${pool.length} Qs)`,
        questions: selectUniqueQuestions(pool, pool.length, progress.settings.randomizeAnswers),
        isExam: false,
      });
    },
    [progress.settings.randomizeAnswers]
  );

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center text-sm font-medium">
        Loading FBLA Prep Pro...
      </div>
    );
  }

  if (!user) {
    return <AuthView onAuthenticated={handleAuthenticated} />;
  }

  const today = getTodayDateString();
  const dailyCompletedToday = Boolean(progress.dailyChallenges[today]);

  return (
    <Layout
      activePage={activePage}
      onNavigate={(page) => {
        setActiveQuiz(null);
        setActivePage(page);
      }}
      theme={progress.settings.theme}
      onToggleTheme={() =>
        updateSettings({ theme: progress.settings.theme === 'dark' ? 'light' : 'dark' })
      }
      missedCount={progress.missedIds.length}
      bookmarkedCount={progress.bookmarkedIds.length}
      totalQuestions={ALL_QUESTIONS.length}
      dailyCompletedToday={dailyCompletedToday}
      user={user}
      onLogout={handleLogout}
    >
      {activeQuiz ? (
        <QuizRunner
          key={`${activeQuiz.mode}-${activeQuiz.title}-${activeQuiz.questions[0]?.question.id}`}
          config={activeQuiz}
          bookmarkedIds={progress.bookmarkedIds}
          settings={progress.settings}
          onToggleBookmark={toggleBookmark}
          onComplete={handleCompleteQuiz}
          onExit={() => setActiveQuiz(null)}
          onPracticeMissed={handlePracticeMissedIds}
        />
      ) : activePage === 'dashboard' ? (
        <DashboardView
          analytics={analytics}
          progress={progress}
          onNavigate={setActivePage}
          onQuickStart={handleQuickStart}
        />
      ) : activePage === 'practice' ? (
        <PracticeView
          allQuestions={ALL_QUESTIONS}
          settings={progress.settings}
          onStartQuiz={setActiveQuiz}
        />
      ) : activePage === 'combined' ? (
        <CombinedPracticeView
          allQuestions={ALL_QUESTIONS}
          settings={progress.settings}
          onStartQuiz={setActiveQuiz}
        />
      ) : activePage === 'exam' ? (
        <ExamSimView
          allQuestions={ALL_QUESTIONS}
          sessions={progress.sessions}
          settings={progress.settings}
          onStartQuiz={setActiveQuiz}
        />
      ) : activePage === 'daily' ? (
        <DailyChallengeView
          allQuestions={ALL_QUESTIONS}
          progress={progress}
          settings={progress.settings}
          streak={analytics.streak}
          onStartQuiz={setActiveQuiz}
        />
      ) : activePage === 'weak-areas' ? (
        <WeakAreasView
          allQuestions={ALL_QUESTIONS}
          progress={progress}
          analytics={analytics}
          settings={progress.settings}
          onStartQuiz={setActiveQuiz}
        />
      ) : activePage === 'missed' ? (
        <QuestionListView
          variant="missed"
          questionIds={progress.missedIds}
          questionMap={QUESTION_MAP}
          settings={progress.settings}
          onRemoveId={removeMissed}
          onClearAll={() => {
            setProgress((prev) => {
              const next = { ...prev, missedIds: [] };
              persistProgress(next);
              return next;
            });
          }}
          onStartQuiz={setActiveQuiz}
        />
      ) : activePage === 'bookmarked' ? (
        <QuestionListView
          variant="bookmarked"
          questionIds={progress.bookmarkedIds}
          questionMap={QUESTION_MAP}
          settings={progress.settings}
          onRemoveId={toggleBookmark}
          onClearAll={() => {
            setProgress((prev) => {
              const next = { ...prev, bookmarkedIds: [] };
              persistProgress(next);
              return next;
            });
          }}
          onStartQuiz={setActiveQuiz}
        />
      ) : activePage === 'reference' ? (
        <ReferenceCenterView />
      ) : activePage === 'statistics' ? (
        <StatisticsView analytics={analytics} progress={progress} />
      ) : (
        <SettingsView
          progress={progress}
          onUpdateSettings={updateSettings}
          onImportProgress={(imported) => {
            const normalized = normalizeProgress(imported);
            persistProgress(normalized);
            setProgress(normalized);
          }}
          onResetProgress={() => {
            const fresh = createEmptyProgress();
            persistProgress(fresh);
            setProgress(fresh);
          }}
        />
      )}
    </Layout>
  );
}

export default App;
