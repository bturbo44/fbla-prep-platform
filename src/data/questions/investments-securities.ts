import type { Question } from '../../types';
import { INV_FUNDAMENTALS } from './investments/investment-fundamentals';
import { INV_STOCKS } from './investments/stocks';
import { INV_BONDS } from './investments/bonds';
import { INV_MONEY_CAPITAL_MARKETS } from './investments/money-capital-markets';
import { INV_FUNDS_PRODUCTS } from './investments/funds-products';
import { INV_FINANCIAL_CALCULATIONS } from './investments/financial-calculations';
import { INV_MARKETS_REGULATIONS } from './investments/markets-regulations';
import { INV_INVESTMENT_ANALYSIS } from './investments/investment-analysis';

export const INVESTMENTS_SECURITIES_QUESTIONS: Question[] = [
  ...INV_FUNDAMENTALS,
  ...INV_STOCKS,
  ...INV_BONDS,
  ...INV_MONEY_CAPITAL_MARKETS,
  ...INV_FUNDS_PRODUCTS,
  ...INV_FINANCIAL_CALCULATIONS,
  ...INV_MARKETS_REGULATIONS,
  ...INV_INVESTMENT_ANALYSIS,
];
