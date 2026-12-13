import type { Question } from '../../types';
import { CYB_NETWORK_SECURITY } from './cybersecurity/network-security-defense';
import { CYB_CRYPTOGRAPHY_PKI } from './cybersecurity/cryptography-pki';
import { CYB_THREATS_MALWARE } from './cybersecurity/threats-attacks-malware';
import { CYB_APP_WEB_SECURITY } from './cybersecurity/application-web-security';
import { CYB_IAM_CLOUD } from './cybersecurity/identity-access-cloud';
import { CYB_IR_FORENSICS } from './cybersecurity/incident-response-forensics';
import { CYB_GRC } from './cybersecurity/governance-risk-compliance';

export const CYBERSECURITY_QUESTIONS: Question[] = [
  ...CYB_NETWORK_SECURITY,
  ...CYB_CRYPTOGRAPHY_PKI,
  ...CYB_THREATS_MALWARE,
  ...CYB_APP_WEB_SECURITY,
  ...CYB_IAM_CLOUD,
  ...CYB_IR_FORENSICS,
  ...CYB_GRC,
];
