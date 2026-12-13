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
  id: `cyb-iam-${String(n).padStart(3, '0')}`,
  event: 'cybersecurity',
  topic: 'Identity, Access & Cloud Security',
  subtopic,
  difficulty,
  question,
  choices,
  correctIndex,
  explanation,
  ...(calculationSteps ? { calculationSteps } : {}),
});

export const CYB_IAM_CLOUD: Question[] = [
  // EASY (9)
  mk(1, 'Authentication Factors', 'Easy',
    'Which combination represents TRUE Multi-Factor Authentication (MFA)?',
    [
      'A password (something you know) + a hardware security key or authenticator app (something you have)',
      'A password + a security question about your mother\'s maiden name',
      'A username + a 12-character password',
      'A PIN + a second backup password',
    ], 0,
    'True MFA requires at least two DIFFERENT factor categories: Knowledge (know), Possession (have), or Inherence (biometric—are). Two knowledge factors are still single-factor.'),

  mk(2, 'Least Privilege', 'Easy',
    'What does the Principle of Least Privilege require when assigning user or service permissions?',
    [
      'Granting each user, process, or service ONLY the minimum permissions strictly needed to perform its job',
      'Giving every employee local administrator rights so IT receives fewer tickets',
      'Allowing all cloud storage buckets to be publicly readable by default',
      'Sharing one root administrator account among the entire engineering team',
    ], 0,
    'Least privilege minimizes damage from accidental errors, insider abuse, or compromised credentials.'),

  mk(3, 'AAA Framework', 'Easy',
    'In the AAA security framework, what is the difference between Authentication and Authorization?',
    [
      'Authentication verifies WHO a user is; Authorization determines WHAT resources and actions that authenticated user is permitted to access',
      'Authentication logs user actions; Authorization encrypts passwords',
      'Authorization happens before Authentication',
      'They are synonyms for password complexity',
    ], 0,
    'AAA stands for Authentication (prove identity), Authorization (enforce access rights), and Accounting (audit/log actions).'),

  mk(4, 'Cloud Shared Responsibility', 'Easy',
    'Under the Cloud Shared Responsibility Model (AWS, Azure, GCP), who is ALWAYS responsible for securing customer data, IAM user permissions, and access policies regardless of IaaS/PaaS/SaaS?',
    [
      'The cloud customer',
      'The cloud provider exclusively',
      'The customer\'s internet service provider',
      'The hardware server manufacturer',
    ], 0,
    'Cloud providers secure "security OF the cloud" (physical data centers, hypervisors); customers ALWAYS own "security IN the cloud" (their data, identities, and access configurations).'),

  mk(5, 'RBAC', 'Easy',
    'How does Role-Based Access Control (RBAC) simplify permission management in a 5,000-employee enterprise?',
    [
      'Permissions are assigned to job roles (e.g., "Payroll Analyst") rather than individually to each person, so onboarding and role changes stay consistent',
      'Every employee chooses their own access level on first login',
      'Permissions are granted based solely on the user\'s physical office floor',
      'RBAC eliminates the need for authentication',
    ], 0,
    'RBAC maps users → roles → permissions, reducing privilege creep and administrative errors.'),

  mk(6, 'Separation of Duties', 'Easy',
    'Why does a finance system require one employee to create a vendor invoice and a DIFFERENT employee to approve payment?',
    [
      'Separation of Duties (SoD) prevents any single individual from executing and concealing fraud without collusion',
      'To slow down invoice processing intentionally',
      'To avoid paying for database licenses',
      'Because software cannot assign two buttons to one user',
    ], 0,
    'Separation of Duties splits critical high-risk workflows across multiple roles so no single compromised or malicious user can complete fraud end-to-end.'),

  mk(7, 'SSO', 'Easy',
    'What is a primary security advantage of enterprise Single Sign-On (SSO) backed by a centralized Identity Provider (IdP)?',
    [
      'Centralized MFA enforcement, reduced password fatigue/reuse, and instant single-click offboarding across all connected apps when an employee leaves',
      'Users no longer need any authentication to open apps',
      'SSO encrypts the user\'s home Wi-Fi router',
      'SSO eliminates all software vulnerabilities in SaaS apps',
    ], 0,
    'Centralizing authentication through an IdP ensures uniform MFA, conditional access, and immediate revocation upon termination.'),

  mk(8, 'Cloud Storage Security', 'Easy',
    'What has historically been one of the most common causes of massive cloud data breaches (such as exposed customer records in AWS S3)?',
    [
      'Misconfigured cloud storage buckets left publicly accessible without authentication or encryption',
      'Physical theft of hard drives from AWS data centers',
      'Quantum computers breaking AES-256',
      'Fiber-optic cable cuts under the ocean',
    ], 0,
    'Cloud misconfigurations—especially public S3/Blob buckets and overly permissive IAM policies—remain the #1 cloud breach vector; "Block Public Access" and CSPM tools prevent them.'),

  mk(9, 'Account Lifecycle', 'Easy',
    'What security risk occurs when an employee transfers from Finance to Marketing and retains all of their old Finance permissions in addition to their new Marketing permissions?',
    [
      'Privilege creep (permission accumulation)',
      'Buffer overflow',
      'ARP poisoning',
      'Race condition',
    ], 0,
    'Regular quarterly access reviews and automated joiner-mover-leaver (JML) IAM workflows eliminate privilege creep.'),

  // MEDIUM (15)
  mk(10, 'Access Control Models', 'Medium',
    'How does Mandatory Access Control (MAC, used in military/classified systems) differ from Discretionary Access Control (DAC)?',
    [
      'In MAC, the OS enforces centrally managed security labels/clearances that owners CANNOT override; in DAC, resource owners can freely grant access to other users',
      'In DAC, users cannot share files; in MAC, anyone can edit any file',
      'MAC is only used on home Wi-Fi routers',
      'DAC requires hardware security keys while MAC uses passwords',
    ], 0,
    'MAC enforces strict classification labels (e.g., Top Secret, SELinux policies) centrally, preventing a file owner from accidentally or maliciously sharing classified data.'),

  mk(11, 'ABAC', 'Medium',
    'An organization writes a policy: "Allow access to Medical Records ONLY IF `user.department == Cardiology` AND `device.compliant == true` AND `time` is between 07:00–19:00." Which access control model is this?',
    [
      'Attribute-Based Access Control (ABAC)',
      'Discretionary Access Control (DAC)',
      'Rule-less Open Access',
      'Physical Key Control',
    ], 0,
    'ABAC evaluates rich dynamic attributes of the subject (user), resource (data), action, and environment (device health, location, time) to make fine-grained Zero Trust decisions.'),

  mk(12, 'Biometrics', 'Medium',
    'In biometric authentication, what is the Crossover Error Rate (CER / Equal Error Rate)?',
    [
      'The point where the False Acceptance Rate (FAR) equals the False Rejection Rate (FRR); a LOWER CER indicates a more accurate biometric system',
      'The maximum number of fingerprints a sensor can store',
      'The time in seconds required to scan a retina',
      'The percentage of users who forget their passwords',
    ], 0,
    'FAR (letting an impostor in) and FRR (blocking a legitimate user) trade off via sensitivity threshold; the CER where FAR = FRR is the standard overall accuracy benchmark (lower is better).'),

  mk(13, 'SAML vs OIDC', 'Medium',
    'What is the key architectural difference between SAML 2.0 and OpenID Connect (OIDC)?',
    [
      'SAML 2.0 uses XML-based signed assertions primarily for enterprise browser SSO, whereas OIDC layers lightweight JSON/JWT identity tokens on top of OAuth 2.0 for modern web, mobile, and APIs',
      'SAML 2.0 is for authorization only, whereas OIDC cannot authenticate users',
      'OIDC uses XML SOAP envelopes, whereas SAML uses JSON',
      'SAML 2.0 does not support digital signatures',
    ], 0,
    'Both provide federated SSO, with SAML dominant in legacy/enterprise B2B SaaS and OIDC preferred for modern SPAs, mobile apps, and REST APIs.'),

  mk(14, 'Privileged Access Management', 'Medium',
    'How does Just-in-Time (JIT) Privileged Access Management (PAM) reduce the risk of compromised administrator accounts?',
    [
      'Administrators operate with zero standing privileges day-to-day and request time-limited, audited elevation (e.g., 2 hours) only when performing an approved admin task',
      'It gives all developers permanent root access during business hours',
      'It stores root passwords in a shared spreadsheet',
      'It disables audit logging during admin maintenance',
    ], 0,
    'Eliminating standing privileges means even if an admin\'s everyday account is phished, the attacker has no active admin rights to abuse.'),

  mk(15, 'Cloud Security Posture', 'Medium',
    'What is the primary function of a CSPM (Cloud Security Posture Management) tool?',
    [
      'Continuously scanning cloud accounts (AWS/Azure/GCP) to detect and auto-remediate misconfigurations like public storage buckets, open security groups (`0.0.0.0/0` on port 22), and disabled CloudTrail logging',
      'Replacing the cloud provider\'s physical security guards',
      'Encrypting employee laptops with BitLocker',
      'Blocking spam emails in Microsoft Outlook',
    ], 0,
    'CSPM monitors cloud control-plane configurations against CIS Benchmarks and compliance frameworks in real time.'),

  mk(16, 'CASB', 'Medium',
    'Why do enterprises deploy a CASB (Cloud Access Security Broker)?',
    [
      'To discover Shadow IT SaaS apps, enforce DLP policies, monitor risky SaaS user behavior, and control data sharing across cloud applications',
      'To manufacture custom cloud server CPUs',
      'To replace DNS servers on the LAN',
      'To compile TypeScript applications',
    ], 0,
    'A CASB sits between users and cloud services (via API or inline proxy) to extend visibility, compliance, DLP, and threat protection to SaaS apps.'),

  mk(17, 'Container Security', 'Medium',
    'Why is running a Docker container with the `--privileged` flag or as UID 0 (`root`) inside a shared Kubernetes cluster dangerous?',
    [
      'Containers share the host OS kernel—a container escape or privileged mount grants the attacker full root control over the underlying host node and sibling containers',
      'Containers running as root cannot access the network',
      'Docker refuses to start containers with UID 0',
      'Running as root doubles the container image size',
    ], 0,
    'Always run containers as non-root (`USER 10001`), drop all unnecessary Linux capabilities (`--cap-drop=ALL`), use read-only root filesystems, and never use `--privileged`.'),

  mk(18, 'Cloud IAM Best Practices', 'Medium',
    'Why should workloads running on AWS EC2 or Lambda use attached IAM Roles (temporary STS credentials) rather than hardcoded IAM User Access Keys?',
    [
      'IAM Roles issue short-lived, automatically rotated temporary credentials that never need to be stored in code, config files, or environment variables',
      'IAM Users cannot access S3 buckets',
      'IAM Roles disable CloudTrail logging for faster performance',
      'Hardcoded keys expire every 60 seconds',
    ], 0,
    'Static long-lived access keys frequently leak in Git repos or logs; IAM Roles / Workload Identity Federation eliminate static secrets completely.'),

  mk(19, 'Kerberos Basics', 'Medium',
    'In Kerberos authentication, what is the role of the Ticket Granting Ticket (TGT)?',
    [
      'Issued by the Authentication Service (AS) after initial logon, the TGT lets the client request individual Service Tickets (TGS) without re-sending the user\'s password for every resource',
      'It permanently replaces the user\'s password on disk',
      'It encrypts the entire LAN switch fabric',
      'It serves as a public X.509 website certificate',
    ], 0,
    'Kerberos relies on symmetric-key tickets issued by the Key Distribution Center (KDC: AS + TGS) and synchronized clocks (within 5 minutes) to prevent replay attacks.'),

  mk(20, 'Service Accounts', 'Medium',
    'Why should automated scripts and CI/CD pipelines use dedicated non-human Service Accounts (or Workload Identity Federation) rather than a human engineer\'s personal account?',
    [
      'Personal accounts break when the employee leaves, blur audit attribution, and carry broad human privileges; dedicated workload identities enforce tight least-privilege scoping and clean audit trails',
      'Human accounts cannot call REST APIs',
      'Service accounts are immune to all vulnerabilities',
      'CI/CD runners require Domain Admin rights',
    ], 0,
    'Separating human and machine identities enables exact least-privilege permissions, short-lived OIDC tokens, and clear forensic attribution.'),

  mk(21, 'Cloud Shared Responsibility', 'Medium',
    'Comparing IaaS (e.g., AWS EC2) vs. SaaS (e.g., Google Workspace), which security task shifts FROM the customer TO the cloud provider when moving from IaaS to SaaS?',
    [
      'Patching the guest operating system, runtime, and application code',
      'Managing who has access to customer files and enabling user MFA',
      'Classifying sensitive customer data',
      'Training employees to recognize phishing',
    ], 0,
    'In IaaS, the customer patches the OS and apps on VMs; in SaaS, the provider manages OS/app patching while the customer still governs data, IAM, and user configuration.'),

  mk(22, 'Secrets Management', 'Medium',
    'What security advantage does a dynamic secrets engine (like HashiCorp Vault) provide for database credentials?',
    [
      'It generates unique, short-lived database credentials on demand per application instance and revokes them automatically when the lease expires',
      'It prints database passwords on paper automatically',
      'It disables TLS between the app and database',
      'It stores one shared password in `.env` files',
    ], 0,
    'Dynamic short-lived secrets drastically shrink the window of exposure if a container or log file is compromised.'),

  mk(23, 'Infrastructure as Code Security', 'Medium',
    'How does scanning Terraform / CloudFormation Infrastructure-as-Code (IaC) templates in CI/CD prevent cloud breaches?',
    [
      'It catches misconfigurations (like public S3 buckets, unencrypted RDS volumes, or wildcard `*` IAM policies) BEFORE the insecure infrastructure is ever provisioned',
      'It compiles Terraform into C++ machine code',
      'It replaces cloud firewalls with antivirus',
      'It automatically negotiates lower AWS pricing',
    ], 0,
    'Shift-left IaC scanning (Checkov, tfsec, Trivy) blocks insecure cloud definitions at PR time before deployment.'),

  mk(24, 'Password Policy (NIST 800-63B)', 'Medium',
    'Which password policy recommendation aligns with modern NIST SP 800-63B guidance?',
    [
      'Prioritize length (passphrases), check new passwords against known breached-password lists, allow paste (for password managers), and STOP forcing arbitrary 90-day rotation without compromise evidence',
      'Force 8-character passwords with mandatory rotation every 30 days and block password managers',
      'Require users to answer 5 public-knowledge security questions instead of MFA',
      'Limit passwords to 12 characters maximum with no spaces allowed',
    ], 0,
    'NIST 800-63B found that forced frequent rotation and complex symbol rules lead users to pick predictable patterns (`Summer2026!`), whereas length + breach-list checks + MFA dramatically improve security.'),

  // HARD (21)
  mk(25, 'IAM Privilege Escalation', 'Hard',
    'An AWS IAM developer role has NO admin permissions, EXCEPT it is granted `iam:PassRole` and `lambda:CreateFunction` + `lambda:InvokeFunction`. Why is this an effective Administrator privilege escalation path?',
    [
      'The developer can create a Lambda function, attach an existing high-privilege Admin IAM role via `iam:PassRole`, and invoke the function to execute arbitrary AWS Admin actions',
      'Lambda functions automatically run as the AWS Root account',
      '`iam:PassRole` decrypts every S3 bucket automatically',
      'It only grants read-only access to CloudWatch logs',
    ], 0,
    'Always scope `iam:PassRole` strictly to specific low-privilege role ARNs and restrict resource/condition keys (or apply IAM Permission Boundaries).'),

  mk(26, 'FIDO2 / WebAuthn', 'Hard',
    'Why is FIDO2 / Passkeys (WebAuthn) fundamentally resistant to Adversary-in-the-Middle (AiTM) phishing sites, unlike TOTP authenticator apps?',
    [
      'The authenticator cryptographically signs a challenge bound to the exact browser-verified TLS origin (`rpId`), so a phishing domain like `login-micros0ft.com` produces an invalid signature for `microsoft.com`',
      'FIDO2 sends a 12-digit SMS code instead of 6 digits',
      'FIDO2 encrypts the user\'s password in the URL bar',
      'FIDO2 disables JavaScript on phishing websites',
    ], 0,
    'Origin-bound public-key cryptography ensures the browser and hardware/platform authenticator never release a valid assertion to a lookalike domain.'),

  mk(27, 'Kubernetes Security', 'Hard',
    'In Kubernetes, an attacker achieves RCE inside a web pod whose default ServiceAccount was bound to a ClusterRole with `get/list secrets` across all namespaces. What two controls should have prevented this?',
    [
      'Disable automounting ServiceAccount tokens where unused (`automountServiceAccountToken: false`) and enforce namespace-scoped least-privilege RBAC',
      'Enable `--privileged` mode on all pods',
      'Expose the Kubernetes API server to `0.0.0.0/0` without TLS',
      'Store all database passwords in ConfigMaps instead of Secrets',
    ], 0,
    'Pods that do not call the K8s API should not receive mounted ServiceAccount tokens, and RBAC should strictly follow least privilege per namespace.'),

  mk(28, 'Bell-LaPadula vs Biba', 'Hard',
    'What is the core difference between the Bell-LaPadula security model and the Biba security model?',
    [
      'Bell-LaPadula enforces CONFIDENTIALITY ("no read up, no write down"), whereas Biba enforces INTEGRITY ("no read down, no write up")',
      'Bell-LaPadula enforces AVAILABILITY, whereas Biba enforces NON-REPUDIATION',
      'Bell-LaPadula is for cloud SaaS only, whereas Biba is for Wi-Fi only',
      'Both models allow unrestricted reading and writing across all levels',
    ], 0,
    'Bell-LaPadula prevents secret data from leaking to lower classifications; Biba prevents untrusted low-integrity data from corrupting high-integrity systems.'),

  mk(29, 'SAML Attacks', 'Hard',
    'In a SAML XML Signature Wrapping (XSW) attack, how does an attacker impersonate an administrator during SSO login?',
    [
      'By moving the legitimately signed `<Assertion>` element elsewhere in the XML tree and inserting a forged unsigned admin `<Assertion>` where the application\'s parser reads the user identity',
      'By brute-forcing the IdP\'s 2048-bit RSA private key',
      'By sniffing Wi-Fi probe requests',
      'By deleting the HTTPS certificate from the browser',
    ], 0,
    'XSW exploits mismatches between what XML node the signature validator checks vs. what node the app reads; strict schema validation and verifying the exact signed assertion ID/node prevent it.'),

  mk(30, 'Cloud Multi-Account Strategy', 'Hard',
    'Why do mature cloud security architectures isolate Production, Staging, Dev, and Security Logging into separate Cloud Accounts/Subscriptions governed by Organization Service Control Policies (SCPs)?',
    [
      'Accounts provide a hard blast-radius boundary for IAM, billing, and API quotas, while SCPs enforce non-overridable guardrails (e.g., preventing even account admins from disabling CloudTrail or deleting audit logs)',
      'Cloud providers forbid running more than 10 VMs per account',
      'Multiple accounts eliminate the need for TLS encryption',
      'SCPs automatically patch Linux kernels',
    ], 0,
    'Multi-account isolation + immutable centralized log-archive accounts ensure a dev compromise cannot touch production or erase audit trails.'),

  mk(31, 'Conditional Access', 'Hard',
    'An identity provider detects that a user successfully logged in from Chicago at 10:00 AM and then attempts to log in from Singapore at 10:15 AM. What capability flags this and what automated response should trigger?',
    [
      'Impossible travel / risk-based Conditional Access; automatically block or require step-up phishing-resistant MFA and alert the SOC',
      'BGP route flapping; reboot the perimeter router',
      'DNSSEC validation; flush the local DNS cache',
      'Port Security; shut down the switch port',
    ], 0,
    'Identity Threat Detection & Response (ITDR) and Conditional Access evaluate geolocation velocity, device compliance, and anonymous-IP risk signals in real time.'),

  mk(32, 'LDAP Security', 'Hard',
    'Why must enterprise directories disable unauthenticated anonymous LDAP binds and require LDAPS (port 636) or LDAP with StartTLS + Channel Binding?',
    [
      'Plaintext LDAP (port 389) exposes credentials and directory queries in cleartext and allows NTLM-to-LDAP relay attacks when LDAP signing and channel binding are missing',
      'LDAPS compresses directory photos by 80%',
      'LDAP on port 389 cannot query Active Directory groups',
      'Channel binding disables Kerberos tickets',
    ], 0,
    'Enforcing LDAPS/StartTLS + LDAP Signing + EPA (Channel Binding) stops credential sniffing and NTLM-to-LDAP privilege escalation relays.'),

  mk(33, 'Container Image Security', 'Hard',
    'How do "distroless" container images strengthen production cloud security compared to full Ubuntu/Debian base images?',
    [
      'They strip shells (`/bin/sh`), package managers (`apt`/`curl`), and unnecessary OS utilities, drastically shrinking the CVE attack surface and thwarting post-exploitation shell commands',
      'They run without needing a Linux kernel',
      'They automatically encrypt all HTTP responses',
      'They prevent SQL injection in Python code',
    ], 0,
    'Minimal/distroless images (paired with Cosign image signing and vulnerability admission controllers) leave attackers with far fewer CVEs and no shell tools if an app flaw occurs.'),

  mk(34, 'AWS Permission Boundaries', 'Hard',
    'An organization wants to let team leads create new IAM roles for their microservices WITHOUT allowing them to grant permissions beyond their team\'s allowed scope. Which AWS IAM construct enforces this?',
    [
      'IAM Permissions Boundaries (defining the maximum effective permissions an identity can ever have, regardless of identity policies attached)',
      'S3 Lifecycle Policies',
      'VPC Route Tables',
      'CloudFront Cache Behaviors',
    ], 0,
    'Effective permissions are the INTERSECTION of identity-based policies, SCPs, and the Permissions Boundary—preventing delegated IAM admins from escalating privileges.'),

  mk(35, 'PAM & Break-Glass Accounts', 'Hard',
    'Why should every enterprise maintain 1–2 tightly monitored "break-glass" emergency cloud admin accounts excluded from standard SSO/IdP federation?',
    [
      'If the external SSO/IdP suffers a major outage or misconfigured Conditional Access locks everyone out, break-glass accounts (protected with FIDO2 keys in a physical vault + immediate SIEM alerts) guarantee recovery access',
      'To let interns test admin scripts without approval',
      'To bypass audit logging during routine maintenance',
      'Because cloud providers require at least one account with no password',
    ], 0,
    'Break-glass accounts prevent catastrophic IdP lockouts while triggering high-priority P1 security alerts if ever used.'),

  mk(36, 'Cloud Network Security', 'Hard',
    'In AWS, what is the difference between a Security Group and a Network ACL (NACL)?',
    [
      'Security Groups are stateful, allow-only, and attached at the instance/ENI level; NACLs are stateless, support both allow and explicit deny rules, and operate at the subnet boundary',
      'Security Groups are stateless and block-only; NACLs are stateful',
      'NACLs inspect Layer 7 HTTP bodies; Security Groups inspect Layer 2 MACs',
      'Security Groups only work on IPv6',
    ], 0,
    'Because NACLs are stateless, you must explicitly allow both inbound and ephemeral return outbound ports; Security Groups automatically track return traffic.'),

  mk(37, 'Federated OIDC for CI/CD', 'Hard',
    'How does GitHub Actions OIDC Workload Identity Federation improve security when deploying to AWS/Azure/GCP?',
    [
      'GitHub mints a short-lived signed OIDC JWT per workflow run that the cloud provider verifies directly—eliminating long-lived static cloud access keys stored in GitHub Secrets',
      'It stores AWS root credentials in plaintext inside `.github/workflows`',
      'It disables TLS during deployments',
      'It runs all builds on the developer\'s laptop',
    ], 0,
    'OIDC federation binds cloud role assumption tightly to exact repository, branch, and environment claims with zero static secrets to rotate or leak.'),

  mk(38, 'OAuth Scopes & Consent Phishing', 'Hard',
    'In an "Illicit Consent Grant" attack against Microsoft 365 or Google Workspace, how does an attacker steal a user\'s emails WITHOUT stealing their password or bypassing MFA?',
    [
      'The attacker tricks the user into approving a malicious third-party OAuth app requesting `Mail.Read` and `offline_access` permissions, granting persistent API access to their mailbox',
      'The attacker cracks the user\'s BitLocker key',
      'The attacker spoofs the company\'s MX DNS record',
      'The attacker sends a malformed ICMP packet',
    ], 0,
    'Defend against OAuth consent phishing by requiring Admin Consent Workflows (restricting user consent to verified/approved apps only) and auditing granted OAuth tokens.'),

  mk(39, 'Zero Standing Data Access', 'Hard',
    'Why is encrypting cloud databases with Customer-Managed Keys (CMKs / BYOK) in KMS often required by regulated industries instead of only provider-managed default keys?',
    [
      'CMKs give the customer granular IAM key-usage policies, CloudTrail audit logs of every decrypt event, controlled rotation, and cryptographic erasure (revoking the key renders data unreadable)',
      'Provider-managed keys use 56-bit DES',
      'CMKs double SQL query speed',
      'CMKs eliminate the need for database backups',
    ], 0,
    'Customer-Managed Keys provide full key lifecycle governance, separation of duties between DBAs and KMS admins, and auditable access.'),

  mk(40, 'Serverless Security', 'Hard',
    'In serverless architectures (AWS Lambda / Azure Functions), which security risk becomes MORE important than OS patching?',
    [
      'Over-privileged per-function IAM roles, event-data injection (from S3/SQS/API triggers), vulnerable third-party dependencies, and leaked secrets in environment variables',
      'Physical data center badge tailgating by customers',
      'Updating Linux kernel drivers manually',
      'Configuring BIOS boot passwords',
    ], 0,
    'The cloud provider patches the underlying OS/runtime in serverless, shifting the customer\'s focus sharply to granular per-function IAM, input validation on all event sources, and dependency hygiene.'),

  mk(41, 'Identity Governance', 'Hard',
    'What is the purpose of SCIM (System for Cross-domain Identity Management) in enterprise IAM?',
    [
      'Automating user provisioning, group updates, and immediate deprovisioning across connected SaaS applications when HR/IdP records change',
      'Encrypting email attachments with S/MIME',
      'Scanning Docker containers for CVEs',
      'Replacing DNS with an internal directory',
    ], 0,
    'While SAML/OIDC handles login (authentication), SCIM automates account lifecycle management so terminated employees lose SaaS accounts immediately—even before tokens expire.'),

  mk(42, 'Mac/DAC/RBAC Review', 'Hard',
    'Which access control model uses an Access Control Matrix (often implemented as Access Control Lists on objects or Capabilities on subjects) where the object owner sets permissions?',
    [
      'Discretionary Access Control (DAC)',
      'Mandatory Access Control (MAC)',
      'Role-Based Access Control (RBAC)',
      'Time-Based One-Time Password (TOTP)',
    ], 0,
    'Standard POSIX/NTFS file permissions are classic DAC implementations where file owners can grant or revoke permissions at their discretion.'),

  mk(43, 'Cloud Misconfiguration Blast Radius', 'Hard',
    'An engineer attaches an IAM policy granting `"Action": "s3:*"` on `"Resource": "*"` to a web app that only needs to read product images from `arn:aws:s3:::shop-images/*`. What immediate risk does this violate?',
    [
      'Least privilege: if the web app is compromised via RCE or SSRF, the attacker can read, overwrite, or delete EVERY S3 bucket in the entire AWS account—including backups and audit logs',
      'Availability: the web app cannot read `shop-images`',
      'Encryption: S3 disables TLS when `*` is used',
      'Compliance: AWS blocks policies containing `*` automatically',
    ], 0,
    'Restricting the policy to `s3:GetObject` on `arn:aws:s3:::shop-images/*` contains any web compromise to read-only access of public product images.'),

  mk(44, 'Passwordless & Passkeys', 'Hard',
    'When a user registers a FIDO2 Passkey on a website, what is stored on the website\'s server versus the user\'s device?',
    [
      'The website stores ONLY the user\'s public key and credential ID; the private key stays strictly inside the user\'s hardware security key or device secure enclave and NEVER leaves',
      'The website stores the user\'s private key encrypted with MD5',
      'Both the server and device store the exact same symmetric password',
      'The device uploads the user\'s raw fingerprint image to the website\'s database',
    ], 0,
    'Even if the website\'s entire database is breached, attackers only obtain public keys—which are useless without the user\'s physical device/biometric unlock.'),

  mk(45, 'Active Directory Tiering', 'Hard',
    'In Microsoft\'s Enterprise Access Model (AD Tiering), why must a Tier 0 Domain Admin NEVER log in directly to a Tier 2 employee workstation?',
    [
      'Logging into a lower-trust workstation caches Tier 0 credentials/tickets in that workstation\'s memory, allowing an attacker who compromised a single user laptop to steal Domain Admin credentials and take over the entire forest',
      'Windows workstations do not support Domain Admin accounts',
      'Tier 2 workstations lack network connectivity to Domain Controllers',
      'Logging in deletes the user\'s local files',
    ], 0,
    'Strict tier separation (using hardened Privileged Access Workstations—PAWs—for Tier 0 administration) prevents credential theft from cascading upward from everyday endpoints.'),

  // VERY HARD (15)
  mk(46, 'Cloud Confused Deputy', 'Very Hard',
    'When granting a third-party SaaS monitoring vendor cross-account AWS IAM role assumption (`sts:AssumeRole`), why must the trust policy require an `sts:ExternalId` condition?',
    [
      'To prevent the "Confused Deputy" problem where another customer of the same SaaS vendor tricks the vendor into assuming YOUR IAM role using only your predictable AWS Account ID and role name',
      'To encrypt all CloudWatch metrics with AES-256',
      'To bypass AWS MFA requirements',
      'To allow anonymous internet users to read S3 buckets',
    ], 0,
    'A unique, unpredictable `ExternalId` issued by the vendor proves the cross-account assumption originated from YOUR authorized vendor tenant rather than another tenant abusing the shared deputy.'),

  mk(47, 'Kubernetes Pod Security', 'Very Hard',
    'A Kubernetes pod runs as a non-root user, yet an attacker escapes to the host node because the pod mounted `hostPath: /var/run/docker.sock` (or `/run/containerd/containerd.sock`). Why is mounting the container runtime socket equivalent to host root?',
    [
      'Any process that can talk to the host\'s container runtime socket can instruct it to spawn a new privileged container mounting the host\'s `/` root filesystem, instantly gaining full root on the node',
      'The socket exposes the cluster\'s TLS root certificate in plaintext',
      'Mounting a socket disables Kubernetes NetworkPolicies',
      'The socket automatically grants `sudo` inside the pod',
    ], 0,
    'Pod Security Standards ("Restricted" profile) and admission controllers (OPA Gatekeeper / Kyverno) should strictly forbid `hostPath`, `hostNetwork`, `hostPID`, and runtime socket mounts.'),

  mk(48, 'Kerberos Silver Ticket', 'Very Hard',
    'How does a Kerberos "Silver Ticket" differ from a "Golden Ticket" in Active Directory, and why can Silver Tickets evade Domain Controller SIEM logs?',
    [
      'A Silver Ticket is a forged TGS service ticket signed with a specific service account\'s NTLM hash (granting access only to that service), and because the attacker presents it directly to the target server without contacting the KDC, no DC TGS request is logged',
      'A Silver Ticket grants forest-wide access using the `krbtgt` hash',
      'A Silver Ticket uses X.509 certificates instead of Kerberos',
      'A Silver Ticket only works over HTTPS',
    ], 0,
    'Enabling PAC validation on target services and monitoring anomalous service-logon events on member servers helps detect forged Silver Tickets.'),

  mk(49, 'Identity Federation Trust', 'Very Hard',
    'In a hybrid cloud setup (on-premises AD FS federated to Microsoft 365 / Entra ID), what is a "Golden SAML" attack?',
    [
      'An attacker steals the on-premises AD FS token-signing private key and mints forged SAML assertions for ANY cloud user—bypassing cloud MFA and passwords completely because the cloud IdP trusts the stolen signing key',
      'An attacker brute-forces a user\'s Outlook password',
      'An attacker modifies DNS MX records',
      'An attacker floods the AD FS server with SYN packets',
    ], 0,
    'Golden SAML (used in the SolarWinds campaign) shows why on-premises federation signing keys are Tier 0 assets that belong in HSMs—or why migrating to cloud-native authentication reduces hybrid attack surface.'),

  mk(50, 'SPIFFE / SPIRE Workload Identity', 'Very Hard',
    'What problem do SPIFFE and SPIRE solve in multi-cloud / hybrid Zero Trust architectures?',
    [
      'They provide a vendor-neutral cryptographic workload identity standard (`spiffe://trust-domain/workload`) backed by short-lived auto-rotated X.509/JWT SVIDs attested from platform metadata, eliminating static API keys across clouds',
      'They replace BGP routing between ISPs',
      'They compress SQL backups in S3',
      'They scan employee emails for phishing',
    ], 0,
    'SPIFFE/SPIRE cryptographically attests workload identity (container, VM, bare metal) across AWS, GCP, Azure, and on-prem so services authenticate via mTLS with zero hardcoded secrets.'),

  mk(51, 'Cloud IAM Evaluation Logic', 'Very Hard',
    'In AWS IAM policy evaluation, a user has an Identity Policy that explicitly `Allow`s `s3:GetObject`, an S3 Bucket Policy that explicitly `Deny`s that user, and an Organization SCP that `Allow`s `s3:*`. What is the final access decision?',
    [
      'DENY — an explicit Deny in ANY applicable policy (Identity, Resource, SCP, or Permission Boundary) ALWAYS overrides any Allow',
      'ALLOW — because two policies Allow and only one Denies',
      'ALLOW — because Organization SCPs override Bucket Policies',
      'ALLOW — because Identity Policies are evaluated last',
    ], 0,
    'AWS IAM evaluation rule #1: default is implicit deny; an explicit `Deny` anywhere unconditionally wins over every `Allow`.'),

  mk(52, 'VPC Endpoints & Data Exfiltration', 'Very Hard',
    'An attacker compromises a private EC2 instance with NO internet gateway—only an S3 VPC Gateway Endpoint—and exfiltrates sensitive company data to the ATTACKER\'S own personal AWS S3 bucket. What control stops this?',
    [
      'An S3 VPC Endpoint Policy restricting `aws:ResourceOrgID` (or specific bucket ARNs) so traffic through the endpoint can ONLY access buckets belonging to the company\'s own AWS Organization',
      'Disabling DNSSEC on the VPC',
      'Increasing the EC2 instance CPU size',
      'Enabling S3 bucket versioning',
    ], 0,
    'Without an Endpoint Policy (`aws:ResourceOrgID`), an S3 VPC endpoint reaches ANY public or attacker-owned S3 bucket in the region—creating a silent data-exfiltration path even from "isolated" private subnets.'),

  mk(53, 'Kubernetes Supply Chain & Admission', 'Very Hard',
    'How can a Kubernetes cluster guarantee that ONLY cryptographically signed, vulnerability-scanned container images built by the company\'s own CI pipeline are ever allowed to run in production?',
    [
      'Enforce a Validating Admission Controller (e.g., Kyverno or Sigstore Policy Controller) that verifies Cosign image signatures and SLSA attestations by digest (`@sha256:...`) before scheduling any pod',
      'Use the `:latest` image tag on every deployment',
      'Disable RBAC on the kube-scheduler',
      'Allow developers to SSH into worker nodes and run `docker pull` manually',
    ], 0,
    'Pinning immutable SHA-256 digests and cryptographically verifying signatures at admission prevents mutable tag poisoning and unauthorized image deployment.'),

  mk(54, 'Continuous Access Evaluation (CAE)', 'Very Hard',
    'Standard OAuth/OIDC JWT access tokens remain valid for up to 1 hour even after an admin disables a compromised user account. How does Continuous Access Evaluation (CAE) solve this near-real-time revocation gap?',
    [
      'Identity providers and resource providers subscribe to critical security event streams (user disabled, password changed, IP location shift) so resource servers reject active tokens within minutes instead of waiting for `exp`',
      'CAE shortens access tokens to 1 second',
      'CAE forces users to type their password on every mouse click',
      'CAE disables JWT signatures',
    ], 0,
    'CAE bridges stateless token performance with near-instantaneous revocation when high-risk account events occur.'),

  mk(55, 'Cloud KMS Key Policy Nuance', 'Very Hard',
    'Unlike almost every other AWS service, why does attaching an IAM policy with `kms:*` to a user STILL NOT grant access to a KMS Customer-Managed Key unless the KMS Key Policy permits it?',
    [
      'KMS Key Policies are mandatory resource policies that do not delegate trust to account IAM policies unless the key policy explicitly includes the root account delegation statement',
      'KMS ignores all IAM policies completely in every case',
      'KMS keys only work with SSH keys',
      'IAM policies cannot contain the `kms:` prefix',
    ], 0,
    'This design enables strict separation of duties—allowing key administrators to prevent even broad IAM users from decrypting ultra-sensitive data.'),

  mk(56, 'CIEM (Cloud Infrastructure Entitlement Management)', 'Very Hard',
    'What specific cloud security problem does CIEM (Cloud Infrastructure Entitlement Management) solve that traditional CSPM tools often miss?',
    [
      'Analyzing complex multi-cloud IAM graphs (roles, trust policies, group nesting, resource policies) to identify unused/excessive permissions and hidden cross-account privilege escalation paths',
      'Scanning physical data center HVAC sensors',
      'Blocking Layer 4 SYN floods at the CDN edge',
      'Encrypting laptop SSDs with FileVault',
    ], 0,
    'CIEM continuously right-sizes human and machine identities based on actual observed API usage (CloudTrail/Activity Logs), closing the gap between granted vs. used permissions.'),

  mk(57, 'Container Seccomp & AppArmor', 'Very Hard',
    'How does applying a restrictive `seccomp` profile to a Linux container limit kernel-level container escape exploits?',
    [
      'Seccomp filters the exact Linux system calls (syscalls) a container process is allowed to invoke, blocking risky syscalls (like `ptrace`, `bpf`, `mount`, `unshare`) commonly abused in kernel privilege-escalation exploits',
      'Seccomp encrypts container network traffic with IPsec',
      'Seccomp scans container images for JavaScript XSS bugs',
      'Seccomp replaces Kubernetes RBAC',
    ], 0,
    'Reducing the reachable kernel syscall surface via `RuntimeDefault` or custom seccomp profiles blocks many zero-day kernel exploits from ever executing.'),

  mk(58, 'Zero Trust Device Posture', 'Very Hard',
    'An attacker steals a valid corporate session cookie AND password, then tries to replay it from their personal unmanaged Linux laptop. What Zero Trust IAM control stops them?',
    [
      'Device-bound Token Protection (Token Binding / mTLS device certificates backed by hardware TPM) combined with Conditional Access requiring a managed, compliant device',
      'Increasing password complexity to 14 characters',
      'Changing the company website theme to dark mode',
      'Enabling split-tunnel VPN',
    ], 0,
    'Binding refresh/session tokens cryptographically to a managed device\'s TPM hardware key makes stolen session cookies useless when replayed from an attacker\'s unmanaged machine.'),

  mk(59, 'Shadow Admins & Indirect Rights', 'Very Hard',
    'In an identity audit, User X is NOT in the "Domain Admins" or "Global Admins" group, yet security tools classify User X as a "Shadow Admin". Why?',
    [
      'User X holds indirect permissions (such as `WriteDacl`, `ResetPassword`, or `Application Administrator`) over a privileged group, service principal, or GPO that lets them trivially grant themselves full Admin rights',
      'User X logs in only after midnight',
      'User X uses a dark-mode terminal',
      'User X has two monitors connected to their workstation',
    ], 0,
    'Counting only direct members of Admin groups misses Shadow Admins; auditing effective ACLs and indirect role-assignment paths is essential.'),

  mk(60, 'Multi-Tenant SaaS Isolation', 'Very Hard',
    'In a multi-tenant cloud SaaS database where multiple customers share the same PostgreSQL tables using a `tenant_id` column, what database-level defense-in-depth control prevents a buggy application `WHERE` clause from leaking another customer\'s rows?',
    [
      'PostgreSQL Row-Level Security (RLS) policies enforced by the database engine per authenticated tenant session context',
      'Renaming the `tenant_id` column to `tid`',
      'Using Base64 encoding on SQL queries',
      'Disabling database indexes',
    ], 0,
    'Database-enforced Row-Level Security guarantees tenant isolation even if an application developer forgets a `WHERE tenant_id = ?` filter in a query.'),
];
