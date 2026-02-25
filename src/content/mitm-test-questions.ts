/**
 * MITM (Man-in-the-Middle) test question pool for Lesson 3 (c-fab-3).
 * Sourced from notes and lab; installation steps excluded.
 * Show 5 random questions per test attempt.
 */
export type MitmTestQuestion = {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number; // 0–3
};

export const MITM_TEST_QUESTIONS: MitmTestQuestion[] = [
  {
    id: 'mitm-1',
    question: 'What does Man-in-the-Middle (MITM) mean?',
    options: [
      'An attacker secretly sits between two parties that think they are talking only to each other.',
      'A firewall that blocks malicious traffic.',
      'A type of encryption used by banks.',
      'A backup server that mirrors traffic.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-2',
    question: 'Which of these is a key characteristic of MITM?',
    options: [
      'The victim usually has no idea; the attacker relays traffic so everything looks normal.',
      'The victim always receives a security warning.',
      'MITM only works on encrypted channels.',
      'The attacker must have physical access to both endpoints.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-3',
    question: 'MITM works best on which type of channels?',
    options: [
      'Unencrypted or weakly protected channels (e.g. HTTP, Telnet, FTP).',
      'Only on HTTPS and TLS channels.',
      'Only on wired Ethernet networks.',
      'Channels that use VPN.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-4',
    question: 'In a MITM threat model, what is the attacker’s typical goal?',
    options: [
      'Steal credentials, inject malware, redirect to a fake site, or downgrade security.',
      'Improve network speed for the victim.',
      'Encrypt the victim’s traffic.',
      'Block the victim’s access to the internet.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-5',
    question: 'When you send data over HTTP (plaintext), what can an on-path attacker do?',
    options: [
      'Read, change, or inject data; there is no confidentiality or integrity.',
      'Only see that a connection exists, but not the content.',
      'Nothing; HTTP is secure by default.',
      'Only slow down the connection.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-6',
    question: 'What does TLS provide that helps defeat MITM?',
    options: [
      'Encryption (confidentiality) and certificate-based authentication (server identity).',
      'Faster connection speed only.',
      'A way to block all incoming traffic.',
      'Automatic backup of session data.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-7',
    question: 'Which port is commonly associated with unencrypted HTTP?',
    options: ['Port 80', 'Port 443', 'Port 22', 'Port 21'],
    correctIndex: 0,
  },
  {
    id: 'mitm-8',
    question: 'Which port is commonly associated with HTTPS (encrypted)?',
    options: ['Port 443', 'Port 80', 'Port 23', 'Port 161'],
    correctIndex: 0,
  },
  {
    id: 'mitm-9',
    question: 'What is ARP poisoning?',
    options: [
      'Sending fake ARP replies so traffic is sent to the attacker’s MAC instead of the real gateway.',
      'A way to encrypt ARP packets.',
      'A protocol used only by HTTPS.',
      'A type of DNS query.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-10',
    question: 'What is DNS spoofing in the context of MITM?',
    options: [
      'Making a victim resolve a domain name to the attacker’s IP so traffic goes to the attacker.',
      'Encrypting DNS queries.',
      'Blocking all DNS requests.',
      'Speeding up DNS resolution.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-11',
    question: 'What is SSL/TLS stripping (downgrade)?',
    options: [
      'The attacker intercepts and serves an HTTP version of the site so the victim’s data is sent in the clear.',
      'Upgrading HTTP to HTTPS automatically.',
      'Removing old TLS certificates.',
      'Blocking HTTPS connections.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-12',
    question: 'What is an evil twin in Wi‑Fi attacks?',
    options: [
      'A fake access point with the same name (SSID) as a legitimate one to capture victim traffic.',
      'A second router for backup.',
      'A type of WPA3 encryption.',
      'A tool used only for legal penetration testing.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-13',
    question: 'How can session hijacking occur?',
    options: [
      'If the session cookie is sent over HTTP or lacks Secure/HttpOnly, an attacker can steal it and impersonate the user.',
      'Only if the user shares their password.',
      'Only on HTTPS sites.',
      'Only when the user is on a VPN.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-14',
    question: 'In the MITM attack lifecycle, what step typically follows “Positioning” (e.g. ARP or DNS poisoning)?',
    options: [
      'Interception: capturing traffic with tools like Wireshark or tcpdump.',
      'Reporting the vulnerability to the vendor.',
      'Encrypting the victim’s traffic.',
      'Shutting down the network.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-15',
    question: 'What is Perfect Forward Secrecy (PFS) in TLS?',
    options: [
      'Even if the server’s long-term key is later stolen, past sessions cannot be decrypted.',
      'A way to make HTTPS faster.',
      'A type of firewall rule.',
      'A method to cache TLS keys.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-16',
    question: 'How can you detect possible ARP poisoning?',
    options: [
      'Check the ARP table (e.g. arp -a) for duplicate IP addresses (e.g. two MACs for the same IP).',
      'By looking at DNS logs only.',
      'By disabling HTTPS.',
      'By using only HTTP.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-17',
    question: 'What should you do if your browser shows a certificate warning (e.g. domain mismatch or untrusted)?',
    options: [
      'Stop; you might be talking to an impostor (possible MITM).',
      'Click through the warning to continue.',
      'Disable HTTPS for that site.',
      'Clear all cookies and try again.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-18',
    question: 'What is the best practical “detection” for MITM according to the lesson?',
    options: [
      'Prevention: use HTTPS everywhere and a VPN on untrusted networks so there is nothing useful to see.',
      'Running Wireshark on public Wi‑Fi to capture all traffic.',
      'Disabling TLS to see more traffic.',
      'Using only HTTP for sensitive sites.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-19',
    question: 'In Wireshark, what filter would you use to see only HTTP traffic?',
    options: ['tcp.port == 80', 'tcp.port == 443', 'udp.port == 53', 'http.only'],
    correctIndex: 0,
  },
  {
    id: 'mitm-20',
    question: 'In Wireshark, what filter would you use to see only HTTPS/TLS traffic?',
    options: ['tcp.port == 443', 'tcp.port == 80', 'tls.only', 'https.only'],
    correctIndex: 0,
  },
  {
    id: 'mitm-21',
    question: 'When you capture HTTP traffic (e.g. to http://neverssl.com) in Wireshark and follow the TCP stream, what do you see?',
    options: [
      'The full HTTP request and response in readable plaintext—what an attacker could see if traffic is unencrypted.',
      'Only encrypted ciphertext.',
      'Nothing; HTTP cannot be captured.',
      'Only IP addresses, no application data.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-22',
    question: 'When you capture HTTPS traffic (port 443) in Wireshark and follow the TCP stream, what do you typically see?',
    options: [
      'Unreadable ciphertext (encrypted application data).',
      'Readable GET headers and passwords.',
      'Only the domain name in plaintext.',
      'The TLS private key.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-23',
    question: 'How does HTTP (port 80) compare to HTTPS (port 443) regarding MITM?',
    options: [
      'HTTP is readable and vulnerable to MITM; HTTPS is encrypted and not readable by an on-path attacker (if properly configured).',
      'Both are equally secure.',
      'HTTP is more secure than HTTPS.',
      'HTTPS is only used for DNS.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-24',
    question: 'If someone performs ARP poisoning or DNS spoofing and the victim uses only HTTP, what can the attacker see?',
    options: [
      'Exactly what we saw in the lab: full HTTP requests and responses in plaintext.',
      'Only that a connection exists; content is encrypted.',
      'Nothing; ARP and DNS attacks do not affect HTTP.',
      'Only the victim’s IP address.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-25',
    question: 'If traffic is encrypted with TLS, what does an on-path attacker see?',
    options: [
      'Only ciphertext (gibberish); they cannot read passwords, headers, or content.',
      'Full plaintext of the application data.',
      'Only the server’s certificate.',
      'The TLS session key.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-26',
    question: 'What is the ethical rule emphasized in the lab regarding packet capture?',
    options: [
      'If you do not own it or have permission, do not capture it.',
      'Capture as much as possible on public Wi‑Fi for learning.',
      'Only capture traffic from other students.',
      'Wireshark is illegal on home networks.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-27',
    question: 'Wireshark is best described as what kind of tool?',
    options: [
      'A diagnostic tool used by network engineers, security analysts, and incident responders; ethical use depends on permission.',
      'A hacking tool that is illegal to use.',
      'A tool that can only capture HTTPS traffic.',
      'A replacement for antivirus software.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-28',
    question: 'Where should you avoid capturing traffic from the lab’s perspective?',
    options: [
      'On public Wi‑Fi, on networks you do not control, or without authorization.',
      'Only on your own home network.',
      'Only when using HTTPS.',
      'Only when using Wireshark.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-29',
    question: 'Why do modern browsers force or strongly encourage HTTPS?',
    options: [
      'To protect users from MITM and eavesdropping by encrypting traffic and verifying server identity.',
      'To make pages load slower.',
      'To block all HTTP sites.',
      'To capture more user data.',
    ],
    correctIndex: 0,
  },
  {
    id: 'mitm-30',
    question: 'What is the main takeaway of the lab regarding HTTP vs HTTPS and MITM?',
    options: [
      'HTTP sends data in clear text that anyone on-path can read; HTTPS encrypts data so encryption prevents eavesdropping; MITM relies on weak or unencrypted channels.',
      'HTTP and HTTPS are equally secure.',
      'MITM only affects HTTPS.',
      'Encryption is unnecessary on trusted networks.',
    ],
    correctIndex: 0,
  },
];

export const MITM_QUESTIONS_PER_TEST = 5;
