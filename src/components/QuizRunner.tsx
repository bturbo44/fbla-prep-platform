import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  XCircle,
  Flag,
  Clock,
  Send,
  AlertTriangle,
  Grid,
  Calculator,
  RotateCcw,
  Home,
  ChevronDown,
  ChevronUp,
  Keyboard,
} from 'lucide-react';
import type {
  ActiveQuizConfig,
  DailyChallengeRecord,
  EventId,
  SessionAnswerRecord,
  SessionRecord,
  UserSettings,
} from '../types';
import { EVENT_MAP } from '../data/events';
import { formatDuration } from '../utils/analytics';

interface QuizRunnerProps {
  config: ActiveQuizConfig;
  bookmarkedIds: string[];
  settings: UserSettings;
  onToggleBookmark: (questionId: string) => void;
  onComplete: (session: SessionRecord, dailyChallenge?: DailyChallengeRecord) => void;
  onExit: () => void;
  onPracticeMissed: (missedQuestionIds: string[]) => void;
}

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;

const DIFFICULTY_STYLES: Record<string, string> = {
  Easy: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
  Medium: 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
  Hard: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
  'Very Hard': 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
};

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  config,
  bookmarkedIds,
  settings,
  onToggleBookmark,
  onComplete,
  onExit,
  onPracticeMissed,
}) => {
  const { questions, isExam, timeLimitSeconds, title, mode, dailyDate } = config;
  const total = questions.length;

  const [currentIdx, setCurrentIdx] = useState(0);
  // Selected shuffled index (0..3) per question index
  const [selectedMap, setSelectedMap] = useState<Record<number, number>>({});
  const [flaggedSet, setFlaggedSet] = useState<Set<number>>(new Set());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showNavigator, setShowNavigator] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct' | 'flagged'>('all');
  const [expandedReview, setExpandedReview] = useState<Record<number, boolean>>({});

  const startedAtRef = useRef<string>('');
  const hasSubmittedRef = useRef(false);

  useEffect(() => {
    startedAtRef.current = new Date().toISOString();
  }, []);

  const currentItem = questions[currentIdx];
  const currentQ = currentItem?.question;
  const selectedChoice = selectedMap[currentIdx] ?? null;
  const isBookmarked = currentQ ? bookmarkedIds.includes(currentQ.id) : false;
  const isFlagged = flaggedSet.has(currentIdx);

  const answeredCount = Object.keys(selectedMap).length;
  const unansweredCount = total - answeredCount;
  const remainingSeconds =
    timeLimitSeconds !== undefined ? Math.max(0, timeLimitSeconds - elapsedSeconds) : null;

  const finalizeQuiz = useCallback(() => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;
    setSubmitted(true);
    setShowReviewModal(false);

    const completedAt = new Date().toISOString();
    const answers: SessionAnswerRecord[] = questions.map((sq, idx) => {
      const selShuffled = selectedMap[idx] ?? null;
      let selectedOriginalIndex: number | null = null;
      if (selShuffled !== null) {
        const chosenText = sq.shuffledChoices[selShuffled];
        const origIdx = sq.question.choices.indexOf(chosenText);
        selectedOriginalIndex = origIdx >= 0 ? origIdx : selShuffled;
      }
      const isCorrect = selShuffled !== null && selShuffled === sq.shuffledCorrectIndex;
      return {
        questionId: sq.question.id,
        selectedOriginalIndex,
        correctIndex: sq.question.correctIndex,
        isCorrect,
        flagged: flaggedSet.has(idx),
        event: sq.question.event,
        topic: sq.question.topic,
        difficulty: sq.question.difficulty,
      };
    });

    const correctCount = answers.filter((a) => a.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const eventsSet = Array.from(new Set(questions.map((sq) => sq.question.event))) as EventId[];

    const session: SessionRecord = {
      id: `sess-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      mode,
      title,
      events: eventsSet,
      startedAt: startedAtRef.current,
      completedAt,
      durationSeconds: Math.max(1, elapsedSeconds),
      totalQuestions: total,
      correctCount,
      accuracy,
      isExam,
      answers,
    };

    const dailyChallenge: DailyChallengeRecord | undefined =
      mode === 'daily-challenge' && dailyDate
        ? {
            date: dailyDate,
            completedAt,
            score: correctCount,
            total,
            accuracy,
            durationSeconds: Math.max(1, elapsedSeconds),
          }
        : undefined;

    onComplete(session, dailyChallenge);
  }, [questions, selectedMap, flaggedSet, total, mode, title, elapsedSeconds, isExam, dailyDate, onComplete]);

  // Timer tick
  useEffect(() => {
    if (submitted) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [submitted]);

  // Auto-submit when countdown hits 0
  useEffect(() => {
    if (!submitted && remainingSeconds !== null && remainingSeconds <= 0) {
      finalizeQuiz();
    }
  }, [submitted, remainingSeconds, finalizeQuiz]);

  const handleSelectChoice = useCallback(
    (choiceIdx: number) => {
      if (submitted) return;
      // In non-exam practice mode, lock answer once chosen so user sees immediate feedback
      if (!isExam && selectedMap[currentIdx] !== undefined) return;
      setSelectedMap((prev) => ({ ...prev, [currentIdx]: choiceIdx }));
    },
    [submitted, isExam, selectedMap, currentIdx]
  );

  const toggleFlag = useCallback(() => {
    setFlaggedSet((prev) => {
      const next = new Set(prev);
      if (next.has(currentIdx)) next.delete(currentIdx);
      else next.add(currentIdx);
      return next;
    });
  }, [currentIdx]);

  // Keyboard shortcuts
  useEffect(() => {
    if (submitted || showReviewModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (key === '1' || key === 'a') handleSelectChoice(0);
      else if (key === '2' || key === 'b') handleSelectChoice(1);
      else if (key === '3' || key === 'c') handleSelectChoice(2);
      else if (key === '4' || key === 'd') handleSelectChoice(3);
      else if (key === 'arrowright' || key === 'n') {
        if (currentIdx < total - 1) setCurrentIdx((i) => i + 1);
      } else if (key === 'arrowleft' || key === 'p') {
        if (currentIdx > 0) setCurrentIdx((i) => i - 1);
      } else if (key === 'f') {
        toggleFlag();
      } else if (key === 'k' && currentQ) {
        onToggleBookmark(currentQ.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitted, showReviewModal, handleSelectChoice, currentIdx, total, toggleFlag, currentQ, onToggleBookmark]);

  const formatClock = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // Post-submission breakdown
  const resultsSummary = useMemo(() => {
    if (!submitted) return null;
    let correct = 0;
    const byEvent: Record<string, { total: number; correct: number }> = {};
    const byDiff: Record<string, { total: number; correct: number }> = {};
    const missedIds: string[] = [];

    questions.forEach((sq, idx) => {
      const sel = selectedMap[idx] ?? null;
      const isRight = sel !== null && sel === sq.shuffledCorrectIndex;
      if (isRight) correct++;
      else missedIds.push(sq.question.id);

      const ev = sq.question.event;
      if (!byEvent[ev]) byEvent[ev] = { total: 0, correct: 0 };
      byEvent[ev].total++;
      if (isRight) byEvent[ev].correct++;

      const df = sq.question.difficulty;
      if (!byDiff[df]) byDiff[df] = { total: 0, correct: 0 };
      byDiff[df].total++;
      if (isRight) byDiff[df].correct++;
    });

    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { correct, pct, byEvent, byDiff, missedIds };
  }, [submitted, questions, selectedMap, total]);

  // =================== RESULTS SCREEN ===================
  if (submitted && resultsSummary) {
    const { correct, pct, byEvent, byDiff, missedIds } = resultsSummary;
    const tierLabel =
      pct >= 90
        ? { text: 'National Finalist Ready', color: 'text-emerald-600 dark:text-emerald-400' }
        : pct >= 80
        ? { text: 'State Medalist Pace', color: 'text-indigo-600 dark:text-indigo-400' }
        : pct >= 70
        ? { text: 'District Contender', color: 'text-amber-600 dark:text-amber-400' }
        : { text: 'Focus on Weak Areas', color: 'text-rose-600 dark:text-rose-400' };

    const filteredIndices = questions
      .map((sq, idx) => ({ sq, idx }))
      .filter(({ sq, idx }) => {
        const sel = selectedMap[idx] ?? null;
        const isRight = sel !== null && sel === sq.shuffledCorrectIndex;
        if (reviewFilter === 'incorrect') return !isRight;
        if (reviewFilter === 'correct') return isRight;
        if (reviewFilter === 'flagged') return flaggedSet.has(idx);
        return true;
      });

    return (
      <div className="space-y-6 animate-fade-in">
        {/* Top Banner */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                {isExam ? 'Competition Simulation Complete' : 'Practice Session Complete'}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {title}
              </h1>
              <p className={`mt-1 text-sm font-semibold ${tierLabel.color}`}>
                {tierLabel.text}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
                  {pct}%
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {correct} / {total} Correct
                </div>
              </div>
              <div className="h-12 w-px bg-slate-200 dark:bg-slate-800" />
              <div className="text-sm space-y-1">
                <div className="text-slate-500 dark:text-slate-400">
                  Time: <span className="font-semibold text-slate-900 dark:text-white">{formatDuration(elapsedSeconds)}</span>
                </div>
                <div className="text-slate-500 dark:text-slate-400">
                  Avg/Q: <span className="font-semibold text-slate-900 dark:text-white">{Math.round(elapsedSeconds / Math.max(1, total))}s</span>
                </div>
                <div className="text-slate-500 dark:text-slate-400">
                  Flagged: <span className="font-semibold text-slate-900 dark:text-white">{flaggedSet.size}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Event & Difficulty Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Score by Event
              </div>
              <div className="space-y-2">
                {Object.entries(byEvent).map(([evId, stat]) => {
                  const evPct = Math.round((stat.correct / stat.total) * 100);
                  const meta = EVENT_MAP[evId as EventId];
                  return (
                    <div key={evId} className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700 dark:text-slate-300 truncate pr-2">
                        {meta?.shortName ?? evId}
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white shrink-0">
                        {stat.correct}/{stat.total} ({evPct}%)
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Score by Difficulty
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(['Easy', 'Medium', 'Hard', 'Very Hard'] as const)
                  .filter((d) => byDiff[d])
                  .map((d) => {
                    const st = byDiff[d];
                    const dPct = Math.round((st.correct / st.total) * 100);
                    return (
                      <div
                        key={d}
                        className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs"
                      >
                        <span className="font-medium text-slate-600 dark:text-slate-300">{d}</span>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {st.correct}/{st.total} ({dPct}%)
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={onExit}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            >
              <Home className="w-4 h-4" />
              Back to Dashboard
            </button>
            {missedIds.length > 0 && (
              <button
                onClick={() => onPracticeMissed(missedIds)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retry {missedIds.length} Missed Question{missedIds.length > 1 ? 's' : ''}
              </button>
            )}
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Detailed Explanations & Review
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', `All (${total})`],
                  ['incorrect', `Missed (${missedIds.length})`],
                  ['correct', `Correct (${correct})`],
                  ['flagged', `Flagged (${flaggedSet.size})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setReviewFilter(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    reviewFilter === key
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredIndices.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
                No questions match this filter.
              </p>
            ) : (
              filteredIndices.map(({ sq, idx }) => {
                const sel = selectedMap[idx] ?? null;
                const isRight = sel !== null && sel === sq.shuffledCorrectIndex;
                const q = sq.question;
                const isBmk = bookmarkedIds.includes(q.id);
                const isCollapsed = expandedReview[idx] === false;

                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border p-4 sm:p-5 ${
                      isRight
                        ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/30 dark:bg-emerald-950/10'
                        : 'border-rose-200 dark:border-rose-900/50 bg-rose-50/30 dark:bg-rose-950/10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center flex-wrap gap-2">
                        {isRight ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                        )}
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          Q{idx + 1}
                        </span>
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${DIFFICULTY_STYLES[q.difficulty]}`}>
                          {q.difficulty}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {EVENT_MAP[q.event]?.shortName} • {q.topic}
                        </span>
                        {flaggedSet.has(idx) && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                            <Flag className="w-3 h-3" /> Flagged
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => onToggleBookmark(q.id)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            isBmk
                              ? 'text-amber-500 bg-amber-100 dark:bg-amber-950/60'
                              : 'text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                          }`}
                          title={isBmk ? 'Remove bookmark' : 'Bookmark question'}
                        >
                          <Bookmark className="w-4 h-4" fill={isBmk ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          onClick={() =>
                            setExpandedReview((prev) => ({
                              ...prev,
                              [idx]: isCollapsed,
                            }))
                          }
                          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800"
                        >
                          {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {q.question}
                    </p>

                    {!isCollapsed && (
                      <div className="mt-3 space-y-2">
                        <div className="grid grid-cols-1 gap-1.5">
                          {sq.shuffledChoices.map((ch, cIdx) => {
                            const isCorrectChoice = cIdx === sq.shuffledCorrectIndex;
                            const isUserPick = cIdx === sel;
                            let cls =
                              'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300';
                            if (isCorrectChoice) {
                              cls =
                                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-medium';
                            } else if (isUserPick && !isCorrectChoice) {
                              cls =
                                'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                            }
                            return (
                              <div
                                key={cIdx}
                                className={`px-3.5 py-2.5 rounded-lg border text-sm flex items-start gap-2.5 ${cls}`}
                              >
                                <span className="font-bold shrink-0">{CHOICE_LETTERS[cIdx]}.</span>
                                <span className="flex-1">{ch}</span>
                                {isCorrectChoice && (
                                  <span className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400 shrink-0">
                                    Correct
                                  </span>
                                )}
                                {isUserPick && !isCorrectChoice && (
                                  <span className="text-[11px] font-bold uppercase text-rose-600 dark:text-rose-400 shrink-0">
                                    Your Answer
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-3 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300">
                          <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                            Explanation
                          </div>
                          <p className="leading-relaxed">{q.explanation}</p>
                          {q.calculationSteps && q.calculationSteps.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                                <Calculator className="w-3.5 h-3.5" />
                                Step-by-Step Calculation
                              </div>
                              <ol className="list-decimal list-inside space-y-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                                {q.calculationSteps.map((step, sIdx) => (
                                  <li key={sIdx}>{step}</li>
                                ))}
                              </ol>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    );
  }

  // =================== ACTIVE QUIZ / EXAM RUNNER ===================
  if (!currentItem || !currentQ) return null;

  const showInstantFeedback = !isExam && selectedChoice !== null;
  const isLowTime = remainingSeconds !== null && remainingSeconds <= 300;

  return (
    <div className="max-w-4xl mx-auto space-y-4 animate-fade-in">
      {/* Top Status Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-2 z-20 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => {
              if (answeredCount === 0 || window.confirm('Exit this session? Unsubmitted progress will be lost.')) {
                onExit();
              }
            }}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Exit quiz"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 truncate">
              {title}
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Question {currentIdx + 1} of {total}
              <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400">
                ({answeredCount} answered)
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Timer */}
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-mono font-bold ${
              isLowTime
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 animate-pulse'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Clock className="w-4 h-4" />
            {remainingSeconds !== null ? formatClock(remainingSeconds) : formatClock(elapsedSeconds)}
          </div>

          <button
            onClick={() => setShowNavigator((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              showNavigator
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span className="hidden sm:inline">Navigator</span>
          </button>

          <button
            onClick={() => setShowReviewModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            Finish
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${Math.round(((currentIdx + 1) / total) * 100)}%` }}
        />
      </div>

      {/* Collapsible Question Navigator Grid */}
      {showNavigator && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Question Navigator
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-indigo-600 inline-block" /> Answered
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-amber-400 inline-block" /> Flagged
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-200 dark:bg-slate-700 inline-block" /> Unanswered
              </span>
            </div>
          </div>
          <div className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-15 gap-1.5">
            {questions.map((_, idx) => {
              const isAns = selectedMap[idx] !== undefined;
              const isFlg = flaggedSet.has(idx);
              const isCur = idx === currentIdx;
              let btnCls = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
              if (isFlg) btnCls = 'bg-amber-400 text-slate-950 font-bold';
              else if (isAns) btnCls = 'bg-indigo-600 text-white font-semibold';
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-8 rounded-lg text-xs transition-all ${btnCls} ${
                    isCur ? 'ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-slate-900' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Question Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-xs">
        {/* Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center flex-wrap gap-2">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${EVENT_MAP[currentQ.event]?.badgeClass}`}>
              {EVENT_MAP[currentQ.event]?.shortName}
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {currentQ.topic}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DIFFICULTY_STYLES[currentQ.difficulty]}`}>
              {currentQ.difficulty}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleFlag}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                isFlagged
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title="Flag for review (F)"
            >
              <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
              {isFlagged ? 'Flagged' : 'Flag'}
            </button>
            <button
              onClick={() => onToggleBookmark(currentQ.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                isBookmarked
                  ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title="Bookmark question (K)"
            >
              <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
              {isBookmarked ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>

        {/* Question Stem */}
        <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed mb-6">
          {currentQ.question}
        </h2>

        {/* Answer Choices */}
        <div className="space-y-3">
          {currentItem.shuffledChoices.map((choiceText, cIdx) => {
            const isSelected = selectedChoice === cIdx;
            const isCorrectChoice = cIdx === currentItem.shuffledCorrectIndex;

            let cardStyle =
              'border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-800/60';
            let badgeStyle =
              'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';

            if (showInstantFeedback) {
              if (isCorrectChoice) {
                cardStyle =
                  'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40';
                badgeStyle = 'bg-emerald-600 text-white';
              } else if (isSelected && !isCorrectChoice) {
                cardStyle = 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40';
                badgeStyle = 'bg-rose-600 text-white';
              } else {
                cardStyle =
                  'border-slate-200 dark:border-slate-800 opacity-65';
              }
            } else if (isSelected) {
              cardStyle =
                'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-600';
              badgeStyle = 'bg-indigo-600 text-white';
            }

            return (
              <button
                key={cIdx}
                onClick={() => handleSelectChoice(cIdx)}
                disabled={showInstantFeedback}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 ${cardStyle}`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${badgeStyle}`}
                >
                  {CHOICE_LETTERS[cIdx]}
                </span>
                <span className="flex-1 text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed">
                  {choiceText}
                </span>
                {showInstantFeedback && isCorrectChoice && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
                {showInstantFeedback && isSelected && !isCorrectChoice && (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation in Practice Mode (strictly hidden in Competition Exam Mode!) */}
        {showInstantFeedback && (
          <div className="mt-6 p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 animate-fade-in">
            <div className="flex items-center gap-2 mb-1.5">
              {selectedChoice === currentItem.shuffledCorrectIndex ? (
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Correct — Explanation
                </span>
              ) : (
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  Incorrect — Correct Answer is {CHOICE_LETTERS[currentItem.shuffledCorrectIndex]}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {currentQ.explanation}
            </p>
            {currentQ.calculationSteps && currentQ.calculationSteps.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">
                  <Calculator className="w-3.5 h-3.5" />
                  Step-by-Step Calculation
                </div>
                <ol className="list-decimal list-inside space-y-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                  {currentQ.calculationSteps.map((step, sIdx) => (
                    <li key={sIdx}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

        {isExam && (
          <div className="mt-5 text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            Competition Simulation Mode: explanations and scores are revealed only after final submission.
          </div>
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          disabled={currentIdx === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>

        {settings.showKeyboardShortcuts && (
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
            <Keyboard className="w-3.5 h-3.5" />
            <span>1–4 / A–D: Answer • ←/→: Navigate • F: Flag • K: Save</span>
          </div>
        )}

        {currentIdx < total - 1 ? (
          <button
            onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => setShowReviewModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            Review & Submit
            <Send className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Final Review & Submit Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Submit {isExam ? 'Competition Exam' : 'Practice Session'}?
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Review your progress before grading and viewing full explanations.
            </p>

            <div className="grid grid-cols-3 gap-3 my-5">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-center">
                <div className="text-xl font-bold text-emerald-700 dark:text-emerald-300">
                  {answeredCount}
                </div>
                <div className="text-[11px] font-medium text-slate-500">Answered</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-center">
                <div className="text-xl font-bold text-slate-800 dark:text-slate-200">
                  {unansweredCount}
                </div>
                <div className="text-[11px] font-medium text-slate-500">Unanswered</div>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-center">
                <div className="text-xl font-bold text-amber-700 dark:text-amber-300">
                  {flaggedSet.size}
                </div>
                <div className="text-[11px] font-medium text-slate-500">Flagged</div>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="mb-5 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  You still have <strong>{unansweredCount}</strong> unanswered question{unansweredCount > 1 ? 's' : ''}. Unanswered items count as incorrect.
                </span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5">
              <button
                onClick={() => setShowReviewModal(false)}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                Keep Reviewing
              </button>
              <button
                onClick={finalizeQuiz}
                className="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Submit & Grade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
