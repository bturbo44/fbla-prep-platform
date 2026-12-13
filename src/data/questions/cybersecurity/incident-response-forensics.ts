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
  id: `cyb-irf-${String(n).padStart(3, '0')}`,
  event: 'cybersecurity',
  topic: 'Incident Response & Digital Forensics',
  subtopic,
  difficulty,
  question,
  choices,
  correctIndex,
  explanation,
  ...(calculationSteps ? { calculationSteps } : {}),
});

export const CYB_IR_FORENSICS: Question[] = [
  // EASY (9)
  mk(1, 'IR Lifecycle', 'Easy',
    'What are the four main phases of the NIST SP 800-61 Incident Response Lifecycle in correct order?',
    [
      'Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Activity',
      'Recovery → Preparation → Containment → Detection',
      'Detection → Encryption → Auditing → Deletion',
      'Scanning → Patching → Backups → Retirement',
    ], 0,
    'NIST SP 800-61 structures incident response into Preparation, Detection & Analysis, Containment/Eradication/Recovery, and Post-Incident Activity (Lessons Learned).'),

  mk(2, 'Chain of Custody', 'Easy',
    'In digital forensics, what is the purpose of maintaining a Chain of Custody log?',
    [
      'To document everyone who collected, handled, transferred, or analyzed evidence—preserving its integrity and legal admissibility in court',
      'To list the IP addresses of all company routers',
      'To track employee vacation requests',
      'To encrypt hard drives before disposal',
    ], 0,
    'A complete Chain of Custody proves that digital evidence was not altered, substituted, or tampered with between seizure and courtroom presentation.'),

  mk(3, 'SIEM', 'Easy',
    'What is the primary role of a SIEM (Security Information and Event Management) platform in a SOC?',
    [
      'Aggregating, normalizing, and correlating logs from endpoints, firewalls, cloud, and IAM to detect security incidents and support investigations',
      'Replacing antivirus software on employee laptops',
      'Manufacturing hardware firewalls',
      'Providing free public Wi-Fi to office visitors',
    ], 0,
    'A SIEM centralizes security telemetry and applies correlation rules/analytics so analysts spot multi-stage attacks across disparate systems.'),

  mk(4, 'Evidence Integrity', 'Easy',
    'Immediately after creating a bit-for-bit forensic disk image of a suspect laptop, what should the investigator compute to prove the image has not been altered?',
    [
      'A cryptographic hash (such as SHA-256) of both the original drive and the forensic image',
      'A compressed ZIP archive password',
      'A screenshot of the desktop icons',
      'The laptop\'s battery percentage',
    ], 0,
    'Matching SHA-256 hashes before and after imaging mathematically verify bit-for-bit integrity of the forensic copy.'),

  mk(5, 'Containment', 'Easy',
    'An analyst confirms an office workstation is actively beaconing to a ransomware C2 server. What is the BEST immediate containment action?',
    [
      'Isolate the host from the network (via EDR network containment or unplugging Ethernet/disabling Wi-Fi) while keeping it powered ON if volatile memory acquisition is needed',
      'Immediately pull the power cord and format the SSD',
      'Email the attacker asking them to stop',
      'Wait until the end of the fiscal quarter to investigate',
    ], 0,
    'Network isolation stops lateral movement and exfiltration immediately while preserving volatile RAM (encryption keys, injected payloads) for forensics.'),

  mk(6, 'BCP & DRP', 'Easy',
    'What does RTO (Recovery Time Objective) measure in disaster recovery planning?',
    [
      'The maximum tolerable amount of downtime before a critical system must be restored to service',
      'The maximum amount of data loss measured backward in time',
      'The total cost of buying a backup generator',
      'The average lifespan of a server hard drive',
    ], 0,
    'RTO = max tolerable downtime (how fast you must recover); RPO = max tolerable data loss (how frequent backups/replication must be).'),

  mk(7, 'Forensic Write Blockers', 'Easy',
    'Why do forensic investigators attach a hardware write blocker before imaging a suspect hard drive?',
    [
      'To guarantee zero bytes are accidentally written to or modified on the original evidence drive during acquisition',
      'To double the drive\'s rotational RPM speed',
      'To automatically decrypt BitLocker volumes',
      'To erase malware from the original drive',
    ], 0,
    'Operating systems routinely update access timestamps and mount metadata if a drive is attached directly; a write blocker enforces strict read-only preservation.'),

  mk(8, 'Lessons Learned', 'Easy',
    'When should an organization hold a Post-Incident "Lessons Learned" (post-mortem) meeting?',
    [
      'Shortly after the incident is resolved, while details are fresh, to document root causes and update playbooks, detections, and controls',
      'Only if a lawsuit is filed two years later',
      'Before the incident has even been contained',
      'Never, to avoid embarrassing IT staff',
    ], 0,
    'Blameless post-incident reviews turn every security event into concrete improvements in monitoring, architecture, and response playbooks.'),

  mk(9, 'Backup Strategy', 'Easy',
    'What does the "3-2-1" backup rule recommend?',
    [
      '3 total copies of data, on 2 different storage media types, with at least 1 copy stored offsite/offline (immutable)',
      '3 firewalls, 2 routers, and 1 switch',
      '3 passwords rotated every 2 months by 1 admin',
      '3 antivirus engines running simultaneously on 1 server',
    ], 0,
    'The 3-2-1 rule (modernized to 3-2-1-1-0 with 1 immutable/air-gapped copy and 0 restore errors) protects against hardware failure, site disasters, and ransomware.'),

  // MEDIUM (15)
  mk(10, 'Order of Volatility', 'Medium',
    'According to RFC 3227 (Order of Volatility), in what order should a forensic responder collect evidence from a live compromised server (MOST volatile first)?',
    [
      'CPU registers/cache → RAM (memory dump) → Network state & running processes → Disk storage → Remote logs & archival backups',
      'Archival tapes → Hard drive → RAM → CPU registers',
      'Printed manuals → Backups → Disk → RAM',
      'BIOS settings → Disk → Network cables → RAM',
    ], 0,
    'Highly volatile artifacts (RAM, active sockets, unencrypted malware/keys) vanish on reboot or within seconds, so they must be acquired before persistent disk images.'),

  mk(11, 'EDR vs Antivirus', 'Medium',
    'How does an Endpoint Detection and Response (EDR) agent surpass legacy signature-based antivirus?',
    [
      'EDR continuously records process trees, command lines, registry/file/network telemetry, detects behavioral TTPs, and enables remote host isolation and live response',
      'EDR only scans files once a week on Sundays',
      'EDR replaces the need for OS patches',
      'EDR operates exclusively on perimeter routers',
    ], 0,
    'EDR provides flight-recorder visibility and behavioral detection essential for catching fileless attacks, LOLBins, and lateral movement.'),

  mk(12, 'SOAR', 'Medium',
    'What is the purpose of a SOAR (Security Orchestration, Automation, and Response) platform paired with a SIEM?',
    [
      'Automating repetitive triage and response playbooks—such as enriching IPs/hashes via threat intel, disabling compromised accounts, or blocking C2 IPs—to cut Mean Time to Respond (MTTR)',
      'Replacing human security analysts entirely with hardware firewalls',
      'Encrypting corporate databases at rest',
      'Scanning source code for syntax typos',
    ], 0,
    'SOAR orchestrates API actions across SIEM, EDR, IdP, and firewalls so analysts focus on complex investigations instead of manual copy-paste enrichment.'),

  mk(13, 'DR Site Types', 'Medium',
    'Compare a Hot Site, Warm Site, and Cold Site in disaster recovery planning:',
    [
      'Hot Site: fully configured with live/near-real-time data (lowest RTO, highest cost); Warm Site: hardware/network ready, needs recent data restore; Cold Site: empty facility/power only (highest RTO, lowest cost)',
      'Cold Site has the lowest RTO and highest cost',
      'Warm Site has no electricity or cooling',
      'Hot Site cannot run production workloads',
    ], 0,
    'Organizations match DR site tier to each system\'s Business Impact Analysis (BIA) RTO/RPO requirements and budget.'),

  mk(14, 'Time Synchronization', 'Medium',
    'Why is accurate NTP time synchronization (stored in UTC) across every server, firewall, and endpoint critical for incident response?',
    [
      'Without synchronized UTC timestamps, correlating multi-host attack timelines across SIEM logs becomes unreliable or impossible and can undermine forensic credibility in court',
      'NTP encrypts syslog messages with AES-256',
      'Servers refuse to boot if clocks differ by 1 second',
      'UTC reduces log file size by 50%',
    ], 0,
    'Reconstructing the exact sequence of initial access → lateral movement → exfiltration depends on consistent, tamper-resistant UTC timestamps.'),

  mk(15, 'Tabletop Exercises', 'Medium',
    'What is a Tabletop Exercise (TTX) in incident response readiness?',
    [
      'A discussion-based walkthrough where technical, legal, PR, and executive teams talk through a realistic simulated incident scenario (e.g., ransomware) to uncover plan gaps without disrupting live systems',
      'Pulling power plugs in the production data center without warning',
      'Running an automated vulnerability scanner overnight',
      'Installing new physical desks in the SOC',
    ], 0,
    'Tabletop exercises validate communication trees, decision authority, legal/notification timelines, and playbooks safely before a real crisis hits.'),

  mk(16, 'Indicators (IOC vs IOA)', 'Medium',
    'What is the difference between an Indicator of Compromise (IOC) and an Indicator of Attack (IOA)?',
    [
      'An IOC is forensic evidence of a past/existing breach (malicious file hash, C2 IP), whereas an IOA identifies active attacker behavior/intent in real time (e.g., `winword.exe` spawning encoded PowerShell)',
      'An IOC only applies to cloud servers, whereas an IOA only applies to laptops',
      'An IOA is always an MD5 hash',
      'They are both types of firewall rules',
    ], 0,
    'IOAs focus on behavioral TTPs that stay effective even when attackers change file hashes and IPs.'),

  mk(17, 'RPO Calculation', 'Medium',
    'A company takes full database backups every night at midnight and incremental transaction-log backups every 2 hours. Assuming backups succeed, what is the worst-case RPO (maximum potential data loss) if the database crashes at 5:55 PM?',
    [
      'Just under 2 hours (the window since the 4:00 PM incremental backup)',
      '24 hours',
      '5 minutes',
      '0 seconds',
    ], 0,
    'The last completed backup was at 4:00 PM; crashing at 5:55 PM loses 1 hour 55 minutes of data—so the worst-case RPO equals the 2-hour backup interval.',
    ['Incremental backup interval = 2 hours (2 PM, 4 PM, 6 PM)', 'Crash at 5:55 PM → last backup at 4:00 PM', 'Worst-case RPO = 2 hours']),

  mk(18, 'Threat Hunting', 'Medium',
    'How does proactive Threat Hunting differ from traditional SOC alert triage?',
    [
      'Threat hunters assume breach and proactively formulate hypotheses to search raw telemetry for stealthy adversaries that evaded existing automated SIEM/EDR alerts',
      'Threat hunters wait passively for high-severity antivirus popups',
      'Threat hunters only patch web browsers',
      'Threat hunters disable SIEM correlation rules',
    ], 0,
    'Hypothesis-driven hunting uncovers dwelling APTs and produces new automated detection rules to close visibility gaps.'),

  mk(19, 'Log Integrity', 'Medium',
    'Why should critical servers immediately forward security logs off-host to a centralized, append-only / WORM (Write-Once-Read-Many) log server?',
    [
      'If an attacker gains root/SYSTEM on a server, they commonly clear local logs (`wevtutil cl`, `rm -rf /var/log`) to cover their tracks—off-host immutable logs preserve the truth',
      'Local hard drives cannot store text files',
      'Off-host logging automatically blocks SQL injection',
      'WORM storage compresses logs by 99%',
    ], 0,
    'Centralized write-once log shipping ensures attackers cannot erase forensic evidence after compromising an endpoint.'),

  mk(20, 'Windows Event Logs', 'Medium',
    'During a Windows Active Directory intrusion investigation, which Windows Security Event ID records a SUCCESSFUL logon and includes the Logon Type (e.g., Type 3 Network, Type 10 RDP)?',
    [
      'Event ID 4624 (with 4625 recording failed logons)',
      'Event ID 404',
      'Event ID 80',
      'Event ID 200',
    ], 0,
    'Key Windows forensic Event IDs: 4624 (successful logon), 4625 (failed logon), 4688 (process creation), 4720 (user created), 7045 (new service installed), 1102 (audit log cleared).'),

  mk(21, 'Eradication vs Recovery', 'Medium',
    'Why must Incident Responders complete Eradication (removing persistence, closing the initial vulnerability, rotating compromised credentials) BEFORE full Recovery?',
    [
      'Restoring systems while attacker backdoors or the unpatched entry vulnerability remain intact results in immediate re-compromise',
      'Backups cannot be restored until all users log out',
      'NIST forbids restoring servers on weekdays',
      'Eradication automatically upgrades the OS version',
    ], 0,
    'Rebuilding from known-good images, patching root-cause flaws, and revoking stolen keys/sessions ensures the adversary cannot simply walk back in.'),

  mk(22, 'Backup Types', 'Medium',
    'Comparing Differential vs. Incremental backups taken after a Sunday Full backup, which requires FEWER backup sets to restore on Thursday?',
    [
      'Differential (requires ONLY Sunday Full + Wednesday Differential), whereas Incremental requires Sunday Full + Monday + Tuesday + Wednesday Incrementals',
      'Incremental (requires only Wednesday Incremental)',
      'Both require every single day\'s backup set',
      'Neither requires the Sunday Full backup',
    ], 0,
    'Differential backs up everything changed since the last FULL backup (faster restore, more storage); Incremental backs up only changes since the last backup of any type (faster backup, slower restore chain).'),

  mk(23, 'Legal Hold', 'Medium',
    'What is a "Legal Hold" (Litigation Hold) during a major cybersecurity incident?',
    [
      'A formal directive suspending routine data-retention deletion/purging of emails, logs, and devices relevant to potential litigation or regulatory investigation',
      'Locking the server room door with a padlock',
      'Pausing firewall rules for 24 hours',
      'Delaying employee paychecks during an outage',
    ], 0,
    'Destroying relevant records once litigation is reasonably anticipated can trigger severe legal spoliation sanctions.'),

  mk(24, 'Memory Forensics', 'Medium',
    'Which widely used open-source framework allows forensic analysts to extract running processes, injected DLLs, network sockets, and command history from a RAM dump?',
    [
      'Volatility (Volatility 3)',
      'Wireshark',
      'Terraform',
      'Nmap',
    ], 0,
    'Volatility analyzes raw memory images from Windows, Linux, and macOS to uncover fileless malware, rootkits, and unencrypted artifacts in RAM.'),

  // HARD (21)
  mk(25, 'Windows Forensics Artifacts', 'Hard',
    'An attacker ran a malicious portable `.exe` from `C:\\Temp\\stage.exe` and then deleted it. Which Windows artifact in `C:\\Windows\\Prefetch\\` still proves the executable ran, how many times it ran, and its last execution timestamps?',
    [
      'Windows Prefetch (`.pf`) files',
      'The `hosts` file',
      'Browser bookmarks',
      'Desktop wallpaper cache',
    ], 0,
    'Windows Prefetch records executable name, run count, up to 8 last-run timestamps, and files/directories referenced during startup—even after the binary is deleted.'),

  mk(26, 'Anti-Forensics (Timestomping)', 'Hard',
    'An attacker uses "timestomping" to change a malware file\'s NTFS `$STANDARD_INFORMATION` creation timestamp to match `notepad.exe` from 2022. How does a forensic analyst catch this?',
    [
      'By comparing `$STANDARD_INFORMATION` timestamps against the NTFS `$FILE_NAME` attribute (and `$UsnJrnl` / `$LogFile`), which user-mode APIs cannot easily forge',
      'By checking the file\'s icon color',
      'By running `ping localhost`',
      'Timestomping is mathematically undetectable on NTFS',
    ], 0,
    'In NTFS Master File Table (MFT) records, `$FILE_NAME` timestamps are updated only by the kernel; mismatches where `$SI` predates `$FN` are a smoking gun for timestomping.'),

  mk(27, 'SIEM Correlation & Detection', 'Hard',
    'Which SIEM correlation sequence is the HIGHEST-fidelity indicator of a compromised endpoint transitioning from phishing to domain reconnaissance?',
    [
      '`OUTLOOK.EXE` → `WINWORD.EXE` → `powershell.exe -enc ...` → `whoami /all` & `nltest /dclist` within 60 seconds',
      'A user opening `chrome.exe` followed by `spotify.exe`',
      'Windows Update downloading a signed Microsoft patch at 3:00 AM',
      'A single failed password attempt followed by a successful login 10 seconds later',
    ], 0,
    'Office apps spawning encoded PowerShell followed immediately by AD discovery commands is a classic high-fidelity attack chain (MITRE T1566 → T1059.001 → T1087).'),

  mk(28, 'Dwell Time & MTTR', 'Hard',
    'Define MTTD (Mean Time to Detect) and MTTR (Mean Time to Respond/Contain), and explain why lowering both directly limits breach financial impact.',
    [
      'MTTD is average time from compromise to detection; MTTR is average time from detection to containment/remediation—shorter dwell time stops attackers before lateral movement, ransomware deployment, and mass data exfiltration',
      'MTTD measures hard drive failure rates; MTTR measures CPU speed',
      'Higher MTTD is better because it gives attackers time to leave',
      'MTTR only applies to physical hardware repairs',
    ], 0,
    'Industry breach reports consistently show that containing an intrusion within hours vs. weeks dramatically reduces affected records, downtime, and regulatory penalties.'),

  mk(29, 'Windows Forensics — Amcache & Shimcache', 'Hard',
    'What forensic value do Windows Shimcache (`AppCompatCache`) and `Amcache.hve` provide during an intrusion investigation?',
    [
      'They record paths, modification timestamps, and (in Amcache) SHA-1 hashes of executables that existed or ran on the host—helping analysts spot deleted attacker tools',
      'They store plaintext Wi-Fi passwords for nearby routers',
      'They archive full packet captures of all HTTPS traffic',
      'They replace the need for Windows Event Logs',
    ], 0,
    'Combining Prefetch, Shimcache, Amcache, SRUM, and Event ID 4688/Sysmon Event ID 1 gives analysts rock-solid proof of program execution.'),

  mk(30, 'Linux Forensics', 'Hard',
    'On a compromised Linux server, an analyst wants to check for unauthorized persistence mechanisms. Which locations are the TOP forensic priorities to inspect?',
    [
      '`/etc/crontab` & `/var/spool/cron`, systemd units (`/etc/systemd/system/`), `~/.ssh/authorized_keys`, `/etc/ld.so.preload`, and `/etc/rc.local`',
      '`/usr/share/man` and `/usr/share/doc`',
      '`/dev/null` and `/dev/zero`',
      'Only the user\'s desktop wallpaper folder',
    ], 0,
    'Linux attackers commonly persist via cron jobs, malicious systemd services, injected SSH `authorized_keys`, shell rc files, and `ld.so.preload` shared-library hijacking.'),

  mk(31, 'Sysmon Telemetry', 'Hard',
    'Why do most enterprise SOCs deploy Microsoft Sysmon alongside native Windows Event Logs?',
    [
      'Sysmon provides rich forensic telemetry missing from default logs—including full process hashes & parent-child command lines (ID 1), network connections mapped to processes (ID 3), DNS queries (ID 22), and LSASS memory access (ID 10)',
      'Sysmon replaces Active Directory Group Policy',
      'Sysmon encrypts all SMB file shares automatically',
      'Sysmon blocks all USB devices by default',
    ], 0,
    'Sysmon turns Windows endpoints into high-resolution forensic sensors essential for SIEM detection rules (e.g., Sigma rules) and threat hunting.'),

  mk(32, 'Sigma & YARA Rules', 'Hard',
    'What is the difference between YARA rules and Sigma rules in threat detection and forensics?',
    [
      'YARA matches binary/text patterns inside files and memory (malware identification), whereas Sigma is a generic, vendor-agnostic YAML format for SIEM log detection rules',
      'YARA is a firewall language, whereas Sigma is an encryption cipher',
      'Sigma scans hard drives for deleted JPEGs, whereas YARA manages DNS',
      'Both are SQL database engines',
    ], 0,
    'Analysts write YARA rules to hunt malware samples in files/RAM and Sigma rules to share portable SIEM detections convertible to Splunk, Elastic, Sentinel, or QRadar.'),

  mk(33, 'Cloud Incident Response', 'Hard',
    'An AWS IAM access key is leaked on GitHub and abused within 4 minutes. What is the correct immediate cloud IR containment sequence?',
    [
      'Deactivate/revoke the leaked key, attach an explicit Deny policy (or revoke active STS sessions via `aws:TokenIssueTime`), audit CloudTrail for newly created backdoor IAM users/roles/EC2s across ALL regions, and rotate affected secrets',
      'Delete the CloudTrail logs so attackers cannot read them',
      'Simply delete the GitHub commit and keep using the same key',
      'Shut down the company\'s office Wi-Fi',
    ], 0,
    'Attackers immediately create secondary IAM users/keys and launch crypto-miners in unused regions; checking ALL regions in CloudTrail and revoking active STS sessions is critical.'),

  mk(34, 'Evidence Acquisition — Dead vs Live', 'Hard',
    'When is LIVE acquisition strictly preferable to shutting down a compromised machine for DEAD (powered-off) disk imaging?',
    [
      'When full-disk encryption (BitLocker/LUKS) is active or when fileless/in-memory malware, active C2 sockets, or decrypted volumes would be permanently lost upon shutdown',
      'Whenever the investigator forgot to bring a USB cable',
      'Only on printers without hard drives',
      'Never—responders should always pull the power cord immediately',
    ], 0,
    'Powering off an encrypted system locks the volume and destroys RAM; live acquisition captures volatile RAM and decrypted logical volumes first.'),

  mk(35, 'Ransomware IR Decision', 'Hard',
    'During an active ransomware outbreak spreading via SMB/PsExec across an Active Directory network, why is disabling compromised admin accounts and blocking lateral SMB/RDP/WinRM internally prioritized before reimaging individual PCs?',
    [
      'Reimaging endpoints while the adversary still controls Domain Admin credentials or lateral movement channels lets them immediately re-encrypt newly rebuilt machines',
      'Windows cannot be reinstalled while Ethernet is plugged in',
      'Disabling admin accounts automatically decrypts all ransomed files',
      'Ransomware only spreads on weekends',
    ], 0,
    'Cutting off adversary command, credentials, and lateral pathways stops the bleeding first so recovery isn\'t undone.'),

  mk(36, 'MTBF / Availability Math', 'Hard',
    'A security appliance has a Mean Time Between Failures (MTBF) of 4,950 hours and a Mean Time To Repair (MTTR) of 50 hours. What is its steady-state Availability percentage?',
    [
      '99.0%',
      '95.0%',
      '99.9%',
      '90.0%',
    ], 0,
    'Availability = MTBF / (MTBF + MTTR) = 4,950 / (4,950 + 50) = 4,950 / 5,000 = 0.99 = 99.0%.',
    ['Availability = MTBF / (MTBF + MTTR)', '= 4,950 / (4,950 + 50)', '= 4,950 / 5,000 = 99.0%']),

  mk(37, 'File Carving', 'Hard',
    'A suspect deleted an incriminating PDF and emptied the Recycle Bin, removing its filesystem directory entry, though the disk sectors have not been overwritten yet. Which forensic technique recovers the PDF from unallocated space?',
    [
      'File carving — scanning raw unallocated disk sectors for known file headers (`%PDF-`) and footers (`%%EOF`)',
      'DNS zone transfer',
      'Port scanning',
      'Password spraying',
    ], 0,
    'Deleting a file usually only marks its clusters as unallocated; file carving tools (Foremost, Scalpel, Autopsy) reconstruct files from magic byte signatures.'),

  mk(38, 'Out-of-Band Communications', 'Hard',
    'Why must an Incident Response Plan include an Out-of-Band (OOB) communication channel (e.g., Signal/dedicated emergency bridge) completely separate from corporate email and Slack?',
    [
      'If the adversary has compromised corporate email, Slack, or Active Directory, discussing containment plans on those channels alerts the attacker in real time so they can destroy evidence or trigger ransomware early',
      'Corporate email cannot send messages longer than 100 words',
      'Slack disables encryption during security incidents',
      'Out-of-band channels are legally required to be public',
    ], 0,
    'Adversaries actively monitor compromised Microsoft 365/Slack channels for words like "breach", "forensics", or "containment"—OOB comms preserve operational security.'),

  mk(39, 'Triage & Scoping', 'Hard',
    'What is "scoping" during the Detection & Analysis phase of an incident, and why is premature containment of a single host sometimes risky during an APT investigation?',
    [
      'Scoping identifies EVERY compromised host, account, and persistence mechanism; tipping off a stealthy APT by isolating one box before mapping their full foothold can cause them to burn access and switch to hidden backup implants',
      'Scoping means estimating the hardware price of new monitors',
      'Premature containment is always impossible with EDR',
      'Scoping only applies after recovery is finished',
    ], 0,
    'For fast-moving ransomware, immediate isolation is mandatory; for stealthy espionage APTs, coordinated simultaneous eviction after thorough scoping prevents whack-a-mole.'),

  mk(40, 'Email Forensics', 'Hard',
    'When analyzing a suspected phishing email\'s raw `.eml` headers, in what order should an analyst read the `Received:` headers to trace the true originating mail server?',
    [
      'Bottom-to-top (each hop prepends its own `Received:` line at the top; the bottom-most trustworthy external hop is closest to the real sender, while headers below it can be forged)',
      'Top-to-bottom only',
      'Alphabetically by domain name',
      'Only read the `From:` display name because it cannot be spoofed',
    ], 0,
    'The `From:` header is trivially spoofed; tracing `Received:` headers bottom-up along with `Authentication-Results` (SPF/DKIM/DMARC) reveals the real sending infrastructure.'),

  mk(41, 'Memory Acquisition Pitfall', 'Hard',
    'Why should a responder NEVER save a live RAM dump or forensic triage output onto the compromised system\'s own local hard drive?',
    [
      'Writing gigabytes to the suspect drive overwrites unallocated disk space, potentially destroying deleted forensic evidence and modifying filesystem metadata',
      'Local hard drives cannot store `.raw` files',
      'Windows blocks copying RAM to `C:\\`',
      'RAM dumps automatically execute malware if saved locally',
    ], 0,
    'Always stream live acquisition output to a forensically sanitized external drive or securely over the network to an isolated collection server.'),

  mk(42, 'STIX & TAXII', 'Hard',
    'What are STIX and TAXII in Cyber Threat Intelligence (CTI) sharing?',
    [
      'STIX is the structured JSON data format for representing threat intelligence (IOCs, TTPs, threat actors); TAXII is the HTTPS-based transport protocol used to exchange STIX feeds automatically',
      'STIX is a firewall appliance; TAXII is a VPN protocol',
      'STIX is a password cracker; TAXII is a disk imager',
      'STIX is an antivirus vendor; TAXII is a compliance law',
    ], 0,
    'ISACs and SIEM/TIP platforms use STIX/TAXII to ingest machine-readable threat intelligence in near real time.'),

  mk(43, 'BCP — BIA', 'Hard',
    'What is the primary output of a Business Impact Analysis (BIA) performed before writing a Disaster Recovery Plan?',
    [
      'Identifying mission-critical business functions, their dependencies, financial/operational outage impacts, and target MTD, RTO, and RPO values',
      'A list of open TCP ports on the guest Wi-Fi',
      'The source code of the company\'s mobile app',
      'A list of employee passwords',
    ], 0,
    'The BIA ensures DR investments prioritize systems whose failure threatens organizational survival (where RTO + WRT ≤ MTD).'),

  mk(44, 'MTD vs RTO vs WRT', 'Hard',
    'In Business Continuity Planning, how do RTO (Recovery Time Objective), WRT (Work Recovery Time), and MTD (Maximum Tolerable Downtime) relate mathematically?',
    [
      'RTO + WRT ≤ MTD (system technical recovery plus business data/workflow verification must finish before Maximum Tolerable Downtime)',
      'MTD = RTO − WRT',
      'RTO must always exceed MTD',
      'WRT is unrelated to business continuity',
    ], 0,
    'After IT restores the server (RTO), business teams still need time to verify data integrity and resume operations (WRT); their sum cannot exceed MTD.'),

  mk(45, 'Forensic Timeline (Super Timeline)', 'Hard',
    'What is a "Super Timeline" (generated with tools like Plaso / `log2timeline`) in digital forensics?',
    [
      'A unified chronological CSV/database merging timestamps from filesystem MFT/MACB, event logs, registry hives, browser history, Prefetch, and cloud logs to expose attacker activity patterns across artifacts',
      'A Gantt chart of the IT department\'s annual budget',
      'A list of every CVE published since 1999',
      'A network diagram of office switches',
    ], 0,
    'Correlating dozens of independent timestamp sources into one timeline quickly reveals anomalies and defeats single-artifact anti-forensics.'),

  // VERY HARD (15)
  mk(46, 'Memory Forensics — Hollowing Detection', 'Very Hard',
    'In Volatility 3, an analyst runs `windows.malfind` against a memory image and finds a memory region inside `explorer.exe` marked `PAGE_EXECUTE_READWRITE` (RWX) that is NOT backed by any file on disk and starts with the `MZ` PE header. What does this strongly indicate?',
    [
      'Reflective DLL injection or unbacked shellcode/PE injection in memory (fileless malware hiding inside `explorer.exe`)',
      'Normal Windows font rendering cache',
      'A corrupted SSD partition table',
      'Standard Chrome tab garbage collection',
    ], 0,
    'Legitimate executables map code sections as `RX` backed by signed disk images; unbacked `RWX` private memory containing `MZ` headers or shellcode is a hallmark of in-memory injection.'),

  mk(47, 'Windows Event Log Tampering', 'Very Hard',
    'An adversary compromises a server and uses a tool to suspend the Windows Event Log service threads (`svchost.exe` hosting `EventLog`) WITHOUT clearing existing logs, so Event ID 1102 ("Audit log cleared") never fires. How can defenders detect this stealthy "Phant0m"-style log blinding?',
    [
      'Alerting on sudden telemetry silence / heartbeat drops in the SIEM for that host, plus monitoring EDR for `OpenProcess`/`SuspendThread` targeting the EventLog `svchost` process',
      'Waiting for Event ID 1102 to appear',
      'Checking the laptop\'s screen brightness',
      'Disabling Windows Event Logging proactively',
    ], 0,
    'Sophisticated attackers blind logging rather than clearing it; dead-man\'s-switch SIEM silence alerts and EDR process-tampering detections catch log-service blinding.'),

  mk(48, 'Network Forensics — Beaconing', 'Very Hard',
    'An adversary configures their Cobalt Strike C2 implant with a 60-second sleep interval and 20% jitter so connections occur every 48–72 seconds over HTTPS. How do threat hunters still detect this beacon in proxy/NetFlow logs?',
    [
      'Statistical periodicity / inter-arrival time analysis (e.g., RITA / Fourier / coefficient-of-variation clustering) combined with small consistent payload sizes, high connection count to a rare/newly registered domain, and anomalous JA3/JA4 fingerprints',
      'Searching for the literal word "CobaltStrike" in encrypted TLS payloads',
      'Blocking all outbound TCP port 443 traffic globally',
      'Checking only ICMP ping logs',
    ], 0,
    'Even with jitter and TLS encryption, automated beacons exhibit tight statistical timing distributions and consistent small byte transfers distinct from human browsing.'),

  mk(49, 'SSD TRIM & Forensics', 'Very Hard',
    'Why is recovering deleted files via unallocated file carving dramatically harder on modern NVMe SSDs than on traditional spinning HDDs?',
    [
      'The OS sends TRIM/UNMAP commands to the SSD controller upon deletion, allowing background garbage collection to proactively zero/erase flash blocks—even when the OS is idle',
      'SSDs do not use filesystems like NTFS or ext4',
      'SSDs automatically encrypt every file with a new RSA key on deletion',
      'SSDs cannot be imaged with a write blocker',
    ], 0,
    'Because TRIM + wear-leveling rapidly destroys deleted data on powered-on SSDs, fast triage and forensic imaging (plus reliance on off-host logs and VSS/cloud snapshots) are critical.'),

  mk(50, 'NTFS Alternate Data Streams', 'Very Hard',
    'An analyst sees a legitimate-looking 1 KB text file `notes.txt` on an NTFS volume, yet `dir /R` reveals `notes.txt:payload.exe:$DATA` (240 KB) and `Zone.Identifier`. What NTFS feature is being abused?',
    [
      'NTFS Alternate Data Streams (ADS) — hiding executable payloads inside secondary data streams attached to an innocent file, while `Zone.Identifier` is the Mark-of-the-Web (MotW) stream recording internet download origin',
      'NTFS BitLocker recovery metadata',
      'Windows Recycle Bin compression',
      'SMB file sharing permissions',
    ], 0,
    'ADS can both hide malicious payloads AND provide crucial forensic provenance (`Zone.Identifier` shows the exact `HostUrl`/`ReferrerUrl` a phishing attachment was downloaded from!).'),

  mk(51, 'Cloud Forensics — EBS Snapshots', 'Very Hard',
    'What is the cleanest, forensically sound way to preserve and analyze a compromised AWS EC2 Linux instance without alerting the attacker or tainting the production VPC?',
    [
      'Quarantine via a restrictive Security Group (preserving RAM for live memory capture if needed), snapshot the attached EBS volumes, share/copy snapshots to a dedicated isolated Forensics AWS account, and attach read-only copies to a forensic workstation',
      'Terminate the EC2 instance immediately with `DeleteOnTermination=true`',
      'SSH directly into the production instance and install 10 analysis tools on its root volume',
      'Make the EBS snapshot public so external consultants can download it',
    ], 0,
    'Snapshotting to an isolated Forensics account preserves bit-for-bit evidence, maintains clean IAM separation, and avoids polluting the compromised host.'),

  mk(52, 'Kubernetes Forensics', 'Very Hard',
    'Why does traditional post-incident disk forensics often fail in Kubernetes unless runtime telemetry and snapshot automation are prepared beforehand?',
    [
      'Pods are ephemeral: once a compromised pod crashes, scales down, or is deleted during containment, its writable overlay filesystem and container memory vanish permanently',
      'Kubernetes pods cannot run Linux binaries',
      'Kubernetes disables all network logging by default',
      'Containers never store files in memory',
    ], 0,
    'Cloud-native IR requires streaming audit logs + eBPF runtime telemetry (Falco/Tetragon) off-cluster, plus cordoning/pausing or checkpointing compromised pods (`kubectl` network policy isolation + `crictl` checkpoint) instead of deleting them immediately.'),

  mk(53, 'SRUM Forensics', 'Very Hard',
    'During a data-exfiltration investigation where network firewall logs were overwritten, which Windows database (`C:\\Windows\\System32\\sru\\SRUDB.dat`) can still show the EXACT bytes sent and received per application and user account over the past 30–60 days?',
    [
      'Windows System Resource Usage Monitor (SRUM)',
      'Windows Defender quarantine folder',
      'The `boot.ini` file',
      'The browser favicon cache',
    ], 0,
    'SRUM tracks per-application network bytes sent/received, CPU time, and execution context—frequently proving exfiltration (e.g., `rclone.exe` uploading 45 GB) even without firewall logs.'),

  mk(54, 'Ransomware Decryption Analysis', 'Very Hard',
    'Why do experienced IR teams capture a full memory dump of a still-running ransomware process BEFORE terminating it, and save samples of both encrypted files and ransom notes?',
    [
      'In some ransomware strains, symmetric file-encryption keys briefly reside in RAM before being wiped, and analyzing the binary/note can reveal cryptographic implementation flaws or existing free decryptors (No More Ransom)',
      'Because terminating the process deletes the Windows operating system',
      'Because memory dumps automatically reverse RSA-4096 encryption',
      'Because law enforcement requires at least 100 GB of RAM logs',
    ], 0,
    'Preserving live memory and malware binaries maximizes chances of free decryption and provides crucial intelligence for law enforcement and insurance claims.'),

  mk(55, 'Active Directory Forensics — Replication Metadata', 'Very Hard',
    'An attacker silently added a backdoor account to the `Enterprise Admins` group two months ago and cleared the DC Security Event Logs. Which Active Directory object attribute STILL reveals the exact UTC timestamp and originating Domain Controller of that group-membership modification?',
    [
      'Active Directory Replication Metadata (`msDS-ReplValueMetaData` / `repadmin /showobjmeta`)',
      'The user\'s desktop shortcut timestamp',
      'The DHCP lease expiration time',
      'The DNS SOA serial number',
    ], 0,
    'AD replication metadata persists permanently on objects to resolve multi-master conflicts, giving investigators an immutable forensic timestamp even after Event Logs rotate or are cleared.'),

  mk(56, 'Forensic Hash Sets (NSRL)', 'Very Hard',
    'How do forensic investigators use the NIST NSRL (National Software Reference Library) hash set during large-scale disk investigations?',
    [
      'To filter out millions of known-good OS and commercial application files ("known-good reduction") so analysts focus rapidly on unknown, modified, or malicious binaries',
      'To crack user passwords faster',
      'To decrypt BitLocker volumes',
      'To replace YARA malware signatures',
    ], 0,
    'Eliminating known-good hashes dramatically shrinks the forensic haystack during triage.'),

  mk(57, 'BCP — Failover vs Failback', 'Very Hard',
    'Why is "Failback" (returning operations from the DR site back to the repaired primary site) often MORE error-prone than the initial "Failover"?',
    [
      'Data created/modified at the DR site during the outage must be cleanly synchronized back to the primary site without split-brain conflicts, data loss, or re-introducing the original root cause',
      'Failback requires rewriting all application source code',
      'Failback is not supported by cloud providers',
      'DR sites cannot transmit data back over TCP/IP',
    ], 0,
    'Both failover AND failback must be tested regularly in DR drills with verified bi-directional data reconciliation.'),

  mk(58, 'Browser Forensics', 'Very Hard',
    'Even if a user clears Chrome browsing history, which SQLite/system artifacts can still corroborate web activity or downloaded payloads during an enterprise forensic exam?',
    [
      'DNS resolver/proxy/firewall logs, Windows `Zone.Identifier` ADS on downloaded files, Volume Shadow Copies, Chrome cache/IndexedDB/LevelDB remnants, and Prefetch/Jump Lists',
      'Only the monitor\'s refresh rate settings',
      'Nothing—clicking "Clear History" cryptographically wipes the entire enterprise network',
      'The keyboard\'s USB serial number',
    ], 0,
    'Clearing browser history only deletes local browser UI records; network logs, MotW streams, VSS snapshots, and OS artifacts retain rich corroborating evidence.'),

  mk(59, 'Detection Engineering — False Negative vs False Positive', 'Very Hard',
    'In SOC detection engineering, why is tuning out noisy False Positives (FPs) essential for preventing catastrophic False Negatives (FNs)?',
    [
      'Excessive False Positives cause analyst alert fatigue, leading tired analysts to auto-close or miss a real True Positive intrusion buried in noise (turning an alert into an operational False Negative)',
      'False Positives physically damage SIEM hard drives',
      'Eliminating False Positives automatically eliminates all zero-day vulnerabilities',
      'False Negatives only occur when firewalls are turned off',
    ], 0,
    'High-signal, well-contextualized detections keep alert queues actionable so genuine intrusions are investigated rapidly.'),

  mk(60, 'Purple Teaming', 'Very Hard',
    'How does a "Purple Team" engagement improve an organization\'s incident response posture faster than traditional siloed Red Team vs. Blue Team exercises?',
    [
      'Red (offensive) and Blue (defensive) engineers collaborate openly in real time—replaying specific MITRE ATT&CK techniques, verifying SIEM/EDR visibility immediately, and iteratively tuning detections until every step is reliably caught',
      'Purple Teams prohibit using any offensive tools',
      'Purple Teams only audit physical building badges',
      'Purple Teams replace the need for patching vulnerabilities',
    ], 0,
    'Purple teaming turns adversarial simulation into a tight feedback loop that measurably closes detection and telemetry gaps.'),
];
