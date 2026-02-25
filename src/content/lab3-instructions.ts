/**
 * Lab 3 (Observing Plaintext HTTP Traffic in Wireshark) instructions.
 * Shown on the Lab Instructions page and Practice page for Lesson 3 (c-fab-3).
 * Structured sections for notes-like typography and spacing.
 */
export type Lab3Section = { heading: string; content: string };

export const LAB3_SECTIONS: Lab3Section[] = [
  {
    heading: 'Objective',
    content: `• Understand how unencrypted HTTP traffic appears on a network
• Visually see plaintext data in packet captures
• Compare HTTP (port 80) vs HTTPS (port 443)
• Understand why encryption defeats Man-in-the-Middle attacks
• This is a passive observation lab — no attacking, no exploitation`,
  },
  {
    heading: 'Critical Legal and Safety Warning',
    content: `• Packet capture tools like Wireshark can capture all traffic on a network segment. Capturing traffic that is not yours, or on networks you do not own or have permission to test, may be illegal.
• You MUST: Use your own computer; use your own home network OR isolated lab network; have explicit permission if on school or company network; capture only your own traffic.
• You MUST NOT: Capture traffic on public Wi-Fi; capture other students' traffic; attempt interception, poisoning, or manipulation; try to collect passwords or sensitive data.
• This lab is about learning how encryption protects users, not breaking security.
• Ethical rule: If you do not own it or have permission, do not capture it.`,
  },
  {
    heading: 'Lab Setup Requirements',
    content: `You need: a web browser (Chrome, Firefox, or Edge); an internet connection; and administrative (or root) privileges to capture packets. You also need Wireshark installed. Below is how to download and install it.`,
  },
  {
    heading: 'How to Download and Install Wireshark',
    content: `Download Wireshark only from the official site: https://www.wireshark.org/download.html

Choose your operating system below to see the exact steps.`,
  },
  {
    heading: 'Safe HTTP Test Websites',
    content: `We will use intentionally available HTTP-only test sites.

Primary site (recommended): neverssl.com — designed specifically to avoid HTTPS, perfect for demonstration, no automatic redirect. Use: http://neverssl.com

Secondary site (optional for POST testing): httpbin.org. Use http://httpbin.org/get or http://httpbin.org/post`,
  },
  {
    heading: 'Part 1: Capturing Plaintext HTTP Traffic',
    content: `In this part you will capture and inspect unencrypted HTTP traffic using Wireshark.`,
  },
  {
    heading: 'Step 1: Start Wireshark',
    content: `Open Wireshark. Select your active network interface (Wi-Fi if wireless, Ethernet if wired). Double-click the active interface to begin capture. Packets will start scrolling immediately.`,
  },
  {
    heading: 'Step 2: Apply a Filter',
    content: `To focus only on HTTP traffic, enter this in the filter bar:

tcp.port == 80

Press Enter. This removes all unrelated traffic and shows only HTTP.`,
  },
  {
    heading: 'Step 3: Generate HTTP Traffic',
    content: `Open your browser. In the address bar, type: http://neverssl.com

Make sure it says http:// and there is no lock icon. Refresh the page 2–3 times. Return to Wireshark.`,
  },
  {
    heading: 'Step 4: Inspect the Traffic',
    content: `You should now see packets appear. Look for lines labeled GET and HTTP.

Click one of the GET packets. In the middle pane, expand "Hypertext Transfer Protocol". You should see something like:

GET / HTTP/1.1
Host: neverssl.com
User-Agent: Mozilla/5.0...

This is plaintext.`,
  },
  {
    heading: 'Step 5: Follow the Full Conversation',
    content: `Right-click on one HTTP packet. Select Follow, then TCP Stream. A new window opens.

You will see the full HTTP request, the server response, and all readable text. Everything is visible. This is exactly what an attacker could see if traffic is unencrypted.`,
  },
  {
    heading: 'Part 2: Compare with HTTPS',
    content: `Now we demonstrate encryption.`,
  },
  {
    heading: 'Step 1: Clear the Filter',
    content: `Change the filter to:

tcp.port == 443

Press Enter.`,
  },
  {
    heading: 'Step 2: Visit an HTTPS Site',
    content: `Go to https://google.com (or any secure site).`,
  },
  {
    heading: 'Step 3: Observe the Difference',
    content: `Click a packet. Instead of readable HTTP, you will see: Transport Layer Security; Application Data; Encrypted Application Data.

Right-click and choose Follow TCP Stream. You will see unreadable ciphertext — random characters. You cannot see passwords, headers, cookies, or content. This is encryption in action.`,
  },
  {
    heading: 'Key Comparison',
    content: `HTTP (Port 80): Readable — Yes. Encrypted — No. Vulnerable to MITM reading — Yes. Shows GET headers — Yes.

HTTPS (Port 443): Readable — No. Encrypted — Yes. Vulnerable to MITM reading — No (if properly configured). Shows GET headers — No.`,
  },
  {
    heading: 'Why Modern Browsers Force HTTPS',
    content: `Modern browsers often auto-upgrade to HTTPS, warn about insecure connections, and block mixed content.

If HTTP automatically redirects: ensure you typed http://; temporarily disable HTTPS-only mode (for lab only); use neverssl.com (most reliable).`,
  },
  {
    heading: 'Discussion: How MITM Relates',
    content: `If someone performs ARP poisoning, DNS spoofing, or evil twin Wi-Fi, they could see exactly what we just saw in HTTP.

But if traffic is encrypted with TLS, they see only ciphertext. Encryption defeats passive interception.`,
  },
  {
    heading: 'Legal and Ethical Reminder (End of Lab)',
    content: `Wireshark is a diagnostic tool used by network engineers, security analysts, and incident responders. It is not a hacking tool by itself. The difference between ethical use and illegal use is permission.

Never capture traffic on public Wi-Fi, on networks you do not control, or without authorization.`,
  },
  {
    heading: 'Lab Conclusion',
    content: `Students should now understand: HTTP sends data in clear text; anyone on-path can read it; HTTPS encrypts data; encryption prevents eavesdropping; MITM relies on weak or unencrypted channels.`,
  },
  {
    heading: 'Optional Instructor Extension',
    content: `After lab, ask: Why is HTTPS critical on public Wi-Fi? What happens if a website misconfigures TLS? Why are certificate warnings important?

This transitions perfectly into TLS, certificates, HSTS, and secure cookies.`,
  },
];

/** Install steps by platform: pick one to show in the lab UI. */
export const LAB3_INSTALL_PLATFORMS = {
  windows: {
    title: 'Windows',
    content: `On the download page, under "Windows", click the "Installer" link (e.g. "64-bit") to download the .exe file.

Run the downloaded installer. When prompted, allow it to run with administrator rights. Click Next through the wizard. On the "Choose Components" screen you can leave the default options (Wireshark and the usual components). When asked, install WinPcap or Npcap if the installer offers it — this is required for capturing packets on Windows. Complete the installation with Next and Finish. Restart your computer if the installer suggests it. After that, open Wireshark from the Start menu.`,
  },
  mac: {
    title: 'macOS',
    content: `On the download page, under "macOS", download the .dmg file for your Mac (Intel or Apple Silicon, as appropriate).

Open the .dmg file, then drag the Wireshark app into your Applications folder. The first time you open Wireshark, right-click the app and choose Open (or use System Settings → Privacy & Security) and confirm opening. You may be asked to install Xcode Command Line Tools or ChmodBPF — follow the prompts so Wireshark can capture packets.`,
  },
  linux: {
    title: 'Linux',
    content: `On the download page, use the "Source" or the distribution-specific instructions, or install from your package manager:

Debian / Ubuntu: Open a terminal and run: sudo apt update, then sudo apt install wireshark. When asked whether non-superusers should be allowed to capture packets, choose Yes if you want to run Wireshark without sudo (recommended for this lab).

Fedora / RHEL: Run sudo dnf install wireshark (or sudo yum install wireshark on older RHEL).

After installation, start Wireshark from your application menu or by typing wireshark in a terminal. You may need to add your user to the wireshark group: sudo usermod -aG wireshark $USER, then log out and back in.`,
  },
} as const;

export const LAB3_INSTALL_VERIFY =
  'When you launch Wireshark, you should see a list of network interfaces (e.g. Wi-Fi, Ethernet). If you see that list, Wireshark is installed correctly. If capture fails, ensure you are running with the required privileges (administrator on Windows, or your user in the wireshark group / with appropriate permissions on macOS and Linux).';

/** Raw string form for any legacy or export use (no emojis). */
export const LAB3_INSTRUCTIONS = LAB3_SECTIONS.map(
  (s) => `${s.heading}\n\n${s.content}`
).join('\n\n---\n\n');
