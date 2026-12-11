import type { Question } from '../../types';
import { BUS_OWNERSHIP } from './business/business-ownership';
import { BUS_MANAGEMENT } from './business/management-leadership';
import { BUS_MARKETING } from './business/marketing';
import { BUS_ACCOUNTING_FINANCE } from './business/accounting-finance';
import { BUS_ECONOMICS } from './business/economics';
import { BUS_HUMAN_RESOURCES } from './business/human-resources';
import { BUS_OPERATIONS } from './business/business-operations';
import { BUS_LAW_ETHICS } from './business/business-law-ethics';
import { BUS_INTERNATIONAL } from './business/international-business';

export const BUSINESS_CONCEPTS_QUESTIONS: Question[] = [
  ...BUS_OWNERSHIP,
  ...BUS_MANAGEMENT,
  ...BUS_MARKETING,
  ...BUS_ACCOUNTING_FINANCE,
  ...BUS_ECONOMICS,
  ...BUS_HUMAN_RESOURCES,
  ...BUS_OPERATIONS,
  ...BUS_LAW_ETHICS,
  ...BUS_INTERNATIONAL,
];
