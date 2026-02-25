# Linux Basics — Video Scripts

## Welcome to Linux
- **Hook:** Why Linux is the backbone of cybersecurity.
- **Explain:** History, distros, open-source ethos, where Linux runs today.
- **Demo:** Show a few popular distros and a running terminal.
- **Recap:** Linux fluency is your foundation for all security work.

## Linux Distributions Explained
- **Hook:** Picking the right distro saves you headaches later.
- **Explain:** Debian/Ubuntu vs RHEL/CentOS vs Kali; package managers.
- **Demo:** Show package managers on Ubuntu and CentOS.
- **Recap:** Choose a distro aligned to your goal (server, desktop, security).

## Setting Up Your Virtual Environment
- **Hook:** Safe sandboxes let you break things without fear.
- **Explain:** VirtualBox/VMware basics, VM resources, networking modes.
- **Demo:** Create a VM, set CPU/RAM, enable networking, install tools.
- **Recap:** A properly sized VM keeps labs smooth and realistic.

## Understanding the Terminal
- **Hook:** The terminal is your superpower.
- **Explain:** Shell vs terminal, bash/zsh, prompt anatomy, navigation.
- **Demo:** Open terminal, show prompt pieces, switch shells.
- **Recap:** Comfort in terminal accelerates every security task.

## Essential Navigation Commands
- **Hook:** Move anywhere fast without a GUI.
- **Explain:** pwd, ls, cd, mkdir, rmdir; flags and man pages.
- **Demo:** Navigate a directory tree; use ls -la and man ls.
- **Recap:** Navigation + help pages = speed and self-sufficiency.

## Lab: Terminal Navigation Practice (optional video bumper)
- **Explain:** What learners will practice and success criteria.
- **Recap:** Encourage pausing and replaying demo steps.

## The Linux File System Hierarchy
- **Hook:** Know where everything lives.
- **Explain:** /bin, /etc, /home, /var, /usr, /opt, /tmp; why separation matters.
- **Demo:** Walk through with tree/find; show config vs binaries vs logs.
- **Recap:** File system intuition helps troubleshooting.

## File Operations: Create, Read, Edit
- **Hook:** Fast file edits beat slow GUIs.
- **Explain:** touch, cat, less/more, head/tail; nano/vim basics.
- **Demo:** Create/read files; open nano; show save/exit.
- **Recap:** Read safely before you write; know quick editors.

## Copy, Move, and Delete Files
- **Hook:** One typo can delete prod—be careful.
- **Explain:** cp, mv, rm (-r, -i), wildcards; safety patterns.
- **Demo:** Copy/move directories; safe deletes with -i; glob examples.
- **Recap:** Slow is smooth—validate before destructive commands.

## Finding Files and Content
- **Hook:** Find anything fast.
- **Explain:** find, locate, which/whereis; grep basics and regex starter.
- **Demo:** find by name/size/type; grep patterns in logs.
- **Recap:** Searching is half of troubleshooting; practice filters.

## Understanding Users and Groups
- **Hook:** Identities are your first control.
- **Explain:** UID/GID, primary/secondary groups, root vs sudo.
- **Demo:** id, whoami, /etc/passwd, /etc/group; sudo basics.
- **Recap:** Principle of least privilege starts with accounts.

## User Management Commands
- **Hook:** Create and manage identities responsibly.
- **Explain:** useradd/usermod/userdel, groupadd, passwd policies.
- **Demo:** Create users, set passwords, add to groups.
- **Recap:** Always track who gets what access and why.

## File Permissions Deep Dive
- **Hook:** Permissions stop accidental and malicious access.
- **Explain:** rwx, owner/group/other, octal vs symbolic.
- **Demo:** chmod 755/644, symbolic changes, view with ls -l.
- **Recap:** Read permissions before changing them.

## chmod, chown, and chgrp
- **Hook:** Correct ownership prevents surprises.
- **Explain:** Ownership model; recursive changes; common pitfalls.
- **Demo:** chown user:group paths; chmod -R carefully.
- **Recap:** Validate with ls -l after changes.

## Special Permissions: SUID, SGID, Sticky Bit
- **Hook:** Powerful bits that need respect.
- **Explain:** What each bit does; security implications.
- **Demo:** Show /usr/bin/passwd SUID; sticky on /tmp.
- **Recap:** Use sparingly and document why.

## Package Management Basics
- **Hook:** Safe installs keep systems stable.
- **Explain:** apt vs yum/dnf; repos, keys, update/upgrade.
- **Demo:** apt update/upgrade/install; show logs.
- **Recap:** Update, verify, then install; prefer official repos.

## System Updates and Maintenance
- **Hook:** Patching is security 101.
- **Explain:** Update cadence, unattended upgrades, changelogs.
- **Demo:** Schedule updates; check versions before/after.
- **Recap:** Regular patching reduces exploit windows.

## Process Management Basics
- **Hook:** Know what’s running and why.
- **Explain:** ps, top/htop, foreground/background, signals.
- **Demo:** Start a process, send SIGTERM, view in top.
- **Recap:** Gentle stops first; SIGKILL as last resort.

## System Information Commands
- **Hook:** Quick profiling avoids guesswork.
- **Explain:** uname, hostnamectl, lscpu, free, df/du.
- **Demo:** Run commands and interpret outputs.
- **Recap:** Baseline the system before tuning it.





