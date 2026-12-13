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
  id: `cyb-net-${String(n).padStart(3, '0')}`,
  event: 'cybersecurity',
  topic: 'Network Security & Defense',
  subtopic,
  difficulty,
  question,
  choices,
  correctIndex,
  explanation,
  ...(calculationSteps ? { calculationSteps } : {}),
});

export const CYB_NETWORK_SECURITY: Question[] = [
  // EASY (9)
  mk(1, 'Firewalls', 'Easy',
    'What is the primary purpose of a network firewall deployed at an organization\'s perimeter?',
    [
      'To filter inbound and outbound network traffic based on defined security rules',
      'To compress web traffic so pages load faster over slow links',
      'To assign dynamic IP addresses to newly connected laptops',
      'To permanently archive employee emails for legal discovery',
    ], 0,
    'A firewall inspects packets or sessions against an access control policy and allows or blocks traffic accordingly to enforce network boundaries.'),

  mk(2, 'Network Segmentation', 'Easy',
    'Why do organizations place public-facing web servers inside a DMZ (demilitarized zone / screened subnet) rather than directly on the internal LAN?',
    [
      'To isolate public-facing services so a compromised server cannot directly access internal systems',
      'To eliminate the need for TLS certificates on web servers',
      'To allow employees to bypass authentication when working remotely',
      'To increase wireless signal range across office floors',
    ], 0,
    'A DMZ creates a buffer subnet between the untrusted internet and the trusted internal network, limiting blast radius if a public server is breached.'),

  mk(3, 'VPNs', 'Easy',
    'How does a Virtual Private Network (VPN) protect remote employees working on public coffee-shop Wi-Fi?',
    [
      'By creating an encrypted tunnel between the endpoint and the corporate network',
      'By disabling all Wi-Fi radios on nearby devices',
      'By removing the need for usernames and passwords on corporate apps',
      'By converting TCP packets into unencrypted UDP broadcasts',
    ], 0,
    'A VPN encapsulates and encrypts traffic across untrusted networks so eavesdroppers on the local Wi-Fi cannot read or tamper with corporate communications.'),

  mk(4, 'IDS vs IPS', 'Easy',
    'What is the key operational difference between a Network Intrusion Detection System (NIDS) and a Network Intrusion Prevention System (NIPS)?',
    [
      'A NIDS monitors and alerts passively, whereas a NIPS sits inline and can actively drop malicious traffic',
      'A NIDS encrypts network traffic, whereas a NIPS decrypts email attachments',
      'A NIDS operates only on wireless networks, whereas a NIPS operates only on fiber cables',
      'A NIDS requires no signatures, whereas a NIPS cannot detect anomalies',
    ], 0,
    'NIDS devices typically inspect mirrored traffic from a SPAN/TAP port and generate alerts, while NIPS devices sit inline to block or drop malicious packets in real time.'),

  mk(5, 'Wireless Security', 'Easy',
    'Which Wi-Fi security standard is currently recommended as the strongest protection for modern wireless networks?',
    [
      'WPA3',
      'WEP',
      'Open SSID with MAC filtering only',
      'WPA-TKIP',
    ], 0,
    'WPA3 replaces WPA2\'s vulnerable four-way handshake with Simultaneous Authentication of Equals (SAE) and mandates Protected Management Frames (PMF).'),

  mk(6, 'Secure Protocols', 'Easy',
    'Which protocol should replace Telnet for remote command-line administration of routers and Linux servers?',
    [
      'SSH (Secure Shell)',
      'FTP (File Transfer Protocol)',
      'SNMPv1',
      'HTTP',
    ], 0,
    'Telnet transmits credentials and commands in plaintext over TCP port 23, whereas SSH (port 22) provides strong encryption and host authentication.'),

  mk(7, 'Network Controls', 'Easy',
    'What does an "implicit deny" rule at the bottom of a firewall Access Control List (ACL) do?',
    [
      'Automatically drops any traffic that did not match an explicit permit rule above it',
      'Automatically allows all outbound traffic during business hours',
      'Logs all traffic without blocking any connections',
      'Resets the firewall configuration to factory defaults after a reboot',
    ], 0,
    'An implicit deny enforces a default-deny (allowlist) posture: if a packet does not match any preceding allow rule, it is dropped.'),

  mk(8, 'Network Architecture', 'Easy',
    'What is the primary security benefit of placing IoT printers and security cameras on a separate VLAN from corporate workstations?',
    [
      'It restricts lateral movement so a compromised IoT device cannot easily reach sensitive workstations or servers',
      'It doubles the physical Ethernet cable speed of each device',
      'It automatically patches firmware on every IoT device',
      'It allows IoT devices to operate without IP addresses',
    ], 0,
    'VLAN segmentation separates broadcast domains and allows firewall/ACL policies between segments, containing breaches on low-trust IoT devices.'),

  mk(9, 'Port Security', 'Easy',
    'Which TCP port is the standard default for HTTPS encrypted web traffic?',
    [
      '443',
      '21',
      '25',
      '110',
    ], 0,
    'HTTPS uses TCP port 443 by default (wrapping HTTP inside TLS), whereas 21 is FTP, 25 is SMTP, and 110 is POP3.'),

  // MEDIUM (15)
  mk(10, 'Firewalls', 'Medium',
    'How does a stateful inspection firewall improve upon a basic stateless packet-filtering firewall?',
    [
      'It tracks active connection state tables so return traffic for legitimate outbound sessions is permitted dynamically',
      'It replaces all Layer 3 routing protocols with static ARP entries',
      'It inspects only MAC addresses and ignores TCP/UDP ports',
      'It removes the need for any outbound rules on the firewall',
    ], 0,
    'Stateful firewalls maintain a state table of TCP handshakes and active sessions, preventing attackers from spoofing unsolicited return packets through static high-port rules.'),

  mk(11, 'Zero Trust', 'Medium',
    'Which principle best defines a Zero Trust Network Architecture (ZTNA)?',
    [
      'Never trust by network location; continuously verify identity, device posture, and least-privilege context for every request',
      'Trust every device once it passes the perimeter VPN gateway',
      'Block all cloud SaaS applications and keep all workloads on-premises',
      'Allow unrestricted east-west traffic inside the data center while blocking north-south traffic',
    ], 0,
    'Zero Trust eliminates implicit trust based on being inside the corporate LAN or VPN, enforcing per-session authentication, authorization, and microsegmentation.'),

  mk(12, 'Network Access Control', 'Medium',
    'In an IEEE 802.1X Network Access Control deployment, what are the three core roles?',
    [
      'Supplicant, Authenticator, and Authentication Server',
      'Publisher, Subscriber, and Broker',
      'Client, Proxy, and Load Balancer',
      'Initiator, Responder, and Certificate Authority',
    ], 0,
    'In 802.1X, the endpoint is the Supplicant, the switch or wireless AP is the Authenticator, and a backend RADIUS server acts as the Authentication Server.'),

  mk(13, 'DNS Security', 'Medium',
    'What security threat is DNSSEC specifically designed to prevent?',
    [
      'DNS cache poisoning and forged DNS responses through cryptographic signing of DNS records',
      'DDoS amplification attacks against NTP servers',
      'Eavesdropping on DNS queries by encrypting them over HTTPS',
      'SQL injection against web application login forms',
    ], 0,
    'DNSSEC adds cryptographic signatures (RRSIG/DNSKEY) to DNS records to guarantee origin authenticity and integrity, though it does not encrypt queries (unlike DoH/DoT).'),

  mk(14, 'VPN Protocols', 'Medium',
    'Which IPsec protocol provides BOTH payload encryption (confidentiality) and integrity/authentication?',
    [
      'ESP (Encapsulating Security Payload)',
      'AH (Authentication Header)',
      'GRE (Generic Routing Encapsulation)',
      'L2TP without IPsec',
    ], 0,
    'IPsec ESP encrypts and authenticates packet payloads, whereas AH provides integrity and origin authentication without encrypting the payload.'),

  mk(15, 'Switch Security', 'Medium',
    'An attacker plugs a rogue switch into an unused wall jack in a conference room and advertises a lower Bridge Priority to become the root bridge. Which switch feature mitigates this attack?',
    [
      'BPDU Guard and Root Guard',
      'Port Mirroring (SPAN)',
      'Link Aggregation (LACP)',
      'Jumbo Frames',
    ], 0,
    'BPDU Guard shuts down access ports that receive unexpected Spanning Tree BPDUs, and Root Guard prevents unauthorized switches from becoming the STP root bridge.'),

  mk(16, 'Layer 2 Attacks', 'Medium',
    'Which switch security feature validates ARP packets against a trusted DHCP snooping binding table to stop ARP spoofing?',
    [
      'Dynamic ARP Inspection (DAI)',
      'Split Horizon',
      'NAT Overload (PAT)',
      'ICMP Redirect Filtering',
    ], 0,
    'DAI intercepts ARP requests/replies on untrusted ports and drops any packet whose IP-to-MAC mapping does not match the DHCP snooping database.'),

  mk(17, 'Network Monitoring', 'Medium',
    'Why do security teams prefer a hardware Network TAP over a switch SPAN port when feeding a high-throughput NIDS sensor?',
    [
      'A TAP copies full-duplex traffic at line rate without dropping packets or consuming switch CPU',
      'A TAP automatically decrypts TLS 1.3 sessions without private keys',
      'A TAP blocks malicious packets inline like a firewall',
      'A TAP eliminates the need for IP addresses on the monitoring sensor',
    ], 0,
    'SPAN ports can drop packets under heavy load and strip malformed Layer 1/2 frames, whereas a dedicated TAP passively mirrors every bit at line rate.'),

  mk(18, 'Firewalls', 'Medium',
    'What capability distinguishes a Next-Generation Firewall (NGFW) from a traditional Layer 3/4 stateful firewall?',
    [
      'Application-layer (Layer 7) awareness, integrated IPS, and user/identity-based policy enforcement',
      'Support for Ethernet twisted-pair cables',
      'Ability to route IPv4 packets using a default gateway',
      'Support for static NAT translations',
    ], 0,
    'NGFWs perform deep packet inspection to identify specific applications (e.g., allowing Slack messaging while blocking file uploads) and integrate IPS and identity policies.'),

  mk(19, 'Proxies', 'Medium',
    'What is the difference between a forward proxy and a reverse proxy in enterprise network security?',
    [
      'A forward proxy acts on behalf of outbound internal clients, while a reverse proxy sits in front of internal servers handling inbound requests',
      'A forward proxy only handles UDP, while a reverse proxy only handles TCP',
      'A forward proxy requires TLS 1.3, while a reverse proxy only uses HTTP',
      'A forward proxy replaces DNS, while a reverse proxy replaces DHCP',
    ], 0,
    'Forward proxies filter/log outbound user web browsing, whereas reverse proxies terminate TLS, load-balance, and shield backend web servers from direct internet exposure.'),

  mk(20, 'Wireless Security', 'Medium',
    'Why is hiding (disabling broadcast of) a Wi-Fi SSID considered weak security on its own?',
    [
      'Client devices broadcast probe requests containing the SSID in plaintext, making it trivial to capture passively',
      'Hidden SSIDs automatically downgrade WPA3 to WEP',
      'Hidden SSIDs disable DHCP on the wireless router',
      'Hidden SSIDs prevent firewalls from inspecting outbound traffic',
    ], 0,
    'Disabling SSID broadcast is security through obscurity: passive sniffers immediately see the SSID in client probe requests and association frames.'),

  mk(21, 'Email Security', 'Medium',
    'How do SPF, DKIM, and DMARC work together to secure organizational email?',
    [
      'SPF authorizes sending IPs, DKIM cryptographically signs messages, and DMARC specifies how receivers handle alignment failures and reporting',
      'SPF encrypts email bodies, DKIM blocks spam attachments, and DMARC replaces SMTP',
      'SPF scans for malware, DKIM compresses attachments, and DMARC archives messages',
      'SPF manages user mailboxes, DKIM resets passwords, and DMARC enforces MFA',
    ], 0,
    'SPF validates the sender\'s IP via DNS, DKIM proves message integrity via a DNS-published public key, and DMARC enforces domain alignment (p=none/quarantine/reject).'),

  mk(22, 'Honeypots', 'Medium',
    'What is the primary security value of deploying a honeypot or honeynet inside an enterprise network?',
    [
      'Detecting unauthorized reconnaissance or lateral movement early with near-zero false positives and gathering attacker TTPs',
      'Speeding up database queries for legitimate production users',
      'Replacing perimeter firewalls and endpoint antivirus software',
      'Providing redundant failover capacity during a power outage',
    ], 0,
    'Because legitimate users have no reason to interact with a honeypot, any connection to it is a high-fidelity alert of compromise or scanning.'),

  mk(23, 'DNS Privacy', 'Medium',
    'What is the difference between DNS over TLS (DoT) and DNS over HTTPS (DoH)?',
    [
      'DoT uses dedicated TCP port 853, whereas DoH encapsulates DNS queries inside HTTPS traffic on TCP port 443',
      'DoT encrypts queries, whereas DoH sends queries in plaintext',
      'DoT is only for IPv6, whereas DoH is only for IPv4',
      'DoT replaces DNSSEC, whereas DoH disables TLS',
    ], 0,
    'DoT runs on dedicated port 853 (easier for network admins to monitor/block), while DoH blends into regular HTTPS traffic on port 443.'),

  mk(24, 'Subnetting', 'Medium',
    'A security engineer isolates a guest Wi-Fi network using a /26 IPv4 subnet (255.255.255.192). How many usable host IP addresses are available in this subnet?',
    [
      '62',
      '64',
      '30',
      '126',
    ], 0,
    'A /26 subnet leaves 32 − 26 = 6 host bits, giving 2^6 = 64 total addresses minus 2 (network and broadcast) = 62 usable host addresses.',
    ['Host bits = 32 − 26 = 6', 'Total addresses = 2^6 = 64', 'Usable hosts = 64 − 2 = 62']),

  // HARD (21)
  mk(25, 'Firewall Rules', 'Hard',
    'A firewall ACL is evaluated top-down with these rules:\n1. DENY TCP any → 10.10.20.0/24 port 22\n2. PERMIT TCP 10.10.1.50 → 10.10.20.10 port 22\n3. DENY any → any\nWhy can the admin at 10.10.1.50 NOT SSH to 10.10.20.10?',
    [
      'Rule 1 matches first and drops the traffic before Rule 2 is ever evaluated (rule shadowing)',
      'SSH uses UDP port 22 rather than TCP port 22',
      'Rule 3 overrides Rule 2 because deny rules always take precedence regardless of order',
      'The /24 mask does not include 10.10.20.10',
    ], 0,
    'Top-down firewalls stop at the first matching rule. Because Rule 1 denies TCP port 22 from "any", more specific Rule 2 is shadowed and never reached.'),

  mk(26, 'IPsec Modes', 'Hard',
    'When configuring a site-to-site VPN between two branch office routers across the public internet, which IPsec mode is required and why?',
    [
      'Tunnel mode, because it encrypts the entire original IP packet and wraps it in a new IP header routed between the gateway routers',
      'Transport mode, because it strips the original IP header to reduce MTU overhead',
      'AH-only mode, because routers cannot process ESP packets',
      'GRE cleartext mode, because IPsec cannot traverse public routers',
    ], 0,
    'Tunnel mode hides internal RFC 1918 source/destination IP addresses by encrypting the entire original packet inside a new outer IP header between the two VPN gateways.'),

  mk(27, 'Wireless Attacks', 'Hard',
    'How does WPA3\'s Simultaneous Authentication of Equals (SAE / Dragonfly handshake) defeat the classic WPA2 offline dictionary attack?',
    [
      'Each handshake requires live interactive exchange with the access point, preventing attackers from cracking captured 4-way handshakes offline',
      'SAE forces passwords to be at least 64 hexadecimal characters long',
      'SAE disables all wireless beacons so attackers cannot find the network',
      'SAE transmits the passphrase encrypted with WEP-128',
    ], 0,
    'In WPA2-PSK, capturing one 4-way handshake lets an attacker run billions of offline GPU guesses; WPA3-SAE is a zero-knowledge PAKE protocol requiring online interaction per guess.'),

  mk(28, 'Wireless Enterprise', 'Hard',
    'In WPA2/WPA3-Enterprise using PEAP-MSCHAPv2, an attacker sets up an Evil Twin AP with the same SSID to steal employee credentials. What endpoint misconfiguration enables this attack?',
    [
      'Failing to validate the RADIUS server\'s TLS certificate against a pinned enterprise root CA',
      'Using AES-CCMP instead of TKIP',
      'Disabling 802.11ac on the laptop',
      'Enabling Protected Management Frames (802.11w)',
    ], 0,
    'If the supplicant does not validate the RADIUS server\'s certificate and trusted root CA, it blindly sends its MSCHAPv2 challenge/response into the attacker\'s rogue RADIUS tunnel.'),

  mk(29, 'BGP Security', 'Hard',
    'What mechanism helps prevent BGP prefix hijacking where a rogue Autonomous System announces IP ranges it does not own?',
    [
      'RPKI (Resource Public Key Infrastructure) with Route Origin Authorizations (ROAs) and Route Origin Validation (ROV)',
      'DHCP Snooping with Option 82',
      'Port Security with Sticky MAC addresses',
      'ICMPv6 Neighbor Discovery',
    ], 0,
    'RPKI cryptographically binds IP prefixes to authorized origin AS numbers via ROAs, allowing routers performing ROV to drop invalid BGP route announcements.'),

  mk(30, 'Layer 2 Attacks', 'Hard',
    'An attacker sends a double-tagged 802.1Q Ethernet frame where the outer tag matches the native VLAN and the inner tag targets a restricted server VLAN. What is this attack and how is it prevented?',
    [
      'VLAN hopping (double tagging); prevented by changing the native VLAN to an unused ID and tagging native VLAN traffic on trunks',
      'MAC flooding; prevented by enabling STP PortFast',
      'ARP poisoning; prevented by disabling DNS recursion',
      'Smurf attack; prevented by blocking TCP port 80',
    ], 0,
    'In double-tagging VLAN hopping, the first switch strips the native VLAN outer tag and forwards the inner-tagged frame to the victim VLAN. Assigning an unused native VLAN and explicit tagging defeats it.'),

  mk(31, 'DDoS Mitigation', 'Hard',
    'During a TCP SYN flood against a web server, the server\'s half-open connection queue fills up. How do SYN cookies mitigate this attack?',
    [
      'The server encodes connection state cryptographically into the initial SYN-ACK sequence number instead of allocating memory until the final ACK arrives',
      'The server blocks all TCP traffic and forces clients to use UDP',
      'The server drops every second SYN packet at random',
      'The server requires clients to solve a CAPTCHA before the Ethernet frame is accepted',
    ], 0,
    'SYN cookies avoid allocating TCB memory for half-open connections by embedding a hashed state token in the SYN-ACK ISN and reconstructing state only when a valid ACK returns.'),

  mk(32, 'DDoS Attacks', 'Hard',
    'Why are UDP-based protocols like DNS, NTP (monlist), and Memcached heavily abused in reflection/amplification DDoS attacks?',
    [
      'UDP lacks a handshake, allowing spoofed victim source IPs, and small requests trigger much larger responses directed at the victim',
      'UDP packets bypass all Layer 3 routers without needing IP addresses',
      'UDP automatically encrypts payloads so scrubbing centers cannot inspect them',
      'UDP guarantees packet delivery with infinite retries',
    ], 0,
    'Without a TCP 3-way handshake, attackers spoof the victim\'s source IP in small UDP queries to open reflectors, amplifying bandwidth by 10x to 50,000x toward the victim.'),

  mk(33, 'Network Forensics', 'Hard',
    'An analyst captures packets showing an internal host sending DNS TXT queries with long random-looking hex subdomains (e.g., `4f6a91c3e8...example-bad.com`) every 3 seconds. What is the most likely activity?',
    [
      'DNS tunneling for covert C2 communication or data exfiltration',
      'Normal Windows Update certificate checks',
      'ARP cache refresh broadcasts',
      'Legitimate NTP clock synchronization',
    ], 0,
    'High-entropy subdomains and frequent TXT/NULL queries to a single external domain are classic indicators of DNS tunneling used to bypass firewalls for C2 or exfiltration.'),

  mk(34, 'IDS Evasion', 'Hard',
    'Why might a signature-based NIDS miss an attack split across tiny overlapping IP fragments?',
    [
      'If the NIDS reassembles fragments differently than the target OS (or fails to reassemble), the attack signature never matches across fragment boundaries',
      'IP fragmentation automatically encrypts the TCP payload with AES',
      'Signature-based NIDS sensors cannot inspect IPv4 packets',
      'Fragmented packets always travel over Layer 2 without IP headers',
    ], 0,
    'Fragmentation evasion exploits ambiguities in how different operating systems handle overlapping fragments vs. how the IDS normalizes them.'),

  mk(35, 'Microsegmentation', 'Hard',
    'In a data center where two web servers sit in the same /24 subnet, why does a traditional perimeter firewall fail to stop lateral movement between them?',
    [
      'Traffic between hosts in the same subnet stays at Layer 2 on the local switch and never traverses the Layer 3 perimeter firewall',
      'Perimeter firewalls cannot inspect TCP traffic inside /24 subnets',
      'Web servers automatically disable ARP when talking to peers',
      'Layer 3 firewalls only inspect IPv6 traffic',
    ], 0,
    'Intra-subnet (east-west) traffic is switched locally without hitting the default gateway; stopping it requires host firewalls, Private VLANs, or hypervisor/SDN microsegmentation.'),

  mk(36, 'TLS Inspection', 'Hard',
    'What security risk does an enterprise SSL/TLS forward-inspection proxy introduce if poorly configured?',
    [
      'It becomes a high-value MITM target holding a trusted internal CA private key and can break certificate pinning or weaken cipher validation',
      'It disables all outbound HTTPS connections permanently',
      'It converts all internal LAN traffic into wireless frames',
      'It removes the need for DNS resolution on endpoints',
    ], 0,
    'TLS inspection terminates and re-signs HTTPS connections using an enterprise root CA; if that CA key is compromised or the proxy fails to validate upstream certs properly, every user is exposed.'),

  mk(37, 'Routing Security', 'Hard',
    'An enterprise runs OSPF internally. How should engineers prevent a rogue device on a LAN segment from injecting false OSPF routes?',
    [
      'Configure OSPF neighbor authentication (HMAC-SHA) and mark user-facing interfaces as passive interfaces',
      'Enable split tunneling on all employee VPN clients',
      'Disable ARP on the core routers',
      'Replace OSPF with RIPv1 broadcasts',
    ], 0,
    'Marking access VLANs as passive stops OSPF Hello packets from forming adjacencies there, and cryptographic authentication ensures only authorized routers exchange LSAs.'),

  mk(38, 'Packet Analysis', 'Hard',
    'During a TCP port scan, an attacker sends packets with ONLY the FIN, PSH, and URG flags set (an Xmas scan). According to RFC 793, how does a compliant Linux host respond if the port is CLOSED vs. OPEN?',
    [
      'RST if closed; no response (silent drop) if open or filtered',
      'SYN-ACK if open; FIN-ACK if closed',
      'ICMP Echo Reply if open; TCP ACK if closed',
      'HTTP 404 if closed; HTTP 200 if open',
    ], 0,
    'RFC 793 specifies that unexpected packets without RST sent to a closed port generate an RST, whereas open ports ignore packets lacking SYN/ACK/RST.'),

  mk(39, 'NAC & Quarantine', 'Hard',
    'A corporate laptop passes 802.1X authentication, but its posture agent reports that endpoint EDR is disabled and OS patches are 90 days overdue. What should a properly configured NAC system do?',
    [
      'Dynamically place the device into a restricted remediation/quarantine VLAN with access only to patch and EDR servers',
      'Grant full production network access and send a monthly email reminder',
      'Permanently wipe the laptop\'s hard drive over the network',
      'Disable 802.1X on the switch port so the user can reconnect',
    ], 0,
    'Post-admission posture assessment assigns non-compliant devices to a quarantine VLAN via RADIUS CoA (Change of Authorization) until they remediate.'),

  mk(40, 'Split Tunneling', 'Hard',
    'Why do high-security organizations typically disable VPN split tunneling for remote endpoints?',
    [
      'Split tunneling sends internet traffic directly off-VPN, bypassing corporate web proxies, DLP, and NIDS while creating a bridge between untrusted networks and the corporate LAN',
      'Split tunneling doubles the encryption key length and slows down CPUs',
      'Split tunneling prevents DNS from resolving internal hostnames',
      'Split tunneling is incompatible with IPv4',
    ], 0,
    'Full-tunnel VPN forces all traffic through corporate inspection controls; split tunneling leaves endpoints exposed to direct internet attacks that can pivot into the VPN tunnel.'),

  mk(41, 'WAF vs NGFW', 'Hard',
    'Why is a Web Application Firewall (WAF) deployed in front of an e-commerce site even when an NGFW is already at the network perimeter?',
    [
      'A WAF specifically parses HTTP/HTTPS semantics (cookies, JSON/XML bodies, query strings) to detect application-layer attacks like SQLi, XSS, and API abuse',
      'An NGFW cannot filter TCP port 443',
      'A WAF replaces the need for TLS certificates on the load balancer',
      'A WAF operates at Layer 2 to stop ARP spoofing',
    ], 0,
    'While NGFWs focus on network/transport and broad app ID, WAFs deeply inspect HTTP request/response structures and enforce positive/negative web security models.'),

  mk(42, 'DHCP Security', 'Hard',
    'How does a rogue DHCP server attack enable a Man-in-the-Middle (MITM) position on a corporate LAN, and what switch control prevents it?',
    [
      'The rogue server races to assign itself as the default gateway and DNS server; DHCP Snooping blocks DHCP offers on untrusted ports',
      'The rogue server floods the switch with MAC addresses; PortFast blocks it',
      'The rogue server modifies BGP tables; RPKI blocks it',
      'The rogue server sends deauthentication frames; WPA3 blocks it',
    ], 0,
    'By responding faster than the legitimate DHCP server with an attacker-controlled gateway/DNS IP, the attacker intercepts victim traffic. DHCP Snooping only allows DHCPOFFER/ACK on trusted ports.'),

  mk(43, 'Egress Filtering', 'Hard',
    'Why is strict egress filtering (restricting outbound ports and destinations) critical even after strong ingress firewall rules are in place?',
    [
      'It blocks reverse shells, C2 beacons, and unauthorized data exfiltration if an internal endpoint is compromised',
      'It prevents external attackers from sending ICMP pings to the router',
      'It increases inbound download bandwidth for employees',
      'It automatically encrypts all internal SMB file shares',
    ], 0,
    'Most malware initiates outbound connections (reverse shells/C2) from inside the network; default-deny egress rules break C2 channels and limit exfiltration.'),

  mk(44, 'CIDR & ACLs', 'Hard',
    'A security engineer wants a single firewall rule to match ONLY the contiguous internal subnets 10.40.8.0/24, 10.40.9.0/24, 10.40.10.0/24, and 10.40.11.0/24 without over-permitting adjacent subnets. Which CIDR block is exact?',
    [
      '10.40.8.0/22',
      '10.40.8.0/23',
      '10.40.8.0/21',
      '10.40.0.0/16',
    ], 0,
    'Four /24 subnets require 2 fewer prefix bits (24 − 2 = /22). Since 8 is a multiple of 4 (binary 00001000), 10.40.8.0/22 spans exactly 10.40.8.0 through 10.40.11.255.',
    ['4 contiguous /24 blocks → 24 − log2(4) = /22', 'Block size in 3rd octet = 4', '8..11 aligns on boundary 8 → 10.40.8.0/22 exact']),

  mk(45, 'SNMP Security', 'Hard',
    'Why must organizations migrate network device monitoring from SNMPv2c to SNMPv3 with `authPriv`?',
    [
      'SNMPv2c sends community strings and MIB data in plaintext, whereas SNMPv3 authPriv adds cryptographic authentication and AES encryption',
      'SNMPv2c cannot monitor Cisco or Juniper routers',
      'SNMPv3 eliminates the need for IP addresses on switches',
      'SNMPv2c only works over TCP port 443',
    ], 0,
    'SNMPv1/v2c transmit read/write community strings in cleartext over UDP 161; SNMPv3 `authPriv` enforces per-user authentication (SHA) and payload encryption (AES).'),

  // VERY HARD (15)
  mk(46, 'Zero Trust Architecture', 'Very Hard',
    'In NIST SP 800-207 (Zero Trust Architecture), what is the exact role of the Policy Decision Point (PDP) versus the Policy Enforcement Point (PEP)?',
    [
      'The PDP (Policy Engine + Policy Administrator) evaluates trust signals and decides whether to grant access, while the PEP terminates/enforces the actual data-plane connection',
      'The PEP runs machine-learning analytics offline, while the PDP replaces DNS',
      'The PDP sits on the client laptop, while the PEP is the ISP router',
      'The PDP encrypts packets with IPsec, while the PEP issues X.509 certificates',
    ], 0,
    'NIST SP 800-207 separates the control plane (PDP: Policy Engine + Policy Administrator) from the data plane (PEP), ensuring no traffic passes until the PDP authorizes the session.'),

  mk(47, 'IPv6 Security', 'Very Hard',
    'An enterprise believes it is an "IPv4-only" network and has no IPv6 firewall rules, yet IPv6 remains enabled by default on Windows endpoints. How can an attacker on the local LAN hijack internal traffic using mitm6?',
    [
      'By answering IPv6 DHCPv6/Router Advertisement requests to become the primary IPv6 DNS server (which Windows prefers over IPv4 DNS) and relaying NTLM/LDAP authentication',
      'By forcing the perimeter router to disable IPv4 NAT',
      'By exhausting the switch MAC table using IPv6 jumbo frames',
      'By decrypting IPv4 IPsec tunnels using IPv6 extension headers',
    ], 0,
    'Windows prioritizes IPv6 DNS over IPv4 by default. An attacker sending spoofed RAs and DHCPv6 replies injects a malicious DNS server and WPAD proxy to capture/relay credentials; RA Guard and DHCPv6 Guard mitigate it.'),

  mk(48, 'Lateral Movement & SMB', 'Very Hard',
    'How does enforcing SMB Signing across an Active Directory domain defeat NTLM Relay attacks?',
    [
      'Each SMB message requires a cryptographic signature derived from the negotiated session key, which the relaying attacker does not possess',
      'SMB Signing encrypts all TCP port 445 traffic with RSA-4096',
      'SMB Signing disables Kerberos tickets on domain controllers',
      'SMB Signing blocks all outbound HTTP requests from servers',
    ], 0,
    'In an NTLM relay attack, the attacker forwards authentication messages without knowing the user\'s password or session key; SMB signing rejects unsigned/forged commands after authentication.'),

  mk(49, 'TLS & Network Forensics', 'Very Hard',
    'Why does TLS 1.3 with ECDHE break passive out-of-band network decryption appliances that previously relied on uploading the web server\'s RSA private key?',
    [
      'Ephemeral Diffie-Hellman (ECDHE) negotiates unique per-session keys that cannot be derived retroactively from the server\'s static private key (Perfect Forward Secrecy)',
      'TLS 1.3 no longer uses X.509 certificates',
      'TLS 1.3 transmits all traffic over UDP port 53',
      'TLS 1.3 compresses packets using an undocumented algorithm',
    ], 0,
    'Passive RSA key-copy decryption only worked with static RSA key exchange. With TLS 1.3 mandatory PFS (ECDHE), inspection requires an active inline proxy or session-key logging (SSLKEYLOG).'),

  mk(50, 'DNS Attacks', 'Very Hard',
    'What makes a "DNS Rebinding" attack dangerous against internal corporate IoT devices and localhost developer APIs?',
    [
      'An attacker-controlled domain resolves first to the attacker\'s public IP (loading malicious JS) and then, after a short TTL, rebinds to a private IP (e.g., 192.168.1.1), bypassing the browser Same-Origin Policy',
      'It permanently corrupts root hints on all 13 root DNS servers',
      'It forces DNSSEC to downgrade from SHA-256 to MD5',
      'It overflows the UDP port 53 buffer on the victim\'s router',
    ], 0,
    'Because the hostname stays identical, the browser treats requests to the newly resolved internal IP as same-origin, letting attacker JS read internal APIs; DNS rebinding protection blocks external domains from resolving to RFC 1918/loopback IPs.'),

  mk(51, 'BGP & Routing', 'Very Hard',
    'An attacker advertises a MORE SPECIFIC prefix (/24) for a victim\'s legitimate /22 BGP announcement. Even without altering AS_PATH length, why does global internet traffic divert to the attacker?',
    [
      'Routers always apply Longest Prefix Match (LPM) before evaluating BGP path attributes, so /24 beats /22',
      'BGP prefers higher MED values over prefix length',
      'Routers automatically drop /22 prefixes when a /24 exists',
      'TCP prefers shorter round-trip times over routing tables',
    ], 0,
    'IP forwarding strictly selects the most specific route (Longest Prefix Match) first, making more-specific prefix hijacks devastating unless RPKI ROV drops unauthorized sub-prefix announcements.'),

  mk(52, 'C2 & JA3/JA4', 'Very Hard',
    'How do threat hunters use JA3 / JA4 TLS client fingerprinting to detect malware C2 traffic even when the payload is encrypted with TLS 1.3?',
    [
      'By hashing unencrypted ClientHello metadata (TLS version, cipher suites, extensions, elliptic curves, ALPN) that uniquely identifies malware TLS libraries vs. standard browsers',
      'By brute-forcing the AES-256 session key in real time',
      'By stripping the TLS header at the firewall',
      'By reading the user\'s cleartext password inside the ServerHello',
    ], 0,
    'Even in TLS 1.3, the ClientHello parameters are sent in cleartext before encryption starts; custom malware implants produce distinctive JA3/JA4 fingerprints compared to Chrome or Edge.'),

  mk(53, 'TCP/IP Covert Channels', 'Very Hard',
    'An attacker exfiltrates sensitive data out of a strict air-gapped-style DMZ by encoding bits into the IPv4 Identification (IPID) field and TCP Initial Sequence Numbers (ISN) of otherwise normal outbound HTTP requests. What defense neutralizes this covert timing/storage channel?',
    [
      'A protocol-normalizing application proxy or stateful traffic scrubber that terminates and regenerates IP/TCP headers',
      'Enabling WEP on internal access points',
      'Increasing the firewall\'s NAT translation timeout',
      'Blocking ICMP Echo Requests at the border router',
    ], 0,
    'A full Layer 7 proxy or traffic normalizer terminates the client TCP connection and originates a fresh one with newly randomized IPID and ISN values, destroying header-based covert storage channels.'),

  mk(54, 'Wireless 802.11w', 'Very Hard',
    'Why does IEEE 802.11w (Protected Management Frames) specifically defeat classic Wi-Fi deauthentication DoS attacks?',
    [
      'It cryptographically protects unicast and broadcast deauthentication/disassociation management frames so spoofed unauthenticated disconnects are dropped',
      'It encrypts the SSID beacon frame with RSA-2048',
      'It switches Wi-Fi from 2.4 GHz to 60 GHz automatically',
      'It disables client roaming between access points',
    ], 0,
    'Prior to 802.11w (mandatory in WPA3), management frames were unauthenticated, letting anyone forge a deauth frame to kick clients off; PMF enforces integrity protection via BIP/CCMP.'),

  mk(55, 'IDS Tuning & Math', 'Very Hard',
    'A SOC\'s NIDS inspects 10,000,000 flows per day with a true attack rate of 0.001% (100 true attacks/day). The NIDS has a 99% True Positive Rate and a 0.1% False Positive Rate. Approximately how many FALSE alerts will analysts receive per day?',
    [
      '~10,000 false alerts per day (highlighting the Base Rate Fallacy in alert fatigue)',
      '~10 false alerts per day',
      '~100 false alerts per day',
      '~1,000,000 false alerts per day',
    ], 0,
    'Even a 0.1% FPR on 9,999,900 benign flows produces 9,999,900 × 0.001 ≈ 10,000 false positives vs. only 99 true positives—illustrating why correlation and precision matter critically in SOC tuning.',
    ['Benign flows = 10,000,000 − 100 = 9,999,900', 'False positives = 9,999,900 × 0.001 ≈ 10,000/day', 'True positives = 100 × 0.99 = 99/day (precision < 1%)']),

  mk(56, 'mTLS & Service Mesh', 'Very Hard',
    'In a Kubernetes microservices environment, how does mutual TLS (mTLS) enforced by a service mesh strengthen east-west network security beyond standard TLS?',
    [
      'Both client and server workloads present short-lived X.509 certificates (e.g., SPIFFE/SPIRE) to mutually authenticate workload identity before exchanging encrypted traffic',
      'mTLS eliminates the need for any Kubernetes RBAC policies',
      'mTLS compresses HTTP headers by 90%',
      'mTLS allows containers to share the host root filesystem safely',
    ], 0,
    'Standard TLS authenticates only the server; mTLS requires cryptographic client-certificate verification on both sides, preventing rogue pods from impersonating trusted internal services.'),

  mk(57, 'ICMP & Tunneling', 'Very Hard',
    'A compromised Linux server inside a segmented subnet has all outbound TCP/UDP ports blocked, yet still receives commands from an attacker. Packet captures show ICMP Echo Requests with 512-byte varying payloads leaving every 5 seconds. What is occurring?',
    [
      'ICMP tunneling (embedding C2 commands and exfiltrated data inside ICMP Echo Request/Reply data payloads)',
      'Normal Path MTU Discovery',
      'OSPF hello keepalives',
      'Standard TCP window scaling',
    ], 0,
    'ICMP Echo packets allow arbitrary data payloads; attackers abuse unrestricted outbound ping to tunnel interactive shells or exfiltrate data when TCP/UDP egress is locked down.'),

  mk(58, 'SD-WAN & SASE', 'Very Hard',
    'What architectural shift does SASE (Secure Access Service Edge) introduce compared to traditional hub-and-spoke MPLS backhauling?',
    [
      'It converges SD-WAN with cloud-delivered security services (SWG, CASB, FWaaS, ZTNA) at edge PoPs closest to users rather than backhauling all cloud traffic through a central data center',
      'It replaces all internet routers with private fiber cables owned by the enterprise',
      'It disables TLS encryption to reduce WAN latency',
      'It removes identity providers from network access decisions',
    ], 0,
    'SASE enforces consistent zero-trust and inspection policies at distributed cloud edge points of presence, eliminating the latency bottleneck of backhauling SaaS traffic to HQ.'),

  mk(59, 'ARP & Gratuitous ARP', 'Very Hard',
    'Why do attackers send unsolicited Gratuitous ARP replies during a LAN Man-in-the-Middle attack?',
    [
      'Many hosts accept unsolicited ARP replies and overwrite their ARP cache with the attacker\'s MAC address mapped to the default gateway\'s IP',
      'Gratuitous ARP forces the switch to reboot into hub mode',
      'Gratuitous ARP encrypts all LAN traffic with the attacker\'s key',
      'Gratuitous ARP disables DHCP on the subnet',
    ], 0,
    'Because ARP is stateless, hosts blindly update their ARP table upon receiving a gratuitous ARP reply, redirecting all victim gateway traffic through the attacker\'s machine.'),

  mk(60, 'Network Defense Strategy', 'Very Hard',
    'An organization must protect an industrial SCADA PLC that cannot be patched or run EDR agents. Which network-layer architectural control provides the strongest defense?',
    [
      'Purdue Model OT/IT segmentation with an air-gap or unidirectional security gateway (data diode) / strict industrial DMZ jump host enforcing allowlisted protocol inspection',
      'Exposing the PLC directly to the internet over HTTPS with a strong password',
      'Placing the PLC on the corporate guest Wi-Fi VLAN',
      'Installing a consumer NAT router with UPnP enabled',
    ], 0,
    'Legacy OT/SCADA devices rely on strict network isolation (Purdue levels), unidirectional data diodes or tightly controlled DMZ jump hosts, and OT-aware protocol firewalls to prevent IT breaches from reaching physical controls.'),
];
