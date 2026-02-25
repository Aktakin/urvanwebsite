/**
 * Lab 2 (Public WiFi — What You're Exposed To) instructions.
 * Shown on the Practice Lab page and in the VM as brief.txt for Lesson 2 (c-fab-2).
 */
export const LAB2_INSTRUCTIONS = `LAB 2: Public WiFi — What You're Exposed To

OBJECTIVE
Simulate connecting to a public WiFi network in the AKT Virtual Machine and see exactly what you are exposed to when you join an untrusted network. No real WiFi or internet is used—everything runs inside the VM.

WHY THIS MATTERS
Public WiFi at cafes, airports, hotels, and libraries is convenient but often insecure. Traffic can be observed by others on the same network, fake "evil twin" hotspots can steal credentials, and unencrypted data can be captured. This lab shows you those risks in a safe, controlled way.

STEPS

1. Launch the AKT VM and sign in (akt / 1234). You will see the desktop with WiFi, Notes, and Folder Structure.

2. Open the WiFi app. You will see a list of simulated networks, including a public option such as "Public_WiFi_CoffeeShop" or "Airport_Free_WiFi".

3. Select the public WiFi network and click Connect. The VM will simulate joining that network. Once connected, the app shows your connection status.

4. Review the "What you are exposed to" section. After connecting, this panel becomes visible and lists real-world risks:
   - Traffic visible to others: Unencrypted HTTP and DNS can be seen by anyone on the same network.
   - Evil twin risk: Attackers can set up fake hotspots with similar names to steal passwords.
   - Session hijacking: Cookies or tokens sent over the network could be captured.
   - Malware and redirects: Rogue hotspots can redirect you to phishing or malware sites.

5. Reflect: In your own words, summarize the risks and what you can do in real life to stay safer (e.g. use a VPN, only use HTTPS, avoid banking or email login on public WiFi).

TAKEAWAY
Connecting to public WiFi exposes you to observation and abuse unless you protect yourself. Use HTTPS everywhere, avoid sensitive logins on public WiFi, or use a trusted VPN.`;
