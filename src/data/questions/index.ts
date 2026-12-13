import type { EventId, Question } from '../../types';
import { INFORMATION_TECHNOLOGY_QUESTIONS } from './information-technology';
import { INVESTMENTS_SECURITIES_QUESTIONS } from './investments-securities';
import { BUSINESS_CONCEPTS_QUESTIONS } from './business-concepts';
import { CYBERSECURITY_QUESTIONS } from './cybersecurity';

export const ALL_QUESTIONS: Question[] = [
  ...INFORMATION_TECHNOLOGY_QUESTIONS,
  ...INVESTMENTS_SECURITIES_QUESTIONS,
  ...BUSINESS_CONCEPTS_QUESTIONS,
  ...CYBERSECURITY_QUESTIONS,
];

export const QUESTIONS_BY_EVENT: Record<EventId, Question[]> = {
  'information-technology': INFORMATION_TECHNOLOGY_QUESTIONS,
  'investments-securities': INVESTMENTS_SECURITIES_QUESTIONS,
  'business-concepts': BUSINESS_CONCEPTS_QUESTIONS,
  cybersecurity: CYBERSECURITY_QUESTIONS,
};

export const QUESTION_MAP: Map<string, Question> = new Map(
  ALL_QUESTIONS.map((q) => [q.id, q])
);
