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
  id: `cyb-cry-${String(n).padStart(3, '0')}`,
  event: 'cybersecurity',
  topic: 'Cryptography & PKI',
  subtopic,
  difficulty,
  question,
  choices,
  correctIndex,
  explanation,
  ...(calculationSteps ? { calculationSteps } : {}),
});

export const CYB_CRYPTOGRAPHY_PKI: Question[] = [
  // EASY (9)
  mk(1, 'Symmetric Encryption', 'Easy',
    'What is the defining characteristic of symmetric encryption algorithms such as AES?',
    [
      'The same secret key is used for both encryption and decryption',
      'A public key encrypts data and a separate private key decrypts it',
      'Encrypted output can never be reversed back to plaintext',
      'No key is needed as long as the algorithm stays secret',
    ], 0,
    'Symmetric cryptography uses a single shared secret key for both encryption and decryption, making it fast for bulk data.'),

  mk(2, 'Asymmetric Encryption', 'Easy',
    'If Alice wants to send a confidential message to Bob using asymmetric encryption, which key does Alice use to encrypt the message?',
    [
      'Bob\'s public key',
      'Bob\'s private key',
      'Alice\'s private key',
      'Alice\'s public key',
    ], 0,
    'To guarantee confidentiality for Bob, Alice encrypts with Bob\'s public key so that ONLY Bob\'s matching private key can decrypt it.'),

  mk(3, 'Hashing', 'Easy',
    'What is the primary purpose of a cryptographic hash function such as SHA-256?',
    [
      'To produce a fixed-length one-way digest that verifies data integrity',
      'To compress large video files for faster streaming',
      'To encrypt messages so they can later be decrypted with a key',
      'To assign IP addresses dynamically across a subnet',
    ], 0,
    'Cryptographic hashes are one-way and deterministic: even a single-bit change in the input drastically alters the output digest (avalanche effect).'),

  mk(4, 'Digital Signatures', 'Easy',
    'Which security property ensures that the signer of a digitally signed contract cannot later credibly deny having signed it?',
    [
      'Non-repudiation',
      'Availability',
      'Steganography',
      'Obfuscation',
    ], 0,
    'Because only the signer possesses the private key used to generate the signature, a verified digital signature provides integrity, authentication, and non-repudiation.'),

  mk(5, 'PKI Basics', 'Easy',
    'In a Public Key Infrastructure (PKI), what entity issues and digitally signs X.509 digital certificates to bind public keys to identities?',
    [
      'Certificate Authority (CA)',
      'Dynamic Host Configuration Protocol server',
      'Network Time Protocol server',
      'Border Gateway Protocol router',
    ], 0,
    'A trusted Certificate Authority verifies the applicant\'s identity and signs their certificate so browsers and clients can trust the public key.'),

  mk(6, 'Data States', 'Easy',
    'Encrypting a laptop\'s SSD with BitLocker or FileVault protects data in which state?',
    [
      'Data at rest',
      'Data in transit',
      'Data in use',
      'Data in flight over BGP',
    ], 0,
    'Full-disk encryption protects data at rest on physical storage media if a laptop or drive is lost or stolen.'),

  mk(7, 'Password Storage', 'Easy',
    'Why should web applications store salted cryptographic hashes of user passwords rather than plaintext or plain unsalted hashes?',
    [
      'Salting adds unique random data per user, defeating precomputed rainbow tables and hiding identical passwords',
      'Salting lets help-desk staff read users\' forgotten passwords easily',
      'Salting shortens the password to 4 characters for faster database lookups',
      'Salting encrypts the entire HTTPS connection',
    ], 0,
    'A unique random salt per password ensures two users with the same password produce completely different hashes and invalidates precomputed rainbow tables.'),

  mk(8, 'Steganography', 'Easy',
    'How does steganography differ from encryption?',
    [
      'Steganography hides the very existence of a message inside another medium (like an image), whereas encryption scrambles content into unreadable ciphertext',
      'Steganography uses longer keys than AES-256',
      'Steganography is only used in TLS 1.3 handshakes',
      'Steganography provides non-repudiation without keys',
    ], 0,
    'Steganography conceals the presence of hidden data (e.g., in image LSBs), whereas cryptography conceals the meaning of data.'),

  mk(9, 'Algorithms', 'Easy',
    'Which of the following is an example of a modern, secure symmetric encryption algorithm?',
    [
      'AES-256',
      'DES (56-bit)',
      'MD5',
      'Base64',
    ], 0,
    'AES-256 is the current NIST standard for symmetric encryption; DES is broken due to its 56-bit key, MD5 is a broken hash, and Base64 is encoding—not encryption.'),

  // MEDIUM (15)
  mk(10, 'Hybrid Cryptography', 'Medium',
    'Why does HTTPS (TLS) use hybrid cryptography—combining asymmetric and symmetric encryption—rather than encrypting the entire web session with RSA?',
    [
      'Asymmetric crypto securely exchanges keys and authenticates parties, while symmetric crypto handles bulk data much faster with lower CPU overhead',
      'RSA cannot encrypt text longer than 1 character',
      'Symmetric encryption does not require any keys',
      'Browsers cannot verify digital certificates without AES',
    ], 0,
    'Asymmetric operations are orders of magnitude slower than symmetric ciphers; TLS uses asymmetric crypto during the handshake to establish a fast symmetric session key.'),

  mk(11, 'Digital Signatures', 'Medium',
    'How is a digital signature created and verified?',
    [
      'The sender hashes the message and signs the hash with their PRIVATE key; the receiver verifies it using the sender\'s PUBLIC key',
      'The sender encrypts the message with the receiver\'s PUBLIC key; the receiver decrypts with the sender\'s PUBLIC key',
      'The sender hashes the message with MD5 and emails the salt separately',
      'The CA encrypts the entire document with AES-128',
    ], 0,
    'Signing the message hash with the sender\'s private key proves only the holder of that private key produced it, and anyone with the sender\'s public key can verify it.'),

  mk(12, 'Key Derivation', 'Medium',
    'Why are Argon2id, bcrypt, and scrypt preferred over plain SHA-256 for hashing user passwords?',
    [
      'They are intentionally slow and memory-hard (key stretching), drastically slowing down offline GPU/ASIC brute-force attacks',
      'SHA-256 is reversible when given the salt',
      'Argon2id produces shorter 32-bit hashes that save disk space',
      'bcrypt automatically transmits passwords over TLS',
    ], 0,
    'Fast hashes like SHA-256 allow billions of guesses per second on GPUs; password KDFs add configurable CPU and memory cost to resist offline cracking.'),

  mk(13, 'Message Authentication', 'Medium',
    'What does an HMAC (Hash-based Message Authentication Code) provide that a plain SHA-256 hash alone does not?',
    [
      'Both integrity and authenticity via a shared secret key, preventing an attacker from recomputing a valid hash for a tampered message',
      'Confidentiality by encrypting the entire message body',
      'Public-key non-repudiation verified by a third-party CA',
      'Automatic compression of large payloads',
    ], 0,
    'Anyone can recompute a plain SHA-256 hash after modifying a message; HMAC mixes a shared secret key into the hash so only key holders can forge a valid tag.'),

  mk(14, 'ECC vs RSA', 'Medium',
    'Why is Elliptic Curve Cryptography (ECC) increasingly preferred over RSA for mobile devices and modern TLS?',
    [
      'ECC achieves equivalent security with much smaller keys (e.g., 256-bit ECC ≈ 3072-bit RSA), reducing CPU, bandwidth, and battery usage',
      'ECC uses symmetric keys that never need to be exchanged',
      'ECC is immune to all quantum computing attacks',
      'RSA cannot be used inside X.509 certificates',
    ], 0,
    'ECC relies on the elliptic-curve discrete logarithm problem, delivering strong security with far smaller key sizes and faster handshakes than RSA.'),

  mk(15, 'Certificate Revocation', 'Medium',
    'How does OCSP Stapling improve upon standard OCSP (Online Certificate Status Protocol) checks?',
    [
      'The web server periodically fetches and attaches a CA-signed OCSP response during the TLS handshake, eliminating client-to-CA latency and privacy leaks',
      'It disables certificate expiration dates so sites never go down',
      'It stores every revoked certificate on the user\'s hard drive permanently',
      'It allows self-signed certificates to be trusted by all browsers',
    ], 0,
    'With standard OCSP, the browser must query the CA in real time (slow and reveals browsing history); OCSP stapling lets the server deliver the CA\'s fresh signed proof inline.'),

  mk(16, 'Block Cipher Modes', 'Medium',
    'Why is Electronic Codebook (ECB) mode considered insecure for encrypting structured data or images?',
    [
      'Identical plaintext blocks always produce identical ciphertext blocks, leaking visible patterns from the underlying data',
      'ECB mode requires a 4096-bit asymmetric key',
      'ECB mode cannot encrypt files larger than 16 bytes',
      'ECB mode uses MD5 internally to generate round keys',
    ], 0,
    'Because ECB encrypts each block independently without an Initialization Vector (IV), repeating plaintext patterns remain visible in the ciphertext (famous "ECB penguin").'),

  mk(17, 'Cryptographic Principles', 'Medium',
    'What does Kerckhoffs\'s Principle state about designing secure cryptographic systems?',
    [
      'A cryptosystem should remain secure even if everything about the algorithm is public, relying solely on the secrecy of the key',
      'Security is strongest when the encryption algorithm itself is kept proprietary and secret',
      'Keys should be reused indefinitely to simplify administration',
      'Passwords should always be stored encrypted with a single global key',
    ], 0,
    'Kerckhoffs\'s Principle rejects "security through obscurity"—open, peer-reviewed algorithms (like AES) with secret keys are far stronger than secret proprietary ciphers.'),

  mk(18, 'Collision Resistance', 'Medium',
    'Why were MD5 and SHA-1 deprecated for digital signatures and X.509 certificates?',
    [
      'Practical collision attacks allow attackers to craft two different inputs that produce the exact same hash digest',
      'They produce hashes too large to fit inside TCP packets',
      'They require a paid license from NIST',
      'They only run on 16-bit processors',
    ], 0,
    'Collision resistance is essential for signatures; attackers have demonstrated practical MD5 and SHA-1 collisions (e.g., SHAttered), enabling forged certificate signatures.'),

  mk(19, 'Key Management', 'Medium',
    'What is the purpose of a Hardware Security Module (HSM) in an enterprise PKI?',
    [
      'To generate, store, and use cryptographic private keys inside tamper-resistant hardware so keys never leave in plaintext',
      'To accelerate Wi-Fi signal strength across a campus',
      'To scan incoming emails for phishing links',
      'To store plaintext user passwords for fast SSO logins',
    ], 0,
    'FIPS 140-2/3 validated HSMs protect root CA and signing private keys inside tamper-evident/tamper-responsive hardware boundaries.'),

  mk(20, 'Certificate Types', 'Medium',
    'What is the primary security risk of deploying a single wildcard TLS certificate (`*.example.com`) across dozens of unrelated servers?',
    [
      'If any single server\'s private key is compromised, the attacker can impersonate EVERY subdomain under `example.com`',
      'Wildcard certificates do not support HTTPS on port 443',
      'Wildcard certificates cannot use SHA-256',
      'Browsers refuse to trust wildcard certificates issued by public CAs',
    ], 0,
    'Sharing one wildcard private key across many hosts expands blast radius; compromising one low-security test server compromises the entire domain namespace.'),

  mk(21, 'Initialization Vectors', 'Medium',
    'What is the role of an Initialization Vector (IV) or nonce in cipher modes like AES-CBC and AES-GCM?',
    [
      'To ensure that encrypting the same plaintext multiple times with the same key produces different ciphertext',
      'To replace the secret encryption key so keys do not need to be shared',
      'To compress the plaintext before encryption',
      'To authenticate the server\'s DNS name',
    ], 0,
    'Random/unique IVs or nonces introduce semantic security so repeated plaintexts do not yield identical ciphertexts.'),

  mk(22, 'Key Exchange', 'Medium',
    'What problem does the Diffie-Hellman key exchange algorithm solve?',
    [
      'Allowing two parties to establish a shared secret key over an insecure public channel without ever transmitting the secret itself',
      'Compressing X.509 certificates to fit in a single UDP packet',
      'Hashing passwords without needing a salt',
      'Scanning networks for open TCP ports',
    ], 0,
    'Diffie-Hellman uses modular arithmetic (or elliptic curves in ECDH) so two parties agree on a shared secret over an eavesdropped channel; combining it with signatures prevents MITM.'),

  mk(23, 'Encoding vs Encryption', 'Medium',
    'A junior developer claims a REST API token is "encrypted" because it looks like `eyJhbGciOiJIUzI1NiJ9...` (Base64URL). Why is this statement wrong?',
    [
      'Base64URL is a reversible encoding scheme with no secret key—anyone can decode it instantly to read the plaintext payload',
      'Base64URL uses a 56-bit DES key that can be brute-forced in 1 hour',
      'Base64URL only encrypts numeric characters',
      'Base64URL requires an HSM to decode',
    ], 0,
    'Encoding (Base64, URL encoding, Hex) transforms data format for transport without providing confidentiality; standard JWT payloads are merely Base64URL-encoded and signed, not encrypted (unless JWE is used).'),

  mk(24, 'Entropy Calculation', 'Medium',
    'How many bits of entropy does a truly random 8-character password drawn uniformly from 64 possible symbols have?',
    [
      '48 bits',
      '64 bits',
      '32 bits',
      '512 bits',
    ], 0,
    'Entropy H = L × log2(N). Since log2(64) = 6 bits per character, an 8-character password has 8 × 6 = 48 bits of entropy.',
    ['Alphabet size N = 64 → log2(64) = 6 bits/char', 'Length L = 8 characters', 'Total entropy = 8 × 6 = 48 bits']),

  // HARD (21)
  mk(25, 'AEAD Modes', 'Hard',
    'Why is AES-GCM (Galois/Counter Mode) preferred over unauthenticated AES-CBC in modern protocols like TLS 1.3?',
    [
      'AES-GCM is an AEAD mode providing both confidentiality and integrity/authenticity in one pass, preventing padding oracle and bit-flipping attacks',
      'AES-GCM does not require a nonce or IV',
      'AES-GCM works without any secret key',
      'AES-GCM automatically converts symmetric keys into RSA keys',
    ], 0,
    'Unauthenticated CBC is vulnerable to chosen-ciphertext padding oracle attacks (e.g., POODLE/Lucky13); AEAD modes like AES-GCM and ChaCha20-Poly1305 authenticate ciphertext + associated data.'),

  mk(26, 'Nonce Reuse', 'Hard',
    'What catastrophic failure occurs if an application reuses the SAME nonce with the SAME key in AES-GCM or ChaCha20-Poly1305?',
    [
      'XORing the two ciphertexts cancels the keystream (revealing plaintext XORs) and in AES-GCM exposes the GHASH authentication key, allowing arbitrary forgery',
      'The decryption merely runs 10% slower',
      'Only the last byte of the message is exposed',
      'The cipher automatically upgrades from 128-bit to 256-bit keys',
    ], 0,
    'Stream/CTR-based AEAD ciphers depend strictly on nonce uniqueness; reusing a (key, nonce) pair destroys confidentiality (two-time pad) and breaks GCM\'s polynomial MAC key.'),

  mk(27, 'Padding Oracle Attacks', 'Hard',
    'What application behavior enables a CBC Padding Oracle attack?',
    [
      'Returning distinguishable error messages or timing differences when decrypted ciphertext has invalid PKCS#7 padding vs. valid padding',
      'Using a 256-bit AES key instead of 128-bit',
      'Enforcing HTTPS with HSTS',
      'Generating random IVs with a CSPRNG',
    ], 0,
    'If a server leaks whether padding was valid (an "oracle"), an attacker can iteratively modify ciphertext bytes to decrypt arbitrary blocks without knowing the key.'),

  mk(28, 'TLS 1.3 Improvements', 'Hard',
    'Which major security and performance changes were introduced in TLS 1.3 (RFC 8446) compared to TLS 1.2?',
    [
      'Mandatory Perfect Forward Secrecy (ephemeral key exchange only), removal of weak ciphers/SHA-1/static RSA, encrypted certificates, and a 1-RTT handshake',
      'Reintroduction of RC4 and MD5 for backwards compatibility with legacy browsers',
      'Removal of digital certificates in favor of pre-shared plaintext passwords',
      'Switching TLS exclusively to ICMP packets',
    ], 0,
    'TLS 1.3 stripped legacy vulnerable algorithms, mandated AEAD + ephemeral key exchange (PFS), encrypted handshake messages after ServerHello, and cut handshake latency to 1-RTT.'),

  mk(29, 'Certificate Transparency', 'Hard',
    'How does Certificate Transparency (CT) help domain owners detect fraudulent or mis-issued TLS certificates?',
    [
      'Public CAs must submit issued certificates to public, cryptographically append-only CT logs, enabling automated monitoring for unauthorized certs',
      'CT encrypts all X.509 certificates so only the domain owner can read them',
      'CT eliminates the need for Certificate Authorities completely',
      'CT replaces DNS with blockchain records',
    ], 0,
    'Browsers require Signed Certificate Timestamps (SCTs) proving a cert is in public CT logs, making covertly mis-issued certificates immediately visible to domain monitors.'),

  mk(30, 'Key Wrapping & Envelope Encryption', 'Hard',
    'How does Envelope Encryption work in cloud KMS architectures (e.g., AWS KMS / Azure Key Vault)?',
    [
      'Data is encrypted locally with a fast Data Encryption Key (DEK), and only the DEK is encrypted ("wrapped") by a Key Encryption Key (KEK) stored inside the KMS/HSM',
      'The entire multi-terabyte database is streamed through the HSM for every query',
      'The DEK is stored in plaintext inside the application source code',
      'Public keys are mailed physically to cloud customers',
    ], 0,
    'Envelope encryption combines HSM-grade protection for the root KEK with high-speed local symmetric encryption via unique DEKs, simplifying key rotation.'),

  mk(31, 'MAC-then-Encrypt vs Encrypt-then-MAC', 'Hard',
    'When combining an unauthenticated cipher with an HMAC, why is Encrypt-then-MAC (EtM) cryptographically superior to MAC-then-Encrypt (MtE)?',
    [
      'EtM verifies the ciphertext\'s integrity BEFORE attempting decryption, preventing chosen-ciphertext and padding oracle attacks against the decryption routine',
      'EtM uses half as much bandwidth as MtE',
      'MtE cannot use SHA-256',
      'EtM eliminates the need for an Initialization Vector',
    ], 0,
    'Validating the MAC over the ciphertext + IV before decrypting ensures malformed attacker-crafted ciphertexts are rejected immediately without ever touching the padding/decryption logic.'),

  mk(32, 'Birthday Attack', 'Hard',
    'According to the Birthday Paradox, approximately how many hash evaluations are needed to find a collision in an n-bit cryptographic hash function?',
    [
      '2^(n/2) evaluations',
      '2^n evaluations',
      'n^2 evaluations',
      '2^(n−1) evaluations',
    ], 0,
    'Due to the birthday bound, collision resistance of an n-bit hash is only 2^(n/2) (e.g., 2^128 operations for SHA-256, vs. only 2^64 for 128-bit MD5).'),

  mk(33, 'Length Extension Attacks', 'Hard',
    'Why is constructing a naive MAC as `SHA256(secret || message)` vulnerable, whereas `HMAC-SHA256` or `SHA-3` is safe?',
    [
      'Merkle-Damgård hashes (MD5, SHA-1, SHA-256) are vulnerable to length-extension attacks where an attacker appends data and computes a valid digest without knowing the secret',
      'SHA-256 cannot hash strings longer than 64 bytes',
      'Concatenation strips the secret key automatically',
      'SHA-3 encrypts the message instead of hashing it',
    ], 0,
    'Because SHA-256\'s output exposes its internal state, knowing `SHA256(secret || msg)` and `len(secret)` lets an attacker compute `SHA256(secret || msg || padding || extra)`. HMAC\'s nested two-pass design and SHA-3\'s sponge construction prevent this.'),

  mk(34, 'PKI Trust Chains', 'Hard',
    'Why do enterprises keep their Root CA offline in a vault and issue day-to-day certificates from an Intermediate (Issuing) CA?',
    [
      'If an online Intermediate CA is compromised, the offline Root CA can revoke it and issue a new intermediate without replacing the root trust store on every device',
      'Root CAs cannot mathematically sign end-entity certificates',
      'Intermediate CAs do not require private keys',
      'Browsers reject certificates signed directly by a Root CA',
    ], 0,
    'Keeping the Root CA air-gapped minimizes exposure of the ultimate trust anchor while enabling rapid recovery if an online issuing CA is breached.'),

  mk(35, 'Split Knowledge & M-of-N', 'Hard',
    'A bank protects its master Root CA recovery key using Shamir\'s Secret Sharing with a 3-of-5 threshold. What security property does this achieve?',
    [
      'Any 3 executives can reconstruct the key (availability), while 1 or 2 colluding executives learn zero information about the key (confidentiality/dual control)',
      'All 5 executives must be present, and losing 1 share destroys the key permanently',
      'Any single executive can decrypt the key during emergencies',
      'The key is split into 5 plaintext substrings stored in email',
    ], 0,
    'Shamir\'s Secret Sharing uses polynomial interpolation over a finite field so fewer than M shares reveal mathematically zero information, while any M of N shares recover the secret.'),

  mk(36, 'RSA Pitfalls', 'Hard',
    'Why must raw ("textbook") RSA NEVER be used without a randomized padding scheme like OAEP (for encryption) or PSS (for signatures)?',
    [
      'Textbook RSA is deterministic and malleable, enabling chosen-ciphertext attacks, small-exponent cube-root attacks, and signature forgery',
      'Textbook RSA cannot handle keys larger than 512 bits',
      'OAEP converts RSA into a symmetric stream cipher',
      'Textbook RSA requires an internet connection to a CA for every block',
    ], 0,
    'Without randomized padding (OAEP/PSS), encrypting the same message yields the same ciphertext and multiplicative malleability lets attackers forge messages/signatures.'),

  mk(37, 'Perfect Forward Secrecy', 'Hard',
    'An adversary records a company\'s encrypted TLS traffic today and steals the server\'s private key two years later ("harvest now, decrypt later"). What property prevents them from decrypting the past traffic?',
    [
      'Perfect Forward Secrecy (PFS) via ephemeral key exchange (ECDHE/DHE)',
      'Using AES-ECB mode',
      'Static RSA key exchange',
      'Extending the certificate validity to 10 years',
    ], 0,
    'PFS generates temporary session keys discarded immediately after the session; compromising the long-term identity key years later cannot recover past ephemeral session keys.'),

  mk(38, 'CSPRNG', 'Hard',
    'Why is using a standard non-cryptographic PRNG (like `Math.random()` or C\'s `rand()`) to generate session tokens or encryption keys a critical vulnerability?',
    [
      'Non-cryptographic PRNGs have predictable internal state; observing a few outputs lets an attacker predict past and future tokens/keys',
      'Non-cryptographic PRNGs only output even numbers',
      'Non-cryptographic PRNGs are too slow for web servers',
      'Browsers block `Math.random()` over HTTPS',
    ], 0,
    'Cryptographic keys, IVs, and session IDs must be generated by a CSPRNG (e.g., OS `/dev/urandom`, `crypto.getRandomValues`, `crypto.randomBytes`) that is computationally indistinguishable from true randomness.'),

  mk(39, 'Certificate Pinning & CAA', 'Hard',
    'How does a DNS CAA (Certification Authority Authorization) record strengthen an organization\'s PKI posture?',
    [
      'It publishes in DNS exactly which Certificate Authorities are authorized to issue TLS certificates for that domain, blocking unauthorized CAs from issuing certs',
      'It replaces TLS with DNSSEC',
      'It automatically renews expired certificates every 30 days',
      'It hides all subdomains from attackers',
    ], 0,
    'Public CAs are required by CA/Browser Forum rules to check DNS CAA records before issuing a certificate and must refuse issuance if not listed.'),

  mk(40, 'Quantum Threats', 'Hard',
    'How does Shor\'s algorithm versus Grover\'s algorithm impact current cryptographic algorithms on a large-scale fault-tolerant quantum computer?',
    [
      'Shor\'s algorithm completely breaks RSA, DH, and ECC in polynomial time, whereas Grover\'s algorithm only halves symmetric key strength (AES-256 retains ~128-bit security)',
      'Grover\'s algorithm breaks RSA, whereas Shor\'s algorithm breaks AES-256',
      'Both algorithms completely break SHA-256 and AES-256 instantaneously',
      'Quantum computers only affect password hashing and not public-key crypto',
    ], 0,
    'Shor\'s algorithm solves integer factorization and discrete logs exponentially faster (breaking RSA/ECC), driving NIST\'s Post-Quantum Cryptography standards (ML-KEM / ML-DSA); Grover\'s quadratic speedup is mitigated by doubling symmetric key sizes (AES-256).'),

  mk(41, 'Key Stretching Math', 'Hard',
    'An attacker\'s GPU rig can test 10^10 (10 billion) raw SHA-256 hashes per second, or 10^4 (10,000) Argon2id hashes per second. How many times slower is cracking an Argon2id password hash compared to raw SHA-256?',
    [
      '1,000,000 times slower (10^6×)',
      '1,000 times slower (10^3×)',
      '100 times slower (10^2×)',
      '10,000,000,000 times slower (10^10×)',
    ], 0,
    'Dividing the cracking speeds: 10^10 / 10^4 = 10^6 = 1,000,000× slower, turning a 1-minute raw SHA-256 crack into nearly 2 years against Argon2id.',
    ['Speed ratio = 10^10 / 10^4 = 10^6', '10^6 = 1,000,000 times slower']),

  mk(42, 'S/MIME & PGP', 'Hard',
    'How does PGP\'s "Web of Trust" differ from X.509\'s hierarchical PKI model?',
    [
      'PGP relies on decentralized peer-to-peer key signing among users, whereas X.509 relies on centralized trusted Certificate Authorities',
      'PGP uses only symmetric encryption, whereas X.509 uses only hashing',
      'PGP does not support digital signatures',
      'X.509 requires users to meet in person at key-signing parties',
    ], 0,
    'In PGP\'s Web of Trust, individuals sign each other\'s public keys to vouch for identity without a centralized CA hierarchy.'),

  mk(43, 'Side-Channel Attacks', 'Hard',
    'Why must cryptographic signature and HMAC comparisons use a constant-time comparison function (like `crypto.timingSafeEqual`) instead of standard `===` string equality?',
    [
      'Standard equality exits on the first mismatched byte, leaking timing differences that let attackers forge valid HMAC tags byte-by-byte',
      'Standard `===` cannot compare hexadecimal strings in JavaScript',
      'Constant-time comparison encrypts the two strings before comparing',
      'Standard equality converts uppercase letters to lowercase',
    ], 0,
    'Short-circuiting byte comparisons create measurable nanosecond/microsecond timing side channels that attackers average over repeated requests to guess a valid MAC one byte at a time.'),

  mk(44, 'Zero-Knowledge Proofs', 'Hard',
    'What does a Zero-Knowledge Proof (ZKP) allow a prover to accomplish?',
    [
      'Convince a verifier that a statement is true (or that the prover knows a secret) without revealing ANY information about the secret itself',
      'Encrypt a database so even authorized administrators cannot query it',
      'Bypass TLS certificate validation on untrusted Wi-Fi',
      'Crack RSA keys without knowing the modulus',
    ], 0,
    'ZKPs satisfy completeness, soundness, and zero-knowledge—used in PAKE protocols (like WPA3-SAE) and privacy-preserving authentication.'),

  mk(45, 'HSTS & Downgrade', 'Hard',
    'How does HTTP Strict Transport Security (HSTS) with `preload` protect users against SSL-stripping MITM attacks?',
    [
      'Browsers refuse to make plaintext HTTP requests to the domain—even on the very first visit—forcing HTTPS before any packet leaves the device',
      'HSTS encrypts DNS queries over port 853',
      'HSTS disables TLS 1.3 so legacy proxies can inspect traffic',
      'HSTS rotates the server\'s RSA private key every hour',
    ], 0,
    'Without HSTS preload, an attacker on public Wi-Fi can intercept the initial `http://` request before the server\'s 301 redirect; preloaded HSTS hardcodes HTTPS-only in browsers.'),

  // VERY HARD (15)
  mk(46, 'Post-Quantum Cryptography', 'Very Hard',
    'Which NIST-standardized Post-Quantum Cryptography (PQC) algorithm family replaces ECDH/RSA for key encapsulation (FIPS 203), and what hard mathematical problem underlies it?',
    [
      'ML-KEM (formerly CRYSTALS-Kyber), based on Module Learning With Errors (lattice-based cryptography)',
      'AES-512, based on integer factorization',
      'SHA-3-512, based on elliptic curves',
      'Blowfish-PQ, based on discrete logarithms',
    ], 0,
    'NIST standardized ML-KEM (FIPS 203) for key encapsulation and ML-DSA (FIPS 204) for signatures—both built on structured lattices (MLWE) believed resistant to Shor\'s algorithm.'),

  mk(47, 'ECDSA Nonce Bias', 'Very Hard',
    'What happens if a signer reuses the SAME ephemeral random value `k` across two different ECDSA signatures using the same private key?',
    [
      'Anyone observing the two signatures can algebraically solve for `k` and immediately recover the signer\'s permanent PRIVATE key',
      'Only the second message\'s hash becomes invalid',
      'The signature simply becomes 2 bytes longer',
      'Nothing, because ECDSA does not depend on `k` being secret',
    ], 0,
    'ECDSA nonce reuse (famous in the 2010 PlayStation 3 hack and several Bitcoin thefts) leaks the private key via elementary modular algebra. RFC 6979 deterministic nonces or Ed25519 eliminate this risk.'),

  mk(48, 'Bleichenbacher / RSA-PKCS#1 v1.5', 'Very Hard',
    'Why does TLS 1.3 ban RSA PKCS#1 v1.5 encryption entirely, whereas RSA-OAEP remains safe?',
    [
      'PKCS#1 v1.5 is vulnerable to adaptive chosen-ciphertext padding oracle attacks (Bleichenbacher / ROBOT) that recover decrypted premaster secrets or forge signatures',
      'PKCS#1 v1.5 cannot support keys longer than 1024 bits',
      'OAEP uses symmetric AES keys instead of primes',
      'PKCS#1 v1.5 requires MD5',
    ], 0,
    'Bleichenbacher\'s 1998 attack (and modern ROBOT variants) exploits subtle error/timing differences in PKCS#1 v1.5 decryption to recover plaintext in thousands of queries; OAEP is provably IND-CCA2 secure.'),

  mk(49, 'Homomorphic Encryption', 'Very Hard',
    'What unique capability does Fully Homomorphic Encryption (FHE) provide for cloud computing?',
    [
      'Performing arbitrary computations directly on encrypted ciphertexts so the cloud returns an encrypted result without ever seeing the plaintext data or decryption key',
      'Encrypting network packets at 100 Gbps with zero CPU overhead',
      'Eliminating the need for TLS certificates on web APIs',
      'Compressing encrypted databases to 10% of their original size',
    ], 0,
    'FHE protects data IN USE on untrusted servers by allowing addition and multiplication directly on ciphertexts, though with significant computational overhead today.'),

  mk(50, 'Diffie-Hellman Subgroup Attacks', 'Very Hard',
    'Why did the Logjam attack succeed against legacy TLS servers supporting 512-bit Export Diffie-Hellman (DHE_EXPORT)?',
    [
      'A MITM downgraded the handshake to 512-bit DH, where precomputation on common fixed primes let attackers compute discrete logs in minutes to recover session keys',
      'The attackers guessed the server\'s AES-256 key using rainbow tables',
      'Browsers sent the user\'s private key in plaintext HTTP headers',
      'SHA-256 produced identical digests for all TLS handshakes',
    ], 0,
    'Logjam exploited weak 512-bit DH groups and widely reused primes via the Number Field Sieve precomputation step; modern TLS requires ≥2048-bit DH or ECDHE (X25519 / P-256).'),

  mk(51, 'Key Compromise & CRL/OCSP', 'Very Hard',
    'Why do modern browsers often "soft-fail" when an OCSP responder is unreachable, and what mechanism prevents a MITM from silently blocking OCSP to use a revoked certificate?',
    [
      'Soft-fail avoids breaking the web during CA outages; OCSP Must-Staple (X.509 extension) forces the browser to hard-fail if a valid stapled OCSP response is missing',
      'Browsers soft-fail because OCSP uses UDP; DNSSEC prevents blocking',
      'Soft-fail only applies to self-signed certs; HSTS prevents blocking',
      'Browsers never soft-fail; they always drop connections immediately',
    ], 0,
    'Because a MITM can simply drop OCSP requests to trigger soft-fail, the TLS Feature extension (`OCSP Must-Staple`) tells browsers to reject the cert unless a valid stapled OCSP proof is presented.'),

  mk(52, 'Cryptographic Agility', 'Very Hard',
    'What does "Cryptographic Agility" mean in enterprise security architecture?',
    [
      'Designing protocols, APIs, and key management so organizations can rapidly swap out deprecated algorithms (e.g., migrating RSA → ML-KEM) without rewriting applications',
      'Running encryption exclusively on mobile GPUs',
      'Allowing users to choose their own cipher mode in a browser dropdown',
      'Reusing the same AES key across multiple microservices for speed',
    ], 0,
    'Crypto-agility decouples algorithm selection and key lifecycle from business logic, ensuring smooth transitions when algorithms weaken or PQC migration is mandated.'),

  mk(53, 'Symmetric Key Space Math', 'Very Hard',
    'If a brute-force machine can test 2^64 keys per second, how many times larger is the AES-256 key space than the AES-128 key space?',
    [
      '2^128 times larger (approximately 3.4 × 10^38 times larger)',
      '2 times larger',
      '128 times larger',
      '2^256 times larger',
    ], 0,
    'Every extra bit doubles the key space: 2^256 / 2^128 = 2^(256−128) = 2^128 ≈ 3.4 × 10^38 times larger—not merely twice as large!',
    ['AES-128 key space = 2^128', 'AES-256 key space = 2^256', 'Ratio = 2^256 / 2^128 = 2^128 ≈ 3.4 × 10^38']),

  mk(54, 'CRIME & BREACH Attacks', 'Very Hard',
    'Why was TLS-level compression disabled in TLS 1.3, and how do CRIME/BREACH attacks still threaten HTTPS applications?',
    [
      'Compression leaks secret length via ciphertext size differences when attacker-controlled input is compressed alongside secrets (cookies/CSRF tokens)',
      'Compression corrupts AES-GCM authentication tags',
      'Compression doubles the TLS handshake round trips',
      'Compression exposes the server\'s RSA private key in the first packet',
    ], 0,
    'Because compression shortens repeated strings, injecting guesses alongside a secret token and observing ciphertext length lets an attacker extract secrets byte-by-byte (mitigated by masking CSRF tokens / disabling HTTP compression on secret-bearing responses).'),

  mk(55, 'Hardware Root of Trust', 'Very Hard',
    'How does a TPM 2.0 (Trusted Platform Module) enable Measured Boot and BitLocker key sealing?',
    [
      'Boot components are hashed sequentially into Platform Configuration Registers (PCRs); the TPM only unseals the disk key if current PCR values match the untampered baseline',
      'The TPM replaces the CPU during OS startup to run antivirus scans',
      'The TPM uploads the disk encryption key to Microsoft over HTTPS on every boot',
      'The TPM disables UEFI firmware updates permanently',
    ], 0,
    'PCR extension (`PCR_new = Hash(PCR_old || measurement)`) cryptographically records the exact boot chain; any rootkit or tampered bootloader alters the PCRs and prevents the TPM from releasing the BitLocker VMK.'),

  mk(56, 'Key Separation Principle', 'Very Hard',
    'Why is it a cryptographic anti-pattern to use the exact same key pair for BOTH encryption and digital signatures?',
    [
      'Cross-protocol attacks can trick a signing oracle into decrypting ciphertext (or vice versa), and key lifecycle requirements differ (encryption keys need escrow/recovery; signing keys must never be escrowed)',
      'Asymmetric algorithms cannot mathematically perform both operations',
      'X.509 certificates forbid using RSA keys for encryption',
      'Using one key pair doubles TLS bandwidth consumption',
    ], 0,
    'Key separation prevents cross-protocol algebraic abuse and aligns with lifecycle policy: lost encryption keys need backup recovery to read archived data, while escrowing signing keys undermines non-repudiation.'),

  mk(57, 'TLS 0-RTT Replay', 'Very Hard',
    'TLS 1.3 introduced optional 0-RTT Early Data to cut latency on resumed sessions. What security vulnerability does 0-RTT introduce if enabled on state-changing HTTP endpoints (like `/api/transfer`)?',
    [
      '0-RTT early data lacks replay protection, allowing a network attacker to capture and replay the encrypted request multiple times',
      '0-RTT sends early data in plaintext without encryption',
      '0-RTT disables server certificate validation permanently',
      '0-RTT exposes the server\'s long-term private key',
    ], 0,
    'Because 0-RTT data is sent before a fresh server nonce is received, an attacker can replay it; 0-RTT must only be allowed on strictly idempotent/safe requests (like GET) or paired with single-use anti-replay tokens.'),

  mk(58, 'Confidential Computing', 'Very Hard',
    'What threat model do hardware Trusted Execution Environments (TEEs) like Intel TDX or AMD SEV-SNP address that disk encryption and TLS cannot?',
    [
      'Protecting data IN USE (in RAM/CPU) from a compromised hypervisor, malicious cloud host admin, or physical memory-dump attack',
      'Preventing phishing emails from reaching employee inboxes',
      'Stopping Layer 7 DDoS floods against public websites',
      'Replacing password hashing in web applications',
    ], 0,
    'Disk encryption protects data at rest and TLS protects data in transit; TEEs encrypt guest VM memory with hardware-managed keys and provide remote cryptographic attestation to protect data in use.'),

  mk(59, 'Merkle Trees & Integrity', 'Very Hard',
    'Why do Certificate Transparency logs and Git repositories use Merkle hash trees rather than a single flat SHA-256 hash over all records?',
    [
      'Merkle trees allow verifying inclusion and append-only consistency of any record in O(log n) proof size without downloading the entire dataset',
      'Merkle trees encrypt each record with a unique AES key',
      'Merkle trees eliminate the need for collision-resistant hash functions',
      'Merkle trees automatically compress binary files by 50%',
    ], 0,
    'A Merkle tree hashes pairs of child nodes up to a single root hash, enabling compact logarithmic-size inclusion proofs and tamper-evident append-only verification.'),

  mk(60, 'Key Derivation & HKDF', 'Very Hard',
    'What is the difference between a Password-Based KDF (like Argon2id) and a Key-Based KDF (like HKDF used in TLS 1.3)?',
    [
      'Argon2id is intentionally slow/memory-hard to strengthen low-entropy human passwords, whereas HKDF is fast and extracts/expands high-entropy secrets (like ECDHE output) into multiple independent subkeys',
      'HKDF is used to hash user passwords in SQL databases, whereas Argon2id is used in TLS',
      'HKDF does not use cryptographic hash functions',
      'Argon2id generates asymmetric RSA key pairs',
    ], 0,
    'HKDF (HMAC-based Extract-and-Expand KDF) derives distinct encryption, IV, and traffic keys from high-entropy shared secrets without adding unnecessary slowdown.'),
];
