import type { Question } from '../../types';
import { IT_COMPUTER_FUNDAMENTALS } from './it/computer-fundamentals';
import { IT_NETWORKING } from './it/networking';
import { IT_CYBERSECURITY } from './it/cybersecurity';
import { IT_PROGRAMMING_SOFTWARE } from './it/programming-software';
import { IT_MODERN_TECHNOLOGY } from './it/modern-technology';
import { IT_MANAGEMENT_ETHICS } from './it/it-management-ethics';

export const INFORMATION_TECHNOLOGY_QUESTIONS: Question[] = [
  ...IT_COMPUTER_FUNDAMENTALS,
  ...IT_NETWORKING,
  ...IT_CYBERSECURITY,
  ...IT_PROGRAMMING_SOFTWARE,
  ...IT_MODERN_TECHNOLOGY,
  ...IT_MANAGEMENT_ETHICS,
];
