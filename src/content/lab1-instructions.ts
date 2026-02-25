/**
 * Lab 1 (Brute Force — Weak vs Strong) instructions.
 * Shown on the Practice Lab page and in the VM as brief.txt for Lesson 1 (c-fab-1).
 */
export const LAB1_INSTRUCTIONS = `LAB 1: Brute Force — Weak vs Strong Password

OBJECTIVE
Use the AKT VM to simulate a brute-force password attack. You will create a wordlist, run Part 1 (weak password) to see a breach, inspect the target's folder (including an encrypted file), then run Part 2 (strong password) to see the attack blocked. No real systems are attacked—this is a controlled simulation.

WHY THIS MATTERS
Weak or guessable passwords are one of the main ways accounts get compromised. Attackers use wordlists and automated tools to try thousands of passwords. This lab shows how quickly a weak password fails and how a strong password plus lockout can stop the attack. You will also see that encryption protects data even after an account is breached.

STEPS

1. Launch the AKT VM and sign in (akt / 1234). You will see the desktop with Folder Structure, Brute Force Lab, and Notes.

2. Create the wordlist: Open Folder Structure. Create a new file named wordlist.txt. Use the "Copy list" button to paste the starter wordlist (it includes "password" and other common candidates). Save the file.

3. Run Part 1 (weak password): Open Brute Force Lab. The target account password for this lab is fixed to "password". Click "Run Part 1 (weak password)". The simulation will try each wordlist entry; when it tries "password", the account is compromised. Watch the Attack Progress and Live attempt log. You will see "Access gained".

4. Inspect the breach: After the breach, the Brute Force app shows the target's folder structure (Documents → confidential). You will see aktEncrypted.enc—this file is encrypted; even with account access, its content cannot be read without the decryption key. Data remains protected.

5. Run Part 2 (strong password): Click "Run Part 2 (strong password)". The target now uses a strong password not in your wordlist. The simulation will run until lockout; no access is gained. Compare with Part 1.

6. Reflect: In your own words, summarize (1) what the attacker did in both runs, (2) why the weak-password account failed, (3) how the strong password and lockout prevented compromise, and (4) why the encrypted file stayed protected after the Part 1 breach.

TAKEAWAY
Weak passwords enable brute-force compromise; strong passwords and account lockout block it. Encryption protects data even when an account is breached.`;
