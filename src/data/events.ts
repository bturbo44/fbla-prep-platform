import type { EventId, EventMeta } from '../types';

export const EVENTS: EventMeta[] = [
  {
    id: 'information-technology',
    name: 'Introduction to Information Technology',
    shortName: 'Information Technology',
    description:
      'Computer fundamentals, networking, cybersecurity, programming & SQL, modern technologies, and IT management & ethics.',
    accentColor: '#3b82f6',
    badgeClass:
      'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    topics: [
      'Computer Fundamentals',
      'Networking',
      'Cybersecurity',
      'Programming and Software',
      'Modern Technology',
      'IT Management and Ethics',
    ],
  },
  {
    id: 'investments-securities',
    name: 'Investments & Securities',
    shortName: 'Investments & Securities',
    description:
      'Stocks, bonds, money & capital markets, funds, financial calculations, regulations, and portfolio & investment analysis.',
    accentColor: '#10b981',
    badgeClass:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    topics: [
      'Investment Fundamentals',
      'Stocks',
      'Bonds',
      'Money Markets and Capital Markets',
      'Funds and Investment Products',
      'Financial Calculations',
      'Financial Markets and Regulations',
      'Investment Analysis',
    ],
  },
  {
    id: 'business-concepts',
    name: 'Introduction to Business Concepts',
    shortName: 'Business Concepts',
    description:
      'Business ownership, management & leadership, marketing, accounting & finance, economics, HR, operations, law, and global trade.',
    accentColor: '#8b5cf6',
    badgeClass:
      'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    topics: [
      'Business Ownership',
      'Management and Leadership',
      'Marketing',
      'Accounting and Finance',
      'Economics',
      'Human Resources',
      'Business Operations',
      'Business Law and Ethics',
      'International Business',
    ],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    shortName: 'Cybersecurity',
    description:
      'Network defense, cryptography & PKI, threats & malware, web/app security, IAM & cloud security, incident response & forensics, and GRC.',
    accentColor: '#f43f5e',
    badgeClass:
      'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    topics: [
      'Network Security & Defense',
      'Cryptography & PKI',
      'Threats, Attacks & Malware',
      'Application & Web Security',
      'Identity, Access & Cloud Security',
      'Incident Response & Digital Forensics',
      'Governance, Risk & Compliance',
    ],
  },
];

export const EVENT_MAP: Record<EventId, EventMeta> = {
  'information-technology': EVENTS[0],
  'investments-securities': EVENTS[1],
  'business-concepts': EVENTS[2],
  cybersecurity: EVENTS[3],
};
