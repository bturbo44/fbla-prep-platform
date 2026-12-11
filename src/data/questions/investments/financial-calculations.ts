import type { Question } from '../../../types';

export const INV_FINANCIAL_CALCULATIONS: Question[] = [
  {
    "id": "inv-calc-001",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Simple Interest",
    "difficulty": "Easy",
    "question": "An investor deposits $4,000 into a note earning 4.5% simple annual interest for 3 years. How much total interest is earned?",
    "choices": [
      "$540.00",
      "$4,540.00",
      "$180.00",
      "$564.66"
    ],
    "correctIndex": 0,
    "explanation": "Simple interest is calculated only on original principal: I = P × r × t = $4,000 × 0.045 × 3 = $540.00.",
    "calculationSteps": [
      "Formula: I = P × r × t",
      "I = $4,000 × 0.045 × 3 = $540.00"
    ]
  },
  {
    "id": "inv-calc-002",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Simple Interest",
    "difficulty": "Easy",
    "question": "A $2,500 short-term corporate note pays 6% simple annual interest for 4 years. What is the total maturity value (principal + interest)?",
    "choices": [
      "$3,100.00",
      "$600.00",
      "$3,156.19",
      "$2,650.00"
    ],
    "correctIndex": 0,
    "explanation": "Total simple-interest value A = P(1 + rt) = $2,500 × (1 + 0.06 × 4) = $2,500 × 1.24 = $3,100.00.",
    "calculationSteps": [
      "I = $2,500 × 0.06 × 4 = $600.00",
      "Total Value = $2,500 + $600 = $3,100.00"
    ]
  },
  {
    "id": "inv-calc-003",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Percentage Returns",
    "difficulty": "Easy",
    "question": "An investor buys a non-dividend stock at $50.00 per share and sells it at $62.50 per share. What is the percentage return?",
    "choices": [
      "25.00%",
      "20.00%",
      "12.50%",
      "125.00%"
    ],
    "correctIndex": 0,
    "explanation": "Percentage return = (Ending Price − Beginning Price) / Beginning Price = ($62.50 − $50.00) / $50.00 = $12.50 / $50.00 = 25.00%.",
    "calculationSteps": [
      "Gain = $62.50 - $50.00 = $12.50",
      "Return = $12.50 / $50.00 = 25.00%"
    ]
  },
  {
    "id": "inv-calc-004",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Capital Gains and Losses",
    "difficulty": "Easy",
    "question": "An investor purchases 150 shares of an ETF at $32.00 per share and later sells all 150 shares at $41.50 per share (no commissions). What is the total dollar capital gain?",
    "choices": [
      "$1,425.00",
      "$6,225.00",
      "$4,800.00",
      "$712.50"
    ],
    "correctIndex": 0,
    "explanation": "Capital Gain = 150 × ($41.50 − $32.00) = 150 × $9.50 = $1,425.00.",
    "calculationSteps": [
      "Gain per share = $41.50 - $32.00 = $9.50",
      "Total Capital Gain = 150 × $9.50 = $1,425.00"
    ]
  },
  {
    "id": "inv-calc-005",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Dividend Yields",
    "difficulty": "Easy",
    "question": "A blue-chip stock pays an annual cash dividend of $2.80 per share and currently trades at $70.00 per share. What is its dividend yield?",
    "choices": [
      "4.00%",
      "2.80%",
      "25.00%",
      "2.00%"
    ],
    "correctIndex": 0,
    "explanation": "Dividend Yield = Annual Dividend / Current Share Price = $2.80 / $70.00 = 4.00%.",
    "calculationSteps": [
      "Formula: Dividend Yield = Annual Dividend / Share Price",
      "= $2.80 / $70.00 = 4.00%"
    ]
  },
  {
    "id": "inv-calc-006",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Price-to-Earnings Ratios",
    "difficulty": "Easy",
    "question": "A consumer goods company trades at $114.00 per share and reported annual Earnings Per Share (EPS) of $6.00. What is its Price-to-Earnings (P/E) ratio?",
    "choices": [
      "19.0×",
      "5.3×",
      "18.0×",
      "38.0×"
    ],
    "correctIndex": 0,
    "explanation": "P/E Ratio = Market Price per Share / EPS = $114.00 / $6.00 = 19.0×.",
    "calculationSteps": [
      "Formula: P/E = Price / EPS",
      "= $114.00 / $6.00 = 19.0×"
    ]
  },
  {
    "id": "inv-calc-007",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Return on Investment",
    "difficulty": "Easy",
    "question": "An investor invests $8,000 in a fund and sells the entire position later for $9,440. What is the Return on Investment (ROI)?",
    "choices": [
      "18.00%",
      "15.25%",
      "118.00%",
      "9.00%"
    ],
    "correctIndex": 0,
    "explanation": "ROI = (Net Profit / Cost of Investment) × 100 = ($9,440 − $8,000) / $8,000 = $1,440 / $8,000 = 18.00%.",
    "calculationSteps": [
      "Net Profit = $9,440 - $8,000 = $1,440",
      "ROI = $1,440 / $8,000 = 18.00%"
    ]
  },
  {
    "id": "inv-calc-008",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Compound Interest",
    "difficulty": "Easy",
    "question": "If $5,000 is invested at 8% interest compounded annually for 2 years, what is the ending balance?",
    "choices": [
      "$5,832.00",
      "$5,800.00",
      "$832.00",
      "$5,400.00"
    ],
    "correctIndex": 0,
    "explanation": "FV = $5,000 × (1.08)² = $5,000 × 1.1664 = $5,832.00. (Simple interest would give only $5,800.00.)",
    "calculationSteps": [
      "Formula: FV = P × (1 + r)^t",
      "FV = $5,000 × (1.08)² = $5,000 × 1.1664 = $5,832.00"
    ]
  },
  {
    "id": "inv-calc-009",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Easy",
    "question": "A $1,000 par bond with a 6.0% annual coupon rate currently trades at $960.00. What is its Current Yield?",
    "choices": [
      "6.25%",
      "6.00%",
      "5.77%",
      "4.17%"
    ],
    "correctIndex": 0,
    "explanation": "Annual coupon = 6% × $1,000 = $60. Current Yield = Annual Coupon / Market Price = $60 / $960 = 6.25%.",
    "calculationSteps": [
      "Annual Coupon = 0.06 × $1,000 = $60",
      "Current Yield = $60 / $960 = 6.25%"
    ]
  },
  {
    "id": "inv-calc-010",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Portfolio Allocation",
    "difficulty": "Easy",
    "question": "An investor holds $42,000 in stocks, $12,000 in bonds, and $6,000 in cash. What percentage of the total portfolio is allocated to stocks?",
    "choices": [
      "70.00%",
      "20.00%",
      "77.78%",
      "60.00%"
    ],
    "correctIndex": 0,
    "explanation": "Total portfolio = $42,000 + $12,000 + $6,000 = $60,000. Stock weight = $42,000 / $60,000 = 70.00%.",
    "calculationSteps": [
      "Total Portfolio = $42,000 + $12,000 + $6,000 = $60,000",
      "Stock Allocation = $42,000 / $60,000 = 70.00%"
    ]
  },
  {
    "id": "inv-calc-011",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Easy",
    "question": "What is the Present Value of receiving $1,100 exactly 1 year from today if the discount rate is 10% annually?",
    "choices": [
      "$1,000.00",
      "$990.00",
      "$1,210.00",
      "$1,050.00"
    ],
    "correctIndex": 0,
    "explanation": "PV = FV / (1 + r) = $1,100 / 1.10 = $1,000.00. (Subtracting 10% directly gives the wrong answer $990.00!)",
    "calculationSteps": [
      "Formula: PV = FV / (1 + r)^t",
      "PV = $1,100 / 1.10 = $1,000.00"
    ]
  },
  {
    "id": "inv-calc-012",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Compound Interest",
    "difficulty": "Medium",
    "question": "An investor places $10,000 in a certificate earning 6.0% APR compounded quarterly for 3 years. What is the future value?",
    "choices": [
      "$11,956.18",
      "$11,910.16",
      "$11,800.00",
      "$11,966.81"
    ],
    "correctIndex": 0,
    "explanation": "Quarterly rate = 6%/4 = 1.5% for 3 × 4 = 12 periods. FV = $10,000 × (1.015)¹² = $11,956.18.",
    "calculationSteps": [
      "Periodic rate = 0.06 / 4 = 0.015; Total periods = 3 × 4 = 12",
      "FV = $10,000 × (1.015)^12 = $11,956.18"
    ]
  },
  {
    "id": "inv-calc-013",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Annual Percentage Yield",
    "difficulty": "Medium",
    "question": "A high-yield savings account advertises a 6.00% APR compounded monthly. What is its Annual Percentage Yield (APY)?",
    "choices": [
      "6.17%",
      "6.00%",
      "6.14%",
      "6.09%"
    ],
    "correctIndex": 0,
    "explanation": "APY = (1 + 0.06/12)¹² − 1 = (1.005)¹² − 1 = 6.17%.",
    "calculationSteps": [
      "Formula: APY = (1 + APR/m)^m - 1",
      "APY = (1 + 0.06/12)^12 - 1 = (1.005)^12 - 1 = 6.17%"
    ]
  },
  {
    "id": "inv-calc-014",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Annual Percentage Rate",
    "difficulty": "Medium",
    "question": "A brokerage margin loan charges 1.50% per month (compounded monthly). What are its stated nominal APR and Effective Annual Rate (APY)?",
    "choices": [
      "APR = 18.00% | APY = 19.56%",
      "APR = 19.56% | APY = 18.00%",
      "APR = 18.00% | APY = 18.00%",
      "APR = 15.00% | APY = 16.08%"
    ],
    "correctIndex": 0,
    "explanation": "Nominal APR = 1.50% × 12 = 18.00%. Effective Annual Rate (APY) = (1.015)¹² − 1 = 19.56%.",
    "calculationSteps": [
      "APR = 1.50% × 12 = 18.00%",
      "APY = (1.015)^12 - 1 = 19.56%"
    ]
  },
  {
    "id": "inv-calc-015",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Medium",
    "question": "How much must you invest today at 7.0% compounded annually to have exactly $25,000 in 5 years?",
    "choices": [
      "$17,824.65",
      "$18,518.52",
      "$17,392.21",
      "$19,072.38"
    ],
    "correctIndex": 0,
    "explanation": "PV = $25,000 / (1.07)⁵ = $25,000 / 1.402552 = $17,824.65.",
    "calculationSteps": [
      "Formula: PV = FV / (1 + r)^t",
      "PV = $25,000 / (1.07)^5 = $17,824.65"
    ]
  },
  {
    "id": "inv-calc-016",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Investment Returns",
    "difficulty": "Medium",
    "question": "An investor buys a stock at $80.00, receives $3.20 in cash dividends during the year, and sells the stock for $88.00 at year-end. What is the Total Percentage Return?",
    "choices": [
      "14.00%",
      "10.00%",
      "4.00%",
      "12.73%"
    ],
    "correctIndex": 0,
    "explanation": "Total Return = ($88.00 − $80.00 + $3.20) / $80.00 = $11.20 / $80.00 = 14.00% (10% capital gain + 4% dividend yield).",
    "calculationSteps": [
      "Total Dollar Return = ($88.00 - $80.00) + $3.20 = $11.20",
      "Total Return % = $11.20 / $80.00 = 14.00%"
    ]
  },
  {
    "id": "inv-calc-017",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Investment Returns",
    "difficulty": "Medium",
    "question": "A utility stock purchased at $60.00 pays $3.00 in annual dividends, but its share price drops to $56.40 at year-end. What is the investor's Total Percentage Return?",
    "choices": [
      "-1.00%",
      "-6.00%",
      "5.00%",
      "+1.00%"
    ],
    "correctIndex": 0,
    "explanation": "Capital loss = −$3.60; Dividend = +$3.00; Net dollar return = −$0.60. Total Return = −$0.60 / $60.00 = -1.00%.",
    "calculationSteps": [
      "Net Dollar Return = ($56.40 - $60.00) + $3.00 = -$0.60",
      "Total Return = -$0.60 / $60.00 = -1.00%"
    ]
  },
  {
    "id": "inv-calc-018",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Simple Interest",
    "difficulty": "Medium",
    "question": "How many months will it take for $12,000 invested at 6.0% simple annual interest to earn exactly $360 in interest?",
    "choices": [
      "6 months",
      "12 months",
      "3 months",
      "9 months"
    ],
    "correctIndex": 0,
    "explanation": "t = I / (P × r) = $360 / ($12,000 × 0.06) = $360 / $720 = 0.5 years = 6 months.",
    "calculationSteps": [
      "Annual interest = $12,000 × 0.06 = $720/year",
      "Time = $360 / $720 = 0.5 years = 6 months"
    ]
  },
  {
    "id": "inv-calc-019",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Dividend Yields",
    "difficulty": "Medium",
    "question": "A stock trading at $52.00 declares a regular quarterly dividend of $0.65 per share. What is its indicated annual dividend yield?",
    "choices": [
      "5.00%",
      "1.25%",
      "2.50%",
      "6.50%"
    ],
    "correctIndex": 0,
    "explanation": "Annualized dividend = $0.65 × 4 = $2.60. Dividend Yield = $2.60 / $52.00 = 5.00%.",
    "calculationSteps": [
      "Annual Dividend = $0.65 × 4 = $2.60",
      "Dividend Yield = $2.60 / $52.00 = 5.00%"
    ]
  },
  {
    "id": "inv-calc-020",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Treasury Bill Bank Discount Yield",
    "difficulty": "Medium",
    "question": "A 90-day U.S. Treasury Bill with a $10,000 face value sells for $9,880. What is its Bank Discount Yield (360-day basis)?",
    "choices": [
      "4.80%",
      "4.93%",
      "1.20%",
      "4.87%"
    ],
    "correctIndex": 0,
    "explanation": "BDY = [($10,000 − $9,880) / $10,000] × (360 / 90) = 0.012 × 4 = 4.80%.",
    "calculationSteps": [
      "Discount = $10,000 - $9,880 = $120",
      "BDY = ($120 / $10,000) × (360 / 90) = 0.012 × 4 = 4.80%"
    ]
  },
  {
    "id": "inv-calc-021",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Treasury Bill Investment Yield",
    "difficulty": "Medium",
    "question": "A 180-day U.S. Treasury Bill ($10,000 face value) is purchased for $9,760. What is its Investment Yield (Bond Equivalent Yield, 365-day basis)?",
    "choices": [
      "4.99%",
      "4.80%",
      "2.46%",
      "4.92%"
    ],
    "correctIndex": 0,
    "explanation": "Investment Yield (BEY) = [($10,000 − $9,760) / $9,760] × (365 / 180) = ($240 / $9,760) × 2.02778 = 4.99%.",
    "calculationSteps": [
      "Dollar gain = $10,000 - $9,760 = $240",
      "HPR = $240 / $9,760 = 0.024590",
      "BEY = 0.024590 × (365 / 180) = 4.99%"
    ]
  },
  {
    "id": "inv-calc-022",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Capital Gains and Losses",
    "difficulty": "Medium",
    "question": "An investor buys 200 shares at $45.00 and sells them 18 months later at $70.00. If their long-term capital gains tax rate is 15%, how much AFTER-TAX profit do they keep?",
    "choices": [
      "$4,250.00",
      "$5,000.00",
      "$750.00",
      "$11,900.00"
    ],
    "correctIndex": 0,
    "explanation": "Pre-tax capital gain = 200 × ($70 − $45) = $5,000. Tax = 15% × $5,000 = $750. After-tax profit = $5,000 − $750 = $4,250.00. (Tax applies only to the GAIN, never the full sale proceeds!)",
    "calculationSteps": [
      "Pre-tax Gain = 200 × ($70 - $45) = $5,000",
      "Tax = $5,000 × 0.15 = $750",
      "After-tax Profit = $5,000 - $750 = $4,250.00"
    ]
  },
  {
    "id": "inv-calc-023",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Financial Ratios",
    "difficulty": "Medium",
    "question": "A company has Total Assets of $850 million and Total Liabilities of $510 million. What is its Debt-to-Equity (Total Liabilities-to-Equity) ratio?",
    "choices": [
      "1.50×",
      "0.60×",
      "0.67×",
      "2.50×"
    ],
    "correctIndex": 0,
    "explanation": "Shareholders' Equity = $850M − $510M = $340M. Debt-to-Equity = $510M / $340M = 1.50×.",
    "calculationSteps": [
      "Equity = Assets - Liabilities = $850M - $510M = $340M",
      "Debt-to-Equity = $510M / $340M = 1.50×"
    ]
  },
  {
    "id": "inv-calc-024",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Financial Ratios",
    "difficulty": "Medium",
    "question": "A firm generates $24 million in Net Income on $300 million of Total Assets and $150 million of Shareholders' Equity. What are its ROA and ROE?",
    "choices": [
      "ROA = 8.00% | ROE = 16.00%",
      "ROA = 16.00% | ROE = 8.00%",
      "ROA = 12.00% | ROE = 24.00%",
      "ROA = 8.00% | ROE = 8.00%"
    ],
    "correctIndex": 0,
    "explanation": "ROA = $24M / $300M = 8.00%. ROE = $24M / $150M = 16.00%.",
    "calculationSteps": [
      "ROA = $24M / $300M = 8.00%",
      "ROE = $24M / $150M = 16.00%"
    ]
  },
  {
    "id": "inv-calc-025",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Portfolio Allocation",
    "difficulty": "Medium",
    "question": "A portfolio is allocated 50% to U.S. Stocks (returning +12%), 30% to Bonds (returning +5%), and 20% to Cash (returning +2%). What is the portfolio's overall return?",
    "choices": [
      "7.90%",
      "6.33%",
      "8.50%",
      "6.50%"
    ],
    "correctIndex": 0,
    "explanation": "Weighted Return = (0.50 × 12%) + (0.30 × 5%) + (0.20 × 2%) = 6.0% + 1.5% + 0.4% = 7.90%.",
    "calculationSteps": [
      "Stocks contribution: 0.50 × 12% = 6.00%",
      "Bonds contribution: 0.30 × 5% = 1.50%",
      "Cash contribution: 0.20 × 2% = 0.40%",
      "Total Portfolio Return = 7.90%"
    ]
  },
  {
    "id": "inv-calc-026",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Inflation-Adjusted Returns",
    "difficulty": "Medium",
    "question": "An equity fund returns 9.50% nominal in a year when CPI inflation is 3.50%. Using the exact Fisher Equation, what is the real rate of return?",
    "choices": [
      "5.80%",
      "6.00%",
      "13.00%",
      "2.71%"
    ],
    "correctIndex": 0,
    "explanation": "Exact Real Return = (1.095 / 1.035) − 1 = 5.80% (slightly lower than the 6.00% rough approximation).",
    "calculationSteps": [
      "Fisher Equation: r_real = (1 + r_nom) / (1 + inflation) - 1",
      "= 1.095 / 1.035 - 1 = 5.80%"
    ]
  },
  {
    "id": "inv-calc-027",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Future Value",
    "difficulty": "Medium",
    "question": "If $6,000 is invested at 9.0% APR compounded monthly for 4 years, what is its Future Value?",
    "choices": [
      "$8,588.43",
      "$8,469.49",
      "$8,160.00",
      "$8,565.73"
    ],
    "correctIndex": 0,
    "explanation": "Monthly rate = 9%/12 = 0.75% for 48 months. FV = $6,000 × (1.0075)⁴⁸ = $8,588.43.",
    "calculationSteps": [
      "Monthly rate = 0.09 / 12 = 0.0075; n = 4 × 12 = 48 months",
      "FV = $6,000 × (1.0075)^48 = $8,588.43"
    ]
  },
  {
    "id": "inv-calc-028",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Medium",
    "question": "A $1,000 par corporate bond pays a 7.5% coupon and trades at a market price of 112.50 ($1,125.00). What is its Current Yield?",
    "choices": [
      "6.67%",
      "7.50%",
      "8.75%",
      "11.11%"
    ],
    "correctIndex": 0,
    "explanation": "Annual coupon = $75. Current Yield = $75 / $1,125 = 6.67% (lower than its 7.50% coupon because it trades at a premium).",
    "calculationSteps": [
      "Annual Coupon = 7.5% × $1,000 = $75",
      "Current Yield = $75 / $1,125 = 6.67%"
    ]
  },
  {
    "id": "inv-calc-029",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Price-to-Earnings Ratios",
    "difficulty": "Medium",
    "question": "An analyst forecasts a company's forward EPS at $4.25 and believes the stock deserves an industry-average forward P/E multiple of 22×. What is the analyst's implied target share price?",
    "choices": [
      "$93.50",
      "$5.18",
      "$85.00",
      "$102.85"
    ],
    "correctIndex": 0,
    "explanation": "Target Price = Forward EPS × Target P/E = $4.25 × 22 = $93.50.",
    "calculationSteps": [
      "Target Price = EPS × P/E",
      "= $4.25 × 22 = $93.50"
    ]
  },
  {
    "id": "inv-calc-030",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Inflation-Adjusted Returns",
    "difficulty": "Medium",
    "question": "If you hold $50,000 in non-interest-bearing cash while inflation averages 4.0% annually for 5 years, what is the real purchasing power of that $50,000 in today's dollars?",
    "choices": [
      "$41,096.36",
      "$40,000.00",
      "$60,832.65",
      "$41,666.67"
    ],
    "correctIndex": 0,
    "explanation": "Real Purchasing Power = $50,000 / (1.04)⁵ = $41,096.36.",
    "calculationSteps": [
      "Formula: Real Value = Nominal / (1 + inflation)^t",
      "= $50,000 / (1.04)^5 = $41,096.36"
    ]
  },
  {
    "id": "inv-calc-031",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Simple Interest",
    "difficulty": "Medium",
    "question": "A company borrows $19,600 and repays $20,000 exactly 120 days later. Using a 360-day banker's year, what is the annualized simple interest rate?",
    "choices": [
      "6.12%",
      "6.00%",
      "2.04%",
      "3.06%"
    ],
    "correctIndex": 0,
    "explanation": "Interest = $400 on $19,600 for 120/360 (1/3) of a year. Annualized rate = ($400 / $19,600) × (360 / 120) = 6.12%.",
    "calculationSteps": [
      "Interest = $20,000 - $19,600 = $400",
      "r = ($400 / $19,600) × (360 / 120) = 0.020408 × 3 = 6.12%"
    ]
  },
  {
    "id": "inv-calc-032",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Return on Investment",
    "difficulty": "Medium",
    "question": "An investor buys 50 shares at $120.00 paying a $25 commission, and later sells all 50 shares at $144.00 paying another $25 commission. What is the net ROI?",
    "choices": [
      "19.09%",
      "20.00%",
      "19.17%",
      "19.50%"
    ],
    "correctIndex": 0,
    "explanation": "Total cost basis = $6,000 + $25 = $6,025. Net sale proceeds = $7,200 − $25 = $7,175. Net profit = $1,150. Net ROI = $1,150 / $6,025 = 19.09%.",
    "calculationSteps": [
      "Total Cost = (50 × $120) + $25 = $6,025",
      "Net Proceeds = (50 × $144) - $25 = $7,175",
      "Net ROI = ($7,175 - $6,025) / $6,025 = $1,150 / $6,025 = 19.09%"
    ]
  },
  {
    "id": "inv-calc-033",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Portfolio Allocation",
    "difficulty": "Medium",
    "question": "A $100,000 portfolio has drifted to $68,000 in stocks and $32,000 in bonds. To rebalance back to a 60% stock / 40% bond target without adding new cash, what trade must the investor make?",
    "choices": [
      "Sell $8,000.00 of stocks and buy $8,000.00 of bonds.",
      "Sell $4,000.00 of stocks and buy $4,000.00 of bonds.",
      "Buy $8,000.00 of stocks and sell $8,000.00 of bonds.",
      "Sell $12,000.00 of stocks and hold cash."
    ],
    "correctIndex": 0,
    "explanation": "Target stocks = 60% × $100,000 = $60,000; target bonds = $40,000. Thus sell $68,000 − $60,000 = $8,000.00 of stocks and buy $8,000.00 of bonds.",
    "calculationSteps": [
      "Target Stocks = 60% × $100,000 = $60,000",
      "Excess Stocks = $68,000 - $60,000 = $8,000 → Sell $8,000 stocks, buy $8,000 bonds"
    ]
  },
  {
    "id": "inv-calc-034",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Future Value",
    "difficulty": "Hard",
    "question": "An investor contributes $500 at the END of every month for 10 years (120 months) into an index fund earning 8.0% APR compounded monthly. What is the ending balance (Future Value of an Ordinary Annuity)?",
    "choices": [
      "$91,473.02",
      "$60,000.00",
      "$92,082.84",
      "$86,919.37"
    ],
    "correctIndex": 0,
    "explanation": "Monthly rate r = 0.08/12 = 0.006667, n = 120. FV = $500 × [(1.006667)¹²⁰ − 1] / 0.006667 = $91,473.02 (vs. $60,000 total contributed).",
    "calculationSteps": [
      "r = 0.08 / 12 = 0.0066667; n = 120 months",
      "FV = PMT × [((1 + r)^n - 1) / r]",
      "FV = $500 × [(1.0066667^120 - 1) / 0.0066667] = $91,473.02"
    ]
  },
  {
    "id": "inv-calc-035",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Hard",
    "question": "A fixed annuity promises to pay $10,000 at the END of each year for the next 5 years. If the appropriate discount rate is 6.0% annually, what is the Present Value of this income stream?",
    "choices": [
      "$42,123.64",
      "$50,000.00",
      "$44,651.06",
      "$37,362.91"
    ],
    "correctIndex": 0,
    "explanation": "PV of Ordinary Annuity = $10,000 × [1 − (1.06)⁻⁵] / 0.06 = $10,000 × 4.212364 = $42,123.64.",
    "calculationSteps": [
      "Formula: PV = PMT × [1 - (1 + r)^(-n)] / r",
      "PV Factor = (1 - 1.06^-5) / 0.06 = 4.212364",
      "PV = $10,000 × 4.212364 = $42,123.64"
    ]
  },
  {
    "id": "inv-calc-036",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Investment Returns",
    "difficulty": "Hard",
    "question": "A portfolio grows from $15,000 to $24,000 over exactly 4 years with no additional deposits. What is its Compound Annual Growth Rate (CAGR)?",
    "choices": [
      "12.47%",
      "15.00%",
      "60.00%",
      "16.96%"
    ],
    "correctIndex": 0,
    "explanation": "CAGR = ($24,000 / $15,000)^(1/4) − 1 = (1.60)^0.25 − 1 = 12.47%. (Simply dividing the 60% total return by 4 wrongly yields 15.00%!)",
    "calculationSteps": [
      "Formula: CAGR = (Ending / Beginning)^(1/n) - 1",
      "= ($24,000 / $15,000)^(1/4) - 1 = 1.60^0.25 - 1 = 12.47%"
    ]
  },
  {
    "id": "inv-calc-037",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Treasury Bill Bank Discount Yield",
    "difficulty": "Hard",
    "question": "A 182-day U.S. Treasury Bill ($10,000 face value) is quoted at a Bank Discount Yield of 5.20%. What is its exact dollar purchase price?",
    "choices": [
      "$9,737.11",
      "$9,740.71",
      "$9,743.85",
      "$9,480.00"
    ],
    "correctIndex": 0,
    "explanation": "Dollar Discount = $10,000 × 0.052 × (182/360) = $262.89. Price = $10,000 − $262.89 = $9,737.11.",
    "calculationSteps": [
      "Discount = $10,000 × 0.0520 × (182 / 360) = $262.89",
      "Purchase Price = $10,000 - $262.89 = $9,737.11"
    ]
  },
  {
    "id": "inv-calc-038",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Treasury Bill Investment Yield",
    "difficulty": "Hard",
    "question": "A 182-day T-Bill ($10,000 par) is purchased at $9,737.11 (a 5.20% Bank Discount Yield). What is its Bond Equivalent (Investment) Yield?",
    "choices": [
      "5.41%",
      "5.20%",
      "5.34%",
      "5.27%"
    ],
    "correctIndex": 0,
    "explanation": "BEY = [($10,000 − $9,737.11) / $9,737.11] × (365 / 182) = ($262.89 / $9,737.11) × 2.005495 = 5.41%.",
    "calculationSteps": [
      "Gain = $10,000 - $9,737.11 = $262.89",
      "HPR = $262.89 / $9,737.11 = 0.026999",
      "BEY = 0.026999 × (365 / 182) = 5.41%"
    ]
  },
  {
    "id": "inv-calc-039",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Yield to Maturity",
    "difficulty": "Hard",
    "question": "An 8-year bond ($1,000 par) with a 7.0% annual coupon trades at $1,080. Using the standard YTM Approximation Formula, what is its approximate Yield to Maturity?",
    "choices": [
      "5.77%",
      "6.48%",
      "7.69%",
      "7.00%"
    ],
    "correctIndex": 0,
    "explanation": "Annualized capital loss = ($1,000 − $1,080)/8 = −$10/yr. Approx YTM = ($70 − $10) / [($1,000 + $1,080)/2] = $60 / $1,040 = 5.77%.",
    "calculationSteps": [
      "Annualized principal change = ($1,000 - $1,080) / 8 = -$10/yr",
      "Numerator = $70 - $10 = $60; Average Price = $1,040",
      "Approx YTM = $60 / $1,040 = 5.77%"
    ]
  },
  {
    "id": "inv-calc-040",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Hard",
    "question": "A 3-year bond ($1,000 par) pays a 5.0% annual coupon semiannually ($25 every 6 months). If market YTM is 6.0% compounded semiannually (3% per period), what is the bond's fair market price?",
    "choices": [
      "$972.91",
      "$970.00",
      "$973.27",
      "$1,027.09"
    ],
    "correctIndex": 0,
    "explanation": "Discount 6 semiannual coupons of $25 plus $1,000 par at 3.0% per period: PV = $25 × [1 − 1.03⁻⁶]/0.03 + $1,000/1.03⁶ = $135.43 + $837.48 = $972.91.",
    "calculationSteps": [
      "Semiannual coupon = $25; periodic yield = 3.0%; n = 6 periods",
      "PV(Coupons) = $25 × 5.41719 = $135.43",
      "PV(Par) = $1,000 / 1.03^6 = $837.48",
      "Bond Price = $135.43 + $837.48 = $972.91"
    ]
  },
  {
    "id": "inv-calc-041",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Annual Percentage Yield",
    "difficulty": "Hard",
    "question": "Bank A offers a CD at 5.95% APR compounded daily (365/yr). Bank B offers 6.05% APR compounded semiannually (2/yr). Which bank offers the higher Effective Annual Yield (APY)?",
    "choices": [
      "Bank B (APY = 6.14%) beats Bank A (APY = 6.13%).",
      "Bank A (APY = 6.13%) beats Bank B (APY = 6.14%).",
      "Both banks offer the exact same APY of 6.13%.",
      "Bank A wins automatically because daily compounding always beats semiannual compounding."
    ],
    "correctIndex": 0,
    "explanation": "Bank A APY = (1 + 0.0595/365)³⁶⁵ − 1 = 6.13%. Bank B APY = (1 + 0.0605/2)² − 1 = 6.14%. Higher frequency did not overcome the 10 bps APR advantage.",
    "calculationSteps": [
      "Bank A APY = (1 + 0.0595/365)^365 - 1 = 6.13%",
      "Bank B APY = (1 + 0.0605/2)^2 - 1 = 6.14%",
      "6.14% > 6.13% → Bank B wins"
    ]
  },
  {
    "id": "inv-calc-042",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Investment Returns",
    "difficulty": "Hard",
    "question": "An investor buys an ETF at $40.00 and sells it 146 days later at $42.40 (a 6.0% holding-period return). What is the COMPOUNDED Annualized Return (365-day year)?",
    "choices": [
      "15.68%",
      "15.00%",
      "6.00%",
      "12.36%"
    ],
    "correctIndex": 0,
    "explanation": "146 days is 0.40 of a year (365/146 = 2.5 periods/year). Compounded Annualized Return = (1.06)^(2.5) − 1 = 15.68%. (Simple annualization gives 15.00%.)",
    "calculationSteps": [
      "HPR = ($42.40 - $40.00) / $40.00 = 0.06 (6.0%)",
      "Periods/year = 365 / 146 = 2.5",
      "Annualized Return = (1.06)^2.5 - 1 = 15.68%"
    ]
  },
  {
    "id": "inv-calc-043",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Inflation-Adjusted Returns",
    "difficulty": "Hard",
    "question": "An endowment requires an exact REAL annual return of 5.00% while expected inflation is 3.20%. Using the exact Fisher Equation, what NOMINAL annual return must the endowment earn?",
    "choices": [
      "8.36%",
      "8.20%",
      "1.80%",
      "8.52%"
    ],
    "correctIndex": 0,
    "explanation": "1 + r_nom = (1 + r_real)(1 + inflation) = (1.05)(1.032) = 1.0836 → r_nom = 8.36%.",
    "calculationSteps": [
      "Fisher Equation: 1 + r_nom = (1 + r_real)(1 + inflation)",
      "1 + r_nom = 1.05 × 1.032 = 1.0836 → r_nom = 8.36%"
    ]
  },
  {
    "id": "inv-calc-044",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Future Value",
    "difficulty": "Hard",
    "question": "An investor wants to accumulate exactly $100,000 in 5 years (60 months) by making equal end-of-month deposits into an account earning 6.0% APR compounded monthly. How much must they deposit each month?",
    "choices": [
      "$1,433.28",
      "$1,666.67",
      "$1,426.15",
      "$1,478.30"
    ],
    "correctIndex": 0,
    "explanation": "Solve FV Annuity for PMT: PMT = $100,000 × 0.005 / [(1.005)⁶⁰ − 1] = $500 / 0.348850 = $1,433.28.",
    "calculationSteps": [
      "r = 0.06 / 12 = 0.005; n = 60 months",
      "PMT = FV × r / [(1 + r)^n - 1]",
      "PMT = $100,000 × 0.005 / (1.005^60 - 1) = $1,433.28"
    ]
  },
  {
    "id": "inv-calc-045",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Financial Ratios",
    "difficulty": "Hard",
    "question": "A retailer reports annual COGS of $720M, beginning inventory of $80M, and ending inventory of $100M. What are its Inventory Turnover and Days Inventory Outstanding (DIO, 365-day year)?",
    "choices": [
      "Turnover = 8.0× | DIO = 45.6 days",
      "Turnover = 7.2× | DIO = 50.7 days",
      "Turnover = 9.0× | DIO = 40.6 days",
      "Turnover = 4.0× | DIO = 91.3 days"
    ],
    "correctIndex": 0,
    "explanation": "Average Inventory = ($80M + $100M)/2 = $90M. Inventory Turnover = $720M / $90M = 8.0×. DIO = 365 / 8.0 = 45.6 days.",
    "calculationSteps": [
      "Average Inventory = ($80M + $100M) / 2 = $90M",
      "Inventory Turnover = $720M / $90M = 8.0×",
      "DIO = 365 / 8.0 = 45.6 days"
    ]
  },
  {
    "id": "inv-calc-046",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Dividend Yields",
    "difficulty": "Hard",
    "question": "An investor buys 100 shares at $50.00 ($5,000) enrolled in a DRIP. At Year 1 end, the stock pays a $2.00/share dividend reinvested at $50.00. At Year 2 end, it pays a $2.50/share dividend reinvested at $52.00, and the stock then trades at $55.00. What is the investor's ending portfolio value?",
    "choices": [
      "$5,995.00",
      "$5,950.00",
      "$5,720.00",
      "$5,668.00"
    ],
    "correctIndex": 0,
    "explanation": "Year 1: $200 dividend buys 4 shares → 104 shares. Year 2: 104 × $2.50 = $260 dividend buys 5 shares at $52 → 109 shares. Ending value = 109 × $55.00 = $5,995.00.",
    "calculationSteps": [
      "Year 1 dividend = 100 × $2.00 = $200 → buys $200 / $50 = 4 shares → 104 shares",
      "Year 2 dividend = 104 × $2.50 = $260 → buys $260 / $52 = 5 shares → 109 shares",
      "Ending Value = 109 × $55.00 = $5,995.00"
    ]
  },
  {
    "id": "inv-calc-047",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Capital Gains and Losses",
    "difficulty": "Hard",
    "question": "An investor buys a stock at $100.00, holds it for 14 months, collects $4.00 in qualified dividends, and sells it at $112.00. If both qualified dividends and long-term capital gains are taxed at 15%, what is the investor's AFTER-TAX total return?",
    "choices": [
      "13.60%",
      "16.00%",
      "14.20%",
      "12.00%"
    ],
    "correctIndex": 0,
    "explanation": "Pre-tax total gain = $12 capital gain + $4 dividend = $16. After 15% tax on both: $16 × (1 − 0.15) = $13.60 → 13.60%.",
    "calculationSteps": [
      "Pre-tax return = ($112 - $100) + $4 = $16.00",
      "Tax at 15% = $16.00 × 0.15 = $2.40",
      "After-tax return = ($16.00 - $2.40) / $100 = 13.60%"
    ]
  },
  {
    "id": "inv-calc-048",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Hard",
    "question": "A 12-year, 8.0% annual-coupon corporate bond trades at $1,090 and is callable in 4 years at a call price of $1,030. Using the standard approximation formula, what is its approximate Yield to Call (YTC)?",
    "choices": [
      "6.13%",
      "6.94%",
      "7.34%",
      "8.00%"
    ],
    "correctIndex": 0,
    "explanation": "Annualized loss to call = ($1,030 − $1,090) / 4 = −$15/yr. Average price = ($1,030 + $1,090)/2 = $1,060. Approx YTC = ($80 − $15) / $1,060 = $65 / $1,060 = 6.13%.",
    "calculationSteps": [
      "Annualized capital loss to call = ($1,030 - $1,090) / 4 = -$15/yr",
      "Numerator = $80 - $15 = $65; Average Price = ($1,030 + $1,090) / 2 = $1,060",
      "Approx YTC = $65 / $1,060 = 6.13%"
    ]
  },
  {
    "id": "inv-calc-049",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Compound Interest",
    "difficulty": "Hard",
    "question": "An investor has $20,000 today and needs it to grow to $50,000 in 10 years with no additional contributions. What annual compound rate of return is required?",
    "choices": [
      "9.60%",
      "15.00%",
      "25.00%",
      "8.45%"
    ],
    "correctIndex": 0,
    "explanation": "r = ($50,000 / $20,000)^(1/10) − 1 = (2.50)^0.10 − 1 = 9.60%.",
    "calculationSteps": [
      "20,000 × (1 + r)^10 = 50,000 → (1 + r)^10 = 2.50",
      "r = 2.50^(1/10) - 1 = 9.60%"
    ]
  },
  {
    "id": "inv-calc-050",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Price-to-Earnings Ratios",
    "difficulty": "Hard",
    "question": "A company reports $22M Net Income, pays $2M in preferred dividends, has 5M common shares outstanding, and trades at $63.00/share. What is its P/E ratio?",
    "choices": [
      "15.75×",
      "14.32×",
      "13.12×",
      "12.60×"
    ],
    "correctIndex": 0,
    "explanation": "First compute Basic EPS = ($22M − $2M) / 5M = $4.00. Then P/E = $63.00 / $4.00 = 15.75×.",
    "calculationSteps": [
      "Basic EPS = ($22M - $2M) / 5M = $4.00",
      "P/E = $63.00 / $4.00 = 15.75×"
    ]
  },
  {
    "id": "inv-calc-051",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Hard",
    "question": "A university wants to endow a permanent scholarship paying $12,000 at the end of every year forever. If the endowment earns 8.0% annually, how much must be donated today?",
    "choices": [
      "$150,000.00",
      "$200,000.00",
      "$96,000.00",
      "$1,200,000.00"
    ],
    "correctIndex": 0,
    "explanation": "PV of a Perpetuity = C / r = $12,000 / 0.08 = $150,000.00.",
    "calculationSteps": [
      "Formula: PV = Annual Cash Flow / r",
      "PV = $12,000 / 0.08 = $150,000.00"
    ]
  },
  {
    "id": "inv-calc-052",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Hard",
    "question": "If that same university scholarship pays $12,000 at the end of Year 1 and must GROW by 3.0% every year forever to keep up with tuition inflation (earning 8.0% annually), how much must be donated today?",
    "choices": [
      "$240,000.00",
      "$150,000.00",
      "$247,200.00",
      "$400,000.00"
    ],
    "correctIndex": 0,
    "explanation": "PV of Growing Perpetuity = C₁ / (r − g) = $12,000 / (0.08 − 0.03) = $12,000 / 0.05 = $240,000.00.",
    "calculationSteps": [
      "Formula: PV = C₁ / (r - g)",
      "PV = $12,000 / (0.08 - 0.03) = $12,000 / 0.05 = $240,000.00"
    ]
  },
  {
    "id": "inv-calc-053",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Portfolio Allocation",
    "difficulty": "Hard",
    "question": "An investor currently holds $75,000 in stocks and $25,000 in bonds ($100,000 total) and wants a 70% stock / 30% bond target. Instead of selling stocks (which would trigger taxes), she deposits $25,000 of NEW cash. How should she invest the $25,000 to hit 70/30 exactly?",
    "choices": [
      "Invest $12,500 in stocks and $12,500 in bonds.",
      "Invest $17,500 in stocks and $7,500 in bonds.",
      "Invest all $25,000 in bonds.",
      "Invest $20,000 in bonds and $5,000 in stocks."
    ],
    "correctIndex": 0,
    "explanation": "New total portfolio = $125,000. Target stocks = 70% × $125,000 = $87,500 (needs +$12,500). Target bonds = 30% × $125,000 = $37,500 (needs +$12,500).",
    "calculationSteps": [
      "New Total = $100,000 + $25,000 = $125,000",
      "Target Stocks = 0.70 × $125,000 = $87,500 → Add $87,500 - $75,000 = $12,500",
      "Target Bonds = 0.30 × $125,000 = $37,500 → Add $37,500 - $25,000 = $12,500"
    ]
  },
  {
    "id": "inv-calc-054",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Financial Ratios",
    "difficulty": "Hard",
    "question": "A company holds $30M Cash, $20M Marketable Securities, $40M Accounts Receivable, $60M Inventory, and $100M Current Liabilities. What are its Cash Ratio, Quick Ratio, and Current Ratio?",
    "choices": [
      "Cash = 0.50× | Quick = 0.90× | Current = 1.50×",
      "Cash = 0.30× | Quick = 0.90× | Current = 1.50×",
      "Cash = 0.50× | Quick = 1.50× | Current = 0.90×",
      "Cash = 0.90× | Quick = 0.50× | Current = 1.50×"
    ],
    "correctIndex": 0,
    "explanation": "Cash Ratio = ($30M + $20M)/$100M = 0.50×. Quick Ratio = ($30M + $20M + $40M)/$100M = 0.90×. Current Ratio = $150M/$100M = 1.50×.",
    "calculationSteps": [
      "Cash Ratio = (Cash + Marketable Sec) / CL = $50M / $100M = 0.50×",
      "Quick Ratio = (Cash + Mkt Sec + AR) / CL = $90M / $100M = 0.90×",
      "Current Ratio = Total Current Assets / CL = $150M / $100M = 1.50×"
    ]
  },
  {
    "id": "inv-calc-055",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Future Value",
    "difficulty": "Hard",
    "question": "An investor deposits $2,000 at the BEGINNING of every year (Annuity Due) for 15 years at 7.0% compounded annually. What is the ending value?",
    "choices": [
      "$53,776.11",
      "$50,258.04",
      "$30,000.00",
      "$46,970.13"
    ],
    "correctIndex": 0,
    "explanation": "Ordinary Annuity FV = $2,000 × [(1.07)¹⁵ − 1]/0.07 = $50,258.04. Since deposits occur at the BEGINNING of each year, multiply by (1.07): $53,776.11.",
    "calculationSteps": [
      "FV(Ordinary) = $2,000 × [(1.07^15 - 1) / 0.07] = $50,258.04",
      "FV(Annuity Due) = FV(Ordinary) × (1.07) = $53,776.11"
    ]
  },
  {
    "id": "inv-calc-056",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Hard",
    "question": "A 10-year zero-coupon bond ($1,000 par, annual compounding) yields 6.0%. If its yield suddenly jumps to 7.0%, what is its exact percentage price change?",
    "choices": [
      "-8.96%",
      "-10.00%",
      "-1.86%",
      "+9.84%"
    ],
    "correctIndex": 0,
    "explanation": "Initial price = $1,000/1.06¹⁰ = $558.39. New price = $1,000/1.07¹⁰ = $508.35. Change = ($508.35 − $558.39) / $558.39 = -8.96%.",
    "calculationSteps": [
      "Old Price = $1,000 / (1.06)^10 = $558.39",
      "New Price = $1,000 / (1.07)^10 = $508.35",
      "% Change = ($508.35 - $558.39) / $558.39 = -8.96%"
    ]
  },
  {
    "id": "inv-calc-057",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Hard",
    "question": "A homebuyer takes out a $300,000 30-year fixed-rate mortgage (360 monthly payments) at 6.0% APR compounded monthly. What is the monthly principal-and-interest payment?",
    "choices": [
      "$1,798.65",
      "$1,500.00",
      "$2,333.33",
      "$2,014.49"
    ],
    "correctIndex": 0,
    "explanation": "Using the loan amortization formula PMT = L × [r(1+r)ⁿ] / [(1+r)ⁿ − 1] with r = 0.005, n = 360: PMT = $1,798.65/month.",
    "calculationSteps": [
      "r = 0.06 / 12 = 0.005; n = 360 months",
      "PMT = $300,000 × [0.005 × 1.005^360] / [1.005^360 - 1]",
      "= $300,000 × 0.0059955 = $1,798.65"
    ]
  },
  {
    "id": "inv-calc-058",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Hard",
    "question": "An investor in a 32% federal and 8% state tax bracket (40% combined, no state deductibility) compares three 5-year bonds: an in-state Municipal Bond yielding 3.90%, a U.S. Treasury Note yielding 5.00%, and a Corporate Bond yielding 5.60%. Which delivers the HIGHEST after-tax yield?",
    "choices": [
      "In-state Municipal Bond (3.90%) beats Treasury (3.40%) and Corporate (3.36%).",
      "Corporate Bond (3.36%) beats Municipal (3.90%) and Treasury (3.40%).",
      "U.S. Treasury Note (3.40%) beats Municipal (3.90%) and Corporate (3.36%).",
      "All three deliver identical after-tax yields of 3.90%."
    ],
    "correctIndex": 0,
    "explanation": "In-state Muni = 3.90% (exempt from both). Treasury = 5.00% × (1 − 0.32) = 3.40% (state-exempt!). Corporate = 5.60% × (1 − 0.40) = 3.36%.",
    "calculationSteps": [
      "In-state Muni after-tax = 3.90%",
      "Treasury after-tax (state-exempt) = 5.00% × (1 - 0.32) = 3.40%",
      "Corporate after-tax = 5.60% × (1 - 0.40) = 3.36%"
    ]
  },
  {
    "id": "inv-calc-059",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Inflation-Adjusted Returns",
    "difficulty": "Hard",
    "question": "You invest $10,000 for 20 years earning 8.0% nominal annually while inflation averages 3.0% annually. What is the ending balance expressed in TODAY'S real purchasing-power dollars?",
    "choices": [
      "$25,806.59",
      "$46,609.57",
      "$26,532.98",
      "$18,643.83"
    ],
    "correctIndex": 0,
    "explanation": "Nominal FV = $10,000 × 1.08²⁰ = $46,609.57. Divide by cumulative inflation (1.03²⁰ = 1.80611): $46,609.57 / 1.80611 = $25,806.59.",
    "calculationSteps": [
      "Nominal FV = $10,000 × (1.08)^20 = $46,609.57",
      "Cumulative inflation = (1.03)^20 = 1.80611",
      "Real FV = $46,609.57 / 1.80611 = $25,806.59"
    ]
  },
  {
    "id": "inv-calc-060",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Financial Ratios",
    "difficulty": "Hard",
    "question": "A company with a $5.0 billion Market Cap generates $450 million in Operating Cash Flow and spends $150 million on Capital Expenditures (CapEx). What is its Free Cash Flow Yield?",
    "choices": [
      "6.00%",
      "9.00%",
      "12.00%",
      "3.00%"
    ],
    "correctIndex": 0,
    "explanation": "FCF = $450M − $150M = $300M. FCF Yield = $300M / $5,000M = 6.00%.",
    "calculationSteps": [
      "FCF = Operating Cash Flow - CapEx = $450M - $150M = $300M",
      "FCF Yield = $300M / $5,000M = 6.00%"
    ]
  },
  {
    "id": "inv-calc-061",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Treasury Bill Investment Yield",
    "difficulty": "Hard",
    "question": "A 91-day T-Bill ($10,000 par) sells for $9,870. What is its Effective Annual Yield (EAY, compounded over a 365-day year) for direct comparison with a bank CD's APY?",
    "choices": [
      "5.39%",
      "5.14%",
      "5.28%",
      "1.32%"
    ],
    "correctIndex": 0,
    "explanation": "91-day HPR = $130 / $9,870 = 1.3171%. Compounding over 365/91 = 4.011 periods/yr: EAY = (1.013171)^4.011 − 1 = 5.39%.",
    "calculationSteps": [
      "HPR = ($10,000 - $9,870) / $9,870 = 0.013171",
      "EAY = (1.013171)^(365/91) - 1 = 5.39%"
    ]
  },
  {
    "id": "inv-calc-062",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Percentage Returns",
    "difficulty": "Hard",
    "question": "An aggressive tech portfolio falls 35.0% during a bear market. What exact percentage gain is required from the bottom just to get back to the original starting dollar value?",
    "choices": [
      "53.85%",
      "35.00%",
      "70.00%",
      "42.86%"
    ],
    "correctIndex": 0,
    "explanation": "After a 35% drop, $100 falls to $65. To recover $35 on a $65 base requires $35 / $65 = 53.85%.",
    "calculationSteps": [
      "Remaining fraction = 1 - 0.35 = 0.65",
      "Required gain = (1 / 0.65) - 1 = 0.53846 = 53.85%"
    ]
  },
  {
    "id": "inv-calc-063",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Future Value",
    "difficulty": "Very Hard",
    "question": "An investor saves $6,000 at the end of every year for 25 years earning 8.0% annually. At retirement, she shifts the entire nest egg into a 5.0% bond portfolio and withdraws equal annual amounts at year-end for 20 years until the balance hits $0. What is her annual retirement withdrawal?",
    "choices": [
      "$35,197.26",
      "$21,931.78",
      "$35,090.85",
      "$43,996.57"
    ],
    "correctIndex": 0,
    "explanation": "Step 1 (Accumulation): FV₂₅ = $6,000 × [(1.08²⁵ − 1)/0.08] = $438,635.64. Step 2 (Distribution): PMT = $438,635.64 × [0.05 / (1 − 1.05⁻²⁰)] = $35,197.26/year.",
    "calculationSteps": [
      "Nest egg at Year 25 = $6,000 × [(1.08^25 - 1) / 0.08] = $438,635.64",
      "20-year PV annuity factor at 5% = (1 - 1.05^-20) / 0.05 = 12.46221",
      "Annual Withdrawal = $438,635.64 / 12.46221 = $35,197.26"
    ]
  },
  {
    "id": "inv-calc-064",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Very Hard",
    "question": "An investment project costs $100,000 upfront and generates cash flows of $35,000 (Year 1), $45,000 (Year 2), and $50,000 (Year 3). At a 10.0% required cost of capital, what is its Net Present Value (NPV)?",
    "choices": [
      "$6,574.00",
      "$30,000.00",
      "$106,574.00",
      "$2,712.74"
    ],
    "correctIndex": 0,
    "explanation": "PV(inflows) = $35,000/1.10 + $45,000/1.10² + $50,000/1.10³ = $31,818.18 + $37,190.08 + $37,565.74 = $106,574.00. NPV = $106,574.00 − $100,000 = $6,574.00 (positive → Accept!).",
    "calculationSteps": [
      "PV(Y1) = $35,000 / 1.10 = $31,818.18",
      "PV(Y2) = $45,000 / 1.21 = $37,190.08",
      "PV(Y3) = $50,000 / 1.331 = $37,565.74",
      "NPV = $106,574.00 - $100,000 = $6,574.00"
    ]
  },
  {
    "id": "inv-calc-065",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Very Hard",
    "question": "An investor buys a 2-year, 8.0% annual-coupon bond at par ($1,000, YTM = 8.0%). Immediately after purchase, market rates fall to 4.0%, so the Year-1 coupon is reinvested at 4.0% until Year 2. What is the investor's actual Realized Compound Yield over the 2 years?",
    "choices": [
      "7.85%",
      "8.00%",
      "6.00%",
      "7.20%"
    ],
    "correctIndex": 0,
    "explanation": "Year-1 coupon ($80) grows to $80 × 1.04 = $83.20 by Year 2. Total Year-2 wealth = $83.20 + $1,080 = $1,163.20. Realized Compound Yield = ($1,163.20 / $1,000)^(1/2) − 1 = 7.85% (< 8.00% YTM due to reinvestment risk!).",
    "calculationSteps": [
      "Reinvested Year-1 coupon = $80 × 1.04 = $83.20",
      "Total Year-2 cash = $83.20 + $80 + $1,000 = $1,163.20",
      "Realized Compound Yield = (1,163.20 / 1,000)^0.5 - 1 = 7.85%"
    ]
  },
  {
    "id": "inv-calc-066",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Very Hard",
    "question": "An investor buys a 10-year, 6.0% annual-coupon bond at par ($1,000). Exactly 1 year later, she collects the $60 coupon and sells the bond (now 9 years to maturity) when market yields have fallen to 5.0%. What is her 1-year Total Holding Period Return?",
    "choices": [
      "13.11%",
      "6.00%",
      "11.00%",
      "7.11%"
    ],
    "correctIndex": 0,
    "explanation": "Price of 9-year 6% bond at 5% YTM = $60 × [1 − 1.05⁻⁹]/0.05 + $1,000/1.05⁹ = $1,071.08. 1-Year HPR = ($1,071.08 − $1,000 + $60) / $1,000 = 13.11%.",
    "calculationSteps": [
      "Sale Price (9 yrs, 5% YTM) = $1,071.08",
      "Capital Gain = $71.08; Coupon = $60.00",
      "1-Year HPR = ($131.08) / $1,000 = 13.11%"
    ]
  },
  {
    "id": "inv-calc-067",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Investment Returns",
    "difficulty": "Very Hard",
    "question": "An investor buys 1 share of a fund at $100. In Year 1 it surges +50% to $150, so she buys a 2nd share at $150. In Year 2 it drops −20% to $120 (ending with 2 shares = $240 vs. $250 invested). What are the fund's Time-Weighted Return (TWRR) versus her Money-Weighted Return (IRR)?",
    "choices": [
      "TWRR = +9.54% | MWRR (IRR) = -2.88%",
      "TWRR = -2.88% | MWRR (IRR) = +9.54%",
      "TWRR = +15.00% | MWRR (IRR) = -4.00%",
      "TWRR = +9.54% | MWRR (IRR) = +9.54%"
    ],
    "correctIndex": 0,
    "explanation": "TWRR = √(1.50 × 0.80) − 1 = +9.54% (fund performed well!). Because she added more money right at the $150 peak, her dollar-weighted IRR solving −100 − 150/(1+r) + 240/(1+r)² = 0 is -2.88% (negative!).",
    "calculationSteps": [
      "TWRR = [(1.50)(0.80)]^(1/2) - 1 = √1.20 - 1 = +9.54%",
      "MWRR solves: -100(1+r)² - 150(1+r) + 240 = 0",
      "1 + r = 0.9711 → MWRR = -2.88%"
    ]
  },
  {
    "id": "inv-calc-068",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Portfolio Allocation",
    "difficulty": "Very Hard",
    "question": "A portfolio holds 60% Stocks (E[R]=12%, σ=20%) and 40% Bonds (E[R]=6%, σ=10%) with correlation ρ = −0.25. What are the portfolio's Expected Return and Standard Deviation?",
    "choices": [
      "E[R] = 9.60% | σ = 11.66%",
      "E[R] = 9.60% | σ = 16.00%",
      "E[R] = 9.00% | σ = 11.66%",
      "E[R] = 9.60% | σ = 12.65%"
    ],
    "correctIndex": 0,
    "explanation": "E[R] = 0.6(12%) + 0.4(6%) = 9.60%. Variance = (0.6²)(0.20²) + (0.4²)(0.10²) + 2(0.6)(0.4)(−0.25)(0.20)(0.10) = 0.0144 + 0.0016 − 0.0024 = 0.0136 → σ = √0.0136 = 11.66%.",
    "calculationSteps": [
      "E[R] = 0.60(12%) + 0.40(6%) = 9.60%",
      "σ² = 0.36(0.04) + 0.16(0.01) + 2(0.6)(0.4)(-0.25)(0.20)(0.10) = 0.0136",
      "σ = √0.0136 = 11.66%"
    ]
  },
  {
    "id": "inv-calc-069",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Inflation-Adjusted Returns",
    "difficulty": "Very Hard",
    "question": "An investor in the 35% marginal tax bracket holds a taxable corporate bond yielding 7.00% nominal while inflation is 3.50%. What is the exact AFTER-TAX REAL rate of return?",
    "choices": [
      "1.01%",
      "2.28%",
      "3.50%",
      "4.55%"
    ],
    "correctIndex": 0,
    "explanation": "Taxes are levied on NOMINAL interest: After-tax nominal = 7.00% × (1 − 0.35) = 4.55%. Exact after-tax real return = (1.0455 / 1.0350) − 1 = 1.01%.",
    "calculationSteps": [
      "After-tax nominal = 7.00% × (1 - 0.35) = 4.55%",
      "Exact after-tax real = (1.0455 / 1.0350) - 1 = 1.01%"
    ]
  },
  {
    "id": "inv-calc-070",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Capital Gains and Losses",
    "difficulty": "Very Hard",
    "question": "A trader sells short 100 shares of a stock at $60.00 ($6,000 proceeds) and posts the required 50% Reg T initial margin ($3,000 cash, total account assets = $9,000). If the broker's maintenance margin on short sales is 30%, at what share price will the trader receive a margin call?",
    "choices": [
      "$69.23",
      "$78.00",
      "$72.00",
      "$85.71"
    ],
    "correctIndex": 0,
    "explanation": "For a short sale, Margin Call Price = Total Assets / [Shares × (1 + MM)] = $9,000 / [100 × 1.30] = $69.23. Check: at $69.23, liability = $6,923, equity = $2,077, and $2,077 / $6,923 = 30.0%.",
    "calculationSteps": [
      "Total Account Assets = $6,000 short proceeds + $3,000 margin deposit = $9,000",
      "Short Margin Call: (9,000 - 100P) / (100P) = 0.30 → 9,000 = 130P",
      "P = 9,000 / 130 = $69.23"
    ]
  },
  {
    "id": "inv-calc-071",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Very Hard",
    "question": "A borrower takes a $200,000 30-year mortgage at 6.0% APR (monthly payment = $1,199.10). After making 10 full years (120 months) of on-time payments, approximately how much principal balance STILL remains unpaid?",
    "choices": [
      "$167,371.45",
      "$133,333.33",
      "$100,000.00",
      "$150,240.00"
    ],
    "correctIndex": 0,
    "explanation": "Remaining balance equals the Present Value of the remaining 240 monthly payments at 0.5%/month: $1,199.10 × [1 − 1.005⁻²⁴⁰]/0.005 = $167,371.45—over 83% of the original loan still remains because early payments are heavily front-loaded with interest!",
    "calculationSteps": [
      "Remaining payments = 360 - 120 = 240 months; r = 0.005/month",
      "Remaining Balance = $1,199.10 × [1 - (1.005)^-240] / 0.005 = $167,371.45"
    ]
  },
  {
    "id": "inv-calc-072",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Financial Ratios",
    "difficulty": "Very Hard",
    "question": "A stock has Beta = 1.25, the risk-free rate is 4.0%, and the Equity Risk Premium (Rm − Rf) is 6.0%. The firm just paid a $3.00 dividend expected to grow at 5.5% forever. Combining CAPM and the Gordon Growth Model, what is the stock's fair intrinsic value?",
    "choices": [
      "$52.75",
      "$50.00",
      "$70.33",
      "$45.00"
    ],
    "correctIndex": 0,
    "explanation": "Step 1 (CAPM): k = 4.0% + 1.25(6.0%) = 11.5%. Step 2 (D₁): $3.00 × 1.055 = $3.165. Step 3 (GGM): P₀ = $3.165 / (0.115 − 0.055) = $3.165 / 0.06 = $52.75.",
    "calculationSteps": [
      "CAPM required return k = 4.0% + 1.25 × 6.0% = 11.5%",
      "Next dividend D₁ = $3.00 × 1.055 = $3.165",
      "P₀ = $3.165 / (0.115 - 0.055) = $3.165 / 0.06 = $52.75"
    ]
  },
  {
    "id": "inv-calc-073",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Financial Ratios",
    "difficulty": "Very Hard",
    "question": "Using the Hamada Equation (β_L = β_U × [1 + (1 − T)(D/E)]), a debt-free business has an Unlevered Beta of 0.90. If management recapitalizes to a Debt-to-Equity ratio of 0.50 with a 20% corporate tax rate, what is the new Levered Equity Beta?",
    "choices": [
      "1.26",
      "1.35",
      "0.90",
      "1.10"
    ],
    "correctIndex": 0,
    "explanation": "β_L = 0.90 × [1 + (1 − 0.20)(0.50)] = 0.90 × [1 + 0.40] = 0.90 × 1.40 = 1.26. Adding debt amplifies equity systematic risk.",
    "calculationSteps": [
      "Hamada Equation: β_L = β_U × [1 + (1 - T)(D/E)]",
      "β_L = 0.90 × [1 + (0.80)(0.50)] = 0.90 × 1.40 = 1.26"
    ]
  },
  {
    "id": "inv-calc-074",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Investment Returns",
    "difficulty": "Very Hard",
    "question": "A U.S. investor buys a European stock for €100 when €1.00 = $1.10. One year later, the stock rises +15% to €115, but the euro weakens to €1.00 = $1.04. What is the U.S. investor's unhedged return in U.S. dollars?",
    "choices": [
      "8.73%",
      "15.00%",
      "9.55%",
      "21.63%"
    ],
    "correctIndex": 0,
    "explanation": "Initial USD cost = €100 × $1.10 = $110.00. Ending USD proceeds = €115 × $1.04 = $119.60. USD Return = ($119.60 − $110.00) / $110.00 = 8.73%.",
    "calculationSteps": [
      "Initial Cost (USD) = €100 × $1.10 = $110.00",
      "Ending Value (USD) = €115 × $1.04 = $119.60",
      "USD Return = ($119.60 - $110.00) / $110.00 = 8.73%"
    ]
  },
  {
    "id": "inv-calc-075",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Treasury Bill Bank Discount Yield",
    "difficulty": "Very Hard",
    "question": "An investor buys a 180-day T-Bill ($10,000 par) at a 5.00% Bank Discount Yield ($9,750). Exactly 90 days later (with 90 days remaining), she sells it when 90-day T-Bill discount yields have fallen to 4.00%. What is her 90-day dollar profit and 90-day Holding Period Return?",
    "choices": [
      "$150.00 profit | 1.54% HPR",
      "$125.00 profit | 1.28% HPR",
      "$250.00 profit | 2.56% HPR",
      "$100.00 profit | 1.03% HPR"
    ],
    "correctIndex": 0,
    "explanation": "Sale price with 90 days left at 4.0% BDY: $10,000 − $10,000(0.04)(90/360) = $9,900. Profit = $9,900 − $9,750 = $150.00 (including capital gain from falling yields!). 90-day HPR = $150 / $9,750 = 1.54%.",
    "calculationSteps": [
      "Purchase Price = $10,000 - $10,000(0.05)(180/360) = $9,750",
      "Sale Price (90 days left) = $10,000 - $10,000(0.04)(90/360) = $9,900",
      "Profit = $150.00; 90-day HPR = $150 / $9,750 = 1.54%"
    ]
  },
  {
    "id": "inv-calc-076",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Very Hard",
    "question": "A $1,000 par convertible corporate bond has a conversion price of $40.00 and currently trades at $1,150. If the company's common stock trades at $42.00, what are the bond's Conversion Ratio, Conversion Value (Parity), and Conversion Premium?",
    "choices": [
      "25 shares | $1,050 parity | 9.52% premium",
      "25 shares | $1,000 parity | 15.00% premium",
      "23.8 shares | $1,000 parity | 15.00% premium",
      "25 shares | $1,050 parity | 8.70% premium"
    ],
    "correctIndex": 0,
    "explanation": "Conversion Ratio = $1,000 / $40 = 25 shares. Conversion Value = 25 × $42 = $1,050. Conversion Premium = ($1,150 − $1,050) / $1,050 = 9.52%.",
    "calculationSteps": [
      "Conversion Ratio = $1,000 / $40 = 25 shares",
      "Conversion Value = 25 × $42 = $1,050",
      "Conversion Premium = ($1,150 - $1,050) / $1,050 = 9.52%"
    ]
  },
  {
    "id": "inv-calc-077",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Return on Investment",
    "difficulty": "Very Hard",
    "question": "A stock trades at $50.00. A trader buys 1 call option contract (100 shares) with a $55.00 strike price for a $3.00/share premium ($300 total). At expiration, the stock trades at $64.00. What is the trader's net dollar profit and percentage ROI?",
    "choices": [
      "+$600.00 profit | +200.00% ROI",
      "+$900.00 profit | +300.00% ROI",
      "+$1,100.00 profit | +366.67% ROI",
      "+$600.00 profit | +12.00% ROI"
    ],
    "correctIndex": 0,
    "explanation": "At $64, intrinsic value = $64 − $55 = $9/share ($900). Subtract $300 premium paid → Net profit = $600. ROI = $600 / $300 = +200.00% (demonstrating options leverage, though finishing at or below $55 yields a −100% total loss!).",
    "calculationSteps": [
      "Expiration Payoff = ($64 - $55) × 100 = $900",
      "Net Profit = $900 - $300 premium = $600",
      "ROI = $600 / $300 = +200.00%"
    ]
  },
  {
    "id": "inv-calc-078",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Return on Investment",
    "difficulty": "Very Hard",
    "question": "An investor buys 1 put option contract (100 shares) with an $80.00 strike price for a $4.50/share premium ($450 total). What is the breakeven stock price at expiration and the maximum possible net profit per contract?",
    "choices": [
      "Breakeven = $75.50 | Max Net Profit = $7,550.00",
      "Breakeven = $84.50 | Max Net Profit = Unlimited",
      "Breakeven = $75.50 | Max Net Profit = $8,000.00",
      "Breakeven = $80.00 | Max Net Profit = $7,550.00"
    ],
    "correctIndex": 0,
    "explanation": "Put Breakeven = Strike − Premium = $80.00 − $4.50 = $75.50. Because a stock cannot fall below $0, maximum net profit = ($80.00 − $0 − $4.50) × 100 = $7,550.00.",
    "calculationSteps": [
      "Breakeven = $80.00 - $4.50 = $75.50",
      "Max Net Profit (at Stock = $0) = ($80.00 - $4.50) × 100 = $7,550.00"
    ]
  },
  {
    "id": "inv-calc-079",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Annual Percentage Yield",
    "difficulty": "Very Hard",
    "question": "A supplier offers trade credit terms of '2/10, net 30' (2% discount if paid by Day 10, otherwise full invoice due Day 30). What is the Effective Annual Rate (EAR) cost of forgoing the 2% discount to delay payment by 20 days?",
    "choices": [
      "44.59%",
      "37.24%",
      "36.50%",
      "24.00%"
    ],
    "correctIndex": 0,
    "explanation": "Paying $100 instead of $98 to borrow $98 for 20 days costs 2/98 = 2.0408% per 20 days. Compounding over 365/20 = 18.25 periods/year: EAR = (1 + 2/98)^18.25 − 1 = 44.59%—far costlier than a bank credit line!",
    "calculationSteps": [
      "20-day rate = 2 / 98 = 0.020408",
      "Compounding periods/year = 365 / 20 = 18.25",
      "EAR = (1.020408)^18.25 - 1 = 44.59%"
    ]
  },
  {
    "id": "inv-calc-080",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Bond Yields",
    "difficulty": "Very Hard",
    "question": "The 1-year Treasury spot rate is 4.00%. A 2-year Treasury Note with a 6.0% annual coupon ($1,000 par) currently trades at $1,019.14. Using yield-curve bootstrapping, what is the exact 2-year spot rate (S₂)?",
    "choices": [
      "5.00%",
      "4.50%",
      "5.50%",
      "6.00%"
    ],
    "correctIndex": 0,
    "explanation": "PV of Year-1 coupon = $60 / 1.04 = $57.69. Remaining PV for Year-2 cash flow ($1,060) = $1,019.14 − $57.69 = $961.45. Solve $1,060 / (1 + S₂)² = $961.45 → (1 + S₂)² = 1.1025 → S₂ = 5.00%.",
    "calculationSteps": [
      "PV(Year 1 CF) = $60 / 1.04 = $57.69",
      "PV(Year 2 CF) = $1,019.14 - $57.69 = $961.45",
      "(1 + S₂)² = $1,060 / $961.45 = 1.1025 → S₂ = √1.1025 - 1 = 5.00%"
    ]
  },
  {
    "id": "inv-calc-081",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Present Value",
    "difficulty": "Very Hard",
    "question": "Under a strict $80,000 capital budget, a firm evaluates two divisible projects: Project A costs $40,000 with PV of future inflows of $52,000 (NPV = $12,000); Project B costs $80,000 with PV of future inflows of $96,000 (NPV = $16,000). What are their Profitability Indexes (PI), and which generates MORE NPV per dollar invested?",
    "choices": [
      "PI(A) = 1.30 vs. PI(B) = 1.20 — Project A generates more value per dollar invested (30¢ vs. 20¢ NPV per $1).",
      "PI(A) = 0.30 vs. PI(B) = 0.20 — Project B is superior because $16,000 > $12,000.",
      "PI(A) = 1.20 vs. PI(B) = 1.30 — Project B generates more per dollar.",
      "Both have identical Profitability Index of 1.25."
    ],
    "correctIndex": 0,
    "explanation": "Profitability Index = PV(Future Cash Inflows) / Initial Investment. PI(A) = $52k/$40k = 1.30; PI(B) = $96k/$80k = 1.20. Under capital rationing, ranking by PI maximizes total NPV per scarce capital dollar.",
    "calculationSteps": [
      "PI(A) = $52,000 / $40,000 = 1.30",
      "PI(B) = $96,000 / $80,000 = 1.20",
      "Project A delivers higher NPV efficiency per $1 invested"
    ]
  },
  {
    "id": "inv-calc-082",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Inflation-Adjusted Returns",
    "difficulty": "Very Hard",
    "question": "An investor buys a $1,000 par TIPS bond at par paying a 2.0% annual real coupon (assuming annual coupon payment for simplicity). If CPI inflation is 4.0% during Year 1, what are the adjusted principal, Year-1 cash coupon, and nominal Year-1 return?",
    "choices": [
      "Adjusted Principal = $1,040.00 | Coupon = $20.80 | Nominal Return = 6.08%",
      "Adjusted Principal = $1,000.00 | Coupon = $60.00 | Nominal Return = 6.00%",
      "Adjusted Principal = $1,040.00 | Coupon = $20.00 | Nominal Return = 6.00%",
      "Adjusted Principal = $1,020.00 | Coupon = $40.80 | Nominal Return = 6.08%"
    ],
    "correctIndex": 0,
    "explanation": "TIPS adjust principal by CPI: $1,000 × 1.04 = $1,040. The fixed 2.0% real coupon applies to adjusted principal: 2% × $1,040 = $20.80. Total nominal gain = $40 + $20.80 = $60.80 (6.08% nominal → exact 2.00% real!).",
    "calculationSteps": [
      "Adjusted Principal = $1,000 × 1.04 = $1,040.00",
      "Cash Coupon = 2.0% × $1,040.00 = $20.80",
      "Nominal Return = ($40.00 + $20.80) / $1,000 = 6.08%"
    ]
  },
  {
    "id": "inv-calc-083",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Investment Returns",
    "difficulty": "Very Hard",
    "question": "An equity strategy has an expected Arithmetic Mean annual return of 10.0% and an annual standard deviation (σ) of 20.0%. Using the standard volatility-drag approximation (Geometric Mean ≈ Arithmetic Mean − ½σ²), what is its approximate long-run Geometric (Compound) annual return?",
    "choices": [
      "8.00%",
      "10.00%",
      "6.00%",
      "9.00%"
    ],
    "correctIndex": 0,
    "explanation": "Volatility drag = ½ × σ² = 0.5 × (0.20)² = 0.5 × 0.04 = 2.0%. Thus Geometric Mean ≈ 10.0% − 2.0% = 8.00%—showing why cutting volatility directly boosts long-term compounded wealth!",
    "calculationSteps": [
      "Formula: Geometric Mean ≈ Arithmetic Mean - 0.5 × σ²",
      "0.5 × (0.20)² = 0.5 × 0.04 = 0.02 (2.00%)",
      "Geometric Mean ≈ 10.00% - 2.00% = 8.00%"
    ]
  },
  {
    "id": "inv-calc-084",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Capital Gains and Losses",
    "difficulty": "Very Hard",
    "question": "An investor buys $20,000 of ETF A, which falls to $14,000. She sells ETF A to harvest the $6,000 loss and immediately buys $14,000 of non-substantially-identical ETF B, offsetting $6,000 of short-term capital gains taxed at 32%. What are her current-year tax savings AND her new cost basis in ETF B?",
    "choices": [
      "$1,920.00 current tax savings | $14,000.00 new cost basis in ETF B",
      "$1,920.00 current tax savings | $20,000.00 cost basis in ETF B",
      "$6,000.00 current tax savings | $14,000.00 new cost basis in ETF B",
      "$900.00 current tax savings | $14,000.00 new cost basis in ETF B"
    ],
    "correctIndex": 0,
    "explanation": "Immediate tax savings = $6,000 × 32% = $1,920.00. Because her new cost basis resets lower to $14,000, tax-loss harvesting is primarily tax DEFERRAL + rate arbitrage (converting 32% short-term tax today into 15% long-term tax years later, or 0% if donated/stepped-up at death!).",
    "calculationSteps": [
      "Realized Loss = $14,000 - $20,000 = -$6,000",
      "Immediate Tax Savings = $6,000 × 32% = $1,920.00",
      "New Cost Basis in ETF B = $14,000.00"
    ]
  },
  {
    "id": "inv-calc-085",
    "event": "investments-securities",
    "topic": "Financial Calculations",
    "subtopic": "Portfolio Allocation",
    "difficulty": "Very Hard",
    "question": "An optimal risky portfolio has an expected return of 11.0% and standard deviation of 15.0%, while risk-free T-Bills yield 3.0%. If a conservative investor wants a combined portfolio with a target standard deviation of exactly 9.0%, what weight should she put in the risky portfolio and what will her expected return be?",
    "choices": [
      "60% Risky / 40% T-Bills | Expected Return = 7.80%",
      "60% Risky / 40% T-Bills | Expected Return = 6.60%",
      "40% Risky / 60% T-Bills | Expected Return = 6.20%",
      "75% Risky / 25% T-Bills | Expected Return = 9.00%"
    ],
    "correctIndex": 0,
    "explanation": "Since T-Bills have σ = 0, σ_combined = w × σ_risky → w = 9% / 15% = 60% risky (40% T-Bills). Expected Return = 0.60(11%) + 0.40(3%) = 6.6% + 1.2% = 7.80%.",
    "calculationSteps": [
      "Weight in Risky Portfolio w = Target σ / Risky σ = 9% / 15% = 0.60 (60%)",
      "Weight in T-Bills = 1 - 0.60 = 40%",
      "Expected Return = 0.60(11.0%) + 0.40(3.0%) = 6.60% + 1.20% = 7.80%"
    ]
  }
];
