import type { Difficulty, Question } from '../../../types';

const mk = (
  n: number,
  subtopic: string,
  difficulty: Difficulty,
  question: string,
  choices: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string,
  calculationSteps?: string[]
): Question => ({
  id: `cyb-grc-${String(n).padStart(3, '0')}`,
  event: 'cybersecurity',
  topic: 'Governance, Risk & Compliance',
  subtopic,
  difficulty,
  question,
  choices,
  correctIndex,
  explanation,
  ...(calculationSteps ? { calculationSteps } : {}),
});

export const CYB_GRC: Question[] = [
  // EASY (9)
  mk(1, 'Compliance — HIPAA', 'Easy',
    'Which U.S. federal law establishes national standards to protect sensitive patient Protected Health Information (PHI)?',
    [
      'HIPAA (Health Insurance Portability and Accountability Act)',
      'PCI-DSS',
      'FERPA',
      'COPPA',
    ], 0,
    'HIPAA\'s Privacy and Security Rules require healthcare providers, insurers, and their business associates to safeguard electronic PHI (ePHI).'),

  mk(2, 'Compliance — PCI-DSS', 'Easy',
    'Which industry security standard applies to any organization that stores, processes, or transmits payment cardholder data (credit/debit cards)?',
    [
      'PCI-DSS (Payment Card Industry Data Security Standard)',
      'FERPA',
      'HIPAA',
      'OSHA',
    ], 0,
    'PCI-DSS is a contractual standard maintained by the PCI Security Standards Council requiring encryption, network segmentation, access controls, and regular testing for cardholder environments.'),

  mk(3, 'Risk Responses', 'Easy',
    'A company purchases a comprehensive cyber liability insurance policy to cover breach notification and legal costs. Which risk management strategy is this?',
    [
      'Risk Transference (Sharing)',
      'Risk Avoidance',
      'Risk Acceptance',
      'Risk Elimination',
    ], 0,
    'The four risk treatment options are Mitigate (reduce via controls), Transfer (insurance/outsourcing), Avoid (discontinue risky activity), and Accept (acknowledge residual risk).'),

  mk(4, 'Privacy — GDPR', 'Easy',
    'Which landmark European Union regulation grants individuals rights such as the "Right to Erasure" (Right to be Forgotten) and requires 72-hour personal data breach notification to regulators?',
    [
      'GDPR (General Data Protection Regulation)',
      'SOX (Sarbanes-Oxley Act)',
      'GLBA',
      'FISMA',
    ], 0,
    'GDPR applies to any organization processing personal data of EU residents and carries fines up to €20M or 4% of global annual turnover.'),

  mk(5, 'Security Policies', 'Easy',
    'What is the purpose of an Acceptable Use Policy (AUP) signed by employees during onboarding?',
    [
      'To define permitted and prohibited uses of company IT assets, networks, and data—and establish disciplinary consequences for violations',
      'To configure firewall TCP port rules automatically',
      'To encrypt hard drives with BitLocker',
      'To calculate Annualized Loss Expectancy',
    ], 0,
    'An AUP sets clear behavioral expectations and provides the legal/HR basis for monitoring and enforcing security standards.'),

  mk(6, 'Control Categories', 'Easy',
    'A security guard patrolling a data center lobby and a locked server rack are examples of which category of security control?',
    [
      'Physical controls',
      'Technical (logical) controls',
      'Cryptographic controls',
      'Network-layer controls',
    ], 0,
    'Security controls are categorized as Technical (firewalls, MFA, encryption), Administrative/Managerial (policies, training, audits), and Physical (guards, fences, locks, cameras).'),

  mk(7, 'Compliance — FERPA', 'Easy',
    'Which U.S. federal law protects the privacy of student education records at schools and universities receiving federal funding?',
    [
      'FERPA (Family Educational Rights and Privacy Act)',
      'PCI-DSS',
      'GLBA',
      'SOX',
    ], 0,
    'FERPA governs access to and disclosure of student educational records.'),

  mk(8, 'Security Awareness', 'Easy',
    'Why is ongoing security awareness training (including simulated phishing drills) considered a vital Administrative control?',
    [
      'Technical controls cannot block 100% of social engineering; educated employees act as a critical human layer of defense and report suspicious emails quickly',
      'Training eliminates the need for firewalls and MFA',
      'Training automatically patches zero-day OS vulnerabilities',
      'Training replaces encryption for databases',
    ], 0,
    'People are frequently the primary target of phishing and BEC; continuous, practical training measurably reduces click rates and speeds up SOC reporting.'),

  mk(9, 'Data Classification', 'Easy',
    'Why do organizations classify data into tiers such as Public, Internal, Confidential, and Restricted?',
    [
      'To apply proportionate security controls (encryption, access restrictions, retention) based on sensitivity without overspending on public data or under-protecting crown jewels',
      'To make file names longer for alphabetical sorting',
      'To allow all employees to read Restricted files easily',
      'To avoid backing up Internal data',
    ], 0,
    'Data classification aligns control cost and strictness directly with business and regulatory sensitivity.'),

  // MEDIUM (15)
  mk(10, 'Quantitative Risk Math', 'Medium',
    'A database server has an Asset Value (AV) of $200,000. A ransomware event has an Exposure Factor (EF) of 40% and an Annualized Rate of Occurrence (ARO) of 0.25 (once every 4 years). What are the SLE and ALE?',
    [
      'SLE = $80,000; ALE = $20,000',
      'SLE = $50,000; ALE = $80,000',
      'SLE = $80,000; ALE = $320,000',
      'SLE = $200,000; ALE = $50,000',
    ], 0,
    'SLE = AV × EF = $200,000 × 0.40 = $80,000. ALE = SLE × ARO = $80,000 × 0.25 = $20,000/year.',
    ['SLE = AV × EF = $200,000 × 0.40 = $80,000', 'ALE = SLE × ARO = $80,000 × 0.25 = $20,000/yr']),

  mk(11, 'NIST CSF 2.0', 'Medium',
    'What SIX core Functions make up the updated NIST Cybersecurity Framework (CSF) 2.0?',
    [
      'Govern, Identify, Protect, Detect, Respond, and Recover',
      'Scan, Patch, Encrypt, Firewall, Backup, and Audit',
      'Plan, Code, Build, Test, Deploy, and Monitor',
      'Confidentiality, Integrity, Availability, Privacy, Safety, and Trust',
    ], 0,
    'NIST CSF 2.0 (2024) elevated **Govern** as a central 6th function overarching Identify, Protect, Detect, Respond, and Recover.'),

  mk(12, 'Control Types', 'Medium',
    'Classify each of the following controls by functional type: (1) Warning sign "Authorized Personnel Only", (2) Firewall blocking port 23, (3) Security camera recording a hallway, (4) Restoring from backup.',
    [
      '(1) Deterrent, (2) Preventive, (3) Detective, (4) Corrective',
      '(1) Corrective, (2) Detective, (3) Preventive, (4) Deterrent',
      '(1) Preventive, (2) Compensating, (3) Corrective, (4) Detective',
      '(1) Detective, (2) Deterrent, (3) Corrective, (4) Preventive',
    ], 0,
    'Deterrent discourages attacks, Preventive stops them, Detective identifies them, and Corrective restores systems afterward (Compensating substitutes when a primary control is infeasible).'),

  mk(13, 'Third-Party Risk (SOC 2)', 'Medium',
    'When vetting a cloud SaaS vendor, what is the difference between a SOC 2 Type I report and a SOC 2 Type II report?',
    [
      'Type I evaluates control DESIGN at a single point in time, whereas Type II audits BOTH design and OPERATING EFFECTIVENESS over a sustained period (typically 6–12 months)',
      'Type I covers encryption only, whereas Type II covers physical locks only',
      'Type I is legally binding in Europe, whereas Type II is only for banks',
      'Type II is self-certified by the vendor with no independent CPA auditor',
    ], 0,
    'Enterprise security teams strongly prefer SOC 2 Type II reports because they prove controls actually operated consistently over months, not just on audit day.'),

  mk(14, 'Cyber Law — CFAA', 'Medium',
    'Why must penetration testers ALWAYS obtain a signed Rules of Engagement (RoE) and written authorization from the system owner before running exploits or vulnerability scans?',
    [
      'Unauthorized access or testing violates laws like the U.S. Computer Fraud and Abuse Act (CFAA), exposing the tester to felony criminal prosecution and civil liability',
      'Vulnerability scanners refuse to run without a PDF signature',
      'Without RoE, firewalls cannot log IP addresses',
      'Written authorization disables IDS alerts automatically',
    ], 0,
    'Explicit written scope and Rules of Engagement distinguish lawful ethical hacking from illegal unauthorized intrusion under the CFAA.'),

  mk(15, 'ISO/IEC 27001', 'Medium',
    'What is the international standard ISO/IEC 27001 specifically designed to establish and certify?',
    [
      'An Information Security Management System (ISMS) — a systematic, risk-based framework for managing organizational information security',
      'A symmetric block cipher for Wi-Fi routers',
      'A U.S. healthcare privacy statute',
      'A programming language for secure web APIs',
    ], 0,
    'ISO/IEC 27001 specifies requirements for establishing, implementing, maintaining, and continually improving an auditable ISMS (paired with ISO 27002 control guidance).'),

  mk(16, 'Policy Hierarchy', 'Medium',
    'Arrange these four governance documents from highest-level strategic mandate down to most detailed step-by-step instructions:',
    [
      'Policy → Standard → Procedure (with Guidelines as optional recommendations)',
      'Procedure → Policy → Guideline → Standard',
      'Guideline → Procedure → Standard → Policy',
      'Standard → Procedure → Policy → Law',
    ], 0,
    'Policies state high-level management intent ("Encrypt sensitive data"); Standards specify mandatory technical requirements ("AES-256"); Procedures give step-by-step execution; Guidelines offer flexible best-practice advice.'),

  mk(17, 'Compensating Controls', 'Medium',
    'A hospital operates a legacy MRI machine running an unpatchable OS that cannot run modern EDR. The security team places it on an isolated VLAN with a strict allowlist firewall and dedicated IDS monitoring. What type of control is this?',
    [
      'Compensating control',
      'Deterrent control',
      'Physical biometric control',
      'Risk avoidance',
    ], 0,
    'A compensating control provides equivalent alternative risk reduction when the primary recommended control (patching/EDR) is technically infeasible.'),

  mk(18, 'Compliance — GLBA & SOX', 'Medium',
    'Which U.S. law requires financial institutions to explain information-sharing practices and safeguard customer financial data (Safeguards Rule), versus which law mandates internal IT controls over public-company financial reporting?',
    [
      'GLBA (Gramm-Leach-Bliley Act) for financial institutions\' customer data; SOX (Sarbanes-Oxley Act) for public-company financial reporting controls',
      'HIPAA for banks; FERPA for public corporations',
      'COPPA for banks; GDPR for U.S. public companies',
      'SOX for hospitals; GLBA for high schools',
    ], 0,
    'GLBA protects consumer financial privacy at banks/lenders; SOX Section 404 mandates auditable IT general controls (access, change management) over financial systems at public companies.'),

  mk(19, 'Data Roles', 'Medium',
    'In enterprise data governance, how does the "Data Owner" differ from the "Data Custodian"?',
    [
      'The Data Owner (typically a senior business executive) is accountable for classifying data and approving access policies; the Data Custodian (IT/engineering) implements the technical safeguards, backups, and access controls',
      'The Data Custodian sets corporate legal policy; the Data Owner repairs server fans',
      'They are identical titles for the help desk',
      'The Data Owner is always an external cloud vendor',
    ], 0,
    'Clear ownership ensures business leaders decide sensitivity and risk tolerance while IT custodians execute day-to-day technical protection.'),

  mk(20, 'Data Lifecycle & Sanitization', 'Medium',
    'According to NIST SP 800-88 (Guidelines for Media Sanitization), what are the three levels of media sanitization from lowest to highest assurance?',
    [
      'Clear (logical overwrite) → Purge (cryptographic erase / secure erase / degaussing) → Destroy (shredding, pulverizing, incinerating)',
      'Delete → Recycle Bin → Format',
      'Encrypt → Zip → Rename',
      'Backup → Archive → Mirror',
    ], 0,
    'NIST 800-88 distinguishes Clear (protects against keyboard attacks), Purge (protects against lab attacks—e.g., crypto-erase on SSDs), and Destroy (physical destruction for top-sensitivity media).'),

  mk(21, 'Privacy — Data Minimization', 'Medium',
    'How does the privacy principle of "Data Minimization" directly reduce an organization\'s cybersecurity risk?',
    [
      'Collecting and retaining ONLY the personal data strictly necessary for a stated purpose shrinks the volume of sensitive data exposed if a breach occurs—you cannot leak data you never kept',
      'It compresses databases using gzip so queries run faster',
      'It requires deleting all security audit logs daily',
      'It converts all customer names into public usernames',
    ], 0,
    'Data minimization and automated retention/purge schedules reduce both regulatory liability and breach blast radius.'),

  mk(22, 'Due Care vs Due Diligence', 'Medium',
    'In cybersecurity governance and legal liability, what is the difference between "Due Diligence" and "Due Care"?',
    [
      'Due Diligence is researching, assessing risks, and understanding what protections are needed; Due Care is actually implementing and maintaining those reasonable security controls day-to-day',
      'Due Care is buying cyber insurance; Due Diligence is paying ransom',
      'Due Diligence applies only to software developers; Due Care applies only to lawyers',
      'They are unrelated to legal negligence',
    ], 0,
    'Memory aid: Due Diligence = "Do your homework (know the risks)"; Due Care = "Do the right thing (act reasonably to protect assets)".'),

  mk(23, 'Vulnerability Disclosure', 'Medium',
    'What is "Coordinated Vulnerability Disclosure" (CVD) — often supported by a `security.txt` file and Bug Bounty program?',
    [
      'External security researchers privately report flaws to the vendor under a safe-harbor policy, giving the vendor a defined remediation window (e.g., 90 days) to release a patch before public disclosure',
      'Publishing exploit code publicly on social media without ever notifying the vendor',
      'Threatening to sue any researcher who reports a bug',
      'Hiding all CVEs permanently and never patching them',
    ], 0,
    'CVD/bug bounties incentivize ethical researchers to report bugs safely so organizations patch before malicious actors exploit them.'),

  mk(24, 'Risk Register', 'Medium',
    'What is the purpose of maintaining an organizational Risk Register?',
    [
      'A living record tracking each identified risk, its owner, likelihood/impact rating, current controls, planned treatment, and accepted residual risk for executive oversight',
      'A list of all TCP ports blocked by the firewall',
      'A database of employee birthdates',
      'A hardware inventory of office keyboards',
    ], 0,
    'The Risk Register turns ad-hoc security concerns into prioritized, owner-assigned, trackable governance decisions.'),

  // HARD (21)
  mk(25, 'Quantitative Cost-Benefit Analysis', 'Hard',
    'An e-commerce portal has an ALE of $180,000/year from credential-stuffing fraud. A proposed bot-mitigation WAF costs $35,000/year (Annual Cost of Safeguard, ACS) and reduces the ALE to $30,000/year. What is the net annual Risk Mitigation Value (benefit) of this control?',
    [
      '+$115,000 per year (financially justified)',
      '+$150,000 per year',
      '−$5,000 per year (not justified)',
      '+$35,000 per year',
    ], 0,
    'Control Value = ALE_before − ALE_after − ACS = $180,000 − $30,000 − $35,000 = +$115,000 net annual savings.',
    ['ALE reduction = $180,000 − $30,000 = $150,000/yr', 'Subtract ACS ($35,000/yr)', 'Net annual value = $150,000 − $35,000 = +$115,000/yr']),

  mk(26, 'Qualitative vs Quantitative Risk', 'Hard',
    'When is Qualitative Risk Analysis (High/Medium/Low heatmaps) preferred over Quantitative Risk Analysis (exact dollar ALE), and what is its main limitation?',
    [
      'Qualitative is faster and works when historical loss data or exact asset values are unavailable (e.g., brand reputation), but it is subjective and makes precise financial ROI/budget justification harder',
      'Qualitative always produces exact dollar amounts',
      'Quantitative cannot be used for financial losses',
      'Qualitative requires no input from business stakeholders',
    ], 0,
    'Most mature programs combine qualitative triage to prioritize quickly with quantitative analysis (e.g., FAIR model) for major security investments.'),

  mk(27, 'FAIR Risk Model', 'Hard',
    'In the FAIR (Factor Analysis of Information Risk) quantitative framework, Risk is decomposed into which two top-level factors?',
    [
      'Loss Event Frequency (LEF) and Loss Magnitude (LM)',
      'Confidentiality and Availability',
      'Firewall Rules and Antivirus Signatures',
      'Hardware Cost and Software Cost',
    ], 0,
    'FAIR models Loss Event Frequency (Threat Event Frequency × Vulnerability) and Loss Magnitude (Primary + Secondary losses) using probability distributions (Monte Carlo simulation) instead of brittle single-point guesses.'),

  mk(28, 'PCI-DSS Scope Reduction', 'Hard',
    'How does using hosted payment tokenization (e.g., Stripe Elements / hosted checkout) dramatically reduce a merchant\'s PCI-DSS compliance burden and breach risk?',
    [
      'Cardholder PAN data goes directly from the customer\'s browser to the PCI Level 1 processor, returning only a non-sensitive token—keeping the merchant\'s servers out of the Cardholder Data Environment (CDE)',
      'It exempts the merchant from using HTTPS',
      'It stores credit card numbers in plaintext cookies',
      'It replaces TLS with Base64',
    ], 0,
    'Tokenization and P2PE shrink the Cardholder Data Environment scope so fewer systems require rigorous PCI-DSS auditing and attackers cannot steal raw card numbers.'),

  mk(29, 'GDPR Roles', 'Hard',
    'Under GDPR, what is the legal distinction between a "Data Controller" and a "Data Processor"?',
    [
      'The Data Controller determines the PURPOSES and MEANS of processing personal data (e.g., a retail company), while the Data Processor processes data strictly on the Controller\'s behalf under a Data Processing Agreement (e.g., an email or cloud vendor)',
      'The Data Processor is always the EU government',
      'The Data Controller is the individual customer',
      'Only Data Processors can be fined under GDPR',
    ], 0,
    'Both roles carry statutory GDPR obligations, and Controllers must bind Processors via GDPR Article 28 Data Processing Agreements (DPAs).'),

  mk(30, 'Privacy Engineering — DPIA', 'Hard',
    'Under GDPR Article 35, when is an organization legally required to conduct a Data Protection Impact Assessment (DPIA)?',
    [
      'Prior to launching new processing likely to result in a high risk to individuals\' rights (such as large-scale sensitive/biometric data, systematic profiling, or public-area monitoring)',
      'Only after a data breach has already occurred',
      'Whenever an employee changes their password',
      'Only for paper documents',
    ], 0,
    'A DPIA embeds Privacy by Design before high-risk features ship, documenting necessity, proportionality, risks, and technical mitigations.'),

  mk(31, 'Supply Chain / Vendor Agreements', 'Hard',
    'Which three security-critical clauses should an enterprise insist on inside vendor contracts (MSAs / DPAs) during Third-Party Risk Management (TPRM)?',
    [
      'Right-to-Audit / annual SOC 2 Type II delivery, strict breach notification SLA (e.g., within 24–48 hours), and mandatory data deletion/return upon contract termination',
      'Permission for the vendor to sell customer data freely',
      'Waiver of all encryption requirements',
      'Prohibiting the vendor from patching vulnerabilities',
    ], 0,
    'Contractual security addenda enforce accountability across your fourth-party/third-party supply chain where you lack direct technical control.'),

  mk(32, 'NIST RMF', 'Hard',
    'What are the seven steps of the NIST Risk Management Framework (RMF, SP 800-37) used across U.S. federal systems (FISMA/FedRAMP)?',
    [
      'Prepare → Categorize → Select → Implement → Assess → Authorize → Monitor',
      'Plan → Buy → Plug In → Ignore → Replace → Shred → Audit',
      'Identify → Encrypt → Firewall → Backup → Restore → Report → Close',
      'Recon → Exploit → Persist → Escalate → Pivot → Exfiltrate → Clean',
    ], 0,
    'NIST RMF provides a continuous lifecycle from FIPS 199 Categorization and SP 800-53 Control Selection through ATO (Authority to Operate) and Continuous Monitoring (ConMon).'),

  mk(33, 'Inherent vs Residual Risk', 'Hard',
    'What is the difference between Inherent Risk, Residual Risk, and Risk Appetite?',
    [
      'Inherent Risk is risk BEFORE controls; Residual Risk is risk REMAINING AFTER controls are applied; Risk Appetite is the level of residual risk executive leadership is willing to accept to achieve business goals',
      'Residual Risk is always zero after buying a firewall',
      'Inherent Risk is lower than Residual Risk',
      'Risk Appetite is set solely by junior IT interns',
    ], 0,
    'If Residual Risk exceeds Risk Appetite, leadership must add controls, transfer risk, or avoid the activity; if within appetite, they formally sign off on acceptance.'),

  mk(34, 'Change Management & Security', 'Hard',
    'Why is formal Change Management (CAB review, peer code review, rollback plans, separation between developers and production deployers) a core compliance requirement in SOX, PCI-DSS, and ISO 27001?',
    [
      'It prevents unauthorized, untested, or malicious changes (backdoors/misconfigurations) from reaching production silently and creates an auditable trail linking every change to an approved ticket',
      'It forbids deploying software updates more than once a year',
      'It replaces unit testing with manual paperwork',
      'It disables version control in Git',
    ], 0,
    'Unauthorized production changes are a leading cause of both security breaches and availability outages.'),

  mk(35, 'Anonymization vs Pseudonymization', 'Hard',
    'Under GDPR and privacy law, why is Pseudonymized data (e.g., replacing names with a keyed token `user_8921`) STILL legally regulated as personal data, whereas truly Anonymized data is not?',
    [
      'Pseudonymized data can still be re-identified using the mapping key or additional information, whereas true anonymization irreversibly breaks any link to an identifiable individual',
      'Pseudonymized data is stored in plaintext Excel sheets only',
      'GDPR ignores pseudonymization completely',
      'Anonymized data must still include full Social Security Numbers',
    ], 0,
    'Pseudonymization is a strong security/privacy safeguard encouraged by GDPR, but because re-identification remains possible, GDPR protections still apply.'),

  mk(36, 'HIPAA Business Associate Agreement', 'Hard',
    'A hospital wants to store patient medical records on a cloud backup vendor\'s servers. What specific HIPAA legal agreement MUST be executed before any ePHI touches the vendor\'s platform?',
    [
      'A Business Associate Agreement (BAA)',
      'A Non-Compete Agreement',
      'An Open-Source MIT License',
      'A BGP Peering Agreement',
    ], 0,
    'Under HIPAA, any third-party vendor handling PHI on behalf of a Covered Entity is a Business Associate and must sign a BAA committing to HIPAA Security Rule safeguards and breach reporting.'),

  mk(37, 'CIS Controls', 'Hard',
    'How does the CIS Critical Security Controls (v8) framework help resource-constrained organizations prioritize security work?',
    [
      'By organizing 18 prioritized control groups into Implementation Groups (IG1 essential cyber hygiene → IG2 → IG3) so smaller teams tackle the highest-impact foundational defenses first',
      'By requiring every small business to build its own HSM factory',
      'By focusing exclusively on nation-state offensive operations',
      'By replacing all federal privacy laws',
    ], 0,
    'CIS IG1 ("Essential Cyber Hygiene") gives any organization a concrete, high-ROI baseline starting with asset inventory, patching, MFA, and backups.'),

  mk(38, 'Penetration Testing Types', 'Hard',
    'Compare Black-Box, Gray-Box, and White-Box (Crystal-Box) penetration testing:',
    [
      'Black-Box: zero prior internal knowledge (simulates external attacker); Gray-Box: partial knowledge/standard user creds (most time-efficient); White-Box: full source code/architecture/admin docs (deepest flaw coverage)',
      'White-Box gives the tester zero information',
      'Black-Box gives the tester full source code and root passwords',
      'Gray-Box is only for physical lockpicking',
    ], 0,
    'Gray-Box and White-Box engagements maximize vulnerability discovery per consulting hour, while Black-Box/Red-Team exercises also test SOC detection and response.'),

  mk(39, 'Vulnerability Scan vs Pen Test', 'Hard',
    'What is the key difference between a Vulnerability Assessment (scan) and a Penetration Test?',
    [
      'A vulnerability scan broadly identifies and prioritizes potential weaknesses across many hosts without exploiting them, whereas a penetration test actively chains and exploits flaws to prove real-world business impact',
      'A vulnerability scan requires manual zero-day development',
      'A penetration test never touches target systems',
      'They are identical terms',
    ], 0,
    'Organizations run continuous automated vulnerability scans weekly/daily and schedule targeted human-led penetration tests annually or after major releases.'),

  mk(40, 'Metrics — KRI vs KPI', 'Hard',
    'In executive cybersecurity reporting to a Board of Directors, what is the difference between a KPI (Key Performance Indicator) and a KRI (Key Risk Indicator)?',
    [
      'A KPI measures how well a security process is performing (e.g., % of critical patches applied within 14 days), whereas a KRI acts as an early-warning signal of rising risk exposure (e.g., # of internet-facing unpatched Critical CVEs with active exploits)',
      'KRIs only measure employee salaries',
      'KPIs are only used after a breach',
      'Board members only read raw firewall packet logs',
    ], 0,
    'Pairing KPIs and KRIs tied to business risk appetite lets executives make informed funding and risk-acceptance decisions.'),

  mk(41, 'Degaussing Limitation', 'Hard',
    'A company attempts to sanitize decommissioned NVMe Solid State Drives (SSDs) using a high-powered electromagnetic degausser before resale. Why does this FAIL completely?',
    [
      'Degaussing erases magnetic media (HDD platters and tapes), but SSDs store data in non-magnetic NAND flash memory cells—leaving all data completely intact',
      'Degaussing melts the SSD into liquid silicon',
      'SSDs can only be erased by formatting in Windows Explorer',
      'Degaussing only works on USB flash drives',
    ], 0,
    'Per NIST SP 800-88, SSDs must be sanitized via Cryptographic Erase (destroying the SED media encryption key), NVMe Format/Sanitize Purge, or physical shredding/disintegration.'),

  mk(42, 'Audit Independence', 'Hard',
    'Why must internal or external security auditors remain organizationally independent of the IT Operations team they audit?',
    [
      'To avoid conflicts of interest—if IT Operations audits its own work, findings may be downplayed or concealed rather than objectively reported to leadership/Audit Committee',
      'Because auditors are not allowed to use computers',
      'Because IT Operations cannot read PDF reports',
      'To increase audit fees intentionally',
    ], 0,
    'Independent reporting lines (e.g., CISO/Internal Audit reporting to the Audit Committee/Board) preserve objectivity and governance integrity.'),

  mk(43, 'SEC Cyber Disclosure', 'Hard',
    'Under U.S. SEC cybersecurity disclosure rules for publicly traded companies, what must a company file on Form 8-K once it determines a cybersecurity incident is "material"?',
    [
      'Public disclosure of the material incident\'s nature, scope, timing, and likely material impact generally within 4 business days of determining materiality',
      'The complete source code of the malware within 1 hour',
      'Nothing until the next decade\'s annual report',
      'Every employee\'s home address',
    ], 0,
    'Rapid materiality assessment and tight coordination between CISO, General Counsel, CFO, and Incident Response are now mandatory board-level governance processes.'),

  mk(44, 'Ethical Dilemmas', 'Hard',
    'While performing an authorized Gray-Box web penetration test for a client, a tester accidentally discovers an unrelated open S3 bucket belonging to a DIFFERENT company that is NOT in the signed scope. What is the legally and ethically correct action?',
    [
      'Stop immediately—do NOT access, download, or test the out-of-scope third-party bucket, document the accidental observation, and follow responsible/coordinated disclosure channels without exceeding authorization',
      'Download all files from the third-party bucket to prove it is vulnerable',
      'Post the bucket URL publicly on social media immediately',
      'Charge the third-party company a surprise consulting invoice',
    ], 0,
    'Staying strictly inside written authorization boundaries protects both legal compliance (CFAA) and professional ethics.'),

  mk(45, 'Risk Math — Control Comparison', 'Hard',
    'A company faces an ALE of $100,000/year from data loss. Control A costs $20,000/yr and cuts ALE by 50% (to $50,000). Control B costs $45,000/yr and cuts ALE by 85% (to $15,000). Which control delivers the higher net annual financial benefit?',
    [
      'Control B (+$40,000/yr net benefit vs. Control A\'s +$30,000/yr net benefit)',
      'Control A (+$50,000/yr vs. Control B\'s +$15,000/yr)',
      'Both deliver the exact same net benefit (+$30,000/yr)',
      'Neither control is financially positive',
    ], 0,
    'Control A net value = $100k − $50k − $20k = +$30,000/yr. Control B net value = $100k − $15k − $45k = +$40,000/yr. Control B wins by $10,000/yr.',
    ['Control A: $100,000 − $50,000 − $20,000 = +$30,000/yr', 'Control B: $100,000 − $15,000 − $45,000 = +$40,000/yr', 'Control B yields $10,000/yr more net value']),

  // VERY HARD (15)
  mk(46, 'CISA KEV & EPSS Prioritization', 'Very Hard',
    'Why do modern Vulnerability Management programs combine CVSS Base Scores with CISA\'s KEV (Known Exploited Vulnerabilities) catalog and EPSS (Exploit Prediction Scoring System) rather than patching strictly by CVSS score alone?',
    [
      'CVSS measures theoretical severity, NOT real-world exploitation likelihood; KEV flags CVEs actively exploited in the wild and EPSS predicts 30-day exploitation probability—letting teams patch a CVSS 7.5 actively exploited flaw before a CVSS 9.8 theoretical flaw with no exploit',
      'CVSS scores are randomly generated',
      'EPSS automatically patches Linux servers without rebooting',
      'KEV only lists vulnerabilities older than 10 years',
    ], 0,
    'Risk-based vulnerability management (RBVM) fuses CVSS + KEV + EPSS + Asset Criticality/Internet Exposure to maximize real risk reduction per engineering hour.'),

  mk(47, 'AI Security & Governance (NIST AI RMF)', 'Very Hard',
    'In enterprise GenAI deployments (e.g., an internal RAG chatbot connected to SharePoint), what is "Indirect Prompt Injection" and what governance/technical control mitigates it?',
    [
      'Malicious instructions hidden inside an external document or email retrieved by the LLM hijack the model into exfiltrating sensitive data or invoking unauthorized tools; mitigated by strict privilege separation (enforcing user ACLs on RAG chunks), human-in-the-loop approval for sensitive actions, and output/egress filtering',
      'Typing a SQL query into a login box',
      'Training a model on too few GPUs',
      'Using HTTPS instead of HTTP for API calls',
    ], 0,
    'OWASP LLM Top 10 ranks Prompt Injection #1 because LLMs cannot inherently separate trusted system instructions from untrusted retrieved data.'),

  mk(48, 'Privacy — Differential Privacy', 'Very Hard',
    'How does Differential Privacy enable organizations to publish aggregate analytics over sensitive datasets (like census or health statistics) while mathematically bounding individual re-identification risk?',
    [
      'By injecting carefully calibrated mathematical noise (controlled by privacy budget ε) into query outputs so the presence or absence of any single individual\'s record changes the output distribution negligibly',
      'By simply deleting the `Name` column from a CSV file',
      'By encrypting the published PDF with a shared password',
      'By publishing only odd-numbered rows',
    ], 0,
    'Simple de-identification fails against linkage attacks (combining ZIP + birthdate + gender); Differential Privacy gives a formal mathematical guarantee against inference.'),

  mk(49, 'Cross-Border Data Transfers (GDPR)', 'Very Hard',
    'After the EU Court of Justice invalidated Privacy Shield in the *Schrems II* ruling, what must organizations rely on—alongside Standard Contractual Clauses (SCCs) or the EU-U.S. Data Privacy Framework—when transferring EU personal data to non-adequate countries?',
    [
      'Transfer Impact Assessments (TIAs) and supplementary technical safeguards (such as strong customer-held encryption where the foreign provider cannot access plaintext keys)',
      'Simply translating the privacy policy into French',
      'Storing data in plaintext FTP servers',
      'Asking users to mail paper consent forms',
    ], 0,
    'Cross-border governance requires both valid legal transfer mechanisms and technical safeguards ensuring government surveillance laws do not undermine EU data rights.'),

  mk(50, 'Three Lines Model', 'Very Hard',
    'In enterprise GRC\'s IIA "Three Lines Model", how are responsibilities separated across the 1st, 2nd, and 3rd Lines?',
    [
      '1st Line: Operational/Engineering teams who own and execute controls daily; 2nd Line: Risk/Compliance/Security Governance teams who set policies and monitor risk; 3rd Line: Independent Internal Audit providing objective assurance to the Board',
      '1st Line: Firewalls; 2nd Line: Antivirus; 3rd Line: Backups',
      '1st Line: External Regulators; 2nd Line: Customers; 3rd Line: Vendors',
      'All three lines report directly to the Help Desk Manager',
    ], 0,
    'The Three Lines Model prevents blind spots by separating operational ownership, risk oversight, and independent audit assurance.'),

  mk(51, 'Fourth-Party / Nth-Party Risk', 'Very Hard',
    'Your company vets SaaS Vendor A (who has a clean SOC 2 Type II), yet your customer data is breached because Vendor A\'s sub-processor (Vendor B, a managed file-transfer provider) was hit by a zero-day. What risk category is this and how do mature TPRM programs mitigate it?',
    [
      'Fourth-party (concentration / sub-processor) risk; mitigated by requiring sub-processor inventories & change-notification rights in DPAs, mapping systemic concentration risk, and enforcing data minimization + customer-managed encryption',
      'Physical tailgating risk; mitigated by badge readers',
      'First-party coding risk; mitigated by SAST',
      'Insider threat; mitigated by background checks',
    ], 0,
    'Major supply-chain breaches (e.g., MOVEit) ripple through 4th and 5th parties; visibility into critical sub-processors and minimizing shared data limit cascading exposure.'),

  mk(52, 'Attorney-Client Privilege in IR', 'Very Hard',
    'Why do enterprises typically engage external Digital Forensics and Incident Response (DFIR) firms THROUGH outside legal counsel during a severe data breach?',
    [
      'To help protect sensitive investigative findings and draft work-product under Attorney-Client Privilege / Work-Product Doctrine (noting courts scrutinize "dual-purpose" reports, so teams often separate a privileged legal report from an operational technical remediation report)',
      'Because DFIR engineers are not allowed to speak to CISOs',
      'To hide the breach permanently from required regulatory notifications',
      'Because lawyers run Volatility memory forensics themselves',
    ], 0,
    'Privilege does NOT exempt companies from statutory breach notification, but structuring forensic engagement properly prevents raw speculative internal drafts from becoming litigation weapons.'),

  mk(53, 'Continuous Control Monitoring (CCM)', 'Very Hard',
    'How does Continuous Control Monitoring (CCM) / Compliance-as-Code transform traditional annual point-in-time audits?',
    [
      'Automated API checks continuously verify controls (e.g., 100% MFA coverage, encrypted EBS volumes, zero public S3 buckets, PR review enforcement) daily and generate immutable audit evidence—eliminating "audit drift" between annual reviews',
      'It replaces all human executives with chatbots',
      'It deletes audit logs automatically once a month',
      'It exempts organizations from GDPR and HIPAA',
    ], 0,
    'Point-in-time audits only prove compliance on one day; CCM catches control drift within minutes and drastically cuts audit-prep toil.'),

  mk(54, 'Data Residency vs Data Sovereignty', 'Very Hard',
    'What is the subtle legal distinction between "Data Residency" and "Data Sovereignty"?',
    [
      'Data Residency refers to the physical/geographic location where data is stored (e.g., EU Frankfurt region), whereas Data Sovereignty means the data is subject to the laws, courts, and government access mandates of the nation where it resides (or whose citizens it belongs to)',
      'They are both technical names for RAID disk mirroring',
      'Data Residency only applies to paper archives',
      'Data Sovereignty means encrypting files with AES-128',
    ], 0,
    'Understanding both matters in multi-national cloud deployments because extraterritorial laws (like GDPR or the U.S. CLOUD Act) can create overlapping sovereign obligations.'),

  mk(55, 'Cyber Insurance Underwriting', 'Very Hard',
    'Which technical controls do cyber insurers most commonly mandate as baseline underwriting prerequisites before issuing or renewing a policy—and what happens if an organization misrepresents them on the application?',
    [
      'Phishing-resistant MFA (especially on email, VPN, and privileged admin), EDR on all endpoints, immutable/offline backups, and timely critical patching; material misrepresentation can allow the insurer to void coverage (rescission) right when a breach hits',
      'Disabling all logging to save cloud costs',
      'Using WEP on corporate Wi-Fi',
      'Storing passwords in a shared Excel file',
    ], 0,
    'Accurate attestation backed by continuous verification ensures cyber insurance actually pays out during a catastrophic incident.'),

  mk(56, 'Zero Trust Maturity (CISA ZTMM)', 'Very Hard',
    'What are the FIVE core pillars of CISA\'s Zero Trust Maturity Model (ZTMM v2)?',
    [
      'Identity, Devices, Networks, Applications & Workloads, and Data (supported by cross-cutting Visibility/Analytics, Automation/Orchestration, and Governance)',
      'Firewalls, Switches, Cables, Printers, and Keyboards',
      'Passwords, PINs, Badges, Locks, and Cameras',
      'Sales, Marketing, HR, Finance, and Legal',
    ], 0,
    'CISA\'s ZTMM guides agencies and enterprises incrementally from Traditional → Initial → Advanced → Optimal across all five pillars.'),

  mk(57, 'Safe Harbor & Breach Notification', 'Very Hard',
    'Under many U.S. state breach-notification statutes and HIPAA, what is the "Encryption Safe Harbor" provision?',
    [
      'If stolen data was properly encrypted (e.g., AES-256) AND the encryption keys were NOT compromised, the data is considered unusable/unreadable—often exempting the organization from individual breach-notification requirements',
      'Any company using HTTPS is exempt from all security laws',
      'Paying ransom exempts a company from notifying regulators',
      'Deleting database logs creates legal safe harbor',
    ], 0,
    'Strong encryption with properly separated key management (HSM/KMS) provides both technical confidentiality and concrete legal safe-harbor protection.'),

  mk(58, 'FedRAMP & Government Cloud', 'Very Hard',
    'What is the purpose of FedRAMP (Federal Risk and Authorization Management Program)?',
    [
      'A standardized U.S. government-wide program providing reusable security assessment, authorization (ATO), and continuous monitoring for cloud services used by federal agencies—built on NIST SP 800-53 controls',
      'A private consumer VPN service',
      'An international banking wire-transfer network',
      'An open-source Linux distribution',
    ], 0,
    'FedRAMP\'s "do once, use many times" authorization saves agencies and cloud providers from redundant security assessments at Low, Moderate, and High impact levels.'),

  mk(59, 'Security Exceptions Governance', 'Very Hard',
    'A business unit demands an urgent exception to a security standard to launch a revenue-critical product. What defines a properly governed Security Exception Process?',
    [
      'Documented business justification, mandatory compensating controls, formal sign-off by a senior business risk owner (never IT alone), a strict expiration date (e.g., 90 days), and tracking in the Risk Register until remediated',
      'Verbal approval in a hallway with no expiration date',
      'Silently turning off the firewall permanently',
      'Letting the requesting developer approve their own exception',
    ], 0,
    'Time-bound, compensating-control-backed exceptions ensure business agility without letting temporary shortcuts become permanent forgotten vulnerabilities.'),

  mk(60, 'ISO 27001 Statement of Applicability', 'Very Hard',
    'In an ISO/IEC 27001 certification audit, what is the exact role of the Statement of Applicability (SoA)?',
    [
      'A mandatory governance document listing every Annex A control, stating whether each control is included or excluded (with explicit justification based on the organization\'s risk assessment), and tracking implementation status',
      'A marketing brochure sent to prospective customers',
      'A list of all software licenses purchased by IT',
      'A network topology map of branch routers',
    ], 0,
    'The SoA is the central bridge between an organization\'s risk assessment and its actual implemented controls—and is scrutinized closely by external ISO 27001 auditors.'),
];
