export type EventId =
  | 'information-technology'
  | 'investments-securities'
  | 'business-concepts'
  | 'cybersecurity';

export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Very Hard';

export interface Question {
  id: string;
  event: EventId;
  topic: string;
  subtopic: string;
  difficulty: Difficulty;
  question: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  calculationSteps?: string[];
}

export interface ShuffledQuestion {
  question: Question;
  shuffledChoices: string[];
  shuffledCorrectIndex: number;
}

export type PracticeMode =
  | 'single-event'
  | 'topic-specific'
  | 'combined'
  | 'exam-simulation'
  | 'quick-practice'
  | 'hard-only'
  | 'missed'
  | 'bookmarked'
  | 'daily-challenge'
  | 'adaptive';

export type NavPage =
  | 'dashboard'
  | 'practice'
  | 'combined'
  | 'exam'
  | 'daily'
  | 'weak-areas'
  | 'bookmarked'
  | 'missed'
  | 'reference'
  | 'statistics'
  | 'settings';

export interface QuestionStats {
  attempts: number;
  correct: number;
  lastAttemptAt: string;
  lastCorrect: boolean;
}

export interface SessionAnswerRecord {
  questionId: string;
  selectedOriginalIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  flagged: boolean;
  event: EventId;
  topic: string;
  difficulty: Difficulty;
}

export interface SessionRecord {
  id: string;
  mode: PracticeMode;
  title: string;
  events: EventId[];
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  accuracy: number;
  isExam: boolean;
  answers: SessionAnswerRecord[];
}

export interface DailyChallengeRecord {
  date: string; // YYYY-MM-DD
  completedAt: string;
  score: number;
  total: number;
  accuracy: number;
  durationSeconds: number;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  defaultQuestionCount: number;
  defaultExamTimeMinutes: number;
  randomizeAnswers: boolean;
  showKeyboardShortcuts: boolean;
  removeMissedOnCorrect: boolean;
}

export interface UserProgress {
  version: number;
  questionStats: Record<string, QuestionStats>;
  bookmarkedIds: string[];
  missedIds: string[];
  sessions: SessionRecord[];
  dailyChallenges: Record<string, DailyChallengeRecord>;
  studyDates: string[]; // YYYY-MM-DD
  totalStudySeconds: number;
  settings: UserSettings;
}

export interface ActiveQuizConfig {
  mode: PracticeMode;
  title: string;
  questions: ShuffledQuestion[];
  isExam: boolean;
  timeLimitSeconds?: number;
  dailyDate?: string;
}

export interface EventMeta {
  id: EventId;
  name: string;
  shortName: string;
  description: string;
  accentColor: string;
  badgeClass: string;
  topics: string[];
}

export interface AuthUser {
  id: number;
  username: string;
  displayName: string;
  createdAt: string;
}
