'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Users, 
  Star, 
  Clock, 
  BookOpen,
  Play,
  CheckCircle,
  Lock,
  ChevronDown,
  ChevronRight,
  FileText,
  FlaskConical,
  HelpCircle,
  ClipboardList,
  Award,
  User
} from 'lucide-react';
import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { getCourseByIdWithModule, getCourseOutline } from '@/data/courses';
import { useAuthStore } from '@/store/authStore';
import { useCourseStore } from '@/store/courseStore';
import { getCfabEmbedSrc, hasCfabEmbedLesson } from '@/lib/cfabProtectedStreams';
// Lazy load VideoPlayer for better performance
const VideoPlayer = dynamic(() => import('@/components/VideoPlayer').then(mod => ({ default: mod.VideoPlayer })), {
  loading: () => (
    <div className="aspect-video bg-black rounded-2xl flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-urvan-500/30 border-t-urvan-500 rounded-full animate-spin" />
    </div>
  ),
  ssr: false,
});
const LockedStreamPlayer = dynamic(
  () => import('@/components/LockedStreamPlayer').then((mod) => ({ default: mod.LockedStreamPlayer })),
  {
    loading: () => (
      <div className="aspect-video bg-black rounded-2xl flex items-center justify-center border border-white/10">
        <div className="w-16 h-16 border-4 border-urvan-500/30 border-t-urvan-500 rounded-full animate-spin" />
      </div>
    ),
    ssr: false,
  }
);

const lessonTypeIcons: Record<string, any> = {
  video: Play,
  lab: FlaskConical,
  quiz: HelpCircle,
  assignment: ClipboardList,
};

const lessonTypeColors: Record<string, string> = {
  video: 'text-urvan-300 bg-urvan-500/20',
  lab: 'text-green-400 bg-green-500/20',
  quiz: 'text-yellow-400 bg-yellow-500/20',
  assignment: 'text-purple-400 bg-purple-500/20',
};

type LabStep = {
  title: string;
  instruction: string;
  command: string;
};

type LabGuide = {
  title: string;
  summary: string;
  objective: string;
  terminalUrl: string;
  steps: LabStep[];
  validation: string[];
};

const BROWSER_TERMINAL_URL = 'https://www.onlinegdb.com/online_bash_shell';
type LabBlueprint = Pick<LabGuide, 'objective' | 'steps' | 'validation'>;

const getTargetActivityCount = (lesson: any): number => {
  if (!lesson) return 5;
  if (lesson.type === 'assignment') return 8;
  if (lesson.type === 'lab') return 8;
  if (lesson.type === 'quiz') return 6;
  return 5;
};

const hasAny = (value: string, keywords: string[]) => keywords.some((keyword) => value.includes(keyword));

const sanitizeSlug = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'topic';

const extendGuideSteps = (
  guide: LabGuide,
  lessonTopic: string,
  targetCount: number,
  track: 'linux' | 'cyber'
): LabGuide => {
  if (guide.steps.length >= targetCount) return guide;

  const slug = sanitizeSlug(lessonTopic);
  const extraSteps: LabStep[] = [];
  for (let i = guide.steps.length + 1; i <= targetCount; i += 1) {
    const scenarioLabel = track === 'linux' ? 'Hardening Drill' : 'Threat Scenario Drill';
    extraSteps.push({
      title: `Activity ${i} - ${scenarioLabel}: ${lessonTopic}`,
      instruction:
        track === 'linux'
          ? 'Re-run this topic in a stricter operational scenario: verify assumptions, execute carefully, and document exactly why your final output is secure.'
          : 'Apply this cybersecurity concept in a realistic scenario, collect evidence, and document your decision process as if reporting to a security lead.',
      command:
        track === 'linux'
          ? `echo "linux-scenario-${i} for ${slug}" >> ~/urvan-labs/${slug}-journal.txt && tail -n 3 ~/urvan-labs/${slug}-journal.txt`
          : `mkdir -p ~/urvan-labs/reports && echo "scenario-${i}: ${lessonTopic}" >> ~/urvan-labs/reports/${slug}-evidence.md && tail -n 3 ~/urvan-labs/reports/${slug}-evidence.md`
    });
  }

  return {
    ...guide,
    steps: [...guide.steps, ...extraSteps],
  };
};

const getCyberTopicBlueprint = (lessonTopic: string, lessonSummary: string): LabBlueprint => {
  const lowerTopic = lessonTopic.toLowerCase();
  const slug = sanitizeSlug(lessonTopic);

  if (hasAny(lowerTopic, ['phishing', 'social engineering', 'email'])) {
    return {
      objective:
        'Build strong phishing detection instincts by analyzing sender identity, link behavior, language signals, and response procedures.',
      steps: [
        {
          title: 'Activity 1 - Build a phishing triage workspace',
          instruction:
            'Create a workspace to store suspicious-message observations. Organizing evidence first improves analyst consistency and reduces missed indicators.',
          command: `mkdir -p ~/urvan-labs/phishing/${slug} && cd ~/urvan-labs/phishing/${slug}`
        },
        {
          title: 'Activity 2 - Analyze suspicious indicators checklist',
          instruction:
            'Document key checks (sender domain, urgency language, mismatched links, attachment type) to create a repeatable phishing triage process.',
          command: 'printf "sender_domain\\nurgency_tone\\nlink_mismatch\\nattachment_risk\\n" > indicators.txt && cat indicators.txt'
        },
        {
          title: 'Activity 3 - Simulate link verification workflow',
          instruction:
            'Record a safe process for validating links before clicking. Focus on hover inspection, domain verification, and sandbox-first thinking.',
          command: 'echo "Never click directly. Verify domain and path first." > response-playbook.txt && cat response-playbook.txt'
        },
        {
          title: 'Activity 4 - Draft user-safe response actions',
          instruction:
            'Define exact user actions when a phishing message is suspected: report, isolate, do not reply, and reset credentials if interaction occurred.',
          command: 'printf "report_to_security\\nquarantine_message\\nreset_credentials_if_compromised\\n" > actions.txt && cat actions.txt'
        },
        {
          title: 'Activity 5 - Produce phishing incident note',
          instruction:
            'Create a short analyst note summarizing observed risk indicators and recommended containment actions.',
          command: `echo "Phishing triage summary for ${lessonTopic}: high-risk indicators identified, escalation recommended." > incident-note.md && cat incident-note.md`
        }
      ],
      validation: [
        'You can identify at least 4 phishing indicators confidently.',
        'You can explain safe link-handling steps without guessing.',
        'You documented escalation and user-protection actions.',
        'You produced evidence-based incident notes.',
        'You can repeat this process for new suspicious emails.'
      ]
    };
  }

  if (hasAny(lowerTopic, ['password', '2fa', 'mfa', 'authentication', 'authorization'])) {
    return {
      objective:
        'Translate account security principles into actionable controls for passwords, MFA, and access governance.',
      steps: [
        {
          title: 'Activity 1 - Set account security baseline',
          instruction:
            'Create a baseline checklist for password length, uniqueness, and MFA enrollment requirements.',
          command: 'mkdir -p ~/urvan-labs/account-security && cd ~/urvan-labs/account-security && printf "min_length:14\\nunique:true\\nmfa_required:true\\n" > baseline.yml && cat baseline.yml'
        },
        {
          title: 'Activity 2 - Model weak vs strong password policy',
          instruction:
            'Compare weak policy rules against strong standards to understand risk introduced by poor credential hygiene.',
          command: 'printf "weak: reuse+short\\nstrong: unique+long+manager\\n" > policy-compare.txt && cat policy-compare.txt'
        },
        {
          title: 'Activity 3 - Define MFA enforcement workflow',
          instruction:
            'Write a staged plan for enrolling users into MFA while minimizing lockouts and user friction.',
          command: 'printf "phase1-admins\\nphase2-all-staff\\nphase3-external-access\\n" > mfa-rollout.txt && cat mfa-rollout.txt'
        },
        {
          title: 'Activity 4 - Build access review checklist',
          instruction:
            'Create a least-privilege access review checklist to prevent privilege creep over time.',
          command: 'printf "review_roles\\nremove_unused_access\\nverify_owner\\n" > access-review.txt && cat access-review.txt'
        },
        {
          title: 'Activity 5 - Document account hardening actions',
          instruction:
            'Summarize account hardening controls and expected risk reduction outcomes for leadership communication.',
          command: `echo "Account security hardening for ${lessonTopic}: policy strengthened, MFA enforced, access review scheduled." > hardening-summary.md && cat hardening-summary.md`
        }
      ],
      validation: [
        'You can explain why MFA complements passwords.',
        'You can define a beginner-friendly but secure password policy.',
        'You can design staged MFA rollout actions.',
        'You understand least-privilege access review basics.',
        'You can present hardening outcomes clearly.'
      ]
    };
  }

  if (hasAny(lowerTopic, ['firewall', 'network', 'vpn', 'ids', 'ips', 'segmentation', 'acl'])) {
    return {
      objective:
        'Practice defensive network planning by documenting traffic controls, segmentation, and detection-oriented monitoring.',
      steps: [
        {
          title: 'Activity 1 - Map network trust zones',
          instruction:
            'Define user, server, management, and external trust zones. Clear zone boundaries are foundational for effective network defense.',
          command: 'mkdir -p ~/urvan-labs/network-defense && cd ~/urvan-labs/network-defense && printf "users\\nservers\\nmanagement\\nexternal\\n" > zones.txt && cat zones.txt'
        },
        {
          title: 'Activity 2 - Draft baseline allow/deny policy',
          instruction:
            'Create a simple rule matrix showing allowed services and denied defaults between zones.',
          command: 'printf "users->servers:443 allow\\nexternal->management deny\\ndefault deny\\n" > policy.txt && cat policy.txt'
        },
        {
          title: 'Activity 3 - Define monitoring signals',
          instruction:
            'List high-value detection events such as repeated denied flows, unexpected admin access, and suspicious outbound traffic.',
          command: 'printf "repeated_denies\\nunexpected_admin_port\\nnew_external_beaconing\\n" > detection-signals.txt && cat detection-signals.txt'
        },
        {
          title: 'Activity 4 - Build response triggers',
          instruction:
            'Create triage triggers for when alerts should be investigated immediately versus queued for review.',
          command: 'printf "critical: management-access-from-external\\nhigh: repeated-auth-failures\\n" > triage-triggers.txt && cat triage-triggers.txt'
        },
        {
          title: 'Activity 5 - Publish network defense note',
          instruction:
            'Write a concise defensive rationale explaining how segmentation and policy controls reduce lateral movement risk.',
          command: `echo "Network defense brief for ${lessonTopic}: segmented zones + deny-by-default + targeted monitoring." > network-brief.md && cat network-brief.md`
        }
      ],
      validation: [
        'You can explain trust zones and why they matter.',
        'You can describe deny-by-default policy logic.',
        'You identified actionable monitoring signals.',
        'You created practical triage thresholds.',
        'You can connect controls to reduced attack spread.'
      ]
    };
  }

  if (hasAny(lowerTopic, ['incident', 'response', 'monitoring', 'logging', 'siem', 'alert'])) {
    return {
      objective:
        'Build a practical incident response micro-playbook using evidence collection, triage, containment, and post-incident learning.',
      steps: [
        {
          title: 'Activity 1 - Create incident case folder',
          instruction:
            'Prepare folders for timeline, evidence, and remediation notes to keep incident handling structured and auditable.',
          command: 'mkdir -p ~/urvan-labs/incident/{timeline,evidence,actions} && ls -la ~/urvan-labs/incident'
        },
        {
          title: 'Activity 2 - Record timeline events',
          instruction:
            'Document event chronology (detection, triage, containment) with timestamps to support investigation quality.',
          command: 'date > ~/urvan-labs/incident/timeline/events.log && echo "alert_received" >> ~/urvan-labs/incident/timeline/events.log && cat ~/urvan-labs/incident/timeline/events.log'
        },
        {
          title: 'Activity 3 - Define containment actions',
          instruction:
            'List immediate containment steps that reduce attacker persistence and data exposure.',
          command: 'printf "isolate_host\\nrevoke_compromised_tokens\\nblock_ioc\\n" > ~/urvan-labs/incident/actions/containment.txt && cat ~/urvan-labs/incident/actions/containment.txt'
        },
        {
          title: 'Activity 4 - Prepare communication summary',
          instruction:
            'Create a concise status summary that communicates risk, actions taken, and next steps to stakeholders.',
          command: `echo "Incident status for ${lessonTopic}: triage complete, containment underway, forensics pending." > ~/urvan-labs/incident/actions/status.md && cat ~/urvan-labs/incident/actions/status.md`
        },
        {
          title: 'Activity 5 - Capture lessons learned',
          instruction:
            'Write at least three lessons learned to improve detection rules and response readiness.',
          command: 'printf "improve-detection\\nrefine-playbook\\npractice-drills\\n" > ~/urvan-labs/incident/actions/lessons.txt && cat ~/urvan-labs/incident/actions/lessons.txt'
        }
      ],
      validation: [
        'You can document a clear incident timeline.',
        'You can propose practical containment steps.',
        'You can produce concise stakeholder updates.',
        'You captured post-incident improvements.',
        'You understand response lifecycle basics.'
      ]
    };
  }

  if (hasAny(lowerTopic, ['script', 'python', 'bash', 'automation', 'api', 'regex'])) {
    return {
      objective:
        'Build security automation habits by designing reproducible scripts, handling errors safely, and capturing useful outputs.',
      steps: [
        {
          title: 'Activity 1 - Initialize automation workspace',
          instruction:
            'Create folders for scripts, logs, and output data. Structured script projects reduce operational mistakes.',
          command: 'mkdir -p ~/urvan-labs/automation/{scripts,logs,output} && ls -la ~/urvan-labs/automation'
        },
        {
          title: 'Activity 2 - Create baseline script template',
          instruction:
            'Build a script scaffold with predictable logging and exit behavior.',
          command: 'printf "#!/usr/bin/env bash\\nset -euo pipefail\\necho \\"automation-start\\"\\n" > ~/urvan-labs/automation/scripts/run.sh && chmod +x ~/urvan-labs/automation/scripts/run.sh && cat ~/urvan-labs/automation/scripts/run.sh'
        },
        {
          title: 'Activity 3 - Produce structured output',
          instruction:
            'Generate structured output that can be consumed by analysts or dashboards.',
          command: 'printf "{\\"lesson\\":\\"automation\\",\\"status\\":\\"ok\\"}\\n" > ~/urvan-labs/automation/output/result.json && cat ~/urvan-labs/automation/output/result.json'
        },
        {
          title: 'Activity 4 - Simulate error-handling decision',
          instruction:
            'Document expected fallback behavior when an API or command fails.',
          command: 'echo "on_error: log -> retry -> alert" > ~/urvan-labs/automation/logs/error-policy.txt && cat ~/urvan-labs/automation/logs/error-policy.txt'
        },
        {
          title: 'Activity 5 - Write automation deployment note',
          instruction:
            'Summarize how this automation can be scheduled and monitored safely.',
          command: `echo "Automation note for ${lessonTopic}: script baseline ready, outputs structured, error policy defined." > ~/urvan-labs/automation/output/deployment-note.md && cat ~/urvan-labs/automation/output/deployment-note.md`
        }
      ],
      validation: [
        'You created a repeatable automation workspace.',
        'You used safer script defaults (`set -euo pipefail`).',
        'You produced structured output for downstream tools.',
        'You planned fallback behavior for failures.',
        'You can explain safe automation deployment basics.'
      ]
    };
  }

  if (hasAny(lowerTopic, ['cloud', 'iam', 'kms', 'encryption', 'vpc', 'guardduty', 'shared responsibility'])) {
    return {
      objective:
        'Practice cloud security planning through identity governance, exposure controls, and detection readiness.',
      steps: [
        {
          title: 'Activity 1 - Define cloud responsibility map',
          instruction:
            'Document provider-managed versus customer-managed responsibilities to avoid control gaps.',
          command: 'mkdir -p ~/urvan-labs/cloud && cd ~/urvan-labs/cloud && printf "provider:infra\\ncustomer:identity,data,config\\n" > responsibility-map.txt && cat responsibility-map.txt'
        },
        {
          title: 'Activity 2 - Draft least-privilege IAM rules',
          instruction:
            'Create role descriptions with only required actions, resources, and conditions.',
          command: 'printf "role:analyst -> read-logs only\\nrole:admin -> change-control required\\n" > iam-baseline.txt && cat iam-baseline.txt'
        },
        {
          title: 'Activity 3 - Record exposure review checklist',
          instruction:
            'List checks for public buckets, open security groups, and unmanaged keys.',
          command: 'printf "public-storage\\nopen-management-ports\\nunrotated-keys\\n" > exposure-checklist.txt && cat exposure-checklist.txt'
        },
        {
          title: 'Activity 4 - Define detection coverage',
          instruction:
            'Specify high-value audit events and ownership for triage actions.',
          command: 'printf "root-login-alert\\npolicy-change-alert\\nnew-admin-user-alert\\n" > detection-coverage.txt && cat detection-coverage.txt'
        },
        {
          title: 'Activity 5 - Publish cloud hardening brief',
          instruction:
            'Summarize identity, network, data, and monitoring controls in one actionable brief.',
          command: `echo "Cloud hardening brief for ${lessonTopic}: IAM tightened, exposure checks defined, detections mapped." > cloud-brief.md && cat cloud-brief.md`
        }
      ],
      validation: [
        'You can explain shared responsibility clearly.',
        'You mapped least-privilege IAM principles.',
        'You identified critical exposure checks.',
        'You defined actionable detection events.',
        'You can summarize cloud hardening priorities.'
      ]
    };
  }

  if (hasAny(lowerTopic, ['android', 'mobile', 'apk', 'tls pinning', 'keystore', 'mobsf', 'frida'])) {
    return {
      objective:
        'Translate mobile security theory into practical review steps for app components, data handling, and runtime protections.',
      steps: [
        {
          title: 'Activity 1 - Build mobile assessment checklist',
          instruction:
            'Prepare a checklist covering permissions, storage, transport security, and runtime protections.',
          command: 'mkdir -p ~/urvan-labs/mobile && cd ~/urvan-labs/mobile && printf "permissions\\nstorage\\nnetwork\\nruntime\\n" > mobile-checklist.txt && cat mobile-checklist.txt'
        },
        {
          title: 'Activity 2 - Document sensitive data flows',
          instruction:
            'Map where sensitive data is collected, stored, transmitted, and logged.',
          command: 'printf "collect->process->store->transmit\\n" > data-flow.txt && cat data-flow.txt'
        },
        {
          title: 'Activity 3 - Define transport security checks',
          instruction:
            'List checks for certificate validation, pinning strategy, and fallback behavior.',
          command: 'printf "tls-validation\\npinning\\nno-insecure-fallback\\n" > transport-checks.txt && cat transport-checks.txt'
        },
        {
          title: 'Activity 4 - Capture analysis findings format',
          instruction:
            'Create a findings template with severity, impact, evidence, and remediation.',
          command: 'printf "title\\nseverity\\nimpact\\nevidence\\nremediation\\n" > findings-template.txt && cat findings-template.txt'
        },
        {
          title: 'Activity 5 - Write mobile hardening summary',
          instruction:
            'Summarize immediate controls to reduce data leakage and app abuse risks.',
          command: `echo "Mobile security summary for ${lessonTopic}: priority hardening controls documented." > mobile-summary.md && cat mobile-summary.md`
        }
      ],
      validation: [
        'You can explain key mobile threat areas.',
        'You mapped sensitive data lifecycle clearly.',
        'You defined transport security checks.',
        'You prepared actionable finding format.',
        'You produced a mobile hardening summary.'
      ]
    };
  }

  if (hasAny(lowerTopic, ['vulnerability', 'exploit', 'cve', 'recon', 'enumeration', 'metasploit', 'privilege escalation'])) {
    return {
      objective:
        'Practice a safe vulnerability workflow from scope and recon to validation and remediation reporting.',
      steps: [
        {
          title: 'Activity 1 - Define engagement scope and safety',
          instruction:
            'Document scope boundaries and safety constraints before any scanning or exploitation activity.',
          command: 'mkdir -p ~/urvan-labs/vuln-assessment && cd ~/urvan-labs/vuln-assessment && printf "scope:lab-only\\nno-production\\n" > scope.txt && cat scope.txt'
        },
        {
          title: 'Activity 2 - Build reconnaissance checklist',
          instruction:
            'Create a recon checklist to structure discovery and avoid ad-hoc noisy scanning.',
          command: 'printf "host-discovery\\nservice-enum\\nversion-check\\n" > recon-checklist.txt && cat recon-checklist.txt'
        },
        {
          title: 'Activity 3 - Record validation evidence format',
          instruction:
            'Define what constitutes valid evidence for a real finding versus false positive.',
          command: 'printf "proof-of-impact\\nrepro-steps\\naffected-asset\\n" > validation-evidence.txt && cat validation-evidence.txt'
        },
        {
          title: 'Activity 4 - Draft remediation decision matrix',
          instruction:
            'Map vulnerabilities to remediation options based on risk and operational complexity.',
          command: 'printf "critical:patch-immediate\\nmedium:scheduled-fix\\nlow:monitor\\n" > remediation-matrix.txt && cat remediation-matrix.txt'
        },
        {
          title: 'Activity 5 - Publish assessment summary',
          instruction:
            'Create a concise report summary covering findings, business impact, and next remediation steps.',
          command: `echo "Assessment summary for ${lessonTopic}: validated findings with remediation priorities." > assessment-summary.md && cat assessment-summary.md`
        }
      ],
      validation: [
        'You understand safe scope and rules of engagement basics.',
        'You can structure reconnaissance logically.',
        'You can distinguish evidence-backed findings.',
        'You created risk-aware remediation mapping.',
        'You can summarize assessment outcomes clearly.'
      ]
    };
  }

  return {
    objective:
      'Convert this lesson into practical cybersecurity actions by creating evidence, validation checkpoints, and a concise implementation summary.',
    steps: [
      {
        title: `Activity 1 - Setup practice workspace for ${lessonTopic}`,
        instruction:
          'Create a lesson-specific workspace so your outputs and notes are traceable to this exact topic.',
        command: `mkdir -p ~/urvan-labs/${slug} && cd ~/urvan-labs/${slug}`
      },
      {
        title: 'Activity 2 - Extract core security controls',
        instruction:
          'List the most important controls from this lesson in one file to guide implementation focus.',
        command: `printf "control-1\\ncontrol-2\\ncontrol-3\\n" > ${slug}-controls.txt && cat ${slug}-controls.txt`
      },
      {
        title: 'Activity 3 - Define verification strategy',
        instruction:
          'Write how you will verify each control is correctly implemented and not just assumed.',
        command: `printf "verify-control-1\\nverify-control-2\\nverify-control-3\\n" > ${slug}-verification.txt && cat ${slug}-verification.txt`
      },
      {
        title: 'Activity 4 - Capture potential failure points',
        instruction:
          'Identify likely misconfigurations or mistakes beginners might make and how to catch them.',
        command: `printf "failure-1\\nfailure-2\\nfailure-3\\n" > ${slug}-risks.txt && cat ${slug}-risks.txt`
      },
      {
        title: 'Activity 5 - Publish topic implementation note',
        instruction:
          'Create a short note describing what should be implemented first, why it matters, and what success looks like.',
        command: `echo "Implementation note for ${lessonTopic}: prioritized controls and validation plan ready." > ${slug}-implementation.md && cat ${slug}-implementation.md`
      }
    ],
    validation: [
      'You defined control, verification, and risk checkpoints.',
      'You produced clear lesson-specific evidence files.',
      'You can explain implementation priorities.',
      'You can identify likely beginner mistakes early.',
      'You can repeat this workflow for similar topics.'
    ]
  };
};

const getLabGuide = (courseTitle: string, lesson: any): LabGuide => {
  const lessonTitle = (lesson?.title || '').toLowerCase();
  const isLinuxTrack = courseTitle.toLowerCase().includes('linux');
  const lessonTopic = lesson?.title || 'Core Cybersecurity Topic';
  const lessonSummary = lesson?.description || 'Hands-on reinforcement for the selected lesson.';

  const targetActivityCount = getTargetActivityCount(lesson);

  const baseGuide: LabGuide = {
    title: `Lab Guide: ${lesson?.title || 'Cybersecurity Practice Session'}`,
    summary: `This lab is synchronized to "${lessonTopic}" and converts theory into practical actions. ${lessonSummary}`,
    objective:
      'Complete all activities in sequence: understand the concept, execute commands exactly, verify output, troubleshoot one issue, and document lessons learned.',
    terminalUrl: BROWSER_TERMINAL_URL,
    steps: [
      {
        title: `Activity 1 - Topic Orientation for ${lessonTopic}`,
        instruction:
          'Create a dedicated workspace for this topic and confirm your current context. This ensures every practice file and command for this lesson is grouped in one place and easy to review later.',
        command: 'mkdir -p ~/urvan-labs && cd ~/urvan-labs'
      },
      {
        title: 'Activity 2 - Baseline Environment Check',
        instruction:
          'Capture your environment state before making changes. Record the current path, user, and system details so you can compare before/after behavior while practicing.',
        command: 'pwd && whoami && uname -a && date'
      },
      {
        title: `Activity 3 - Guided Practice for ${lessonTopic}`,
        instruction:
          'Execute the core command sequence for this topic exactly as shown. Observe the output line by line and identify which part of the result proves the task succeeded.',
        command: 'ls -la'
      },
      {
        title: 'Activity 4 - Verification and Troubleshooting',
        instruction:
          'Run a verification command to confirm your work is correct. If output is different than expected, adjust one part of your command and retry until it works.',
        command: 'echo "verify" && ls -la'
      },
      {
        title: 'Activity 5 - Reflection and Knowledge Capture',
        instruction:
          'Document what you practiced, one mistake you corrected, and one security best practice learned from this topic. This builds retention and supports progressive learning.',
        command: 'echo "Topic notes: what I ran, what I learned, what to improve." > lesson-notes.txt && cat lesson-notes.txt'
      }
    ],
    validation: [
      `You can explain "${lessonTopic}" in simple beginner-friendly terms.`,
      'You ran all five activities in order and interpreted output correctly.',
      'You can identify at least one common mistake and how to fix it.',
      'You captured short notes that summarize practical takeaways.',
      'You are confident to repeat this lesson without step-by-step help.'
    ]
  };

  if (!isLinuxTrack) {
    const blueprint = getCyberTopicBlueprint(lessonTopic, lessonSummary);
    return extendGuideSteps({
      ...baseGuide,
      objective: blueprint.objective,
      steps: blueprint.steps,
      validation: blueprint.validation
    }, lessonTopic, targetActivityCount, 'cyber');
  }

  if (lessonTitle.includes('navigation') || lessonTitle.includes('terminal')) {
    return extendGuideSteps({
      ...baseGuide,
      steps: [
        {
          title: 'Activity 1 - Build a structured lab workspace',
          instruction:
            'Create a nested folder hierarchy that represents weekly practice. This teaches how to organize work logically before navigating through it.',
          command: 'mkdir -p ~/urvan-labs/navigation/{week1,week2,notes} && cd ~/urvan-labs/navigation/week1'
        },
        {
          title: 'Activity 2 - Practice relative and absolute paths',
          instruction:
            'Move between folders using both relative and absolute paths. After each movement, verify location so you build directional confidence in terminal navigation.',
          command: 'pwd && cd .. && pwd && cd ~/urvan-labs/navigation/week2 && pwd && cd ~/urvan-labs/navigation/notes && pwd'
        },
        {
          title: 'Activity 3 - Read directory details',
          instruction:
            'List files with details and hidden entries to understand permissions, ownership, and metadata. Focus on what each column means in `ls -la` output.',
          command: 'ls -la ~/urvan-labs/navigation'
        },
        {
          title: 'Activity 4 - Speed up with tab completion',
          instruction:
            'Use tab-completion while changing directories and creating files. This improves command efficiency and reduces syntax mistakes for beginners.',
          command: 'cd ~/urvan-labs/navigation/week1 && touch intro.txt && cd ../notes && touch checklist.txt && ls -la'
        },
        {
          title: 'Activity 5 - Validate navigation mastery',
          instruction:
            'Return to home, re-enter the lab folder, and print the final path. This validates that you can recover orientation even after multiple moves.',
          command: 'cd ~ && cd urvan-labs/navigation/week1 && pwd'
        }
      ],
      validation: [
        'You move confidently with both relative and absolute paths.',
        'You can describe each part of `ls -la` output.',
        'You recover quickly when you navigate to the wrong folder.',
        'You can create and locate files in nested directories.',
        'You can teach basic terminal navigation to another beginner.'
      ]
    }, lessonTopic, targetActivityCount, 'linux');
  }

  if (lessonTitle.includes('file') || lessonTitle.includes('copy') || lessonTitle.includes('move')) {
    return extendGuideSteps({
      ...baseGuide,
      steps: [
        {
          title: 'Activity 1 - Create realistic practice files',
          instruction:
            'Create sample files that represent logs, configuration, and reports. This simulates real cybersecurity analyst workflow on Linux systems.',
          command: 'cd ~/urvan-labs && mkdir -p file-practice && cd file-practice && touch app.log config.yml report.txt'
        },
        {
          title: 'Activity 2 - Build backup and archive flow',
          instruction:
            'Create backup and archive directories, then copy and move files to correct locations. Verify locations to prevent accidental loss of critical artifacts.',
          command: 'mkdir -p backup archive && cp app.log backup/ && mv report.txt archive/'
        },
        {
          title: 'Activity 3 - Validate file state',
          instruction:
            'Inspect the file tree and confirm each file exists where expected. This trains the habit of verification before deletion or escalation.',
          command: 'find . -maxdepth 2 -type f'
        },
        {
          title: 'Activity 4 - Safe cleanup procedure',
          instruction:
            'Remove one temporary file and re-check folder contents. Practice safe deletion by confirming target file before executing remove commands.',
          command: 'rm -f config.yml && ls -la && ls -la archive'
        },
        {
          title: 'Activity 5 - Restore from backup',
          instruction:
            'Recover a file from backup into the working directory. This reinforces core recovery workflows used during incident response and routine operations.',
          command: 'cp backup/app.log ./restored-app.log && ls -la'
        }
      ],
      validation: [
        'You can safely create, move, copy, and remove files.',
        'You verify state before and after every destructive action.',
        'You understand `cp` vs `mv` with confidence.',
        'You can restore files from backup without confusion.',
        'You apply safe file-handling habits consistently.'
      ]
    }, lessonTopic, targetActivityCount, 'linux');
  }

  if (lessonTitle.includes('permission') || lessonTitle.includes('chmod') || lessonTitle.includes('chown')) {
    return extendGuideSteps({
      ...baseGuide,
      steps: [
        {
          title: 'Activity 1 - Inspect default permissions',
          instruction:
            'Create a file and inspect default permissions before changing anything. Understanding baseline access is critical for secure Linux administration.',
          command: 'cd ~/urvan-labs && touch secure.txt && ls -l secure.txt'
        },
        {
          title: 'Activity 2 - Apply strict least-privilege access',
          instruction:
            'Set owner-only read/write permissions and verify the result. This demonstrates practical least-privilege control on sensitive files.',
          command: 'chmod 600 secure.txt && ls -l secure.txt'
        },
        {
          title: 'Activity 3 - Practice symbolic permission mode',
          instruction:
            'Modify permissions with symbolic notation to build flexibility. Compare output with previous step to understand exact permission transitions.',
          command: 'chmod u+x,go-w secure.txt && ls -l secure.txt'
        },
        {
          title: 'Activity 4 - Create team-shared directory permissions',
          instruction:
            'Create a shared folder and assign controlled access. This models collaborative environments where not all users should have equal permissions.',
          command: 'mkdir -p team-share && chmod 770 team-share && ls -ld team-share'
        },
        {
          title: 'Activity 5 - Audit permission posture',
          instruction:
            'Run a quick audit to identify permissive files in your lab directory. This builds defensive thinking and prevents weak file exposure.',
          command: 'find ~/urvan-labs -maxdepth 2 -type f -perm -o+w -ls'
        }
      ],
      validation: [
        'You can read and explain rwx permission strings.',
        'You can switch between numeric and symbolic permission methods.',
        'You apply least privilege on files and directories.',
        'You can identify overly permissive settings quickly.',
        'You understand why weak permissions cause security incidents.'
      ]
    }, lessonTopic, targetActivityCount, 'linux');
  }

  if (lessonTitle.includes('package') || lessonTitle.includes('update')) {
    return extendGuideSteps({
      ...baseGuide,
      steps: [
        {
          title: 'Activity 1 - Refresh repository metadata',
          instruction:
            'Update package metadata before installations. This reduces installation errors and ensures you pull current package information.',
          command: 'sudo apt update'
        },
        {
          title: 'Activity 2 - Inspect package before installing',
          instruction:
            'Review package details first to understand version, dependencies, and source. This develops cautious and informed package management habits.',
          command: 'apt show curl | sed -n "1,12p"'
        },
        {
          title: 'Activity 3 - Install and validate',
          instruction:
            'Install a package and confirm it executes correctly. Always verify functionality after install rather than assuming success.',
          command: 'sudo apt install -y tree && tree --version'
        },
        {
          title: 'Activity 4 - Review installed package records',
          instruction:
            'Confirm package installation status via package listing output. This helps when troubleshooting inconsistent systems across environments.',
          command: 'dpkg -l | grep -E "^ii\\s+tree"'
        },
        {
          title: 'Activity 5 - Simulate safe removal plan',
          instruction:
            'Prepare a rollback plan by checking remove command syntax without immediate execution. This improves operational safety during maintenance.',
          command: 'echo "Rollback command: sudo apt remove -y tree"'
        }
      ],
      validation: [
        'You can update repositories and inspect package metadata confidently.',
        'You verify package installation with command output evidence.',
        'You understand safe install/rollback workflow.',
        'You can identify package state from dpkg output.',
        'You perform maintenance with minimal system risk.'
      ]
    }, lessonTopic, targetActivityCount, 'linux');
  }

  return extendGuideSteps(baseGuide, lessonTopic, targetActivityCount, 'linux');
};

export default function CoursePage() {
  const params = useParams();
  const moduleId = params.moduleId as string;
  const courseId = params.courseId as string;
  const { user } = useAuthStore();
  const { getVideoUrl } = useCourseStore();

  const [activeTab, setActiveTab] = useState<'content' | 'lab' | 'outline' | 'instructor'>('content');
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [selectedLabLesson, setSelectedLabLesson] = useState<string | null>(null);
  const [expandedWeeks, setExpandedWeeks] = useState<number[]>([1]);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const videoSectionRef = useRef<HTMLDivElement>(null);

  const result = getCourseByIdWithModule(courseId);
  const courseOutline = getCourseOutline(courseId);

  if (!result) {
    return (
      <div className="min-h-screen pt-4 sm:pt-6 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-white mb-4">Course Not Found</h1>
          <Link href={`/modules/${moduleId}`} className="text-urvan-200 hover:text-urvan-100">
            ← Back to Module
          </Link>
        </div>
      </div>
    );
  }

  const { course, module } = result;
  const isEnrolled = user?.enrolledCourses.includes(courseId);
  const completedLessons = user?.completedLessons || [];
  const firstLessonId = course.lessons[0]?.id ?? null;

  // Always have a selected lesson so the video area is populated
  useEffect(() => {
    // If nothing selected yet, default to first lesson
    if (!selectedLesson && firstLessonId) {
      setSelectedLesson(firstLessonId);
    }
    if (!selectedLabLesson && firstLessonId) {
      setSelectedLabLesson(firstLessonId);
    }
  }, [selectedLesson, selectedLabLesson, firstLessonId]);

  // When enrollment status changes, ensure the first available lesson stays selected
  useEffect(() => {
    if (firstLessonId && !selectedLesson) {
      setSelectedLesson(firstLessonId);
    }
    if (firstLessonId && !selectedLabLesson) {
      setSelectedLabLesson(firstLessonId);
    }
  }, [isEnrolled, firstLessonId, selectedLesson, selectedLabLesson]);

  const scrollVideoIntoView = useCallback(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        videoSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest',
        });
      });
    });
  }, []);

  const selectLesson = useCallback(
    (lessonId: string) => {
      setSelectedLesson(lessonId);
      scrollVideoIntoView();
    },
    [scrollVideoIntoView]
  );

  const toggleWeek = (week: number) => {
    setExpandedWeeks(prev =>
      prev.includes(week) ? prev.filter(w => w !== week) : [...prev, week]
    );
  };

  const progress = isEnrolled
    ? Math.round(
        (completedLessons.filter(id => course.lessons.some((l: any) => l.id === id)).length /
          course.lessons.length) *
          100
      )
    : 0;

  const selectedLessonData = course.lessons.find((l: any) => l.id === selectedLesson);
  const uploadedLessonVideoUrl =
    selectedLesson ? getVideoUrl(courseId, selectedLesson) : undefined;
  const cfabEmbedSrc =
    selectedLesson && !uploadedLessonVideoUrl
      ? getCfabEmbedSrc(courseId, selectedLesson)
      : null;
  const selectedLabLessonData = course.lessons.find((l: any) => l.id === selectedLabLesson) || selectedLessonData;
  const selectedLabGuide = getLabGuide(course.title, selectedLabLessonData);
  const selectedLabIndex = course.lessons.findIndex((l: any) => l.id === selectedLabLessonData?.id);
  const canAccessLabIndex = (_index: number) => true;
  const previousLabIndex = selectedLabIndex > 0 ? selectedLabIndex - 1 : -1;
  const nextLabIndex = selectedLabIndex >= 0 && selectedLabIndex < course.lessons.length - 1 ? selectedLabIndex + 1 : -1;
  const canGoPreviousLab = previousLabIndex >= 0 && canAccessLabIndex(previousLabIndex);
  const canGoNextLab = nextLabIndex >= 0 && canAccessLabIndex(nextLabIndex);

  const goToLabByIndex = (index: number) => {
    if (index < 0 || index >= course.lessons.length) return;
    if (!canAccessLabIndex(index)) return;
    const nextLesson = course.lessons[index];
    setSelectedLabLesson(nextLesson.id);
    setSelectedLesson(nextLesson.id);
    scrollVideoIntoView();
  };

  return (
    <div className="min-h-screen min-h-[100dvh] pb-12 sm:pb-16 pt-4 sm:pt-6">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full min-w-0">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/courses"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Courses</span>
          </Link>
        </motion.div>

        <div className={`grid gap-6 items-start ${showPlaylist ? 'lg:grid-cols-[2fr_1fr]' : 'lg:grid-cols-1'} min-w-0`}>
          {/* Left column: video and details */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-end"
            >
              <button
                onClick={() => setShowPlaylist((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 min-h-[44px] rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-sm text-gray-200 transition-colors"
              >
                <BookOpen size={16} className="text-urvan-200" />
                <span>{showPlaylist ? 'Hide Playlist' : 'Show Playlist'}</span>
              </button>
            </motion.div>

            {/* Main player area — ref on plain div for reliable scrollIntoView */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div
                ref={videoSectionRef}
                className="scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] md:scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]"
              >
                <Suspense fallback={
                  <div className="aspect-video bg-black rounded-2xl flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-urvan-500/30 border-t-urvan-500 rounded-full animate-spin" />
                  </div>
                }>
                  {cfabEmbedSrc ? (
                    <LockedStreamPlayer
                      src={cfabEmbedSrc}
                      title={selectedLessonData?.title || course.title}
                    />
                  ) : (
                    <VideoPlayer
                      videoUrl={uploadedLessonVideoUrl}
                      title={selectedLessonData?.title || course.title}
                    />
                  )}
                </Suspense>
              </div>
            </motion.div>

            {/* Course header and stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="urvan-card min-w-0 space-y-4 p-4 sm:p-6"
            >
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  course.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                  course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {course.level}
                </span>
                <span className="text-urvan-600 text-sm font-medium">{module.title}</span>
              </div>

              <div>
                <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight break-words">
                  {selectedLessonData ? selectedLessonData.title : course.title}
                </h1>
                <p className="mt-2 text-gray-400">
                  {selectedLessonData ? selectedLessonData.description : course.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <Clock size={16} className="text-urvan-300" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen size={16} className="text-urvan-300" />
                  <span>{course.lessons.length} Lessons</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users size={16} className="text-urvan-300" />
                  <span>{course.totalStudents.toLocaleString()} Students</span>
                </div>
                <div className="flex items-center space-x-2 text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  <span>{course.rating}</span>
                </div>
              </div>

            </motion.div>

            {/* Tabs and details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="urvan-card min-w-0 p-4 sm:p-6"
            >
              <div className="flex flex-col min-[480px]:flex-row gap-2 min-[480px]:gap-1 p-1 rounded-xl mb-4 sm:mb-6 bg-white/5">
                {[
                  { id: 'content', label: 'Course Content' },
                  { id: 'outline', label: 'Course Outline' },
                  { id: 'instructor', label: 'Instructor' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`min-h-[44px] min-[480px]:flex-1 py-2.5 px-3 sm:px-4 rounded-lg text-sm sm:text-base font-medium text-center transition-all ${
                      activeTab === tab.id
                        ? 'bg-urvan-500/30 text-urvan-200'
                        : 'text-gray-400 hover:text-white active:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'content' && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    {course.lessons.map((lesson: any, index: number) => {
                      const Icon = lessonTypeIcons[lesson.type] || Play;
                      const colorClass = lessonTypeColors[lesson.type] || lessonTypeColors.video;
                      const isCompleted = completedLessons.includes(lesson.id);
                      const isLocked = false;
                      const isSelected = selectedLesson === lesson.id;
                      const hasVideo =
                        !!getVideoUrl(courseId, lesson.id) || hasCfabEmbedLesson(courseId, lesson.id);

                      return (
                        <motion.div
                          key={lesson.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.02 }}
                          onClick={() => !isLocked && selectLesson(lesson.id)}
                          className={`group flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer min-w-0 ${
                            isSelected
                              ? 'bg-urvan-500/20 border-urvan-300/50'
                              : isLocked
                              ? 'bg-white/5 border-white/5 opacity-50 cursor-not-allowed'
                              : 'bg-white/5 border-white/10 hover:border-urvan-300/30'
                          }`}
                        >
                          <div className="flex gap-3 items-start min-w-0 flex-1">
                            <div className={`w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center flex-shrink-0`}>
                              {isLocked ? (
                                <Lock size={18} />
                              ) : isCompleted ? (
                                <CheckCircle size={18} className="text-green-400" />
                              ) : (
                                <Icon size={18} />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className={`font-medium text-[15px] sm:text-base break-words ${isSelected ? 'text-urvan-200' : 'text-white'}`}>
                                {index + 1}. {lesson.title}
                              </h4>
                              <p className="text-sm text-gray-500 line-clamp-3 md:line-clamp-none mt-0.5">{lesson.description}</p>
                              {!isLocked && (
                                <div
                                  onClick={(event) => event.stopPropagation()}
                                  className="mt-3 flex flex-wrap gap-2"
                                >
                                  <Link
                                    href={`/modules/${moduleId}/courses/${courseId}/lessons/${lesson.id}/notes`}
                                    className="px-3 py-2 min-h-[40px] inline-flex items-center rounded-md border border-white/20 bg-white/5 text-white hover:bg-white/10 text-xs transition-colors"
                                  >
                                    Notes
                                  </Link>
                                  <Link
                                    href={`/modules/${moduleId}/courses/${courseId}/lessons/${lesson.id}/lab`}
                                    className="px-3 py-2 min-h-[40px] inline-flex items-center rounded-md border border-white/20 bg-white/5 text-white hover:bg-white/10 text-xs transition-colors"
                                  >
                                    Lab Instructions
                                  </Link>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center justify-between sm:justify-end gap-3 sm:ml-auto sm:flex-shrink-0 w-full sm:w-auto border-t border-white/5 sm:border-0 pt-3 sm:pt-0 sm:pl-2">
                            {hasVideo && (
                              <span className="flex items-center space-x-1 text-green-400 text-xs">
                                <Play size={12} fill="currentColor" />
                              </span>
                            )}
                            <span className="text-gray-500 text-sm">{lesson.duration}</span>
                            {isCompleted && !isLocked && <CheckCircle size={18} className="text-green-400" />}
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}

                {activeTab === 'outline' && (
                  <motion.div
                    key="outline"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    {courseOutline.length > 0 ? (
                      courseOutline.map((week) => (
                        <div key={week.week} className="urvan-card overflow-hidden rounded-xl">
                          <button
                            onClick={() => toggleWeek(week.week)}
                            className="w-full flex items-center justify-between gap-3 p-4 hover:bg-white/5 transition-colors min-w-0 text-left"
                          >
                            <div className="flex items-center space-x-3 min-w-0 flex-1">
                              <div className="w-10 h-10 shrink-0 rounded-lg bg-urvan-500/20 flex items-center justify-center text-urvan-200 font-display font-bold">
                                {week.week}
                              </div>
                              <div className="text-left min-w-0">
                                <h4 className="font-semibold text-white">Week {week.week}</h4>
                                <p className="text-gray-400 text-sm break-words">{week.title}</p>
                              </div>
                            </div>
                            {expandedWeeks.includes(week.week) ? (
                              <ChevronDown size={20} className="text-gray-400" />
                            ) : (
                              <ChevronRight size={20} className="text-gray-400" />
                            )}
                          </button>
                          <AnimatePresence>
                            {expandedWeeks.includes(week.week) && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="border-t border-white/10"
                              >
                                <div className="p-4 space-y-3">
                                  <div>
                                    <h5 className="text-sm font-medium text-gray-300 mb-2">Topics Covered:</h5>
                                    <ul className="space-y-1">
                                      {week.topics.map((topic, i) => (
                                        <li key={i} className="flex items-center space-x-2 text-gray-400 text-sm">
                                          <CheckCircle size={14} className="text-urvan-300" />
                                          <span>{topic}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  {week.project && (
                                    <div className="pt-3 border-t border-white/5">
                                      <h5 className="text-sm font-medium text-gray-300 mb-1">Week Project:</h5>
                                      <p className="text-urvan-200 text-sm">{week.project}</p>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 text-gray-400">
                        <FileText size={48} className="mx-auto mb-4 opacity-50" />
                        <p>Course outline will be available soon.</p>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'instructor' && (
                  <motion.div
                    key="instructor"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="urvan-card rounded-xl p-4 sm:p-6"
                  >
                    <div className="flex flex-col sm:flex-row items-start gap-4 sm:space-x-4">
                      <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-urvan-300 to-urvan-500 flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                        <User size={32} className="text-white" />
                      </div>
                      <div className="min-w-0 w-full text-center sm:text-left">
                        <h3 className="font-display font-bold text-xl text-white mb-1">{course.instructor}</h3>
                        <p className="text-urvan-200 text-sm mb-3">Senior {module.title} Instructor</p>
                        <p className="text-gray-400 text-sm mb-4">
                          Experienced professional with over 10 years in the industry. 
                          Passionate about teaching and helping students build practical skills 
                          for real-world challenges.
                        </p>
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-sm">
                          <div className="flex items-center space-x-1 text-yellow-400">
                            <Star size={14} fill="currentColor" />
                            <span>4.9 Rating</span>
                          </div>
                          <div className="text-gray-400">
                            <span>{course.totalStudents.toLocaleString()}+ Students</span>
                          </div>
                          <div className="text-gray-400">
                            <span>12 Courses</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right column: playlist */}
          {showPlaylist && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="urvan-card space-y-3 overflow-hidden p-4"
            >
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold flex items-center space-x-2">
                <BookOpen size={18} />
                <span>Course content</span>
              </h3>
              <span className="text-xs text-gray-400">{course.lessons.length} lessons</span>
            </div>
            <div className="overflow-y-auto overscroll-y-contain max-h-[55vh] sm:max-h-[65vh] lg:max-h-[75vh] pr-1 space-y-2">
              {course.lessons.map((lesson: any, index: number) => {
                const isLocked = false;
                const isSelected = selectedLesson === lesson.id;
                const isCompleted = completedLessons.includes(lesson.id);
                const Icon = lessonTypeIcons[lesson.type] || Play;

                return (
                  <button
                    key={lesson.id}
                    onClick={() => !isLocked && selectLesson(lesson.id)}
                    className={`w-full text-left flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-3 py-3 rounded-lg border transition min-w-0 ${
                      isSelected
                        ? 'bg-urvan-500/15 border-urvan-300/40'
                        : 'bg-white/5 border-white/10 hover:border-urvan-300/30'
                    } ${isLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-start sm:items-center space-x-3 min-w-0 flex-1">
                      <span className="text-xs text-gray-500 w-6 text-right shrink-0 pt-0.5 sm:pt-0">{index + 1}.</span>
                      <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-md bg-urvan-500/15 text-urvan-200">
                        {isLocked ? <Lock size={14} /> : isCompleted ? <CheckCircle size={14} className="text-green-400" /> : <Icon size={14} />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={`text-sm font-medium line-clamp-2 sm:truncate ${isSelected ? 'text-urvan-100' : 'text-white'}`}>
                          {lesson.title}
                        </p>
                        <p className="text-xs text-gray-500 line-clamp-2 sm:truncate">{lesson.description}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 shrink-0 sm:pl-2 self-end sm:self-auto">{lesson.duration}</span>
                  </button>
                );
              })}
            </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

