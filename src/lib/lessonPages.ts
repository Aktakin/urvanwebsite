import { Lesson } from '@/types';

export type LessonNoteSection = {
  heading: string;
  content: string;
};

export type LessonLabInstruction = {
  step: string;
  instruction: string;
  command: string;
  expected: string;
};

const beginnerFocusByType: Record<Lesson['type'], string> = {
  video: 'understanding and applying the concept safely',
  lab: 'hands-on execution and output verification',
  quiz: 'checking understanding and correcting weak areas',
  assignment: 'building complete practical competence',
};

export const buildLessonNotes = (lesson: Lesson): LessonNoteSection[] => {
  if (lesson.id === 'c-fab-1') {
    return [
      {
        heading: 'Module 1: Foundations — What is Cybersecurity?',
        content:
          'This lesson is your introduction to cybersecurity and the CIA triad. You will see how confidentiality (encryption), integrity (hashing), and availability (keeping services up) work in practice, with simple demos you can run yourself. Your authorized pentest permission means safe practice ahead—we only test what we are allowed to test.',
      },
      {
        heading: 'What Is Cybersecurity?',
        content:
          'Cybersecurity is the practice of protecting computers, servers, mobile devices, electronic systems, networks, and data from digital attacks, unauthorized access, damage, or theft. It is a multi-layered defense involving people, processes, and technology. This module focuses on core principles you will use everywhere: the CIA triad and hands-on basics (encryption, hashing, and why availability matters).',
      },
      {
        heading: 'CIA Triad Deep-Dive: Confidentiality via Encryption',
        content:
          'Confidentiality means only authorized parties can access data. Symmetric encryption (e.g. AES) uses one key to encrypt and decrypt; it protects data at rest and in transit. Keys must be random and secret. Try it: generate a 256-bit key with OpenSSL: openssl rand -hex 32. That key can be used with AES to encrypt a file or message so that without the key, the data is unreadable. In the real world, TLS uses similar ideas to protect web traffic—only the intended recipient (with the key) can read it.',
      },
      {
        heading: 'CIA Triad: Integrity (Hashing)',
        content:
          'Integrity means data is not altered without detection. Hashing produces a fixed-size fingerprint of data (e.g. SHA-256). Change one bit and the hash changes completely. Try it: echo "test" | sha256sum (Linux/WSL) or equivalent on Mac. You get a unique hash. If someone modifies the file, the hash will not match, so you know the data was tampered with. Hashes are one-way: you cannot recover the original from the hash. Used for verifying downloads, storing password hashes (with salt), and integrity checks.',
      },
      {
        heading: 'CIA Triad: Availability (DDoS)',
        content:
          'Availability means systems and data stay accessible when needed. A Denial-of-Service (DoS) attack tries to make a service unavailable by overwhelming it with traffic. Distributed DoS (DDoS) uses many machines (e.g. a botnet) to flood the target. Defenses include rate limiting, filtering bad traffic, and using DDoS mitigation services. Understanding availability reminds us that security is not only about secrecy—keeping services running matters too.',
      },
      {
        heading: 'DAD: The Opposite of CIA (Attacker View)',
        content:
          'If the CIA triad describes what defenders want (Confidentiality, Integrity, Availability), DAD summarizes what attackers aim for: Disclosure, Alteration, and Destruction/Denial. Disclosure means exposing information that should be secret (e.g. leaking passwords or medical records) — the opposite of confidentiality. Alteration means changing data without authorization (e.g. modifying logs, bank balances, or configuration files) — the opposite of integrity. Destruction/Denial means deleting data or making systems unavailable (e.g. ransomware that wipes files, or DDoS that takes a site offline) — the opposite of availability. Remembering CIA vs DAD helps you think in pairs: for every security goal, imagine what an attacker would try to do to break it.',
      },
      {
        heading: 'Core Principles and Ethical Hacking Intro',
        content:
          'Everything you do in security should be authorized. Ethical hacking (penetration testing) means testing systems with permission to find weaknesses before attackers do. Your authorized pentest permission—from your employer, a bug bounty program, or your own lab—is what makes practice legal and safe. This course and the AKT labs are designed for safe, authorized practice. Remember: no testing of systems you do not own or have explicit permission to test.',
      },
      {
        heading: 'Threats You Will Encounter: Beginner Overview',
        content:
          'Begin with practical awareness of these common threat types. Malware: viruses and trojans (e.g. disguised as free software) that damage or take over systems. Phishing: fake emails or messages that trick you into clicking links or giving credentials (e.g. "Your account is suspended!"). Social engineering: manipulating people rather than breaking code—e.g. pretexting (pretending to be IT support to get your password). Exploits: attackers abuse bugs in software (e.g. Log4Shell CVE-2021-44228 allowed remote code execution in many systems). Insider threats: employees or insiders who misuse access. Credential attacks (password reuse, brute force, stolen credentials), web and application abuse, and misconfiguration in cloud or infrastructure are also common. The good news for beginners: most breaches are not caused by a single advanced exploit; they often result from weak passwords, missing updates, unsafe links, or poor visibility. Strong fundamentals prevent a large percentage of real-world incidents.',
      },
      {
        heading: 'What You Will Learn in This Course',
        content:
          'This course kicks off your cybersecurity journey. You will build fundamentals first: what security means, the CIA triad, and how threats and defenses work in practice. As you progress, expect to touch networking basics (e.g. TCP/IP, how traffic flows), operating system security (Windows and Linux hardening), and identity and access concepts. Tools you may encounter later include port scanners, packet analysis tools, and vulnerability scanners; defenses include firewalls, intrusion detection, and security monitoring. You will also see how penetration testing and ethical hacking are structured (reconnaissance, scanning, gaining access, maintaining access, covering tracks) and explore career paths: Blue Team (defense), Red Team (attack simulation), and bug bounty hunting. Start with the concepts and hands-on labs in this course; practice ethically on dedicated platforms (e.g. TryHackMe, HackTheBox) only with permission and in controlled environments. Build depth gradually—you do not need to master everything at once.',
      },
      {
        heading: 'Cybersecurity Career Opportunities',
        content:
          'Cybersecurity offers many career paths for different strengths. Security Analysts focus on monitoring alerts and investigating suspicious activity. SOC Analysts and Incident Responders handle detection, triage, containment, and recovery during attacks. Penetration Testers ethically simulate attacks to uncover weaknesses. Security Engineers design and implement secure architectures and controls. Cloud Security Engineers secure modern cloud platforms. Governance, Risk, and Compliance (GRC) professionals align security programs with policy, law, and standards. Digital Forensics specialists analyze evidence after incidents. Threat Intelligence professionals track attacker behavior and emerging risks. The field has strong long-term demand and rewarding roles (including competitive salaries); organizations in every sector need defenders.',
      },
      {
        heading: 'Skills, Tools, and Knowledge Areas to Build',
        content:
          'Strong foundations include networking basics (ports, protocols, traffic flow), operating system knowledge (especially Linux), identity and access concepts, secure configuration, vulnerability management, and security logging and monitoring. You also need soft skills: analytical thinking, communication, documentation, and disciplined troubleshooting. Typical beginner tools include terminal commands, SIEM dashboards, packet capture tools, vulnerability scanners, and ticketing or workflow platforms. As you advance, you may use specialized environments (e.g. Kali Linux) and tools for scanning and analysis—always in authorized, ethical contexts. Build depth gradually through consistent learning, practice labs, and reflection after each exercise.',
      },
      {
        heading: 'Ethics, Legal Responsibility, and Professional Mindset',
        content:
          'Cybersecurity must be practiced ethically and legally. Security work requires explicit authorization, responsible handling of sensitive data, and respect for privacy and compliance. A professional mindset includes evidence-based decisions, least-privilege thinking, and clear reporting. The goal is not to “hack for excitement,” but to reduce risk, protect users, and strengthen systems responsibly. Ethical behavior is a core career requirement and a major differentiator for trusted professionals. Practice only in environments you are allowed to test (e.g. your own lab, or platforms designed for learning).',
      },
      {
        heading: 'How to Succeed in This Course (Beginner Roadmap)',
        content:
          'Treat this course as a step-by-step journey, not a race. Focus on understanding concepts first, then reinforcing them through hands-on repetition. Keep a learning journal with four entries per lesson: what concept you learned, what action you performed, what output/evidence you observed, and what mistake you corrected. Practice one security habit in your personal digital life each week (for example, enabling MFA or reviewing privacy settings). Stay curious, practice ethically, and never stop learning. Over time, these small actions build strong confidence and real-world competence.',
      },
      {
        heading: 'Key Takeaway for Lesson 1',
        content:
          'Cybersecurity is one of the most important disciplines in the digital age: it protects people, businesses, and societies from growing digital risk. You are learning to be a digital defender. The field is exciting, ever-evolving, and in high demand. Success starts with strong fundamentals: awareness, safe habits, technical basics, and ethical practice. This first lesson establishes your foundation; the rest of the course turns that foundation into practical skill. Next steps: continue to the next lesson and complete the practice lab to see these concepts in action.',
      },
    ];
  }

  if (lesson.id === 'c-fab-2') {
    return [
      {
        heading: 'Module 1: Foundations — Why Cybersecurity Matters',
        content:
          'This lesson connects the CIA triad to the real world: global cost of cybercrime, major breaches, and personal risk. You will also see how an authorized pentest mindset helps—testing your own assets to find gaps before attackers do.',
      },
      {
        heading: 'Global Stats and the Cost of Cybercrime',
        content:
          'Cybercrime costs the world on the order of $10 trillion annually (estimates vary by year and method). That includes ransomware payments, fraud, recovery costs, and lost productivity. Thousands of attacks happen every day. Understanding the scale reinforces why confidentiality, integrity, and availability are not academic—they protect real money, privacy, and safety.',
      },
      {
        heading: 'Breaches That Changed the Game: Equifax and Others',
        content:
          'The Equifax breach (2017) exposed roughly 147 million people. Unencrypted or weakly protected data (including SSNs) was leaked. That is a massive confidentiality and integrity failure: data was both exposed and could be altered or misused. Such breaches lead to identity theft, fraud, and long-term risk for victims. They also show why encryption at rest and in transit, and proper access controls, are non-negotiable.',
      },
      {
        heading: 'Personal Risks: Identity Theft and Weak Crypto',
        content:
          'When sites or services use weak cryptography or store data in plaintext, one breach can leak passwords, SSNs, and financial data. Attackers use that for identity theft, account takeover, and fraud. As a user, you can choose strong passwords and MFA; as a defender or pentester, you look for missing encryption, weak hashing, and exposed data.',
      },
      {
        heading: 'Pentest Angle: Test Your Own Assets (Authorized Scope)',
        content:
          'An authorized penetration test means you have permission to find weaknesses in a defined scope (e.g. your own lab, your company’s test environment, or a bug bounty target). Testing your own assets—with clear scope and rules of engagement—lets you find gaps before attackers do. Always get authorization in writing; never test systems you do not own or have explicit permission to test. This lesson is a reminder: why cybersecurity matters is also why ethical, scoped testing matters.',
      },
      {
        heading: 'Key Takeaway for Lesson 2',
        content:
          'Global cybercrime is measured in trillions; breaches like Equifax show what happens when confidentiality and integrity fail. Personal risk from weak crypto is real. Your job as a learner and future defender: understand the impact, then practice finding and fixing gaps in authorized scope. Next: threat landscape and how attacks like MITM tie to the CIA triad.',
      },
    ];
  }

  if (lesson.id === 'c-fab-3') {
    return [
      {
        heading: 'Module 1: Foundations — Threat Landscape Overview : MITM',
        content:
          'This lesson is a theory-only, beginner-friendly deep dive into Man-in-the-Middle (MITM) attacks. You will learn what MITM is, why unencrypted traffic is so vulnerable, the main types of MITM attacks, and how encryption and authentication defeat them. No labs here—just clear concepts so you understand the threat before you pentest ethically.',
      },
      {
        heading: '1. Core Concept: What Is MITM?',
        content:
          'Man-in-the-Middle (MITM) means an attacker secretly sits between two parties that think they are talking only to each other—for example, between your laptop and the website you are visiting, or between your device and the Wi-Fi router. The attacker can read, change, or inject data without either side knowing. Think of it like someone opening and reading your mail, then resealing it and sending it on: the sender and receiver believe the letter went straight from A to B, but a third party saw or altered it.',
      },
      {
        heading: 'Key Characteristics of MITM',
        content:
          'Transparency: The victim usually has no idea. The attacker relays traffic so everything looks normal. Targets: MITM works best on unencrypted or weakly protected channels—plaintext protocols like HTTP, Telnet, or FTP. If traffic is encrypted and the crypto is done right, the attacker sees only gibberish. Positioning: The attacker must be on the network path. That could mean the same Wi-Fi as you, control of a router, or even an ISP. So: public Wi-Fi, shared networks, and unencrypted web traffic are where MITM is a real risk.',
      },
      {
        heading: 'Who Is Involved? (Threat Model)',
        content:
          'Victim: You or your device, sending something sensitive (login, credit card, session cookie). Legitimate endpoint: The real bank, email server, or app server. Attacker goal: Steal credentials, inject malware, redirect you to a fake site, or downgrade security (e.g. force HTTP instead of HTTPS). Understanding this triangle—victim, real server, attacker in the middle—helps you see why "encryption + server identity" is the fix.',
      },
      {
        heading: '2. Why Unencrypted Traffic Is Vulnerable (The Mechanics)',
        content:
          'When you send data over HTTP (or other plaintext protocols), every byte travels in the clear. Anyone who can see the traffic—on the same Wi-Fi, on a compromised router, or along the path—can read it. Example: You submit a login form with username=alice and password=secret123. That exact string goes over the wire. A tool like Wireshark can capture it and show the full POST body. So: no confidentiality. Worse, the attacker can change the data (e.g. replace the password with their own) and then forward it to the server—so no integrity either. And there is no built-in way to prove the server is really the bank and not a fake—no authenticity.',
      },
      {
        heading: 'Contrast: What Encryption Does (In Theory)',
        content:
          'Symmetric encryption (e.g. AES): Both sides share a secret key. Data is scrambled with that key; without the key, an attacker sees only ciphertext (gibberish). Asymmetric encryption (e.g. RSA, ECDH): The server has a public key and a private key. The client uses the public key to establish a shared secret; the private key never travels. That way, even if someone intercepts the handshake, they cannot derive the session key. TLS handshake (simplified): (1) Client says "Hello" and lists supported ciphers. (2) Server says "Hello" and sends its certificate (proof of identity). (3) They agree on a session key. (4) All application data (your login, cookies, etc.) is encrypted with that key. So once TLS is in place, a MITM who only captures packets sees encrypted blobs, not passwords.',
      },
      {
        heading: 'Unencrypted Protocols at Risk (Quick Reference)',
        content:
          'HTTP (port 80): Logins, cookies, form data—all visible. FTP (port 21): Username and password sent in clear text. Telnet (port 23): Every keystroke visible. SNMPv1/v2 (port 161): Network device configs and community strings. Any protocol that does not use encryption or strong authentication is vulnerable to eavesdropping and tampering on the path.',
      },
      {
        heading: '3. MITM Attack Types (Broken Down for Beginners)',
        content:
          'ARP poisoning (Layer 2): Devices use ARP to map IP addresses to physical (MAC) addresses. ARP has no authentication—anyone can send a reply saying "The router at 192.168.1.1 has MAC address X." If the attacker sends "The router is at my MAC," your device will send traffic to the attacker instead. They can then relay it to the real router and see everything. Gratuitous ARP: Sending these fake replies repeatedly keeps the victim\'s traffic flowing through the attacker.',
      },
      {
        heading: 'DNS Spoofing',
        content:
          'DNS turns domain names (e.g. bank.com) into IP addresses. DNS queries and responses are often sent in the clear and are not cryptographically signed (unless you use DNSSEC). An attacker can poison the DNS cache or intercept queries and reply with a fake IP—e.g. "bank.com goes to 1.2.3.4" where 1.2.3.4 is the attacker\'s server. You think you are visiting the bank; you are actually sending your password to the attacker. Variants include cache poisoning (Kaminsky-style) and forged responses on the wire.',
      },
      {
        heading: 'SSL/TLS Stripping (Downgrade)',
        content:
          'You type https://bank.com, but the attacker intercepts the first request and serves you an HTTP version of the site instead—no lock icon, no encryption. Your browser might not complain if the site does not use HSTS (HTTP Strict Transport Security) or if it is your first visit. Tools like SSLStrip (or Bettercap) do this transparently: they sit in the middle, talk HTTPS to the real server and HTTP to you, and see all your data. Defense: Use only HTTPS, and prefer sites that use HSTS so the browser refuses to downgrade.',
      },
      {
        heading: 'WiFi-Specific Attacks (Evil Twin, KRACK)',
        content:
          'Evil Twin: The attacker sets up a Wi-Fi access point with the same name (SSID) as a real one—e.g. "CoffeeShop_WiFi." Your device may auto-connect to the stronger signal. All your traffic then goes through the attacker\'s AP. KRACK (Key Reinstallation Attack): A weakness in the WPA2 handshake allowed an attacker to force reuse of an already-used key, breaking encryption. Patches exist; keeping devices updated is critical.',
      },
      {
        heading: 'Session Hijacking',
        content:
          'After you log in, the server often gives your browser a session cookie. If that cookie is sent over HTTP (or a cookie without Secure and HttpOnly flags), anyone on the path can steal it. With the cookie, the attacker can pretend to be you—no password needed. Defense: Use HTTPS for the whole site and set cookies with Secure and HttpOnly so they are not sent over plain HTTP and are not readable by JavaScript.',
      },
      {
        heading: '4. Attack Lifecycle (What an Attacker Might Do)',
        content:
          'Recon: Scan the network (e.g. nmap) or enumerate Wi-Fi (e.g. airodump-ng) to find targets and understand the environment. Positioning: Use ARP poisoning or DNS spoofing to get in the path of the victim\'s traffic. Interception: Capture traffic with tcpdump or Wireshark (or similar). Exploitation: Extract credentials, inject malicious content (e.g. JavaScript), or replace responses. Exfiltration: Send stolen data to the attacker\'s server. Persistence: Keep DNS or ARP poisoned so the victim keeps sending traffic through the attacker. As a defender or ethical pentester, you think in reverse: break this chain (encrypt, authenticate, detect) to stop MITM.',
      },
      {
        heading: '5. Why Encryption + Authentication Defeats MITM',
        content:
          'TLS provides encryption (confidentiality) and certificate-based authentication (you are talking to the real server). Modern TLS 1.3 also uses Perfect Forward Secrecy (PFS): even if the server\'s long-term key is later stolen, past sessions cannot be decrypted because each session used a temporary key. The certificate chain (Root CA → Intermediate → Server cert) lets your browser verify that the server really owns the domain. If the attacker cannot get a valid cert for "bank.com," the browser will warn you. VPNs (e.g. IPsec, WireGuard) encrypt your entire IP traffic to a trusted endpoint, so even on hostile Wi-Fi, your data is inside an encrypted tunnel. Bottom line: ciphertext is indistinguishable to an attacker; replay and tampering are detected; padding and downgrade attacks are mitigated in TLS 1.3.',
      },
      {
        heading: '6. Detection (What Might Look Wrong)',
        content:
          'Timing: Extra hop can add latency—unusual delays might indicate a MITM. ARP table: Duplicate IP addresses (e.g. two MACs for the same IP) can mean ARP poisoning—check with arp -a. Certificate warnings: If the browser says the certificate does not match the domain or is untrusted, stop—you might be talking to an impostor. Traffic volume: Unexpected relay traffic or odd patterns can be a sign. In practice, the best "detection" is prevention: use HTTPS everywhere and VPN on untrusted networks so there is nothing useful for a MITM to see.',
      },
      {
        heading: '7. Real-World Stats and Where Things Are Headed',
        content:
          'Industry reports (e.g. Verizon DBIR) show a large share of credential theft and breaches involve unencrypted or weakly protected channels. A significant portion of attacks on public Wi-Fi have been linked to MITM-style interception. The trend is toward encryption by default: HTTP/3 (QUIC) mandates encryption, and HTTPS is the norm for the web. As a pentester: learn this theory, then in authorized labs test for unencrypted services, weak TLS, and missing HSTS—and report them so organizations can fix gaps.',
      },
      {
        heading: 'Key Takeaway for Lesson 3',
        content:
          'MITM is when an attacker sits between you and the service you use, reading or changing data. Unencrypted traffic (HTTP, FTP, Telnet, etc.) is vulnerable to eavesdropping and tampering. Attack types include ARP poisoning, DNS spoofing, SSL stripping, evil-twin Wi-Fi, and session hijacking. Encryption (TLS) plus server authentication (certificates) defeats MITM by hiding data and proving identity. Use HTTPS everywhere and a VPN on untrusted networks; in authorized pentests, find and report unencrypted or misconfigured services. Next: your first defense—passwords, MFA, and hygiene.',
      },
    ];
  }

  if (lesson.id === 'c-fab-4') {
    return [
      {
        heading: 'Module 1: Foundations — Social Engineering & Your First Line of Defence',
        content:
          'This lesson is pure theory—no labs or commands. It builds on MITM from Lesson 3 and introduces why humans are both the first line of defence and a major target. Social engineering exploits trust and habit; awareness and healthy scepticism are your first defence before any technical control.',
      },
      {
        heading: '1. Why “First Line of Defence” Starts With People',
        content:
          'Passwords, MFA, and encryption are technical defences, but they only work if people use them correctly and do not give away credentials or bypass controls. Attackers often target people first: phishing, pretexting, baiting, and tailgating. A large share of breaches (e.g. Verizon DBIR) involve human error or social engineering. Your first line of defence is awareness: question unexpected requests, verify identities, and think before you click or share.',
      },
      {
        heading: '2. Social Engineering: What It Is and How It Works',
        content:
          'Social engineering is the art of manipulating people rather than breaking systems. Attackers exploit trust, urgency, and authority. Phishing: fake emails or messages that trick you into revealing credentials or clicking malicious links. Pretexting: creating a false scenario (e.g. “I’m from IT, I need your password”) to gain trust. Baiting: leaving infected USB drives or tempting offers to trigger curiosity. Tailgating: following someone through a secure door without credentials. The goal is often to obtain passwords, install malware, or gain physical or logical access. No technical control is foolproof if a user is tricked into bypassing it.',
      },
      {
        heading: '3. Passwords in the Human Context',
        content:
          'Passwords are a shared secret between you and the system. They fail when they are weak (dictionary attacks, brute-force), reused (one breach leaks many accounts), or captured (e.g. over unencrypted HTTP by a MITM). Users often choose weak or memorable passwords; attackers use leaked lists (e.g. rockyou.txt). Strong passwords (length, complexity, no reuse) and a password manager reduce risk. Hashing and salting on the server protect stored passwords; encryption in transit (HTTPS) protects them from eavesdropping. Your first line of defence includes choosing and protecting passwords so that technical controls (MFA, encryption) can do their job.',
      },
      {
        heading: '4. Defence in Depth: Awareness + Technical Controls',
        content:
          'Together, awareness and technical controls form defence in depth. Be sceptical of unsolicited requests for credentials, links, or downloads. Verify the identity of anyone asking for sensitive information (call back on a known number, use official channels). Technical controls—strong passwords, MFA, encryption—protect you when someone tries to steal or guess credentials or intercept traffic. In ethical pentesting you will later test for weak passwords, missing MFA, and unencrypted channels; this lesson sets the stage by emphasising that the human is the first line of defence.',
      },
      {
        heading: 'Key Takeaway for Lesson 4',
        content:
          'Social engineering targets people to bypass technical controls. Your first line of defence is awareness: question unexpected requests, verify identities, and use strong passwords and safe habits. Technical defences (MFA, encryption) come next. Next: MFA and how a second factor blocks account takeover.',
      },
    ];
  }

  if (lesson.id === 'c-fab-5') {
    return [
      {
        heading: 'Module 1: Foundations — MFA',
        content:
          'This lesson is pure theory—no labs or commands. Multi-factor authentication (MFA) adds a second (or more) factor so that a stolen or guessed password is not enough. It is one of the most effective defences against credential theft and brute-force.',
      },
      {
        heading: '1. Core Principle: Something You Know + Something You Have or Are',
        content:
          'MFA requires two or more factors: typically “something you know” (password or PIN), plus “something you have” (phone, hardware key, app) or “something you are” (fingerprint, face). Even if an attacker gets your password (phishing, leak, MITM), they still need the second factor. That is why MFA blocks the vast majority of account takeovers in practice (e.g. Microsoft and other studies).',
      },
      {
        heading: '2. Factor Types and Trade-offs',
        content:
          'Knowledge: password, PIN—easy to use but vulnerable to phishing and keyloggers. Possession: TOTP apps (Google Authenticator, Authy), SMS codes, hardware keys (YubiKey). TOTP is strong; SMS is weak (SIM swap, interception). Hardware keys resist phishing well. Inherence: fingerprint, Face ID—convenient but can be spoofed in some scenarios. Location (geofencing) is sometimes used as an additional signal. For most users, TOTP or a hardware key is the recommended second factor.',
      },
      {
        heading: '3. TOTP Mechanics (Time-Based One-Time Password)',
        content:
          'A shared secret is set up between the service and your app (e.g. via QR code). The app and server both compute a 6-digit code from that secret and the current time, in 30-second windows, using HMAC-SHA1. The code changes every 30 seconds. Even if a phishing site steals your password and a one-time code, the code expires quickly and cannot be reused. Attackers cannot easily brute-force TOTP because of the time window and secret.',
      },
      {
        heading: '4. Attack Resistance and Best Practices',
        content:
          'Brute-force on passwords is less effective when MFA is required—the attacker would need the second factor for each account. Phishing that steals a password still needs the second factor; real-time phishing that tries to capture a TOTP code is possible but harder. MFA should be enabled on all sensitive accounts (email, banking, work). In pentesting you will look for missing MFA and recommend it as a high-impact control.',
      },
      {
        heading: 'Key Takeaway for Lesson 5',
        content:
          'MFA adds a second factor (something you have or are) so that a stolen password is not enough. TOTP and hardware keys are strong options; SMS is weaker. MFA blocks most account takeovers. Next: encryption and how it protects data in transit.',
      },
    ];
  }

  if (lesson.id === 'c-fab-6') {
    return [
      {
        heading: 'Module 1: Foundations — Encryption',
        content:
          'This lesson is pure theory—no labs or commands. Encryption protects data so that only the intended recipient can read it. On the network, TLS/HTTPS ensures that a MITM sees ciphertext, not plaintext credentials or data.',
      },
      {
        heading: '1. Why Encryption Is Needed',
        content:
          'The network is untrusted. A MITM on the path can sniff unencrypted traffic (e.g. HTTP). Encryption provides confidentiality (only endpoints can read the data) and integrity (tampering can be detected). Without encryption, passwords and sensitive data sent in the clear can be captured and abused.',
      },
      {
        heading: '2. Symmetric vs Asymmetric Encryption',
        content:
          'Symmetric encryption uses one key to encrypt and decrypt (e.g. AES-256); it is fast for bulk data. Asymmetric encryption uses a public key to encrypt and a private key to decrypt (RSA, ECDH); it is used for key exchange and digital signatures. In TLS, the client and server use asymmetric crypto to agree on a symmetric session key, then use that key to encrypt application data.',
      },
      {
        heading: '3. TLS/HTTPS Handshake (Simplified)',
        content:
          '(1) Client Hello with supported ciphers. (2) Server Hello and certificate so the server proves its identity (CA-signed). (3) Key exchange (e.g. ephemeral Diffie-Hellman) to derive a session key—Perfect Forward Secrecy means past sessions cannot be decrypted if the key is later compromised. (4) Application data encrypted with an AEAD cipher (e.g. AES-GCM). On HTTP the victim might send pass=secret in the clear; on HTTPS the same data is ciphertext and a MITM cannot use it.',
      },
      {
        heading: '4. Common Pitfalls and Best Practices',
        content:
          'Weak or deprecated ciphers (e.g. RC4, SSLv3) are broken or vulnerable (e.g. POODLE). Missing HSTS can allow downgrade to HTTP. Self-signed certificates have no CA trust; users often click through warnings. Use TLS 1.2 or 1.3, strong ciphers, and HSTS. On public Wi-Fi, a VPN (e.g. IPsec, WireGuard) encrypts the whole stack.',
      },
      {
        heading: 'Key Takeaway for Lesson 6',
        content:
          'Encryption protects data in transit so that a MITM sees ciphertext. TLS/HTTPS is the standard for web traffic; use it everywhere. Next: history of encryption and how we got to modern standards.',
      },
    ];
  }

  if (lesson.id === 'c-fab-7') {
    return [
      {
        heading: 'Module 1: Foundations — History of Encryption',
        content:
          'This lesson is pure theory—no labs or commands. A short tour of how encryption evolved from ancient ciphers to modern TLS helps you understand why strong crypto and key management matter for defence.',
      },
      {
        heading: '1. Ancient and Classical Ciphers',
        content:
          'Substitution ciphers (e.g. Caesar shift) replace one letter with another; they are easily broken by frequency analysis. Historical ciphers (e.g. Vigenère) improved with keys but still fell to cryptanalysis. The lesson: weak algorithms and short or predictable keys do not stand up to determined attackers. Modern encryption relies on mathematical problems that are computationally hard to reverse.',
      },
      {
        heading: '2. Enigma and the Birth of Machine Cryptography',
        content:
          'The Enigma machine (used in WWII) encrypted messages with rotating rotors and a plugboard. Breaking it required understanding the machine, finding key settings, and using early computational and statistical techniques. The story illustrates that key management and operational security are as important as the algorithm—Enigma was broken in part because of key reuse and procedural flaws.',
      },
      {
        heading: '3. DES, AES, and the Modern Era',
        content:
          'DES (Data Encryption Standard, 1970s) used a 56-bit key; it became vulnerable to brute-force as hardware improved. 3DES extended its life. AES (Advanced Encryption Standard, 2001) replaced it with 128-, 192-, or 256-bit keys and is the standard for symmetric encryption today. AES-256 is widely used for data at rest and in TLS. Strong, well-vetted algorithms and sufficient key length are the foundation of modern crypto.',
      },
      {
        heading: '4. Asymmetric Crypto and TLS',
        content:
          'RSA and Diffie-Hellman (1970s) enabled asymmetric encryption: a public key can encrypt or verify, while a private key decrypts or signs. That made secure key exchange over an insecure channel possible. TLS (and its predecessor SSL) combined symmetric and asymmetric crypto: the handshake uses asymmetric crypto to agree on a symmetric key, then bulk data is encrypted with AES or similar. TLS 1.3 removes insecure options and mandates forward secrecy.',
      },
      {
        heading: '5. Why History Matters for Defence',
        content:
          'Weak or deprecated algorithms (RC4, MD5, SSLv3) are still found in legacy systems and are targeted by attackers. Understanding the evolution of encryption reinforces why we use AES, TLS 1.3, and proper key management. In pentesting you will check for weak ciphers and missing encryption and recommend upgrades. The lab that follows (passwords, MFA, HTTP vs HTTPS) ties together first line of defence, MFA, and encryption in practice.',
      },
      {
        heading: 'Key Takeaway for Lesson 7',
        content:
          'Encryption evolved from simple ciphers to machine crypto (Enigma) to DES and AES. Modern defence relies on strong algorithms (e.g. AES-256), TLS 1.2/1.3, and good key management. Next: networking basics and hands-on tools.',
      },
    ];
  }

  const module2to7Notes: Record<string, { heading: string; content: string }[]> = {
    'c-fab-8': [
      {
        heading: 'Module 2: DDoS Attack — Threat Landscape',
        content:
          'Distributed Denial of Service (DDoS) attacks aim to make systems or networks unavailable by overwhelming them with traffic or resource exhaustion. This lesson covers how DDoS works, common vectors (volumetric, protocol, application-layer), and mitigation and defence strategies. Essential for understanding availability threats and resilience.',
      },
      {
        heading: 'Key Takeaway for Lesson 8',
        content:
          'DDoS attacks threaten availability. Understand volumetric, protocol, and application-layer attacks and how to defend and mitigate. Next: Threat Landscape — Malware and Ransomware.',
      },
    ],
    'c-fab-9': [
      {
        heading: 'Module 2: Threat Landscape — Malware and Ransomware',
        content:
          'Malware includes viruses, worms, trojans, and ransomware. Ransomware encrypts victim data and demands payment for decryption. This lesson covers malware types, how ransomware operates, defence, and recovery. Builds on threat awareness and safe practice.',
      },
      {
        heading: 'Key Takeaway for Lesson 9',
        content:
          'Malware and ransomware are major threats. Know types, delivery mechanisms, and defensive controls. Next: Threat Landscape — Trojan Horse.',
      },
    ],
    'c-fab-10': [
      {
        heading: 'Module 2: Threat Landscape — Trojan Horse',
        content:
          'Trojan horse attacks use malware disguised as legitimate software. This lesson covers how trojans are delivered, how to recognise them, and how to defend. Builds on malware and social engineering concepts.',
      },
      {
        heading: 'Key Takeaway for Lesson 10',
        content:
          'Trojans rely on deception. Recognise delivery mechanisms and apply defence in depth. Next: Intro to Networks.',
      },
    ],
    'c-fab-11': [
      {
        heading: 'Module 2: Intro to Networks — Comprehensive Theoretical Guide',
        content:
          'This lesson is a beginner-friendly deep dive in pure theory (no labs or commands). For authorized cybersecurity pros: master network foundations before pentesting. These concepts are essential for understanding MITM, scanning, and threat modeling. Builds on prior lessons (CIA, MITM, passwords/MFA/encryption).',
      },
      {
        heading: '1. Core Concepts: What Is a Network?',
        content:
          'A network is a collection of interconnected devices—computers, servers, routers, phones, IoT—that communicate to share resources, data, and services. Your home Wi-Fi, the office LAN, and the internet are all networks. Networks enable the internet and cloud services but also introduce attack surfaces: an attacker can intercept traffic (MITM), spoof identities (ARP, DNS), or flood links (DDoS). Understanding how data moves and how layers interact lets you spot where confidentiality, integrity, or availability are at risk.',
      },
      {
        heading: 'CIA Triad in Networking',
        content:
          'Confidentiality: Data in transit must be protected from eavesdropping. Encryption (e.g. TLS) ensures only the endpoints can read it. Access control (firewalls, VLANs) limits who can reach which segments. The threat: MITM sniffing on unencrypted or weakly protected links. Integrity: Data must not be altered in transit or by unauthorized devices. Checksums and cryptographic hashes detect tampering. ACLs and proper routing protect against unauthorized changes. The threat: ARP or DNS poisoning can redirect or alter traffic. Availability: Services and links must be reachable when needed. QoS and bandwidth management help; redundancy (backup paths, load balancing) improves resilience. The threat: DDoS floods can saturate links or servers. Real-world impact: A large share of breaches exploit network misconfigurations or weak perimeter controls (e.g. Verizon DBIR). Understanding layers and addressing helps you spot vulnerabilities ethically.',
      },
      {
        heading: '2. OSI Model: The Seven-Layer Framework',
        content:
          'The OSI (Open Systems Interconnection) model is a conceptual framework that divides network communication into seven abstraction layers. Each layer has a specific function; attacks often target one layer or the interaction between layers. Data flows down the stack when sending (each layer adds its header or processing) and up when receiving (each layer strips its part and passes the rest up).',
      },
      {
        heading: 'Layer 7 — Application',
        content:
          'The top layer: user-facing services and applications. Protocols include HTTP/HTTPS (web), DNS (name resolution), SMTP (email), and FTP. This is where users interact—clicking a link, sending an email. Common attacks: cross-site scripting (XSS), phishing, insecure APIs, and application-level injection. Security here means secure coding, input validation, and using encrypted protocols (HTTPS, not HTTP).',
      },
      {
        heading: 'Layer 6 — Presentation',
        content:
          'Data formatting, encoding, and encryption. This layer translates between application data and a form suitable for transmission (e.g. character encoding, compression, TLS/SSL encryption). JPEG, SSL/TLS (in its presentation role), and serialization formats live here. Attacks include MIME sniffing exploits and protocol downgrade if encryption is negotiated at this layer. TLS properly implemented protects the payload that lower layers carry.',
      },
      {
        heading: 'Layer 5 — Session',
        content:
          'Session management: establishing, maintaining, and tearing down sessions between applications. Examples: RPC (Remote Procedure Call), NetBIOS. Sessions keep state so that a series of exchanges is treated as one logical conversation. Session hijacking attacks steal or reuse session identifiers (e.g. cookies) so the attacker can impersonate the user without the password. Defenses include secure session tokens, short timeouts, and binding sessions to IP or other factors.',
      },
      {
        heading: 'Layer 4 — Transport',
        content:
          'End-to-end reliability and delivery. TCP (Transmission Control Protocol) is connection-oriented: handshake, sequence numbers, acknowledgments, retransmission. UDP (User Datagram Protocol) is connectionless and fast, with no guarantee of delivery. TCP is used for web (HTTP/HTTPS), email, and file transfer; UDP for DNS, streaming, and real-time traffic. Attacks: SYN floods (exhaust server with half-open TCP connections), port scanning (discovering open services), and UDP amplification in DDoS. Ports (0–65535) identify which application on a host should receive the data.',
      },
      {
        heading: 'Layer 3 — Network',
        content:
          'Logical addressing and routing. IP (IPv4 and IPv6) assigns addresses to devices; routers forward packets based on the destination IP. ICMP is used for diagnostics (e.g. ping). This layer is where the “path” across the internet is determined. Attacks: IP spoofing (forging source IP), routing attacks (BGP hijacking, rogue routes), and fragmentation abuse. Understanding IP and routing is essential for threat modeling and for tools that do ping sweeps or traceroute.',
      },
      {
        heading: 'Layer 2 — Data Link',
        content:
          'Physical (hardware) addressing and local delivery. Ethernet and Wi-Fi operate here. MAC (Media Access Control) addresses identify network interfaces on the local segment. ARP (Address Resolution Protocol) maps IP addresses to MAC addresses so that a packet can be put in an Ethernet frame and sent to the right device on the LAN. Attacks: ARP poisoning (sending fake IP–MAC mappings so traffic flows through the attacker), MAC flooding (overwhelming a switch’s MAC table). These are the classic MITM enablers at the local network level.',
      },
      {
        heading: 'Layer 1 — Physical',
        content:
          'The actual transmission of bits over a medium—copper cable, fiber, or radio (Wi-Fi). Signals are sent and received; this is where wiretapping (tapping the cable) or jamming (disrupting wireless signals) would occur. Encryption and higher-layer defenses protect data so that even if the physical layer is intercepted, the content is unreadable.',
      },
      {
        heading: 'Data Flow: Encapsulation and Decapsulation',
        content:
          'When sending, data starts at the application layer and moves down. Each layer adds its own header (and sometimes trailer): application data is wrapped by presentation/session logic, then by a TCP or UDP segment (Layer 4), then by an IP packet (Layer 3), then by an Ethernet frame (Layer 2), and finally sent as bits on the wire (Layer 1). On receipt, the process reverses: each layer strips its header and passes the payload up. This encapsulation is why we speak of “packets” at Layer 3 and “frames” at Layer 2; understanding this helps you interpret captures and see where crypto (e.g. TLS) fits in.',
      },
      {
        heading: '3. TCP/IP Model: The Practical Four-Layer Stack',
        content:
          'The TCP/IP model is the real-world standard used on the internet. It collapses OSI into roughly four layers. Application (TCP/IP) maps to OSI 5–7: HTTP, DNS, FTP, and application logic. Transport maps to OSI 4: TCP and UDP. Internet maps to OSI 3: IP, ICMP. Link (or Network Access) maps to OSI 1–2: Ethernet, Wi-Fi, ARP. Pentest relevance: you enumerate services at the application layer, scan ports at the transport layer, do ping sweeps and routing analysis at the internet layer, and perform ARP spoofing or MAC-level attacks at the link layer.',
      },
      {
        heading: 'TCP vs UDP (Transport Layer Detail)',
        content:
          'TCP uses a three-way handshake (SYN, SYN-ACK, ACK) to establish a connection. It provides reliability: sequence numbers, acknowledgments, and retransmission of lost segments. Common TCP ports: 80 (HTTP), 443 (HTTPS), 22 (SSH), 25 (SMTP). UDP has no handshake and no guarantee of delivery; it is used when speed or low overhead matters more than reliability. Common UDP ports: 53 (DNS), 123 (NTP), and many gaming or streaming protocols. UDP is easier to spoof and is often used in amplification attacks (e.g. DNS or NTP reflection). Ports theory: there are 65,535 logical ports (0–65535). Well-known ports (0–1023) are assigned to standard services; registered (1024–49151) and dynamic (49152–65535) are used for other or temporary connections.',
      },
      {
        heading: '4. IP Addressing and Subnetting (Core Mechanics)',
        content:
          'IPv4 addresses are 32 bits, written in dotted decimal (e.g. 192.168.1.100). Each octet is 0–255. The address space is divided into networks using a subnet mask. A mask of 255.255.255.0 (or /24 in CIDR notation) means the first 24 bits are the network part and the last 8 bits are the host part—so one /24 subnet has 256 addresses, typically 254 usable for hosts (one for the network ID, one for the broadcast). Private IPv4 ranges (not routed on the public internet) are 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16; these are used in homes and enterprises. IPv6 uses 128 bits (hex notation, e.g. 2001:db8::1), providing a huge address space and reducing the need for NAT.',
      },
      {
        heading: 'Subnetting and CIDR',
        content:
          'CIDR (Classless Inter-Domain Routing) notation expresses the subnet mask as a prefix length: /24 means 24 bits for the network, so 2^(32-24) = 256 addresses. Subnetting segments the network into smaller broadcast domains. Benefits: isolation (a compromise in one subnet has a limited blast radius), easier access control, and better use of address space. DHCP (Dynamic Host Configuration Protocol) assigns IP addresses automatically: the client broadcasts a DISCOVER, the server responds with an OFFER, the client sends a REQUEST, and the server confirms with an ACK. A rogue DHCP server can poison clients by offering them malicious gateway or DNS addresses—a common tactic in MITM or phishing on local networks.',
      },
      {
        heading: '5. Key Protocols Deep Dive',
        content:
          'ARP (Address Resolution Protocol) runs at the data link layer. A device that needs to send a packet to an IP address asks, “Who has this IP?” via a broadcast. The owner replies with its MAC address. ARP has no authentication—any device can send a “gratuitous” reply claiming “I have that IP” and associate it with its own MAC. That is ARP poisoning: the victim sends traffic to the attacker’s MAC, and the attacker can sniff or relay it. DNS (Domain Name System) resolves human-readable names (e.g. example.com) to IP addresses. It is hierarchical (root, TLD, authoritative servers) and typically uses UDP port 53. DNS responses are often not cryptographically signed (unless DNSSEC is used), so cache poisoning or forged responses can redirect users to malicious IPs. ICMP (Internet Control Message Protocol) is used for diagnostics: ping sends Echo Request (type 8, code 0), the target replies with Echo Reply. Traceroute uses ICMP or UDP to discover the path. Routing protocols (e.g. BGP, OSPF) let routers learn and advertise paths; they can be abused (e.g. BGP hijacking) to redirect traffic at scale.',
      },
      {
        heading: '6. Network Topologies and Devices',
        content:
          'In a bus or star topology, devices connect to a central hub or switch. A hub (Layer 1) broadcasts every frame to all ports—anyone can sniff everything. A switch (Layer 2) learns MAC addresses and forwards frames only to the correct port, reducing promiscuous sniffing unless the switch is compromised (e.g. MAC flooding, STP manipulation) or the attacker is in the path. A router (Layer 3) forwards IP packets between networks and often performs NAT. Weak default credentials or misconfigurations on routers are common. A firewall (Layer 3–7) filters traffic by rules; next-generation firewalls add application-aware rules. Misconfigurations can leave dangerous ports open. IDS/IPS (Intrusion Detection/Prevention) monitor for anomalies or known attack patterns; evasion techniques exist. Wireless (802.11): WEP is broken; WPA2 had KRACK; WPA3 improves. Rogue access points (evil twin) that broadcast the same or similar SSID can attract clients and capture or manipulate their traffic.',
      },
      {
        heading: '7. Attack Surface and Pentest Mindset',
        content:
          'Reconnaissance often starts at the network layer: ping sweeps to find live hosts, then port scans (transport layer) to enumerate services. Positioning for MITM uses ARP or DNS spoofing (link and network layers). Exploitation then targets what is exposed: unencrypted protocols (HTTP, Telnet, FTP), weak authentication, or misconfigured services. Defenses are layered: VLANs segment broadcast domains, ACLs and firewalls filter traffic, encryption (TLS) protects data in transit. A significant portion of breaches involve the network perimeter or misconfiguration (e.g. DBIR). IPv6 is increasingly deployed and introduces new configuration and filtering challenges. As an authorized tester, you use this model to map the network, identify which layer each finding belongs to, and recommend controls (encryption, segmentation, hardening) accordingly.',
      },
      {
        heading: 'Key Takeaway for Lesson 11',
        content:
          'Networks connect devices and enable communication but create attack surfaces. The OSI and TCP/IP models organize functions into layers; each layer has typical protocols and attacks (application: XSS/phishing; transport: SYN flood/port scans; network: spoofing/routing; data link: ARP poisoning). IP addressing and subnetting define how traffic is routed and segmented; DHCP and DNS are critical and can be abused. Understanding topologies and devices (hub vs switch vs router, firewall, wireless) helps you see where confidentiality, integrity, and availability are at risk. Use this foundation for MITM, scanning, and ethical pentesting. Next: TCP/IP and OSI in more depth, with focus on where crypto (TLS) fits in the stack.',
      },
    ],
    'c-fab-12': [
      {
        heading: 'Module 2: TCP/IP and OSI Model — Comprehensive Theoretical Guide',
        content:
          'Module 2: Networking Basics. Pure theory (no labs or commands). For authorized cybersecurity pros: deep dive into layers for pentesting recon, MITM, and crypto analysis. Includes where TLS fits in the transport layer. Builds on Intro to Networks (Lesson 11).',
      },
      {
        heading: '1. Why Models Matter: Standardizing Network Communication',
        content:
          'OSI and TCP/IP provide layered abstractions for how data travels from an application down to the wire and back. Each layer has a clear role, which makes it easier to design protocols, troubleshoot, and—for pentesters—predict attack surfaces. For example: an attacker might poison ARP at Layer 2 to position for a MITM, then exploit an application vulnerability at Layer 7. Crypto (TLS) spans the presentation and transport layers to provide confidentiality for application data. Threat model: layers correspond to attack vectors. Lower layers (physical, data link) are where sniffing and spoofing happen; higher layers (application) are where injection and business-logic flaws live. A large share of real-world exploits involve more than one layer (e.g. a Layer 4 DoS causing a Layer 7 outage). Understanding the stack helps you map and test ethically.',
      },
      {
        heading: '2. OSI Model: Seven Layers (Detailed Functions)',
        content:
          'The OSI reference model (ISO 7498) divides network communication into seven layers. The unit of data at each layer has a name: at Layer 7–5 it is often called "data"; at Layer 4 it is a "segment" (TCP/UDP); at Layer 3 a "packet" (IP); at Layer 2 a "frame" (Ethernet); at Layer 1, bits or signals. Layer 7 (Application): User-facing services and APIs—HTTP, DNS, SMTP, FTP. Attacks: injection (SQLi, XSS), service enumeration. Layer 6 (Presentation): Syntax translation, encryption, compression—e.g. character encoding, TLS handshake, image formats. Attacks: format-string bugs, crypto downgrade. Layer 5 (Session): Dialog control, sync, checkpoints—e.g. NetBIOS, RPC. Attacks: session hijacking, session exhaustion DoS. Layer 4 (Transport): End-to-end delivery, flow and error control—TCP (reliable) and UDP (best-effort). Attacks: port scans, SYN floods, UDP floods; TLS termination happens here. Layer 3 (Network): Logical addressing and routing—IP (v4/v6), ICMP; IPsec can encrypt at this layer. Attacks: spoofing, TTL manipulation, route manipulation. Layer 2 (Data Link): Physical (MAC) addressing, error detection—Ethernet, PPP, ARP. Attacks: ARP poisoning, MAC flooding, STP attacks. Layer 1 (Physical): Signal transmission—cables, Wi-Fi radio. Attacks: eavesdropping, jamming, cable taps.',
      },
      {
        heading: 'Encapsulation and Decapsulation',
        content:
          'When sending, data flows down the stack. Application data is processed at Layer 6 (e.g. encrypted or compressed), session information may be added at Layer 5, then a TCP or UDP segment is created at Layer 4 (with port numbers), then an IP packet at Layer 3 (with IP addresses), then an Ethernet frame at Layer 2 (with MAC addresses and often a CRC), and finally bits or signals at Layer 1. Each layer adds its header (and sometimes a trailer); the previous layer\'s output becomes the next layer\'s payload. On receive, the process reverses: headers are stripped as the data moves up. This is encapsulation (down) and decapsulation (up).',
      },
      {
        heading: '3. TCP/IP Model: Practical Four-Layer Stack (Internet Reality)',
        content:
          'The TCP/IP (DOD) model is what the internet actually uses. It maps to OSI as follows. TCP/IP Application layer corresponds to OSI 5–7: HTTP/HTTPS, DNS, SSH, and application logic; app-level crypto (e.g. HTTPS) is implemented here from a user perspective. TCP/IP Transport corresponds to OSI 4: TCP, UDP, SCTP; TLS/SSL operates here—it encrypts the payload from the layers above, so confidentiality is provided at the transport layer. TCP/IP Internet corresponds to OSI 3: IPv4, IPv6, ICMP; IPsec provides optional L3 encryption (e.g. VPNs). TCP/IP Network Access (or Link) corresponds to OSI 1–2: Ethernet, Wi-Fi, ARP; there is no standard native crypto at L2, so L3 or L4 encryption (IPsec or TLS) is what protects data.',
      },
      {
        heading: '4. Transport Layer Deep Dive: TCP',
        content:
          'TCP (Transmission Control Protocol) is connection-oriented and reliable. Connection setup uses a three-way handshake: the client sends SYN, the server replies with SYN-ACK, the client sends ACK. State is maintained (connection established). TCP provides reliability through sequence numbers, acknowledgments (ACKs), and retransmission of lost segments; flow control (window size) and congestion avoidance manage throughput. Ports identify the application: each connection has a source and destination port (e.g. client 54321 → server 443). Important flags: SYN (initiate connection), ACK (acknowledge), FIN (graceful close), RST (reset/abort), PSH (push data). Attacks: SYN flood (exhaust server with half-open connections by not completing the handshake), and port scanning (e.g. SYN scan to discover open ports without fully connecting).',
      },
      {
        heading: '4. Transport Layer Deep Dive: UDP',
        content:
          'UDP (User Datagram Protocol) is connectionless and does not guarantee delivery. There is no handshake and no retransmission; only an optional checksum. It is used when low latency or simplicity matters more than reliability—e.g. DNS, DHCP, VoIP, streaming, gaming. Because UDP does not maintain state, it is easier to spoof (e.g. forged source addresses) and is commonly abused in amplification attacks: the attacker sends a small request with a spoofed victim source IP to a server that sends a much larger response (e.g. DNS or NTP), so the response is reflected and amplified toward the victim, contributing to DDoS.',
      },
      {
        heading: '4. TLS/SSL in the Transport Layer (Crypto Fundamentals)',
        content:
          'TLS (Transport Layer Security) spans the transport and presentation layers: the TCP connection is established first, then TLS runs on top of it to encrypt and authenticate. The handshake (TLS 1.3 simplified): (1) ClientHello—client sends supported ciphers and SNI (Server Name Indication, the intended hostname). (2) ServerHello and certificate—server chooses cipher and proves identity with a CA-signed certificate (public key). (3) Key exchange—ephemeral Diffie-Hellman (e.g. ECDHE) generates a shared secret; TLS 1.3 mandates this for Perfect Forward Secrecy (PFS). (4) Finished—both sides confirm with an encrypted message. After the handshake, application data is sent in TLS records using authenticated encryption (AEAD, e.g. AES-GCM): the payload is ciphertext, so a MITM sees gibberish. Plain HTTP over TCP sends readable data; once TLS wraps it, the same data is encrypted inside TLS records over TCP. Pitfalls: downgrade attacks (e.g. SSLStrip forcing HTTP), weak ciphers (e.g. RC4), and missing HSTS (browser may accept HTTP). TLS 1.3 removes insecure options and makes PFS mandatory.',
      },
      {
        heading: '5. Protocol Interactions and Layered Attacks',
        content:
          'Attacks often chain across layers. Example: ARP poisoning at Layer 2 positions the attacker on the path; the victim\'s traffic is sent to the attacker\'s MAC. The attacker can then spoof IP or manipulate routing (Layer 3), hijack or abuse TCP (Layer 4), and steal credentials from application traffic (Layer 7). If TLS is used correctly, the L7 data is encrypted and the attacker cannot read it; if the connection is downgraded to HTTP or TLS is misconfigured, the chain succeeds. PDU evolution as data moves down: application data (L7) becomes a TCP segment (L4), then an IP packet (L3), then an Ethernet frame (L2). Each step adds the appropriate header.',
      },
      {
        heading: '6. Pentest Applications and Detection',
        content:
          'Layer targeting: recon and scanning often start at Layer 3 (ping sweeps) and Layer 4 (port scans with tools like Nmap); MITM tools may operate at Layer 2 (e.g. ARP spoofing). Crypto validation: in authorized tests, check that TLS is used (no HTTP for sensitive actions), that strong ciphers and TLS 1.2+ are enforced, and that certificate pinning or HSTS is used where appropriate. Anomalies: duplicate MAC addresses for the same IP can indicate ARP poisoning; unusual TTL values or routing asymmetry can suggest manipulation. Evolution: HTTP/3 uses QUIC (over UDP) with TLS integrated, offering encryption and faster setup. Pentest mindset: map the target\'s layers, identify which are weak (unencrypted, misconfigured, or missing controls), exploit only within scope, and recommend TLS 1.3 (or equivalent) everywhere for data in transit.',
      },
      {
        heading: 'Key Takeaway for Lesson 12',
        content:
          'OSI and TCP/IP provide layered models for network communication; each layer has distinct functions, protocols, and attack surfaces. Transport layer (Layer 4) delivers segments via TCP (reliable) or UDP (best-effort); TLS runs on top of TCP to encrypt application data, so confidentiality in transit depends on TLS (or IPsec at L3). Understanding encapsulation, TCP/UDP behavior, and the TLS handshake helps you interpret traffic, plan recon (e.g. port scans), and assess crypto. In pentesting, map layers, target weak ones ethically, and recommend TLS 1.3 (and HSTS) for all sensitive traffic. Next: ports, protocols, and services (HTTP vs HTTPS in practice).',
      },
    ],
    'c-fab-13': [
      {
        heading: 'Module 2: Ports, Protocols, and Services — Comprehensive Theoretical Guide',
        content:
          'Module 2: Networking Basics. Pure theory (no labs or commands). For authorized cybersecurity pros: understand ports and services for recon, enumeration, and exploit targeting. Builds on TCP/IP, OSI layers, and TLS from Lesson 12. Includes HTTP/HTTPS deep dive with conceptual encryption flow.',
      },
      {
        heading: '1. Why Ports Matter: Demultiplexing Network Traffic',
        content:
          'Ports are 16-bit numbers (0–65535) in the TCP or UDP header. They identify which service or application on a given IP address should receive the traffic. One host can run many services (web, SSH, database); the port tells the stack which process to hand the data to. Pentest value: port scanning reveals the attack surface—open 80/443 suggests web apps (injection, XSS, dir busting); open 22 suggests SSH (brute-force, key theft); open 445 suggests SMB (e.g. EternalBlue). IANA assigns well-known ports (0–1023), e.g. HTTP=80, HTTPS=443, SSH=22; registered ports (1024–49151) and dynamic/ephemeral (49152+) are used for other or short-lived connections. Threat model: every exposed service is a potential vector; a large share of breaches involve web applications (OWASP). Socket concept: a full endpoint is IP:Port (e.g. 192.168.1.10:80). Clients typically use ephemeral (high) source ports; servers listen on fixed well-known or registered ports.',
      },
      {
        heading: '2. Common Ports, Protocols, and Services (Pentest-Relevant)',
        content:
          'TCP services (unless noted). 20/21 FTP: file transfer (control and data). Risks: anonymous login, plaintext credentials, bounce attacks. 22 SSH: secure shell and remote access. Risks: brute-force, key theft, weak algorithms (e.g. legacy MD5 HMAC). 23 Telnet: unencrypted remote shell; full plaintext—sniffable and MITM-prone. 25, 465, 587 SMTP/SMTPS: sending email. Risks: relay abuse, spoofing, historical RCE (e.g. Procmail). 53 DNS (TCP and UDP): name resolution. Risks: cache poisoning, amplification DDoS, zone transfer. 80 HTTP: web, unencrypted. Risks: XSS, SQLi, directory busting, vulnerable apps. 110, 143, 993 POP3/IMAP/IMAPS: retrieving email; plaintext creds if not SSL/TLS. 443 HTTPS: web over TLS. Risks: historical Heartbleed, weak ciphers, cert pinning bypass if misconfigured. 445 SMB: file and printer sharing (Windows). Risks: EternalBlue (MS17-010), NTLM relay. 3389 RDP: Remote Desktop. Risks: BlueKeep (CVE-2019-0708), brute-force. 5432 PostgreSQL, 6379 Redis: database services; default creds, SQLi via app, or unauth access (e.g. Redis). UDP-focused: 53 DNS, 161/162 SNMP (community string enum), 69 TFTP (no authentication).',
      },
      {
        heading: '3. Protocol–Service Binding and State Machines',
        content:
          'TCP services are stateful: a handshake is required before data. A port scan (e.g. SYN to port 80) can elicit a response; version detection can then read a banner (e.g. "Apache 2.4.52") from the service. UDP services are stateless (fire-and-forget); scanning often means sending a probe and observing either an ICMP unreachable or an application response. Banner grabbing: many services respond with a version string (e.g. "SSH-2.0-OpenSSH_8.9"). That string is used for CVE lookup and exploit matching (e.g. OpenSSH below a version affected by regreSSHion). Service discovery flow in theory: (1) Resolve hostname via DNS (port 53) to get IP. (2) Port scan to find open ports. (3) Version detection to identify service and version. (4) Vulnerability matching to known exploits (e.g. CVE-2021-41773 for a specific HTTP server).',
      },
      {
        heading: '4. HTTP vs HTTPS: Encryption Deep Dive (Conceptual)',
        content:
          'HTTP (port 80) is plaintext. Flow: client opens TCP to port 80, sends a request (e.g. GET / HTTP/1.1 or POST with form data), server responds with HTML or other content. Everything—headers, cookies, POST bodies (e.g. user=alice&pass=secret)—is visible to anyone on the path. A MITM can read and tamper with credentials and sessions. There is no encryption and no integrity protection. HTTPS (port 443) runs HTTP over TLS. The stack is TCP:443 plus the TLS record layer. After the TLS handshake, a symmetric key (e.g. AES) is used to encrypt application data. A conceptual "curl" view: with HTTP, a request like "user=alice&pass=secret" would appear in plaintext in a capture; with HTTPS, the same payload is inside TLS Application Data and appears as ciphertext—a MITM cannot read it. Handshake recap (from TLS theory): ClientHello (ciphers, SNI) over TCP:443; ServerHello and certificate; ECDHE key exchange → AES session key; then encrypted HTTP over TLS records. Key differences: HTTP has no encryption and high MITM risk (creds easily stolen); HTTPS uses TLS 1.2/1.3 (AEAD), low MITM risk with PFS, and integrity (e.g. HMAC/AEAD). For pentest: HTTP suggests dir fuzz, XSS, injection; HTTPS suggests SSL/TLS cipher enum, downgrade tests, and cert validation. Pitfalls: mixed content (HTTP assets on an HTTPS page), HSTS bypass (first visit or misconfig), and OCSP stapling or revocation checks.',
      },
      {
        heading: '5. Pentest Applications: Enumeration to Exploitation',
        content:
          'Recon: port scan → identify open ports → version detection → match to known vulnerabilities (e.g. OpenSSH below a patched version → regreSSHion). Layered attacks: e.g. open 445 (SMB) → MS17-010 → compromise and lateral movement. HTTP/HTTPS chains: HTTP redirect or missing HSTS → phishing or downgrade; HTTPS with weak TLS → historical issues like BEAST (CBC) or cipher downgrade. Detection: unexpected open ports (e.g. 8080 proxy, 3389 RDP), or version mismatches (old server software). Evolution: HTTP/2 (multiplexing over one connection), HTTP/3 (QUIC over UDP with TLS built in). Pentest mindset: ports are doors. Map all listening ports, enumerate services and versions, match to CVEs and exploit only within authorized scope, then recommend hardening: firewall (close unnecessary ports), TLS 1.3 for all web and sensitive traffic, and WAF/application controls where appropriate.',
      },
      {
        heading: 'Key Takeaway for Lesson 13',
        content:
          'Ports (0–65535) demultiplex traffic to services on an IP host; well-known ports (e.g. 80, 443, 22) identify common protocols. Knowing common port–service bindings (FTP, SSH, HTTP, HTTPS, SMB, RDP, DNS, etc.) and their typical attacks supports recon and enumeration. TCP services are stateful and often reveal banners for version/CVE matching; UDP services are stateless and require different scan techniques. HTTP (80) is plaintext and high risk; HTTPS (443) encrypts with TLS so MITM sees ciphertext. In pentesting, map ports → services → versions → vulnerabilities, exploit ethically within scope, and recommend firewall rules, TLS 1.3, and application security. Next: hands-on Wireshark to spot unencrypted vs TLS traffic.',
      },
    ],
    'c-fab-14': [
      {
        heading: 'Module 2: What Is Wireshark? — Core Concepts & Architecture',
        content:
          'Wireshark is an open-source packet analyzer (protocol dissector) that captures, decodes, and displays network traffic at all OSI layers (L1–L7). It started as Ethereal in 1998 and was renamed Wireshark in 2006. Pentest value: it reveals plaintext leaks (e.g. HTTP credentials), TLS handshakes, and vulnerable service banners; a large share of recon can come from passive sniffing. Key principles: Promiscuous mode lets the network card capture all traffic on the segment, not just packets destined to your machine—so L2 broadcasts and ARP are visible. You can capture live (from an interface) or analyze offline PCAP files. Wireshark uses dissectors: thousands of protocol parsers that decode raw bytes into a readable tree (e.g. HTTP → request/response fields; TLS → cipher details). Heuristics help auto-detect protocols from signatures (e.g. port 80 often means HTTP). Threat model: full visibility assumes a shared medium (hub or Wi-Fi) or that you have achieved a MITM position (e.g. ARP poisoning); on a switched network you normally see only your own traffic unless you use L2 attacks. PCAP is the common file format (timestamp, metadata, packet bytes), compatible with Wireshark, tshark, and tcpdump.',
      },
      {
        heading: 'How Wireshark Works: Capture → Decode → Display',
        content:
          'Wireshark uses a three-stage pipeline. (1) Capture: the network card sends frames to the kernel buffer, then to Wireshark via libpcap (Linux) or WinPcap/Npcap (Windows). You can apply a BPF (Berkeley Packet Filter) before capture (e.g. tcp port 80) to reduce noise. (2) Decode: the raw byte stream is parsed into a protocol tree—e.g. Ethernet frame → IP packet → TCP segment → HTTP or TLS payload. Fragments and streams (e.g. a full HTTP response over several TCP segments) are reassembled. (3) Display: packets appear in a list with color coding; you use display filters (e.g. http.request.method == "POST") to focus on login attempts, or tls.handshake.ciphersuite to inspect cipher negotiation. You can enable TLS decryption in preferences if you have the session keys (e.g. from a browser SSLKEYLOGFILE). Display filter examples: http.request.method == "POST" for credential harvesting; dns contains "admin" for recon; smb.cmd for NTLM-related traffic.',
      },
      {
        heading: 'Core Features: Packet List, Details, and Bytes',
        content:
          'The packet list pane shows columns: number, time, source, destination, protocol, length, and a summary. Coloring rules highlight SYNs, HTTP, errors, or custom conditions (e.g. retransmissions). The packet details pane is a tree: expand Frame → Ethernet II → Internet Protocol → TCP → HTTP (or TLS) to see every field; clicking a field highlights the corresponding bytes. The packet bytes pane shows hex and ASCII; you can export objects (e.g. images or files extracted from HTTP). Follow Stream reconstructs a full TCP, UDP, or TLS conversation—useful to extract a complete HTTP POST or chat log. Statistics → Conversations shows top talkers by IP, port, or MAC. IO Graphs plot traffic over time (e.g. to spot DoS spikes). Expert Info flags retransmissions, bad checksums, and other anomalies. Protocol Hierarchy and Endpoints help you see what protocols dominate and which hosts are talking.',
      },
      {
        heading: 'Layered Analysis: OSI Mapping in Wireshark',
        content:
          'You can map what you see to the OSI model. L4 TCP: look for the three-way handshake (SYN, SYN-ACK, ACK); a filter like tcp.flags.syn == 1 and tcp.flags.ack == 0 shows initial SYNs, which can indicate a port scan. L7 HTTP vs TLS: on port 80 you may see plaintext GET/POST with credentials; on 443 you see ClientHello (with SNI), ServerHello (with chosen cipher), then Application Data as encrypted blobs. Filter tls.record.content_type == 23 for encrypted TLS payload. Attack signatures: duplicate IP addresses with different MACs can mean ARP poisoning (L2); http contains "1\' OR 1=1--" might indicate SQLi (L7); many half-open SYNs suggest a SYN flood (L4); abnormal TLS Heartbeat can point to Heartbleed-style issues.',
      },
      {
        heading: 'Pentest Applications: Recon to Exploit Chains',
        content:
          'Typical workflow: capture traffic (or load a PCAP), inspect service banners (e.g. SSH-2.0-OpenSSH_8.9) for CVE lookup, enumerate from DNS queries and HTTP parameters, and use extracted data (e.g. NTLMv2 hashes from SMB) for cracking or relay. Passive sniffing does not generate new traffic, so it is stealthy; active use might involve replaying or modifying PCAPs to test IDS. Detection evasion concepts: encrypting C2 over TLS on 443, fragmenting payloads, or normalizing TTL. Pitfalls: on switched networks you are limited to your own conversations unless you use ARP spoofing or similar; encrypted traffic still leaks metadata (sizes, timing). Use Wireshark only on networks you are authorized to monitor. Alternatives: tshark for the command line (e.g. tshark -r file.pcap -Y "http" -T fields -e http.request.uri); modern Wireshark supports HTTP/3 (QUIC). Pentest mindset: Wireshark gives you visibility into protocols—find plaintext leaks, weak TLS, or attack signatures, then chain findings ethically and recommend encryption and NDR where appropriate.',
      },
      {
        heading: 'Key Takeaway for Lesson 14',
        content:
          'Wireshark is a packet analyzer that captures, decodes, and displays traffic across all layers. Understand the capture → decode → display pipeline, promiscuous mode, dissectors, and PCAP format. Use display filters and Follow Stream to find HTTP credentials, TLS details, and attack patterns. Map what you see to the OSI layers (TCP handshakes, HTTP vs TLS, ARP/DNS). In pentesting, use it for passive recon and to verify encryption (plaintext vs ciphertext); only use it on authorized networks. Next: setting up your lab with Kali and VeraCrypt.',
      },
    ],
    'c-fab-15': [
      {
        heading: 'Module 3: Setting Up Your Lab — Comprehensive Theory Guide',
        content:
          'This lesson covers how to build a safe, repeatable environment for ethical practice. A dedicated lab (Kali VM, isolated network, encrypted storage) lets you run scans, test tools, and learn without affecting real systems. Everything you do must stay within scope: only systems you own or have written permission to test.',
      },
      {
        heading: 'Why a Lab Matters',
        content:
          'Real networks and systems are off-limits without authorization. A lab gives you a sandbox: you can run Nmap, Burp, Metasploit, and other tools against intentionally vulnerable targets (e.g. Metasploitable, DVWA) or your own VMs. You document your network (IP ranges, hostnames) so recon and scanning are consistent. Isolation (host-only or NAT) prevents lab traffic from leaking to the internet or your main LAN.',
      },
      {
        heading: 'Kali Linux VM: Role and Setup',
        content:
          'Kali is a Debian-based distribution preloaded with hundreds of security and pentest tools (Nmap, Wireshark, Burp, Metasploit, John, etc.). Install it in VirtualBox or VMware; allocate enough RAM and disk. Use a host-only or internal network so the Kali VM can reach your target VMs but not the wider internet unless you choose to. Keep Kali updated (apt update && apt upgrade) and document the IP it gets (e.g. 192.168.56.101).',
      },
      {
        heading: 'VeraCrypt: Encrypted Volumes for Lab Data',
        content:
          'Sensitive lab data (credentials, key logs, PCAPs, reports) should be stored encrypted. VeraCrypt lets you create an encrypted file container or encrypt a whole partition/USB. You choose a strong password and optionally a keyfile; without them, the volume is unreadable. Use it for lab notes, evidence, or keys so that if the VM or drive is lost, data remains protected. Create a volume, mount it when needed, and unmount when done.',
      },
      {
        heading: 'Safe Targets and Scope',
        content:
          'Safe targets include Metasploitable, DVWA, and other intentionally vulnerable images, plus VMs you build yourself. Never scan or attack systems you do not own or have explicit permission to test. Document scope in writing (IP ranges, allowed tests). A repeatable, isolated lab plus encrypted storage is the foundation for professional practice; always scope tests to your lab only.',
      },
      {
        heading: 'Key Takeaway for Lesson 15',
        content:
          'Set up a Kali VM on an isolated network, add VeraCrypt for encrypted storage of lab data, and document your lab topology. Use only authorized targets. This environment supports all later lessons (Nmap, Burp, exploitation, crypto labs). Next: Nmap port scanning, including SSL/TLS services.',
      },
    ],
    'c-fab-16': [
      {
        heading: 'Module 3: Nmap Port Scanning — Comprehensive Theory Guide',
        content:
          'Nmap (Network Mapper) is the de facto standard tool for discovering live hosts, open ports, and the services bound to those ports on a network. It is essential for reconnaissance: before you attempt exploitation or recommend hardening, you must know exactly what is listening and which software versions are in use. This lesson provides a detailed theoretical foundation so you can use Nmap safely, interpret its output correctly, and integrate SSL/TLS assessment into your recon workflow. Unauthorized port scanning is illegal in many jurisdictions; only scan targets you own or have explicit written permission to test.',
      },
      {
        heading: 'Why Port Scanning Matters in Security',
        content:
          'Every open port is a potential entry point. Attackers use port scans to build a map of the target: which services are exposed, which versions run (for CVE and exploit matching), and which ports might be misconfigured or forgotten. Defenders use the same technique to audit their own perimeter and internal segments—finding unexpected listeners (e.g. RDP or SMB on a web server) before an attacker does. Nmap\'s output feeds into vulnerability scanners, exploit frameworks (e.g. Metasploit), and manual testing. Without an accurate port and service map, you cannot prioritize remediation or scope an ethical penetration test.',
      },
      {
        heading: 'TCP SYN Scan (-sS): Mechanics and Why It Works',
        content:
          'A TCP connection begins with a three-way handshake: client sends SYN, server responds with SYN-ACK, client sends ACK. In a SYN scan, Nmap sends only the initial SYN packet to each target port. If the port is open, the server replies with SYN-ACK; Nmap then sends an RST (reset) instead of ACK, so no full connection is established. This is called a half-open or stealth scan. Benefits: Nmap never completes the handshake, so it is faster than a full connect scan and leaves fewer completed connections in logs (some systems log only established connections). Requirement: Nmap must run with privileges that allow raw socket creation (root on Linux, Administrator on Windows); otherwise you must use connect scan (-sT), which uses the OS\'s normal TCP stack and completes the handshake.',
      },
      {
        heading: 'TCP Connect Scan (-sT), UDP Scan (-sU), and Ping Sweep (-sn)',
        content:
          'Connect scan (-sT) uses the operating system\'s connect() call: Nmap completes the full three-way handshake. Use it when you do not have raw packet capability (e.g. unprivileged user) or when you want to simulate what a normal client would do. UDP scan (-sU) is different: UDP is connectionless, so there is no handshake. Nmap sends a UDP probe (often empty or protocol-specific); an open port may send a response, a closed port may send ICMP unreachable. Many UDP ports are reported as open|filtered because no response is received (firewall may drop silently). UDP scanning is slower and noisier; use when you need to find DNS, SNMP, or other UDP services. Ping sweep (-sn) skips port scanning entirely: Nmap sends ICMP echo, TCP SYN to port 443, TCP ACK to port 80, and ICMP timestamp requests to discover live hosts. Useful for quickly building a host list before a full port scan.',
      },
      {
        heading: 'Version Detection (-sV): Banners and Probe Matching',
        content:
          'Knowing that port 22 is open is not enough—you need to know it is OpenSSH 8.9 or Dropbear 2022.83. Version detection (-sV) sends a set of probes (banner grabs, protocol-specific payloads) to each open port and matches responses against a database of signatures. The result is a product name and version (e.g. Apache httpd 2.4.52, OpenSSH 8.9p1). This is critical for CVE lookup: you search for the product and version in the NVD or exploit-db to find known vulnerabilities. Banners can be spoofed or suppressed (security through obscurity), but in many lab and legacy environments they are accurate. Always document version detection output in your report; it is evidence for risk rating and remediation.',
      },
      {
        heading: 'Port States: Open, Closed, Filtered, and Open|Filtered',
        content:
          'Nmap classifies each port into one of several states. Open: a service is listening and responded to the scan (e.g. SYN-ACK for TCP). Closed: the port is reachable (no firewall drop) but no service is listening (e.g. RST in response to SYN). Filtered: Nmap received no response—a firewall or filter likely dropped the probe. Open|filtered: Nmap cannot distinguish (e.g. UDP port that did not respond; could be open and silent or filtered). From a security perspective, open ports are your primary concern: each one is a potential vulnerability. Closed ports indicate the host is reachable but that port is not in use. Filtered ports suggest network controls; evading or bypassing them is out of scope unless explicitly authorized.',
      },
      {
        heading: 'SSL/TLS Services and the ssl-enum-ciphers Script',
        content:
          'Many services run over SSL/TLS: HTTPS (443), SMTPS (465), LDAPS (636), and others. Nmap can detect that a port is speaking TLS (e.g. from the ServerHello in the handshake). The NSE script ssl-enum-ciphers (nmap --script ssl-enum-ciphers -p 443 <host>) performs a TLS handshake and enumerates which protocol versions and cipher suites the server supports. Output includes TLS 1.0, 1.1, 1.2, 1.3 and a list of ciphers (e.g. TLS_RSA_WITH_AES_128_CBC_SHA). Weak or deprecated items—SSLv3, TLS 1.0, RC4, export ciphers, or NULL ciphers—indicate misconfiguration and should be reported. Use this during recon to recommend TLS hardening (disable weak protocols and ciphers, enforce TLS 1.2+) before or alongside application-level testing.',
      },
      {
        heading: 'Ethics, Scope, and Documenting Results',
        content:
          'Port scanning can be disruptive (e.g. triggering IDS/IPS or overwhelming fragile devices) and is legally sensitive. Only scan targets you own or for which you have explicit written authorization. Define scope in advance: IP ranges, allowed scan types, and time windows. Document every scan: command used, target, timestamp, and key findings (open ports, versions). This supports repeatability and report writing. Nmap is the foundation of service enumeration; combine it with Wireshark (passive or post-capture analysis) and Burp (web traffic) for a complete recon picture. Next lesson: Burp Suite for intercepting and modifying HTTP/HTTPS traffic, including installing the CA certificate to decrypt HTTPS.',
      },
      {
        heading: 'Key Takeaway for Lesson 16',
        content:
          'Nmap discovers hosts (ping sweep), open ports (SYN or connect scan), and service versions (version detection). Port states—open, closed, filtered, open|filtered—must be interpreted correctly for risk assessment. Use ssl-enum-ciphers (and related scripts) to assess TLS configuration on HTTPS and other SSL-wrapped services. Always scan only authorized targets and document results for reporting. Next: Burp Suite web proxy and HTTPS interception with certificate installation.',
      },
    ],
    'c-fab2-1': [
      {
        heading: 'Module 3: Burp Suite Web Proxy — Comprehensive Theory Guide',
        content:
          'Burp Suite is the industry-standard platform for manual web application security testing. It acts as an HTTP/HTTPS proxy between your browser and the target server: every request and response passes through Burp, where you can inspect, modify, and replay them. To see the contents of HTTPS traffic (cookies, POST bodies, API payloads), you must install Burp\'s Certificate Authority (CA) certificate in your browser or OS trust store. Without it, you will see only the TLS handshake and encrypted application data blobs—useless for finding injection points or session issues. This lesson explains in detail how a web proxy works, why HTTPS interception requires a custom CA, and how to use Burp ethically on authorized targets only.',
      },
      {
        heading: 'How an HTTP/HTTPS Proxy Works',
        content:
          'When you configure your browser to use a proxy (e.g. 127.0.0.1:8080 for Burp), the browser does not connect directly to the target server. Instead, it sends every HTTP or HTTPS request to the proxy. The proxy receives the request, can hold it (intercept), log it, or forward it to the real server. The server\'s response comes back to the proxy, then to the browser. From the server\'s perspective, the client is the proxy; from the browser\'s perspective, the server is the proxy. This man-in-the-middle position is exactly what allows you to see and modify traffic. For HTTP (port 80), the data is plaintext—you see full headers, query strings, and body. For HTTPS (port 443), the browser expects to speak TLS to the server; if the proxy does not handle TLS correctly, you see only ciphertext.',
      },
      {
        heading: 'Why HTTPS Interception Requires a Custom CA',
        content:
          'In a normal HTTPS connection, the browser connects to the server, receives the server\'s certificate (signed by a trusted CA like DigiCert or Let\'s Encrypt), and verifies the signature. Then it negotiates a session key and encrypts application data. If you simply forward the browser\'s TLS connection to the server, the proxy cannot read or modify the encrypted stream. Burp therefore acts as a TLS endpoint: the browser connects to Burp with TLS, and Burp opens a separate TLS connection to the target server. The browser receives a certificate from Burp—but that certificate is for the target hostname (e.g. example.com) and is signed by Burp\'s own CA. By default, the browser would show a certificate error because Burp\'s CA is not in the trust store. Once you install Burp\'s CA certificate as a trusted root, the browser trusts any certificate Burp signs for any hostname. Burp can then decrypt the browser→Burp stream, inspect or modify the request, re-encrypt it, and send it to the real server over the Burp→server TLS connection. You see plaintext in Burp; both legs (browser–Burp and Burp–server) remain encrypted.',
      },
      {
        heading: 'Installing Burp\'s CA Certificate',
        content:
          'In Burp, go to Proxy → Options → Import / export CA certificate. Export the certificate in DER format. On your machine: for Firefox, go to Settings → Privacy & Security → Certificates → View Certificates → Authorities → Import, and select the Burp CA file. For Chrome (which uses the system store on Windows/macOS), import the cert into the OS trust store (e.g. Windows Certificate Manager, or Keychain on macOS) under Trusted Root Certification Authorities. Restart the browser if needed. After that, when you visit an HTTPS site through Burp, the browser will trust Burp\'s dynamically generated certificate for that host, and Burp will show the decrypted request and response in the HTTP history and Intercept tabs. Never use this setup to intercept traffic to sites you are not authorized to test.',
      },
      {
        heading: 'Intercept, Modify, and Replay',
        content:
          'With Intercept turned on (Proxy → Intercept → Intercept is on), Burp holds each request until you forward or drop it. You can edit the request (URL, headers, body) before forwarding—for example, change a parameter to test for SQL injection or add a header to bypass a check. The response from the server is also visible after you forward. Repeater lets you send a request multiple times with different payloads without re-browsing. Intruder automates fuzzing (e.g. many values for a single parameter). All of this depends on seeing plaintext; hence the critical role of the CA install for HTTPS. Use these features only within authorized scope.',
      },
      {
        heading: 'Key Takeaway for Lesson 11',
        content:
          'Burp Suite is a web proxy that sits between browser and server. To intercept HTTPS you must install Burp\'s CA certificate so the browser trusts Burp-issued certs; then you see decrypted requests and responses. Use Burp only on authorized targets. Next: Nikto and Dirb for vulnerability and directory discovery in web recon.',
      },
    ],
    'c-fab2-2': [
      {
        heading: 'Module 3: Nikto & Dirb Web Recon — Comprehensive Theory Guide',
        content:
          'After you have identified open ports (Nmap) and set up a proxy (Burp), the next step is to enumerate the web-specific attack surface: known vulnerabilities in the server and application, and hidden directories or files that are not linked from the main site. Nikto is a vulnerability and misconfiguration scanner that checks thousands of known bad paths, server versions, and security headers. Dirb (or Dirbuster, or similar tools) performs directory and file brute-forcing using wordlists. Both are reconnaissance tools—they build a map of what is present so you can prioritize manual testing and exploitation. Use them only on authorized targets (e.g. your lab or a scope-defined URL); they generate many requests and can trigger IDS or impact performance.',
      },
      {
        heading: 'Nikto: Purpose, Database, and What It Checks',
        content:
          'Nikto is an open-source web server scanner that uses a large database of known dangerous paths, files, and server behaviors. It sends HTTP requests to the target (e.g. nikto -h http://target/) and analyzes responses. It checks for: outdated or vulnerable server software (e.g. Apache 2.2 with known CVEs); sensitive or dangerous files (e.g. /server-status, /phpinfo.php, /.git/config); missing or weak security headers (X-Frame-Options, X-Content-Type-Options, Content-Security-Policy); default credentials or install scripts; and other misconfigurations. Results are printed with severity and often include CVE references or remediation hints. You use the output to decide what to harden first (update server, disable mod_status, add headers) or what to test manually (e.g. try CVE exploit for the reported version). Nikto does not exploit; it only reports what it finds. Run it against the base URL of the target; use Burp as the proxy if you want all traffic in one place. Do not run Nikto against systems you are not authorized to test.',
      },
      {
        heading: 'Interpreting Nikto Output and False Positives',
        content:
          'Nikto can report items that are not actually vulnerable (e.g. a path that returns 200 but with a custom "not found" page). Always verify critical findings: open the URL in a browser or Burp, check the real response body and headers. Some entries are informational (e.g. "Server may allow directory listing")—follow up with a manual check. Document confirmed findings in your report with evidence (URL, response code, relevant header or body snippet). Use Nikto early in recon so you can combine its output with Nmap version data and manual browsing for a complete picture.',
      },
      {
        heading: 'Dirb and Directory/File Brute-Forcing',
        content:
          'Web applications often expose functionality or sensitive resources under paths that are not linked from the main site: /admin, /backup, /config, /.git, /api, /dev, etc. Attackers and testers use wordlists to request many such paths and observe HTTP status codes and response size. Dirb (command-line) and Dirbuster (GUI) do this: they take a base URL and a wordlist, send GET requests for each word (e.g. http://target/admin, http://target/backup), and report which paths return 200, 301, 302, 403, or other interesting codes. A 200 on /admin might mean an admin panel; a 200 on /.git/config might leak repository and sometimes credentials. Response size can help distinguish real pages from generic 404 pages. Use large wordlists for thorough coverage and smaller ones for speed; combine with extensions (e.g. .php, .bak, .old) if the app is PHP-based. Always inspect discovered paths in Burp before attempting exploitation.',
      },
      {
        heading: 'Integrating Nikto and Dirb into the Recon Workflow',
        content:
          'Typical order: (1) Nmap to find open ports and versions (e.g. 80, 443, 8080). (2) Burp configured; browse the site manually to map linked pages and parameters. (3) Run Nikto against the base URL to find known vulns and misconfigurations. (4) Run Dirb (or similar) to find hidden directories and files. Document every finding: open ports, service versions, Nikto alerts (verified), Dirb-discovered paths. This recon map is the input for exploitation: you prioritize by risk (e.g. SQLi on a login form, weak TLS, exposed admin panel) and test within scope. Recon finds entry points; exploitation and reporting follow. Next: OWASP Top 10 and injection attacks (SQLi, command injection) and how they relate to unencrypted or weakly protected backends.',
      },
      {
        heading: 'Key Takeaway for Lesson 12',
        content:
          'Nikto scans for known server and application vulnerabilities and misconfigurations using a built-in database; verify important findings manually. Dirb (or Dirbuster) discovers hidden directories and files via wordlist-based requests. Both are recon tools—use only on authorized targets. Integrate them into a workflow: Nmap → Burp → Nikto → Dirb, then document and prioritize for exploitation. Next: OWASP Top 10—injection attacks.',
      },
    ],
    'c-fab2-3': [
      {
        heading: 'Module 4: OWASP Top 10 — Injection: Comprehensive Theory',
        content:
          'Injection has been at or near the top of the OWASP Top 10 for years. It occurs when an application takes untrusted input—from a user, a request parameter, or another source—and passes it to an interpreter (a database engine, the operating system shell, an LDAP server, or similar) as part of a command or query. The interpreter cannot tell the difference between intended code and attacker-supplied data, so it executes the attacker\'s input as code. The result can be data theft, authentication bypass, or full system compromise. This lesson explains in detail how SQL injection and related injection types work, why unencrypted database traffic amplifies impact, and the defenses: parameterized queries (prepared statements) and input validation. Practice only in a controlled lab (e.g. DVWA) on systems you are authorized to test.',
      },
      {
        heading: 'How SQL Injection Works: Concatenation and Code vs Data',
        content:
          'A vulnerable application often builds a SQL query by concatenating user input into a string. Example: the developer writes query = "SELECT * FROM users WHERE id = \'" + userInput + "\'". If userInput is the string 1, the query is SELECT * FROM users WHERE id = \'1\', which is correct. But if the attacker sends userInput = \' OR \'1\'=\'1, the query becomes SELECT * FROM users WHERE id = \'\' OR \'1\'=\'1\'. The condition \'1\'=\'1\' is always true, so the query may return every row in the users table (authentication bypass or data leak). The root cause is that the input is embedded into the query string and thus becomes part of the SQL syntax—the database does not treat it as a single literal value. Attackers can go further: UNION SELECT to pull data from other tables; stacked queries (; DROP TABLE users;) if the driver allows multiple statements; or, on some databases, use built-in functions to read files or execute OS commands. Every place user input is concatenated into SQL is a potential injection point (WHERE, ORDER BY, table/column names, etc.).',
      },
      {
        heading: 'Other Injection Types: Command, LDAP, and Template',
        content:
          'The same pattern applies to other interpreters. Command injection: the app builds an OS command string that includes user input (e.g. ping " + userInput). An attacker can break out of the intended argument and run arbitrary commands (e.g. ; cat /etc/passwd). LDAP injection: user input is concatenated into an LDAP search filter; special characters can change the filter logic and expose or modify directory data. Template injection (e.g. in Jinja2, Freemarker): user input is passed into a template engine; if the engine evaluates expressions, the attacker can execute code on the server. In every case, the fix is to never treat user input as code—use parameterized APIs, allowlisted values, or safe escaping that the interpreter treats as data only.',
      },
      {
        heading: 'Unencrypted Database Traffic and Impact',
        content:
          'When the application server connects to the database over an unencrypted channel (plain TCP, no TLS), every query and result travels over the network in cleartext. An attacker with network access (same segment, MITM, or compromised router) can capture this traffic with Wireshark or similar. They see the exact SQL (including injected payloads) and the full result sets—passwords, PII, or other sensitive data. So even if the injection is "blind" from the web app (no direct output), the network capture may reveal everything. Encrypting the database connection (TLS between app and DB, or DB-native encryption like PostgreSQL\'s sslmode) protects confidentiality in transit: the eavesdropper sees only ciphertext. Encryption does not fix the injection vulnerability—the app still must use parameterized queries—but it reduces the impact of a network-level attacker and is part of defense in depth. In your lab, you can demonstrate this by capturing traffic with and without TLS to the DB.',
      },
      {
        heading: 'Defenses: Parameterized Queries and Input Validation',
        content:
          'Parameterized queries (prepared statements) are the primary defense. The application sends the query structure and the user input separately. Example: "SELECT * FROM users WHERE id = ?" with parameter 1 or \'1\' OR \'1\'=\'1. The database driver binds the parameter as a single value; the string \'1\' OR \'1\'=\'1 is never parsed as SQL. So injection is impossible at that bound parameter. Use parameterized queries for every user-supplied value (numbers, strings, dates). Input validation (allowlists, length limits, type checks) is a second layer: reject input that cannot be valid (e.g. letters when only digits are expected), and sanitize or reject known dangerous patterns. Never rely on validation alone to prevent injection—always use parameterized queries or safe APIs. Principle: never concatenate user input into commands or queries; use least privilege for the DB user. Next: XSS and CSRF, which abuse browser and session trust rather than backend interpreters.',
      },
      {
        heading: 'Key Takeaway for Lesson 13',
        content:
          'Injection occurs when untrusted input is interpreted as code by a database, shell, LDAP, or template engine. SQL injection is caused by concatenating input into query strings; parameterized queries prevent it by sending input as data. Unencrypted DB traffic allows network eavesdroppers to see queries and results, worsening impact; encrypt DB connections and fix injection. Defend with parameterized queries first, then input validation. Next: XSS and CSRF.',
      },
    ],
    'c-fab2-4': [
      {
        heading: 'Module 4: OWASP — XSS & CSRF: Comprehensive Theory',
        content:
          'Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) are two of the most common web vulnerabilities. Both abuse trust: XSS abuses the trust a user\'s browser has in the content delivered by a site (so the browser runs attacker script in the site\'s origin); CSRF abuses the trust the server has in requests that arrive with the user\'s cookies (so the server executes actions the user did not intend). TLS protects data in transit but does not stop XSS or CSRF—these must be fixed in application logic and with correct use of cookies and headers. This lesson explains in detail how XSS and CSRF work, the different XSS variants (reflected, stored, DOM-based), and the defenses: output encoding, Content-Security-Policy (CSP), CSRF tokens, and cookie attributes (Secure, HttpOnly, SameSite).',
      },
      {
        heading: 'Cross-Site Scripting (XSS): Concept and Impact',
        content:
          'XSS occurs when the application includes untrusted data in a web page in a way that the browser interprets it as executable code (HTML or JavaScript). The script runs in the context of the vulnerable site—so it can read the same-origin data: cookies, localStorage, session tokens, and the DOM. An attacker can steal session cookies and hijack the user\'s account, keylog credentials, deface the page, or perform actions as the user (e.g. post content, change settings). The "cross-site" name refers to the fact that the malicious script is often delivered from or controlled by an attacker\'s site or payload, but it executes as if it came from the vulnerable domain. XSS is a client-side vulnerability: the server sends a response that contains the injected content; the damage happens in the user\'s browser.',
      },
      {
        heading: 'Reflected, Stored, and DOM-Based XSS',
        content:
          'Reflected XSS: the payload is supplied in the request (e.g. a query parameter or form field) and is echoed back in the response without being stored. Example: search?q=<script>alert(1)</script> returns a page that includes that string in the HTML; if not encoded, the browser runs the script. The payload is not persisted; the victim must be tricked into clicking a crafted link. Stored XSS: the payload is saved (e.g. in a database) and later included in a page viewed by other users (e.g. a comment, profile field, or message). One injection can affect many users. DOM-based XSS: the payload is processed entirely in the client; a JavaScript snippet reads from the URL (e.g. document.location) and writes it into the DOM (e.g. innerHTML). The server never sees or echoes the payload; the vulnerability is in the client-side code. Defenses: output encoding (escape HTML/JS so the payload is displayed as text, not executed) and Content-Security-Policy to restrict where script can load from and forbid inline script where possible.',
      },
      {
        heading: 'Cross-Site Request Forgery (CSRF): Concept and Impact',
        content:
          'CSRF exploits the fact that browsers automatically send cookies (including session cookies) with every request to the site that set them. If a user is logged in to bank.com and visits attacker.com, a page on attacker.com can contain a form or image that submits to bank.com (e.g. <form action="https://bank.com/transfer" method="POST">...). When the form is submitted (or the image is loaded), the browser sends the user\'s bank.com cookies, so the server treats the request as legitimate. The user did not intend to transfer money—they just loaded a malicious page. CSRF is a "one-click" or "drive-by" attack for state-changing operations (transfer, change email, delete account). GET requests that change state are especially dangerous (a single <img src="https://bank.com/delete?id=123"> can trigger the action). Defenses: CSRF tokens (a secret value in the form or header that the server validates; the attacker cannot know the token) and SameSite cookie attribute (restricts when cookies are sent on cross-site requests).',
      },
      {
        heading: 'Defenses in Detail: Encoding, CSP, Tokens, and Cookie Flags',
        content:
          'Output encoding: when you insert user-controlled or untrusted data into HTML, JavaScript, or URL context, encode it so it is treated as data. In HTML context, replace <, >, ", \', & with entities (e.g. &lt; &gt;). In JavaScript context, escape quotes and backslashes and avoid inserting into eval or innerHTML. Use a well-tested library (e.g. OWASP Java Encoder) and encode for the exact context. Content-Security-Policy (CSP): a response header that tells the browser which sources are allowed for script, style, images, etc. Strict CSP (e.g. script-src \'self\' or nonces) can prevent execution of injected script even if encoding fails. CSRF token: server generates a random token per session (or per form), stores it server-side, and includes it in forms (hidden field) or in a custom header. On submit, server checks that the token matches; attacker cannot forge it without knowing the token. Cookie flags: Secure (send only over HTTPS), HttpOnly (not accessible via JavaScript—reduces XSS cookie theft), SameSite=Strict or Lax (limits CSRF by not sending cookies on cross-site requests or only on safe top-level navigations).',
      },
      {
        heading: 'TLS and Application Security',
        content:
          'HTTPS ensures confidentiality and integrity of traffic between browser and server. It does not prevent XSS (the malicious script is delivered as part of the site\'s own response or via stored content) or CSRF (the forged request is sent over HTTPS with the user\'s valid cookies). You must implement secure coding: output encoding, CSP, CSRF tokens, and cookie attributes. Next: misconfigurations, including weak TLS ciphers and protocol versions on the server.',
      },
      {
        heading: 'Key Takeaway for Lesson 14',
        content:
          'XSS is injection of script into pages; reflected (in request/response), stored (persisted), or DOM-based (client-side). Defend with output encoding and CSP. CSRF tricks the browser into sending unintended state-changing requests using the user\'s cookies; defend with CSRF tokens and SameSite. Protect cookies with Secure, HttpOnly, and SameSite. TLS protects transport, not application logic. Next: misconfigurations and weak TLS.',
      },
    ],
    'c-fab2-5': [
      {
        heading: 'Module 4: Misconfigurations — Comprehensive Theory (Focus on TLS)',
        content:
          'Misconfigurations are a leading cause of real-world breaches: default credentials, open debug or management interfaces, permissive CORS, directory listing, or weak cryptography. This lesson focuses on TLS/SSL misconfigurations. When a server supports outdated protocols (SSLv3, TLS 1.0, TLS 1.1) or weak cipher suites (RC4, export-grade, NULL, or CBC with predictable IVs), an attacker may be able to force a protocol or cipher downgrade, or exploit known attacks (e.g. BEAST, POODLE, CRIME) to break confidentiality or integrity. You will learn why TLS configuration matters for MITM and confidentiality, how to find weak ciphers and protocols with Nmap and other tools, and how to fix and verify server configuration.',
      },
      {
        heading: 'Why TLS Configuration Matters for Security',
        content:
          'TLS provides confidentiality (encryption) and integrity (tamper detection) for data in transit. The strength of that protection depends on the protocol version and the cipher suite agreed in the handshake. SSLv3 is obsolete and has critical flaws (e.g. POODLE). TLS 1.0 and 1.1 use older cipher constructions (e.g. CBC without modern mitigations) and have been deprecated by standards bodies. TLS 1.2 and 1.3 support strong algorithms: AEAD ciphers (e.g. AES-GCM, ChaCha20-Poly1305) that provide both encryption and authentication. If a server still allows SSLv3 or TLS 1.0, or weak ciphers (RC4, export, NULL, or CBC with vulnerable IV handling), a man-in-the-middle can sometimes force the client and server to negotiate a weak combination and then attack it. Best practice: disable SSLv3 and TLS 1.0/1.1; enable only TLS 1.2 and 1.3; and restrict cipher suites to strong, modern options (e.g. AES-GCM, ChaCha20).',
      },
      {
        heading: 'Finding Weak Ciphers and Protocols: Nmap and Other Tools',
        content:
          'Nmap\'s NSE script ssl-enum-ciphers connects to the target port (e.g. 443) and negotiates TLS with different client options to enumerate which protocol versions and cipher suites the server supports. Command: nmap --script ssl-enum-ciphers -p 443 <host>. The output lists TLS 1.0, 1.1, 1.2, 1.3 and each cipher (e.g. TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256). Ciphers are often labeled with strength (strong, weak, or key length). Look for: SSLv3, TLS 1.0/1.1, RC4, export ciphers, NULL ciphers, or any cipher marked weak. Other tools: testssl.sh (detailed checks and grades), SSL Labs (web interface). Document every weak or deprecated item in your report with the exact cipher or protocol name and recommend removal.',
      },
      {
        heading: 'Fixing Server Configuration and Verifying',
        content:
          'On Apache: use SSLCipherSuite and SSLProtocol (e.g. SSLProtocol all -SSLv3 -TLSv1 -TLSv1.1; SSLCipherSuite with a modern list). On Nginx: ssl_protocols TLSv1.2 TLSv1.3; ssl_ciphers with a strong list; ssl_prefer_server_ciphers on. Restart the service and re-run ssl-enum-ciphers or testssl.sh to confirm weak options are gone. Relate to MITM: weak TLS allows an on-path attacker to potentially decrypt or tamper with traffic; hardening ensures that even if someone is in the middle, they cannot read or modify application data. This is defense in depth alongside application-level security.',
      },
      {
        heading: 'Broader Misconfiguration Mindset',
        content:
          'Beyond TLS, misconfigurations include: default or guessable credentials, unnecessary services or ports open, verbose error messages leaking stack traces or paths, permissive CORS or missing security headers, and debug or admin interfaces exposed to the internet. Always include a "misconfiguration" lens in recon and reporting. Next: buffer overflows as a classic low-level vulnerability that can lead to code execution.',
      },
      {
        heading: 'Key Takeaway for Lesson 15',
        content:
          'Weak TLS (old protocols, weak ciphers) is a common and high-impact misconfiguration. Use Nmap ssl-enum-ciphers and tools like testssl.sh to find and document weak crypto; harden by disabling SSLv3 and TLS 1.0/1.1 and restricting to strong ciphers (e.g. AES-GCM). Verify after changes. Next: buffer overflows.',
      },
    ],
    'c-fab2-6': [
      {
        heading: 'Module 4: Buffer Overflows — Comprehensive Theory Guide',
        content:
          'A buffer overflow occurs when a program writes more data into a buffer (a contiguous block of memory, e.g. a fixed-size array or a stack-allocated region) than the buffer was designed to hold. The extra bytes overwrite adjacent memory. Depending on layout, that adjacent memory may hold other local variables, saved frame pointers, or the return address—the address to which the function will jump when it returns. If an attacker can control the overflow (e.g. via input that is copied into the buffer without length checks), they can overwrite the return address with a pointer to their own code (shellcode) or to existing code (e.g. ROP gadgets). When the function returns, the CPU transfers control to the attacker\'s chosen location, leading to code execution. This lesson explains the mechanics in detail and how modern defenses (ASLR, DEP, safe APIs) mitigate the risk. A harmless stack-smash demo (e.g. a simple C program that overflows and crashes) illustrates the concept without full exploitation.',
      },
      {
        heading: 'Stack Layout and the Return Address',
        content:
          'When a function is called, the compiler typically allocates space on the stack for local variables and saves the return address (where to jump when the function exits). In a simple layout, a buffer might sit just below the saved return address. If the code copies user input into the buffer using an unsafe function (e.g. strcpy, gets, sprintf without length limits), and the input is longer than the buffer, the extra bytes overwrite the return address. When the function executes its return instruction, it pops that overwritten value into the instruction pointer—so execution jumps to whatever address the attacker placed there. If that address points to attacker-supplied shellcode (injected in the same buffer or elsewhere), the attacker\'s code runs with the process\'s privileges. Crashes (segmentation fault, access violation) often occur when the overwritten address is invalid or when the overwrite corrupts other critical data; they are a sign of memory corruption.',
      },
      {
        heading: 'Why Buffer Overflows Lead to Code Execution',
        content:
          'The attacker\'s goal is to control the instruction pointer. By overflowing the buffer, they control the contents of the return address slot. They can point it to: (1) shellcode they placed in the buffer (if they know or guess where the buffer is in memory); (2) shellcode in an environment variable or other writable region; or (3) existing code in the process or libraries (Return-Oriented Programming, ROP). Defenses make each of these harder: DEP/NX prevents executing data regions (so shellcode in the buffer or heap does not run); ASLR randomizes addresses so the attacker cannot reliably know where to jump. Even with these, information leaks or partial overwrites can sometimes be chained into full exploitation—so preventing the overflow in the first place is essential.',
      },
      {
        heading: 'Defenses: ASLR, DEP/NX, and Safe Coding',
        content:
          'ASLR (Address Space Layout Randomization): the OS loads the executable and libraries at random addresses at runtime. The attacker cannot assume the address of their shellcode or of useful gadgets; they would need an information leak to defeat ASLR. DEP (Data Execution Prevention), also called NX (No-eXecute) or W^X (write XOR execute): memory pages are marked either writable or executable, not both. The stack and heap are typically writable but not executable, so code placed there cannot be run. The CPU will fault if the instruction pointer jumps to a non-executable page. Safe functions and languages: use bounds-checked APIs (strncpy with correct length, strlcpy, or C++ std::string) and avoid gets, sprintf without length, or unchecked array indexing. Modern safe languages (Rust, managed runtimes) enforce memory safety and prevent buffer overflows at the language level. Use these in development and keep ASLR and DEP enabled in production.',
      },
      {
        heading: 'Key Takeaway for Lesson 16',
        content:
          'Buffer overflows are memory corruption bugs: writing past a buffer overwrites adjacent memory, including the return address, and can lead to code execution. Defenses: ASLR (random addresses), DEP/NX (no execution from data), and safe coding (bounds checking, safe languages). Understanding them motivates secure development and runtime hardening. Next: firewalls and UFW/iptables.',
      },
    ],
    'c-fab2-7': [
      { heading: 'Module 5: Firewalls & UFW/iptables', content: 'Firewalls filter traffic by rules. UFW (Linux): ufw allow 22/tcp, ufw allow 443/tcp, ufw enable. iptables basics: chains, allow/deny by port and IP. Rules for secure ports: allow only necessary services (e.g. SSH, HTTPS); block or restrict others. Windows Firewall: inbound/outbound rules. Configure on your lab to enforce least-open ports.' },
      { heading: 'Key Takeaway', content: 'Defense in depth: firewalls limit what can be reached. Default-deny and explicit allow lists for secure ports are best practice.' },
    ],
    'c-fab2-8': [
      {
        heading: 'Module 5: Antivirus & EDR Basics — Comprehensive Theory Guide',
        content:
          'Antivirus (AV) and Endpoint Detection and Response (EDR) are core layers of endpoint security. They run on workstations and servers to detect and block malicious software and to respond to suspicious behavior. Traditional AV is largely signature-based: it compares files and sometimes memory to a database of known malware (file hashes, byte patterns, or behavioral signatures). EDR extends this with continuous monitoring of process, file, network, and registry activity; it records and analyzes behavior so that novel or polymorphic malware—and encrypted or fileless payloads—can be detected even when no signature exists. This lesson explains the difference in detail, why behavioral detection matters for modern threats, and how to verify that AV is active using the EICAR test file. Do not use real malware outside an isolated, authorized lab.',
      },
      {
        heading: 'Signature-Based Detection: Strengths and Limits',
        content:
          'Signature-based AV scans files (on access, on demand, or on schedule) and compares them to a database of known-bad patterns: file hashes (MD5, SHA-256), byte sequences, or more complex patterns (e.g. YARA rules). When a match is found, the file is quarantined, deleted, or blocked. This is very effective against known malware and widespread families. Limitations: new malware (zero-day or new variant) has no signature until the vendor adds one; polymorphic or packed malware changes its binary form so that a single hash or pattern does not match every variant; and encrypted payloads (e.g. downloaded over HTTPS and decrypted in memory) may never exist as a static file to be hashed. So signatures alone are insufficient for advanced or targeted attacks.',
      },
      {
        heading: 'Behavioral Detection and EDR',
        content:
          'Behavioral detection focuses on what programs do, not just what they look like. Examples: a process injecting code into another process; a script or executable writing to sensitive registry keys (e.g. persistence); mass file encryption (ransomware); or a host making unexpected network connections (C2, lateral movement). EDR agents collect telemetry (process creation, file writes, network flows, etc.) and send it to a central platform where analysts or automated rules look for suspicious sequences. Alerts can trigger response actions: isolate the host, kill a process, or quarantine a file. Because behavior is observed at runtime, encryption of the payload (e.g. TLS-delivered malware) does not prevent detection—the decrypted behavior is what is monitored. Novel malware that has never been seen before can still be caught if its behavior matches known-bad patterns (e.g. "powershell with encoded command and network callback").',
      },
      {
        heading: 'EICAR Test File and Verification',
        content:
          'The EICAR test file is a standard string (you can create a text file with the exact EICAR content) that antivirus products are configured to detect as if it were malware. It is harmless—it does not execute or spread. Purpose: verify that AV is installed, running, and scanning. Create or download the file in a safe location (e.g. Desktop or a test folder); your AV should almost immediately quarantine it or show an alert. If nothing happens, AV may be disabled, excluded, or not updated. Never use real malware to "test" AV outside an isolated lab with proper authorization; EICAR is the safe way to confirm detection is working.',
      },
      {
        heading: 'Key Takeaway for Lesson 18',
        content:
          'AV uses signatures to detect known malware; EDR adds behavioral monitoring and response. Behavioral detection is essential for encrypted, polymorphic, or novel threats. Use the EICAR test file to verify AV is active; only test real malware in an authorized, isolated lab. Next: encryption essentials (AES, RSA, hashing, VeraCrypt).',
      },
    ],
    'c-fab2-9': [
      {
        heading: 'Module 5: Encryption Essentials — Comprehensive Theory Guide',
        content:
          'Encryption is the backbone of confidentiality: it transforms readable data (plaintext) into ciphertext that only someone with the correct key can reverse. This lesson covers the three pillars of applied cryptography: symmetric encryption (one key for encrypt and decrypt, e.g. AES), asymmetric encryption (public/private key pairs, e.g. RSA), and cryptographic hashing (one-way fingerprinting, e.g. SHA-256). You will see how these appear in real systems—HTTPS/TLS, PGP, password storage—and practice with OpenSSL (file encryption, key generation) and VeraCrypt (encrypted volumes) in your lab. Strong keys and correct use of algorithms are essential; weak keys or outdated algorithms can be broken and undermine security.',
      },
      {
        heading: 'Symmetric Encryption: One Key, Encrypt and Decrypt',
        content:
          'Symmetric encryption uses a single shared secret key for both encryption and decryption. The same key must be known to both sender and receiver and must be kept secret. AES (Advanced Encryption Standard) is the standard block cipher: 128-bit blocks, key sizes 128, 192, or 256 bits. AES-256 is widely used for high security. The cipher mode defines how blocks are processed and whether integrity is also provided. CBC (Cipher Block Chaining) encrypts blocks in sequence, each depending on the previous; it requires an IV (initialization vector) that must be unique and preferably random for each encryption. GCM (Galois/Counter Mode) is an AEAD mode: it provides both encryption and authentication (so the recipient can detect tampering). Prefer GCM when available. With OpenSSL: openssl enc -aes-256-cbc -in secret.txt -out secret.enc (and -d to decrypt). The key is derived from the passphrase you enter; use a strong passphrase and protect the encrypted file and key material.',
      },
      {
        heading: 'Asymmetric Encryption: Public and Private Keys',
        content:
          'Asymmetric encryption uses a key pair: a public key (can be shared) and a private key (kept secret). Data encrypted with the public key can only be decrypted with the private key; this enables confidentiality without a shared secret (anyone can encrypt to you using your public key). RSA is the common algorithm; key sizes are typically 2048 or 4096 bits. Use openssl genrsa to generate a key pair; you can encrypt a short message with the public key and decrypt with the private key. Asymmetric crypto is relatively slow, so it is used for key exchange (e.g. in TLS: agree a symmetric session key using RSA or ECDHE) and for digital signatures (sign with private key, verify with public key). TLS uses asymmetric crypto to establish and authenticate the session, then symmetric encryption for the bulk application data.',
      },
      {
        heading: 'Hashing: One-Way Fingerprints and Password Storage',
        content:
          'A cryptographic hash function (e.g. SHA-256) takes arbitrary input and produces a fixed-size output (e.g. 256 bits). It is one-way: given the hash, you cannot feasibly recover the input; and it is collision-resistant: you cannot feasibly find two inputs with the same hash. Uses: integrity (hash of a file or message), and password storage. For passwords: never store plaintext. Store only a hash of the password. To resist rainbow tables (precomputed hashes for common passwords), use a salt: a random value unique per password, stored with the hash, and combined with the password before hashing. To resist brute force, use a slow function: bcrypt, scrypt, or Argon2 are designed to be computationally expensive. SHA-256 alone is fast—attackers can try billions of guesses per second; use a proper password hashing scheme. In a lab you can test weak keys or short hashes to see how quickly they fall, reinforcing why key strength and salting matter.',
      },
      {
        heading: 'Real-World Use: TLS, PGP, and VeraCrypt',
        content:
          'TLS (HTTPS): the client and server use asymmetric crypto (e.g. ECDHE) to agree a symmetric session key; then all application data is encrypted with that key (e.g. AES-GCM). PGP/GPG: asymmetric keys for email or file encryption and signing. VeraCrypt: creates encrypted volumes (file container or partition); you use a passphrase (and optionally a keyfile) to derive the volume key; without it, the data is unreadable. Practice with OpenSSL for symmetric and asymmetric operations and with VeraCrypt for disk encryption in your lab. Next: advanced crypto—full-disk encryption (LUKS, BitLocker), PKI, and HTTPS on Apache.',
      },
      {
        heading: 'Key Takeaway for Lesson 19',
        content:
          'Symmetric encryption (AES) uses one key for encrypt/decrypt; asymmetric (RSA) uses key pairs for confidentiality and signatures. Hashing (SHA-256) is one-way; for passwords use salt and slow functions (bcrypt, Argon2). Use strong keys and modern algorithms; practice with OpenSSL and VeraCrypt. Next: disk encryption and PKI (LUKS, BitLocker, HTTPS on Apache).',
      },
    ],
    'c-fab2-10': [
      {
        heading: 'Module 5: Advanced Crypto & Disk Encryption — Comprehensive Theory',
        content:
          'This lesson extends encryption from single-file and transport (TLS) to full-disk encryption (data at rest) and to server identity (PKI and HTTPS). You will learn how LUKS works on Linux and BitLocker on Windows, how Public Key Infrastructure (PKI) and certificates bind identities to public keys, and how to generate and use self-signed certificates with OpenSSL for testing. You will also see why weak keys, predictable IVs, and vulnerable padding (e.g. padding oracle attacks) can break security. The lab includes configuring HTTPS on a local Apache server with a self-signed certificate and verifying the connection in the browser.',
      },
      {
        heading: 'Full-Disk Encryption: LUKS and BitLocker in Detail',
        content:
          'Full-disk encryption (FDE) encrypts an entire disk or partition so that if the device is lost or stolen, the data cannot be read without the key or passphrase. LUKS (Linux Unified Key Setup) is the standard on Linux: it defines a header on the volume that stores encrypted key material; you unlock the volume with a passphrase or key file, which decrypts the volume key. LUKS supports multiple key slots (e.g. passphrase + recovery key) and secure erasure (overwrite key slots). BitLocker is the Windows equivalent: it can use a TPM (Trusted Platform Module) to bind the key to the hardware, or a PIN/password, or a recovery key. Both rely on strong passphrases and safe key management—if the key is lost, the data is unrecoverable. FDE does not protect against malware or an attacker with the key (e.g. after login); it protects against physical theft or unauthorized access to the raw disk.',
      },
      {
        heading: 'PKI: Certificates, CAs, and Trust',
        content:
          'Public Key Infrastructure (PKI) binds public keys to identities (e.g. a hostname or organization) using certificates. A certificate contains the public key, the identity, validity dates, and a signature from a Certificate Authority (CA). Browsers and OSs ship with a list of trusted root CAs; they verify that a server\'s certificate is signed by a trusted CA (or a chain to a trusted root) and that the identity matches (e.g. hostname). For testing or internal use, you can create a self-signed certificate: you act as your own CA. OpenSSL: openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365. The browser will warn because the cert is not from a trusted CA; you can add an exception to test HTTPS. In production, use certificates from a public CA (Let\'s Encrypt, DigiCert, etc.) or an enterprise internal CA.',
      },
      {
        heading: 'Common Crypto Failures: Weak Keys, IVs, and Padding',
        content:
          'Weak or reused keys: if the key is guessable or reused across contexts, confidentiality can be broken. Use cryptographically random key material and key derivation (e.g. PBKDF2, Argon2 for passphrases). Predictable or reused IVs: in CBC mode, the IV must be unique and unpredictable per encryption; reuse or predictable IVs can leak information. Padding oracle: in CBC decryption, if the server reveals whether padding is valid (e.g. different error message), an attacker can decrypt ciphertext block by block. Defenses: use AEAD (e.g. GCM), which does not use padding, or ensure the server does not leak padding validity. Key management: secure generation, storage, rotation, and destruction are part of a full crypto strategy.',
      },
      {
        heading: 'Apache HTTPS Lab and Verification',
        content:
          'Configure Apache to listen on 443 and use your self-signed cert (SSLCertificateFile, SSLCertificateKeyFile). Restart Apache and open https://localhost in the browser. You will see a certificate warning (untrusted CA or hostname mismatch); accept the exception for lab use only. Verify in the browser that the connection is HTTPS (lock icon, certificate details). This demonstrates how TLS is configured at the server and how client trust works. Next: pentesting methodology and where cipher enumeration fits in recon.',
      },
      {
        heading: 'Key Takeaway for Lesson 20',
        content:
          'FDE (LUKS, BitLocker) protects data at rest; PKI and certificates establish server identity for HTTPS. Use self-signed certs only for testing; avoid weak keys, predictable IVs, and padding oracles. Practice HTTPS on Apache and verify in the browser. Next: pentesting methodology and cipher enumeration in recon.',
      },
    ],
    'c-fab2-11': [
      {
        heading: 'Module 6: Pentesting Methodology — Comprehensive Theory Guide',
        content:
          'A penetration test must follow a clear methodology so that testing is repeatable, scoped, and legally and contractually authorized. Ad hoc probing without structure leads to missed findings, scope creep, or legal risk. Common phases are: Reconnaissance, Scanning, Gaining Access, Maintaining Access (and Pivoting if in scope), Post-Exploitation, and Reporting. This lesson explains each phase in detail and emphasizes where cryptography assessment fits: during reconnaissance and scanning, you enumerate TLS versions and cipher suites (e.g. nmap --script ssl-enum-ciphers, testssl.sh) to find weak crypto before diving into application or exploit work. Only test targets for which you have explicit written authorization.',
      },
      {
        heading: 'Reconnaissance: Information Gathering',
        content:
          'Reconnaissance is the phase where you gather information about the target without yet attacking it. Sources: public DNS (subdomains, DNS records), search engines, job postings (technologies in use), social media, and public documents (SSL certs, headers). Goal: build a picture of the organization\'s internet-facing and technology footprint. This informs what you will scan and test. Passive recon (no direct traffic to the target) is low risk; active recon (e.g. port scans) must be within scope and authorization. Document everything for the report and for later phases.',
      },
      {
        heading: 'Scanning: Ports, Services, and Vulnerabilities',
        content:
          'Scanning turns the target list into a map of open ports, services, and versions. Use Nmap for port discovery (SYN or connect scan) and version detection (-sV). Run vulnerability scanners (e.g. Nessus, OpenVAS) if in scope. For web applications, use Nikto, Dirb, and manual mapping in Burp. Crypto assessment belongs here: for every HTTPS or TLS-wrapped service (443, 8443, 636, etc.), run ssl-enum-ciphers (Nmap) or testssl.sh to list supported TLS versions and cipher suites. Flag SSLv3, TLS 1.0/1.1, and weak ciphers (RC4, export, NULL). Document open ports, versions, and weak crypto; this drives prioritization for the next phase.',
      },
      {
        heading: 'Gaining Access, Maintaining Access, and Post-Exploitation',
        content:
          'Gaining Access: exploit the vulnerabilities identified in scanning (e.g. known CVE for a service version, SQLi, weak TLS downgrade, misconfiguration). Use Metasploit, custom exploits, or manual techniques—always within scope. Maintaining Access: if the scope includes persistence or pivoting, establish that (e.g. encrypted C2, SSH tunnel, additional access). Post-Exploitation: document what was accessed, what data or systems were at risk, and collect evidence (screenshots, hashes, configs) for the report. Clean up: remove shells, backdoors, and test accounts unless the client explicitly asks to retain them. Every action must be documented and within the agreed scope.',
      },
      {
        heading: 'Reporting and the Role of Crypto Findings',
        content:
          'The report should include: executive summary, scope, methodology, findings (with severity, evidence, and remediation), and appendices (e.g. raw scan output). Crypto findings (weak TLS, deprecated ciphers) are often high or medium severity: they enable MITM or downgrade and should be fixed by disabling weak protocols and ciphers. Include the exact cipher names and Nmap/testssl output so the client can remediate. A clear methodology and thorough reporting make the test defensible and valuable. Next: exploitation with Metasploit, including SSL-related modules.',
      },
      {
        heading: 'Key Takeaway for Lesson 21',
        content:
          'Follow a methodology: recon → scanning (including cipher/TLS enum) → gain access → maintain access (if in scope) → post-exploit → report. Include crypto assessment in recon and document weak TLS in the report. Only test authorized targets. Next: Metasploit and SSL-related exploitation.',
      },
    ],
    'c-fab2-12': [
      {
        heading: 'Module 6: Exploitation with Metasploit — Comprehensive Theory Guide',
        content:
          'The Metasploit Framework is a platform for developing, organizing, and running exploits against known vulnerabilities. It includes thousands of modules: exploits (code that takes advantage of a specific vuln), payloads (what runs after a successful exploit, e.g. a reverse shell), auxiliary modules (scanners, fuzzers), and post-exploitation modules. Many modules target SSL/TLS-related issues—e.g. Heartbleed (CVE-2014-0160), which leaks server memory over the TLS heartbeat extension, or exploits that abuse weak cipher or protocol handling where applicable. This lesson explains how to select a target service in your lab (e.g. Metasploitable), find a matching exploit, set options (RHOSTS, RPORT, payload), and run the module. You will also understand payloads (reverse vs bind shell, Meterpreter) and post-exploitation basics. Use Metasploit only in a lab you own or have explicit permission to test.',
      },
      {
        heading: 'Exploit Modules: Matching Target to Vulnerability',
        content:
          'Each exploit module targets a specific vulnerability in a specific product and version (e.g. Apache Struts CVE-2017-5638, or OpenSSL Heartbleed). You must match the target: use Nmap version detection (-sV) to identify the service and version, then search Metasploit (search cve:2014-0160 or search heartbleed) for a matching module. Set required options: usually RHOSTS (target IP), RPORT (target port), and sometimes LHOST/LPORT for callbacks. Not every CVE has a Metasploit module; and modules may need tuning (e.g. target-specific offsets). Always run in an isolated lab so you understand the attack and can recommend patching or mitigation.',
      },
      {
        heading: 'Payloads: Reverse Shell, Bind Shell, and Meterpreter',
        content:
          'After the exploit gains execution, the payload runs on the target. A reverse shell payload connects back to your machine (you listen with a handler, e.g. multi/handler; the payload connects to LHOST:LPORT). A bind shell payload opens a port on the target and waits for you to connect. Meterpreter is an advanced payload: it provides a rich shell with file upload/download, keylogging, persistence, and network pivoting, and it communicates over an encrypted channel. You choose the payload when configuring the exploit (set payload linux/x64/meterpreter/reverse_tcp, etc.). Encoded payloads can help evade simple signature-based detection; Metasploit can encode automatically. In the lab, use reverse TCP or Meterpreter and observe the callback in the handler.',
      },
      {
        heading: 'SSL/TLS-Related Exploits in Metasploit',
        content:
          'Metasploit includes modules for SSL/TLS-related vulnerabilities. Heartbleed (auxiliary/scanner/ssl/openssl_heartbleed) sends malformed heartbeat requests to leak server memory—no authentication needed, and the leaked data may contain session keys or credentials. Other modules may target weak cipher negotiation or protocol downgrade. Using these in a lab demonstrates why patching and TLS hardening (disable weak ciphers, update OpenSSL) are critical. Document the steps and impact for your report; recommend remediation (patch, disable affected features, restrict TLS config).',
      },
      {
        heading: 'Post-Exploitation and Cleanup',
        content:
          'After a successful exploit, you may run post-exploitation modules: gather credentials, enumerate the system, or pivot. In a real engagement, scope defines what is allowed. In a lab, practice gathering evidence (hostname, users, network config) and then clean up: close the session, remove any dropped files or persistence you added. Metasploit is a learning and testing tool—use it to understand how attacks work and how to fix or mitigate them. Next: maintaining access and pivoting, including encrypted C2 and SSH tunneling.',
      },
      {
        heading: 'Key Takeaway for Lesson 22',
        content:
          'Metasploit provides exploit, payload, and post-exploitation modules for known vulnerabilities, including SSL/TLS-related issues. Match the target (version from Nmap) to the right module; set RHOSTS, payload, and callback options; run only in your lab. Understand reverse/bind shells and Meterpreter. Use findings to recommend patching and hardening. Next: maintaining access and pivoting.',
      },
    ],
    'c-fab2-13': [
      {
        heading: 'Module 6: Maintaining Access & Pivoting — Comprehensive Theory Guide',
        content:
          'After gaining initial access to a host, attackers (and authorized penetration testers) often need to maintain that access and move laterally to other systems. This lesson covers the concepts in detail: command-and-control (C2) channels—especially encrypted C2 over HTTPS or SSH tunnels—and pivoting, using one compromised host as a relay to reach other hosts that are not directly accessible from the internet. You will understand why encryption in C2 makes traffic difficult for defenders to inspect (they see encrypted flows, not plaintext commands) and how defenders rely on behavioral and flow analysis, network segmentation, and assume-breach thinking. Always clean up and document for reporting; only perform these activities in an authorized lab or engagement.',
      },
      {
        heading: 'Command-and-Control (C2) and Why It Is Encrypted',
        content:
          'C2 is the channel between the compromised host (the implant or agent) and the operator (attacker or pentester). The operator sends commands; the implant sends back output, files, or beaconing traffic. If C2 is carried over HTTPS or another encrypted protocol, network defenders cannot decrypt the content with passive monitoring—they see only that the host is making TLS connections to certain IPs or domains. Real malware and advanced pentesters often use TLS-wrapped C2 (e.g. HTTPS callbacks, DNS over HTTPS) or tunnel traffic through SSH. SSH dynamic port forwarding (-D) creates a SOCKS proxy: you configure your tools to use the proxy, and all that traffic is sent over the SSH connection to the compromised host, which then originates the requests. Local forwarding (-L) and remote forwarding (-R) tunnel specific ports. From the network perspective, only SSH (or HTTPS) traffic is visible; the actual C2 or pivoted traffic is inside the encrypted tunnel.',
      },
      {
        heading: 'Pivoting: Using a Compromised Host as a Stepping Stone',
        content:
          'Pivoting means using a host you have compromised as a relay to reach other hosts that are not directly routable from your machine (e.g. internal servers behind a firewall). From the compromised host you can run Nmap, exploit other internal services, or use it as a proxy (SSH -D or -L) so that your tools appear to come from that host. Traffic may be encrypted (e.g. SSH tunnel) or plain (e.g. internal RDP over the pivot). In a pentest, document every pivot: which host was used, what was accessed, and what the impact was. Pivoting demonstrates the risk of lateral movement and the need for network segmentation and monitoring.',
      },
      {
        heading: 'Defender Perspective: Behavioral and Flow Analysis',
        content:
          'Defenders cannot rely on decrypting C2 traffic (without lawful intercept or endpoint visibility). They use: flow data (who talked to whom, when, how much), behavioral analysis (unusual outbound connections, beaconing, data exfiltration volume), and endpoint detection (suspicious processes, injected code). Assume-breach: assume an attacker will get in and focus on limiting lateral movement (segmentation), detecting post-compromise activity, and responding. Encrypted C2 is the norm; defense is about visibility, segmentation, and response.',
      },
      {
        heading: 'Cleanup and Reporting',
        content:
          'In an authorized pentest, clean up when the engagement ends: remove shells, reverse connections, persistence mechanisms, and test accounts. Leave the environment as you found it (except for evidence you are authorized to retain for the report). Document every action related to maintaining access and pivoting so the report accurately reflects what was achieved and what the client should fix. Ethical practice requires staying in scope and not leaving backdoors. Next: incident response and forensics, including decrypting TLS in Wireshark when keys are available.',
      },
      {
        heading: 'Key Takeaway for Lesson 23',
        content:
          'Encrypted C2 (HTTPS, SSH tunnels) is common in real attacks and in pentests; defenders see encrypted flows and use behavioral and flow analysis. Pivoting uses a compromised host to reach other systems; document and clean up. Next: incident response and forensics (Wireshark TLS decryption).',
      },
    ],
    'c-fab2-14': [
      {
        heading: 'Module 7: Incident Response & Forensics — Comprehensive Theory Guide',
        content:
          'Incident response (IR) is the structured process of detecting, containing, eradicating, and recovering from security incidents, followed by lessons learned. Forensics is the collection and analysis of evidence—including network traffic. When evidence includes TLS-encrypted traffic (e.g. a PCAP from a breach or a lab capture), you can decrypt it in Wireshark if you have the session keys. Many clients (browsers, OpenSSL when built with the right option) can log the (Pre)-Master-Secret to a file; you load that log in Wireshark and the tool decrypts the TLS streams so you can inspect HTTP or other application data. This lesson explains the IR phases in detail and how to use SSLKEYLOGFILE and Wireshark for TLS decryption in lab forensics. Use decryption only when you have legal authority or ownership of the keys (e.g. your own lab capture).',
      },
      {
        heading: 'IR Phases: Detect, Contain, Eradicate, Recover, Lessons Learned',
        content:
          'Detect: identify that an incident has occurred—via alerts (IDS/IPS, EDR, SIEM), user reports, or proactive hunting. Triage and confirm; document the initial scope and timeline. Contain: limit the spread and damage—isolate affected hosts, block malicious IPs or domains, revoke compromised credentials, or take critical systems offline. Containment buys time for investigation and eradication. Eradicate: remove the threat—delete malware, close backdoors, patch vulnerabilities, and reset compromised accounts. Recover: restore systems and services safely—rebuild from known-good backups if needed, restore from clean images, and verify integrity before bringing systems back online. Lessons learned: post-incident review—what happened, what was missed, what to improve (detection, response playbooks, segmentation). Document every phase for legal, compliance, and improvement.',
      },
      {
        heading: 'Decrypting TLS in Wireshark: Why and When',
        content:
          'TLS encrypts application data; a raw PCAP of HTTPS traffic shows only handshakes and encrypted record layers. To analyze the actual HTTP requests, API calls, or other application data, you need to decrypt. Decryption is possible if you have the session keys (the symmetric keys used for the TLS session). In a lab or when you control the client, you can arrange for the client to write those keys to a file (Pre-Master-Secret or session key log). Wireshark can then use that log to decrypt the corresponding TLS streams. Use cases: debugging TLS in development, analyzing your own traffic in a lab, or forensics when you have lawful access to the keys (e.g. from the server or from a cooperating client). Do not decrypt traffic you are not authorized to access.',
      },
      {
        heading: 'Using SSLKEYLOGFILE and Wireshark',
        content:
          'Many TLS clients support logging the (Pre)-Master-Secret for debugging. Set the environment variable SSLKEYLOGFILE to a file path (e.g. export SSLKEYLOGFILE=/tmp/keys.log on Linux). When the browser or OpenSSL client performs a TLS handshake, it appends the session keys to that file. In Wireshark: Edit → Preferences → Protocols → TLS → (Pre)-Master-Secret log filename; set it to the same file. Load your PCAP (or start a capture); Wireshark will decrypt any TLS stream whose keys are in the log. You can then inspect HTTP, cookies, and other application data. Restrict the key log file to your lab and do not use it for traffic you are not authorized to decrypt.',
      },
      {
        heading: 'Key Takeaway for Lesson 24',
        content:
          'IR follows detect, contain, eradicate, recover, and lessons learned. Forensics can include decrypting TLS in Wireshark when session keys are available (SSLKEYLOGFILE). Use this in a lab to analyze encrypted traffic; only decrypt when you have authority over the keys. Next: career paths and next steps.',
      },
    ],
    'c-fab2-15': [
      {
        heading: 'Module 7: Career Paths & Next Steps — Comprehensive Theory Guide',
        content:
          'Cybersecurity offers many career paths, from highly specialized (cryptography, malware analysis) to broad (SOC analyst, penetration tester, incident responder). This lesson summarizes roles, certifications, and ways to keep learning so you can plan your next steps after completing C-FAB. Some roles are explicitly crypto-focused: cryptanalyst, cryptographic engineer, or security researcher working on TLS/PKI or protocol design. Others are broader but still benefit from the crypto and pentest foundations you have built: Blue Team (SOC, IR, forensics) and Red Team (penetration testing, exploit development). Certifications (e.g. CompTIA Security+, which covers crypto basics among other domains) and hands-on practice (bug bounties, HackTheBox, TryHackMe, CTFs) build credibility and skills. Always practice ethically and follow responsible disclosure.',
      },
      {
        heading: 'Crypto-Focused and Broader Security Roles',
        content:
          'Crypto-focused roles: Cryptanalyst—analyzing or breaking cryptographic systems; often in government or research. Cryptographic engineer—designing and implementing crypto in products (libraries, protocols, key management). Security researcher—finding flaws in TLS, PKI, or implementations; publishing or responsible disclosure. Broader paths: Blue Team—SOC analyst (monitoring, triage, response), incident responder (containment, eradication, recovery), digital forensics (evidence collection and analysis). Red Team—penetration tester (authorized attacks, reporting), exploit developer (research, tooling). Many jobs blend crypto with general security: hardening TLS and PKI, key management, secure development, or compliance (e.g. PCI-DSS, FIPS). The C-FAB material (networking, Wireshark, crypto, injection, exploitation, IR) is a foundation for all of these.',
      },
      {
        heading: 'Certifications: Entry and Advancement',
        content:
          'CompTIA Security+ is a common entry-level cert; it covers security fundamentals, including cryptography (symmetric/asymmetric, hashing, PKI, TLS concepts). It is often required or preferred for SOC and junior security roles. As you advance: CEH (ethical hacking), OSCP (offensive security, hands-on), CISSP (broad management-focused), or domain-specific certs (e.g. GIAC, SANS). Certifications signal knowledge and commitment; combine them with a portfolio (write-ups, lab reports, CTF participation) and ethical practice.',
      },
      {
        heading: 'Practice Platforms and Responsible Disclosure',
        content:
          'HackTheBox, TryHackMe, and similar platforms offer legal, lab-style environments to practice penetration testing and crypto challenges. Bug bounty programs (HackerOne, Bugcrowd, or vendor programs) let you test real applications within scope and get paid for valid findings. Always follow program rules and responsible disclosure: report vulnerabilities privately, allow time for patches, and do not exploit beyond what is authorized. CTFs (Capture The Flag) and applied crypto courses sharpen both theory and hands-on skills. Keep learning and stay current with threats and defenses.',
      },
      {
        heading: 'Key Takeaway for Lesson 25',
        content:
          'Cybersecurity careers range from crypto-focused (cryptanalyst, crypto engineer) to Blue Team (SOC, IR, forensics) and Red Team (pentesting). Security+ and other certs build credibility; practice on HTB, TryHackMe, and bug bounties (ethically). You have completed C-FAB theory from networking and Wireshark through crypto, exploitation, and IR—use it as a foundation for your next steps and keep learning.',
      },
    ],
  };

  if (lesson.id in module2to7Notes) {
    return module2to7Notes[lesson.id as keyof typeof module2to7Notes];
  }

  return [
    {
      heading: 'Overview',
      content:
        `${lesson.description} This lesson is designed for ${beginnerFocusByType[lesson.type]} ` +
        `and should be completed with clear notes on what changed before and after each practice action.`,
    },
    {
      heading: 'Key Ideas To Understand',
      content:
        `Focus on the meaning behind "${lesson.title}". Understand why this concept matters in real cybersecurity work, ` +
        'where beginners usually make mistakes, and what a correct result looks like.',
    },
    {
      heading: 'How To Study This Lesson',
      content:
        'Read the concept first, run one practice action at a time, verify output, then summarize in your own words. ' +
        'If something fails, do not rush: check current directory, command spelling, and required permissions.',
    },
    {
      heading: 'Real-World Relevance',
      content:
        'This lesson maps to common SOC/IT security activities: controlled execution, evidence capture, and repeatable process. ' +
        'The goal is not only to finish commands, but to explain what each command changed and why that is secure.',
    },
  ];
};

export const buildLessonLabInstructions = (lesson: Lesson): LessonLabInstruction[] => {
  if (lesson.id === 'c-fab-1') {
    return [
      {
        step: 'Lab objective and scenario',
        instruction:
          'This lab simulates connecting to a public WiFi network inside the AKT VM so you can see what you are exposed to when you join an untrusted network. Public WiFi at cafes, airports, and hotels is often insecure: traffic can be observed, fake hotspots can steal credentials, and unencrypted data can be captured. No real network is used. Your goal: open the WiFi app, connect to the simulated Public WiFi, then review the "What you are exposed to" panel to understand real-world risks and why you should avoid sensitive activities on public WiFi or use a VPN.',
        command: 'Read brief.txt in the VM (Notes app or Folder Structure) for the same instructions.',
        expected:
          'You understand the objective: simulate public WiFi connection and observe exposure risks in a safe environment.',
      },
      {
        step: 'Step 1 - Launch AKT VM and open the lab environment',
        instruction:
          'Click Open Lab Video to launch the AKT Virtual Machine. Sign in (default: akt / 1234). You will see a restricted desktop with only the apps needed for this lab: Folder Structure, Brute Force Lab, and Notes. The mission and step-by-step instructions are in brief.txt; you can read them in the Notes app or by opening brief.txt in Folder Structure. This is a controlled simulation—no real systems are attacked.',
        command: 'AKT Action: Open Lab Video → sign in → view desktop with Folder Structure, Brute Force Lab, Notes',
        expected:
          'AKT OS desktop is visible with the three lab apps. You can open Notes or brief.txt to follow the written steps.',
      },
      {
        step: 'Step 2 - Create the wordlist file in Folder Structure',
        instruction:
          'Open Folder Structure (file manager). Create a new file named wordlist.txt. This file represents the list of candidate passwords an attacker would try against the target account. In real attacks, wordlists are built from leaked passwords, common patterns, and dictionary words. Here you will paste a starter list that includes the target actual password so the simulation can demonstrate a successful breach.',
        command: 'AKT Action: Folder Structure → New file → name: wordlist.txt → Create',
        expected:
          'wordlist.txt appears in the file tree and is open in the editor, ready for content.',
      },
      {
        step: 'Step 3 - Fill the wordlist and save',
        instruction:
          'Use the "Copy list" button in the editor toolbar to copy the starter password list (which includes "password" and other common candidates) into the AKT clipboard. Paste into the wordlist.txt editor, then click Save. The wordlist must contain "password" so that when the Brute Force simulation runs, it will eventually try that value and succeed. This models how real attackers use wordlists to guess weak passwords.',
        command: 'AKT Action: Copy list → Paste into wordlist.txt → Save file',
        expected:
          'wordlist.txt contains multiple lines including "password". The file is saved and the status bar confirms it.',
      },
      {
        step: 'Step 4 - Run Part 1 (weak password) and observe the breach',
        instruction:
          'Open Brute Force Lab. The target account password is fixed to "password" for this lab (you do not set it). Click "Run Part 1 (weak password)". The simulation will try each wordlist entry in order; when it tries "password", the account is compromised. Watch the Attack Progress bar and the Live attempt log. You will see an "Access gained" message and the status will show that the credential was cracked. This demonstrates how dangerous weak, guessable passwords are.',
        command: 'AKT Action: Brute Force Lab → Run Part 1 (weak password)',
        expected:
          'Simulation runs, attempts are logged, and eventually "Access gained" appears with the message that you have gained access to the target account.',
      },
      {
        step: 'Step 5 - Locate the encrypted file in the target’s folder structure',
        instruction:
          'After the breach, a "Target account files (compromised)" section appears in the Brute Force app. This is the target’s folder structure—it is only visible here, not in the main Folder Structure app. Expand the folders: click the chevron next to "Documents", then expand "confidential". You will see the file aktEncrypted.enc. Click it to view its contents. The file is encrypted: you can see that even with account access, the content cannot be read without the decryption key. This illustrates that encryption is a last line of defense—weak passwords let the attacker in, but encryption can still protect the data.',
        command: 'AKT Action: Brute Force Lab → Target account files → Expand Documents → Expand confidential → Click aktEncrypted.enc',
        expected:
          'You see the folder tree (Documents → confidential → aktEncrypted.enc) and, after clicking the file, the encrypted file message: content cannot be read without the decryption key.',
      },
      {
        step: 'Step 6 - Run Part 2 (strong password) and observe the block',
        instruction:
          'In the same Brute Force Lab, click "Run Part 2 (strong password)". This simulates attacking an account that uses a strong password (not in your wordlist). The simulation will try entries from the wordlist, fail to find a match, and hit the account lockout limit. The attack is blocked. No access is gained. This shows how strong, unguessable passwords—combined with lockout policy—make brute force impractical.',
        command: 'AKT Action: Brute Force Lab → Run Part 2 (strong password)',
        expected:
          'Simulation runs, attempts are logged, and the attack is blocked (lockout) before any compromise. No "Access gained" message.',
      },
      {
        step: 'Step 7 - Compare outcomes and reflect',
        instruction:
          'Compare the two runs: In Part 1, a weak password in the wordlist led to quick compromise and "access" to the target’s folder (with one encrypted file). In Part 2, a strong password not in the wordlist led to lockout and no access. In your own words, summarize: (1) what the attacker did in both runs, (2) why the weak-password account failed, (3) how the strong password and lockout prevented compromise, and (4) why the encrypted file remained protected even after the Part 1 breach.',
        command: 'AKT Action: Write a short comparison (no code): attacker actions, weak-account failure, strong-account defense, role of encryption.',
        expected:
          'You can explain in plain language how weak passwords enable brute-force compromise, how strong passwords and lockout block it, and how encryption protects data even when the account is breached.',
      },
    ];
  }

  if (lesson.id === 'c-fab-2') {
    return [
      {
        step: 'Lab objective and scenario',
        instruction:
          'This lab simulates connecting to a public WiFi network inside the AKT VM so you can see what you are exposed to when you join an untrusted network. Public WiFi at cafes, airports, and hotels is often insecure: traffic can be observed, fake hotspots can steal credentials, and unencrypted data can be captured. No real network is used. Your goal: open the WiFi app, connect to the simulated Public WiFi, then review the "What you are exposed to" panel.',
        command: 'Read brief.txt in the VM (Notes app or Folder Structure) for the same instructions.',
        expected:
          'You understand the objective: simulate public WiFi connection and observe exposure risks in a safe environment.',
      },
      {
        step: 'Step 1 - Launch AKT VM and open the lab environment',
        instruction:
          'Click Open Lab Video to launch the AKT Virtual Machine. Sign in (default: akt / 1234). You will see a restricted desktop with the apps for this lab: WiFi, Notes, and Folder Structure. The mission and step-by-step instructions are in brief.txt. This is a controlled simulation—no real networks or devices are used.',
        command: 'AKT Action: Open Lab Video → sign in → view desktop with WiFi, Notes, Folder Structure',
        expected:
          'AKT OS desktop is visible with WiFi, Notes, and Folder Structure.',
      },
      {
        step: 'Step 2 - Open the WiFi app and connect to public WiFi',
        instruction:
          'Open the WiFi app. Select a public network (e.g. "Public_WiFi_CoffeeShop" or "Airport_Free_WiFi") and click Connect. Once connected, the app shows your connection status and unlocks the "What you are exposed to" section.',
        command: 'AKT Action: WiFi app → select public WiFi → Connect',
        expected:
          'Status shows "Connected". The "What you are exposed to" section becomes visible.',
      },
      {
        step: 'Step 3 - Review "What you are exposed to" and reflect',
        instruction:
          'Scroll through the "What you are exposed to" panel. The simulation lists real risks: traffic visible to others, evil twin risk, session hijacking, and malware/redirects. In your own words, summarize the risks and what you can do in real life to stay safer (e.g. use VPN, only use HTTPS, avoid banking or email login on public WiFi).',
        command: 'AKT Action: Read the exposure list and write a short reflection.',
        expected:
          'You have read the exposure list and can explain at least two safe habits.',
      },
    ];
  }

  if (lesson.id === 'c-fab-3') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Threat Landscape (Lesson 3): Observe how unencrypted traffic can be captured and why TLS/HTTPS matters. Use only your own lab or authorized test environment.',
        command: 'N/A (follow steps below on your own machine or lab)',
        expected: 'You understand MITM risk and how encryption stops it.',
      },
      {
        step: 'Step 1 - Install Wireshark (if not already installed)',
        instruction:
          'Install Wireshark on your machine or lab VM (e.g. sudo apt install wireshark on Linux, or download from wireshark.org). Do not capture on networks you do not own or have permission to monitor.',
        command: 'sudo apt install wireshark  # or use your distro’s package manager',
        expected: 'Wireshark is installed and launches.',
      },
      {
        step: 'Step 2 - Capture your own (safe) traffic',
        instruction:
          'Start a capture on your local interface. In a browser, visit a test HTTP site (e.g. http://example.com or a local lab server). Stop the capture and filter for HTTP. Observe that without TLS, requests and responses can be inspected. Then visit an HTTPS site and confirm that payloads are encrypted.',
        command: 'Wireshark: Start capture → browse HTTP then HTTPS → stop → filter http or tls',
        expected: 'You see plaintext HTTP traffic and encrypted HTTPS traffic, reinforcing why HTTPS is required.',
      },
      {
        step: 'Step 3 - Reflect',
        instruction:
          'Write one paragraph: what could an attacker see on unencrypted HTTP, and how does TLS prevent that?',
        command: 'N/A',
        expected: 'You can explain MITM risk and the role of TLS in one or two sentences.',
      },
    ];
  }

  if (lesson.id === 'c-fab-7') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Your First Defense (Lesson 7): Passwords, MFA & Encryption. Authorized pentest only—test your own lab (Kali VM + local targets). You will crack weak hashes with John, brute-force a login with Hydra, and compare HTTP vs HTTPS with tcpdump/Wireshark. Builds on MITM; no testing of systems you do not own.',
        command: 'N/A',
        expected: 'You have run password-strength tests, a Hydra login test, and encryption checks; you can report findings and recommend MFA + HTTPS.',
      },
      {
        step: 'Step 1 - Lab 0: Kali VM setup',
        instruction:
          'Use a Kali VM (e.g. eth0 host-only 192.168.56.101). Install tools: sudo apt update && sudo apt install john hashcat nmap hydra. Optionally enable IP forwarding for later MITM labs: echo 1 > /proc/sys/net/ipv4/ip_forward. Confirm John and Hydra are available (john --help, hydra -h).',
        command: 'sudo apt update && sudo apt install john hashcat nmap hydra',
        expected: 'john, hashcat, nmap, and hydra run without "not found".',
      },
      {
        step: 'Step 2 - Defense 1: Password strength (John the Ripper)',
        instruction:
          'Create a test file with weak credentials (e.g. echo "user1:password123" > passes.txt or generate a hash with mkpasswd -m sha-512 password123 and save to a file). Run John: john --wordlist=/usr/share/wordlists/rockyou.txt <your_hash_file>. See how fast weak passwords crack. Verify: john --show <file>. Reflect: use a password manager and 12+ character passphrases.',
        command: 'john --wordlist=/usr/share/wordlists/rockyou.txt <hashfile>   # then john --show',
        expected: 'John cracks the weak password; you see plaintext in --show. You can explain why strong passwords and a manager matter.',
      },
      {
        step: 'Step 3 - Defense 2: Brute-force with Hydra (optional local login)',
        instruction:
          'Only on your lab: set up a simple HTTP login (e.g. Apache + PHP page checking POST pass). Access http://<your_kali_ip>/login.php. Run Hydra: hydra -l admin -P /usr/share/wordlists/rockyou.txt <host> http-post-form "/login.php:pass=^PASS^&submit=Login:Fail" -t 4. Observe that without MFA or lockout, weak passwords are found quickly. Lesson: MFA (e.g. TOTP) blocks this.',
        command: 'hydra -l admin -P /usr/share/wordlists/rockyou.txt <host> http-post-form "/login.php:pass=^PASS^:Fail" -t 4',
        expected: 'Hydra finds the password if it is in the list; you understand why MFA is the fix.',
      },
      {
        step: 'Step 4 - Defense 3: Encryption testing (HTTP vs HTTPS)',
        instruction:
          'Capture HTTP traffic: sudo tcpdump -i eth0 -w http.pcap port 80. From a browser or curl, POST a password to an HTTP page (your lab only). Stop tcpdump. Open http.pcap in Wireshark; filter http. You see plaintext. Contrast: use HTTPS (e.g. curl https://httpbin.org/post); capture port 443—only ciphertext. Optionally run nmap --script ssl-enum-ciphers -p 443 <lab_target> to check for weak ciphers.',
        command: 'tcpdump -i eth0 -w http.pcap port 80  # browse HTTP login; then wireshark http.pcap',
        expected: 'You see plaintext in HTTP capture and ciphertext for HTTPS; you can explain the link to MITM.',
      },
      {
        step: 'Step 5 - Cleanup and report',
        instruction:
          'Stop any test services (e.g. sudo systemctl stop apache2). Remove test files (passes.txt, *.pcap). Wipe John pot: john --wipe. If you changed iptables, reset: sudo iptables -F. Write a one-paragraph pentest note: finding (e.g. HTTP exposes creds), proof (PCAP or output), remediation (MFA + TLS 1.3, HTTPS only).',
        command: 'john --wipe; rm -f passes.txt *.pcap; sudo iptables -F (if used)',
        expected: 'Lab is clean; you have a short finding/remediation note suitable for a report.',
      },
    ];
  }

  if (lesson.id === 'c-fab-14') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Module 2: Wireshark Basics. Spot unencrypted vs. TLS traffic. Install Wireshark and capture your own traffic ethically on interfaces and networks you own or have permission to monitor.',
        command: 'N/A',
        expected: 'You can distinguish unencrypted (readable) from TLS (encrypted) traffic and explain why HTTPS is necessary.',
      },
      {
        step: 'Step 1 - Install Wireshark',
        instruction: 'Install Wireshark (e.g. sudo apt install wireshark on Linux, or download from wireshark.org). On Linux you may need to add your user to the wireshark group to capture without root.',
        command: 'sudo apt install wireshark  # or your distro package manager',
        expected: 'Wireshark launches successfully.',
      },
      {
        step: 'Step 2 - Capture and spot unencrypted vs TLS',
        instruction: 'Select a safe interface (loopback or home LAN). Start a capture. Browse to an HTTP site (e.g. http://example.com), then an HTTPS site. Stop the capture. Filter by http and by tls. For HTTP: expand a packet and observe readable payload (host, path, etc.). For TLS: observe Application Data as encrypted; only handshake is visible. Spot unencrypted vs. TLS traffic in the same capture.',
        command: 'Wireshark: Start capture → browse HTTP then HTTPS → Stop → filter http, then tls',
        expected: 'You see readable HTTP payloads and encrypted TLS application data; you can explain the difference.',
      },
      {
        step: 'Step 3 - Reflect',
        instruction: 'Write a short note: what could an attacker see if you used only HTTP? How does TLS prevent that?',
        command: 'N/A',
        expected: 'You can explain MITM risk and the role of TLS in one or two sentences.',
      },
    ];
  }

  if (lesson.id === 'c-fab-15') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Module 3: Setting Up Your Lab. Kali VM setup and add VeraCrypt for encrypted volumes. Use only your own lab; never attack systems you do not own or have permission to test.',
        command: 'N/A',
        expected: 'Kali VM is installed and VeraCrypt is installed; you have created or can create an encrypted volume.',
      },
      {
        step: 'Step 1 - Install Kali VM',
        instruction: 'Install Kali Linux in VirtualBox or VMware. Document your lab network (IP range, hostnames). Ensure the VM has network access for tool updates.',
        command: 'Follow Kali install guide for your hypervisor.',
        expected: 'Kali VM boots and you can run apt update.',
      },
      {
        step: 'Step 2 - Install VeraCrypt',
        instruction: 'Install VeraCrypt in the Kali VM (or on the host). Download from veracrypt.fr or use your distro package if available. VeraCrypt provides encrypted containers and full-disk-style volumes for storing lab data, keys, or evidence securely.',
        command: 'Install VeraCrypt per official docs (e.g. .deb or package manager).',
        expected: 'VeraCrypt launches and you can create a new volume.',
      },
      {
        step: 'Step 3 - Create an encrypted volume',
        instruction: 'Create a standard VeraCrypt volume (file container or partition). Choose a strong password and record it safely. Mount the volume and create a test file inside; unmount. This is your encrypted lab storage for sensitive files.',
        command: 'VeraCrypt: Create Volume → Standard → select path and size → set password → Format.',
        expected: 'You can mount the volume, add a file, unmount, and remount with the password.',
      },
    ];
  }

  if (lesson.id === 'c-fab2-1') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Module 3: Burp Suite Web Proxy. Intercept HTTPS by installing Burp\'s CA certificate so you can inspect and modify HTTPS traffic in your lab. Use only on authorized targets.',
        command: 'N/A',
        expected: 'Burp is configured and you can intercept and decrypt HTTPS traffic (with cert install).',
      },
      {
        step: 'Step 1 - Install and configure Burp',
        instruction: 'Install Burp Suite (Community or Pro). Set your browser proxy to 127.0.0.1:8080 (or Burp\'s listening port). Visit an HTTPS site—you will see a certificate warning until you install Burp\'s CA cert.',
        command: 'Launch Burp → Proxy → Options → ensure proxy listening on 8080.',
        expected: 'Browser traffic is proxied through Burp; HTTPS sites show cert warnings.',
      },
      {
        step: 'Step 2 - Install Burp CA certificate',
        instruction: 'In Burp: Proxy → Options → Import / export CA certificate → Export → Certificate in DER format. Save the .der file. In your browser or OS: import the certificate as a trusted root CA (e.g. Chrome Settings → Privacy and security → Security → Manage certificates → Import). Restart the browser if needed.',
        command: 'Burp: Export CA cert → Browser/OS: Import as trusted root CA.',
        expected: 'HTTPS sites load without warning when proxied; you can inspect decrypted requests/responses in Burp.',
      },
      {
        step: 'Step 3 - Intercept HTTPS and reflect',
        instruction: 'Turn Intercept on in Burp. In the browser, submit a form or load an HTTPS page. In Burp, inspect the decrypted request (headers, body). Optionally modify a parameter and forward. Reflect: why installing the CA cert is required to intercept HTTPS and use only in authorized testing.',
        command: 'Burp: Intercept on → browse HTTPS site → inspect/edit request in Burp.',
        expected: 'You see plaintext HTTPS requests and responses in Burp and can explain the role of the CA cert.',
      },
    ];
  }

  if (lesson.id === 'c-fab2-9') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Module 5: Encryption Essentials. Hands-on: symmetric (AES-256-CBC with OpenSSL), asymmetric (RSA with openssl genrsa), hashing (SHA-256); optional VeraCrypt USB and ethical weak-key testing in a lab.',
        command: 'N/A',
        expected: 'You have encrypted/decrypted a file with OpenSSL, generated an RSA key pair, and optionally used VeraCrypt and tested weak keys in a lab.',
      },
      {
        step: 'Step 1 - Symmetric: encrypt/decrypt with OpenSSL',
        instruction: 'Create a file (e.g. secret.txt). Encrypt it with AES-256-CBC: openssl enc -aes-256-cbc -in secret.txt -out secret.enc (you will be prompted for a password). Decrypt: openssl enc -aes-256-cbc -d -in secret.enc -out secret_decrypted.txt. Verify the decrypted file matches the original.',
        command: 'openssl enc -aes-256-cbc -in secret.txt -out secret.enc  # then -d to decrypt',
        expected: 'secret.enc is created; decryption recovers the original content.',
      },
      {
        step: 'Step 2 - Asymmetric: RSA key pair and encrypt demo',
        instruction: 'Generate an RSA private key: openssl genrsa -out private.pem 2048. Extract public key: openssl rsa -in private.pem -pubout -out public.pem. Optionally encrypt a short message with the public key and decrypt with the private key (openssl rsautl or pkeyutl).',
        command: 'openssl genrsa -out private.pem 2048  # then rsa -in private.pem -pubout -out public.pem',
        expected: 'You have private.pem and public.pem; you understand public key encrypts, private key decrypts.',
      },
      {
        step: 'Step 3 - Hashing and optional VeraCrypt / weak keys',
        instruction: 'Hash a file: sha256sum secret.txt (or openssl dgst -sha256 secret.txt). Note salting for passwords (e.g. bcrypt) as in Lessons 4–7. Optional: encrypt a USB with VeraCrypt; in a separate lab-only exercise, use a deliberately weak key to see how quickly it can be tested/cracked ethically—reinforce why strong keys matter.',
        command: 'sha256sum secret.txt  # optional: VeraCrypt volume + weak-key test in lab only',
        expected: 'You can explain hashing and salting; optionally you have used VeraCrypt and seen why weak keys are risky.',
      },
    ];
  }

  if (lesson.id === 'c-fab2-10') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Module 5: Advanced Crypto & Disk Encryption. Lab: set up HTTPS on a local Apache server with a self-signed certificate. Optional: explore full-disk encryption (LUKS/BitLocker) and PKI basics.',
        command: 'N/A',
        expected: 'Apache serves HTTPS using a self-signed cert; you understand PKI and disk encryption basics.',
      },
      {
        step: 'Step 1 - Generate self-signed certificate with OpenSSL',
        instruction: 'Generate a key and self-signed cert: openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout apache.key -out apache.crt -subj "/CN=localhost". Keep the key private; the cert can be used by Apache for HTTPS.',
        command: 'openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout apache.key -out apache.crt -subj "/CN=localhost"',
        expected: 'apache.key and apache.crt are created.',
      },
      {
        step: 'Step 2 - Configure Apache for HTTPS',
        instruction: 'Install Apache (e.g. sudo apt install apache2). Enable ssl module: a2enmod ssl. Configure a vhost to use SSLEngine on, SSLCertificateFile and SSLCertificateKeyFile pointing to your apache.crt and apache.key. Restart Apache. Visit https://localhost and accept the self-signed cert warning.',
        command: 'a2enmod ssl; configure default-ssl or a vhost with SSLCertificate*; systemctl restart apache2',
        expected: 'https://localhost loads with a self-signed cert (browser warning is expected).',
      },
      {
        step: 'Step 3 - Verify and reflect',
        instruction: 'In the browser, open the lock icon and view the certificate—confirm it is your self-signed cert. Optionally use LUKS (Linux) or BitLocker (Windows) in a VM to create an encrypted volume. Reflect: why self-signed is fine for lab; in production you use a CA-issued cert.',
        command: 'N/A',
        expected: 'You have HTTPS on local Apache and can explain self-signed vs CA-issued certs.',
      },
    ];
  }

  if (lesson.id === 'c-fab2-11') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Module 6: Pentesting Methodology. Include crypto in recon: enumerate cipher suites and TLS versions on a lab target. Only run against systems you own or have permission to test.',
        command: 'N/A',
        expected: 'You have run a cipher suite enum (e.g. Nmap or testssl) and can interpret the results.',
      },
      {
        step: 'Step 1 - Cipher suite enumeration with Nmap',
        instruction: 'Against a lab host with an SSL/TLS service (e.g. HTTPS on 443): run nmap --script ssl-enum-ciphers -p 443 <target_ip>. Review the output: TLS version, cipher suites offered, and key exchange. Identify any weak ciphers (e.g. RC4, export, or NULL) if present.',
        command: 'nmap --script ssl-enum-ciphers -p 443 <target_ip>',
        expected: 'You see a list of supported TLS versions and cipher suites for the target.',
      },
      {
        step: 'Step 2 - Optional: testssl.sh',
        instruction: 'If testssl.sh is available (e.g. from GitHub), run it against https://<lab_target>. It gives a readable report of protocol versions, ciphers, and common issues (e.g. weak cert, POODLE).',
        command: './testssl.sh https://<lab_target>',
        expected: 'You have a report of the target\'s TLS configuration and any findings.',
      },
      {
        step: 'Step 3 - Document for methodology',
        instruction: 'Document the cipher suite and TLS version findings as part of your recon phase. Note what you would recommend (disable weak ciphers, enforce TLS 1.2+).',
        command: 'N/A',
        expected: 'Your notes include crypto recon results and simple remediation advice.',
      },
    ];
  }

  if (lesson.id === 'c-fab2-12') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Module 6: Exploitation with Metasploit. Use Metasploit modules to exploit a vulnerable service in your lab (e.g. Metasploitable), including SSL-related exploits where applicable. Never run against systems you do not own or have written permission to test.',
        command: 'N/A',
        expected: 'You gain access to a lab target using a Metasploit exploit (e.g. SSL exploit) and understand the workflow.',
      },
      {
        step: 'Step 1 - Ensure lab is ready',
        instruction: 'Your Kali (or attack) VM and target VM (e.g. Metasploitable) must be on the same network. Verify connectivity: ping the target IP. Run nmap -sV <target> to identify open services and versions, including SSL/TLS services.',
        command: 'ping <target_ip>   # then: nmap -sV <target_ip>',
        expected: 'Target is reachable; you have a list of services and versions.',
      },
      {
        step: 'Step 2 - Select and run an exploit (e.g. SSL-related)',
        instruction: 'In Metasploit (msfconsole), search for an exploit matching the target service (e.g. SSL/TLS-related modules if the target has a vulnerable SSL service). Set RHOSTS, PAYLOAD (e.g. reverse shell), LHOST/LPORT. Run exploit. Follow any post-exploitation steps in the module.',
        command: 'msfconsole → use <exploit> → set RHOSTS <ip> → set PAYLOAD → set LHOST → run',
        expected: 'You obtain a shell or session on the target (in your lab only).',
      },
      {
        step: 'Step 3 - Document and clean up',
        instruction: 'Document the steps you took, the vulnerability used (e.g. SSL exploit), and how the organization would fix it (patch, disable weak cipher, restrict access). If you created backdoors or users, remove them. Report findings as you would in a real pentest.',
        command: 'N/A',
        expected: 'You have notes suitable for a simple pentest report and have left the lab in a clean state.',
      },
    ];
  }

  if (lesson.id === 'c-fab2-14') {
    return [
      {
        step: 'Lab objective',
        instruction:
          'Module 7: Incident Response & Forensics. Decrypting evidence: use Wireshark with TLS session keys (e.g. from SSLKEYLOGFILE) to decrypt captured HTTPS traffic in a lab.',
        command: 'N/A',
        expected: 'You can load TLS keys into Wireshark and view decrypted HTTPS payloads for forensic analysis.',
      },
      {
        step: 'Step 1 - Capture TLS traffic with key log',
        instruction: 'Set the environment variable SSLKEYLOGFILE to a file path (e.g. /tmp/tls-keys.log). Launch a browser (or OpenSSL client) that supports this; browse to an HTTPS site so a TLS session is created. The client will write (Pre)-Master-Secret log entries to the file. Capture the same traffic in Wireshark (on loopback or your interface).',
        command: 'export SSLKEYLOGFILE=/tmp/tls-keys.log  # then browse HTTPS in supported browser',
        expected: 'tls-keys.log contains key log lines; Wireshark has a capture of the HTTPS session.',
      },
      {
        step: 'Step 2 - Load keys in Wireshark',
        instruction: 'In Wireshark: Edit → Preferences → Protocols → TLS → (Pre)-Master-Secret log filename → set to your SSLKEYLOGFILE path. Open or reload the capture. Wireshark will decrypt TLS application data; expand a TLS packet and you should see decrypted payload (e.g. HTTP).',
        command: 'Wireshark: Preferences → TLS → set (Pre)-Master-Secret log filename → reload capture',
        expected: 'TLS packets show decrypted application data (e.g. HTTP request/response).',
      },
      {
        step: 'Step 3 - Reflect on forensics use',
        instruction: 'In real IR/forensics, key logs may come from the client or server when legally available. Document: when would you use this (e.g. analyzing a suspected compromise where you have the keys)? Always use only in authorized, lawful investigations.',
        command: 'N/A',
        expected: 'You can explain when decrypting evidence with Wireshark TLS keys is appropriate and lawful.',
      },
    ];
  }

  const safeSlug = lesson.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'lesson';
  const folder = `~/urvan-labs/${safeSlug}`;

  return [
    {
      step: 'Step 1 - Prepare Workspace',
      instruction:
        'Create a dedicated folder for this lesson so all your files and outputs stay organized and easy to review later.',
      command: `mkdir -p ${folder} && cd ${folder}`,
      expected: 'A new lesson folder exists and your terminal path changes to it.',
    },
    {
      step: 'Step 2 - Baseline Check',
      instruction:
        'Capture baseline details before changes. This helps you compare what changed after each activity.',
      command: 'pwd && whoami && uname -a',
      expected: 'You can see your path, current user, and system details.',
    },
    {
      step: 'Step 3 - Core Practice',
      instruction:
        `Run a focused command sequence connected to "${lesson.title}" and inspect output carefully.`,
      command: 'ls -la',
      expected: 'You see directory contents and file detail format.',
    },
    {
      step: 'Step 4 - Verification',
      instruction:
        'Validate your result and capture a short evidence note so you can prove the task was completed correctly.',
      command: 'echo "verification complete" > verification.txt && cat verification.txt',
      expected: 'A verification file is created and printed successfully.',
    },
    {
      step: 'Step 5 - Reflection',
      instruction:
        'Write what you learned, one mistake you fixed, and one improvement for the next attempt.',
      command: 'echo "lesson reflection: concept, mistake fixed, next improvement" > reflection.txt && cat reflection.txt',
      expected: 'Your reflection note is saved and readable.',
    },
  ];
};
