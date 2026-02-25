'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LAB1_INSTRUCTIONS } from '@/content/lab1-instructions';
import { LAB2_INSTRUCTIONS } from '@/content/lab2-instructions';
import {
  AppWindow,
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clipboard,
  Copy,
  Download,
  FileText,
  FolderOpen,
  FolderPlus,
  Activity,
  Globe,
  KeyRound,
  LayoutList,
  Lock,
  MailWarning,
  Monitor,
  PanelLeft,
  PanelLeftClose,
  Play,
  Save,
  Search,
  Settings,
  Shield,
  SquareTerminal,
  StickyNote,
  Terminal,
  Trash2,
  User,
  UserPlus,
  Wifi,
  X,
} from 'lucide-react';

type SecurityProfile = 'weak' | 'strong';
type AppId =
  | 'files'
  | 'bruteforce'
  | 'phishing'
  | 'browser'
  | 'monitor'
  | 'terminal'
  | 'password'
  | 'settings'
  | 'alerts'
  | 'notes'
  | 'logs'
  | 'report'
  | 'wifi'
  | 'shark'
  | 'testHttpBrowser';
type MailVerdict = 'suspicious' | 'safe';

type AttackLog = {
  id: string;
  attempt: number;
  candidate: string;
  sourceIp: string;
  tactic: string;
  stage: string;
  status: 'trying' | 'success' | 'failed' | 'lockout';
};

type ScenarioSummary = {
  attempts: number;
  result: 'breached' | 'blocked';
  wordlistUsed: number;
  detectionScore: number;
  durationMs: number;
};

type PhishingMail = {
  id: string;
  from: string;
  subject: string;
  preview: string;
  body: string;
  suspicious: boolean;
};

type LabUser = { id: string; name: string; password?: string };

type UserState = {
  files: Record<string, string>;
  newFileName: string;
  selectedFile: string;
  editorContent: string;
  clipboardBuffer: string;
  fileMessage: string;
  profile: SecurityProfile;
  attempts: number;
  isRunning: boolean;
  isComplete: boolean;
  result: 'breached' | 'blocked' | null;
  attackLogs: AttackLog[];
  currentStage: string;
  runHistory: Record<SecurityProfile, ScenarioSummary | null>;
  browserInput: string;
  browserUrl: string;
  selectedMailId: string;
  mailVerdicts: Record<string, MailVerdict>;
  mailMessage: string;
  mfaEnabled: boolean;
  alerts: { id: string; type: string; message: string }[];
  terminalInput: string;
  terminalOutput: string[];
  passwordCheckInput: string;
  simTargetPassword: string;
  sharkPackets: SharkPacket[];
  sharkFilter: string;
  sharkSelectedPacketId: string | null;
  testHttpBrowserPage: TestHttpPageId | null;
};

type SharkPacket = {
  id: string;
  time: string;
  protocol: 'HTTP' | 'HTTPS';
  method: string;
  host: string;
  path: string;
  port: 80 | 443;
  payload: string | null;
};

type TestHttpPageId = 'httptestcard.unencrypt' | 'httptestlogin.unencrypt' | 'httpstestcard.encrypt' | 'httpstestlogin.encrypt';

const DEFAULT_BRIEF =
  'AKT OS mission: create wordlist file, run brute-force scenarios, observe telemetry, compare defensive outcomes.';

const LAB1_BRIEF = LAB1_INSTRUCTIONS;
const LAB2_BRIEF = LAB2_INSTRUCTIONS;

const LAB1_TARGET_PASSWORD = 'password';
const LAB1_STRONG_PASSWORD = 'V9@r!2X#pQ7m';

// Target account folder structure (only shown in Brute Force app after breach)
const TARGET_ACCOUNT_TREE = [
  { type: 'folder' as const, name: 'Documents', path: 'Documents' },
  { type: 'folder' as const, name: 'confidential', path: 'Documents/confidential' },
  { type: 'file' as const, name: 'aktEncrypted.enc', path: 'Documents/confidential/aktEncrypted.enc' },
];

const AKT_ENCRYPTED_PLACEHOLDER = '----- ENCRYPTED -----\nThis file is encrypted. Content cannot be read without the decryption key.\nEven with account access, data remains protected.';

const LAB1_APPS: AppId[] = ['files', 'bruteforce', 'notes'];
const LAB2_APPS: AppId[] = ['wifi', 'notes', 'files'];
const LAB3_APPS: AppId[] = ['shark', 'testHttpBrowser', 'notes'];

function isLab1Lesson(lessonId?: string | null, courseId?: string | null): boolean {
  return lessonId === '1' || lessonId === 'lab1' || (courseId === 'c-fab' && lessonId === 'c-fab-1');
}

function isLab2Lesson(lessonId?: string | null, courseId?: string | null): boolean {
  return courseId === 'c-fab' && lessonId === 'c-fab-2';
}

function isLab3Lesson(lessonId?: string | null, courseId?: string | null): boolean {
  return courseId === 'c-fab' && (lessonId === 'c-fab-3' || lessonId === 'c-fab-4');
}

const LAB3_BRIEF =
  'Lab: Observing HTTP vs HTTPS (safe simulation). Open Test HTTP Browser and visit the fake test sites. Submit the login or card form. Open Shark to see captured traffic. Use filter tcp.port == 80 for HTTP (plaintext) or tcp.port == 443 for HTTPS (encrypted). Compare what an attacker could see over HTTP vs HTTPS.';

function getDefaultUserState(lessonId?: string | null, courseId?: string | null): UserState {
  const isLab1 = isLab1Lesson(lessonId, courseId);
  const isLab2 = isLab2Lesson(lessonId, courseId);
  const isLab3 = isLab3Lesson(lessonId, courseId);
  const brief = isLab3 ? LAB3_BRIEF : isLab2 ? LAB2_BRIEF : isLab1 ? LAB1_BRIEF : DEFAULT_BRIEF;
  const defaultFiles: Record<string, string> =
    isLab3 ? { 'brief.txt': LAB3_BRIEF } : isLab2 ? { 'brief.txt': LAB2_BRIEF } : isLab1 ? { 'brief.txt': LAB1_BRIEF } : { 'brief.txt': DEFAULT_BRIEF };
  const alert2Message = isLab3
    ? 'Lab: Use Test HTTP Browser to visit fake sites and submit forms. Open Shark to see traffic. Filter by tcp.port == 80 or tcp.port == 443.'
    : isLab2
      ? 'Lab 2: Use the WiFi app to connect to public WiFi and see what you are exposed to. Read brief.txt in Notes or Folder Structure for steps.'
      : isLab1
        ? 'Lab 1: Create wordlist.txt, run Brute Force Part 1 (weak) and Part 2 (strong). Read brief.txt in Notes or Folder Structure for steps.'
        : 'Security Monitor is ready. Run Brute Force Lab to generate events.';
  return {
    files: defaultFiles,
    folders: [],
    newFileName: 'wordlist.txt',
    newFolderName: '',
    selectedFile: 'brief.txt',
    selectedFolder: '',
    editorContent: brief,
    clipboardBuffer: '',
    fileMessage: '',
    expandedFolders: {},
    profile: 'weak',
    attempts: 0,
    isRunning: false,
    isComplete: false,
    result: null,
    attackLogs: [],
    currentStage: 'Idle',
    runHistory: { weak: null, strong: null },
    browserInput: 'https://example.com',
    browserUrl: 'https://example.com',
    selectedMailId: 'mail-1',
    mailVerdicts: {},
    mailMessage: '',
    mfaEnabled: true,
    alerts: [
      { id: 'a1', type: 'info', message: 'AKT OS Secure Lab started. All training modules loaded.' },
      { id: 'a2', type: 'info', message: alert2Message },
    ],
    terminalInput: '',
    terminalOutput: [
      'AKT Terminal (training mode). Type "help" for safe commands.',
      'Type a command above and press Enter. Try: whoami, pwd, ls, cat brief',
    ],
    passwordCheckInput: '',
    simTargetPassword: '',
    sharkPackets: [],
    sharkFilter: '',
    sharkSelectedPacketId: null,
    testHttpBrowserPage: null,
  };
}

const STARTER_WORDLIST = `123456
password
qwerty
letmein
welcome123`;

const ATTACKER_IPS = ['185.220.101.44', '91.92.109.12', '103.241.227.9', '45.83.66.19'];

const phishingEmails: PhishingMail[] = [
  {
    id: 'mail-1',
    from: 'security-team@urvantech.com',
    subject: 'Mandatory Account Re-Validation',
    preview: 'Your account will be suspended in 30 minutes unless...',
    body:
      'Dear user,\nYour account will be suspended in 30 minutes.\nConfirm your password immediately using this link: http://secure-urvantech-login.verify-now.net\n\nSecurity Team',
    suspicious: true,
  },
  {
    id: 'mail-2',
    from: 'noreply@github.com',
    subject: 'New sign-in from Chrome on Windows',
    preview: 'If this was you, no further action is needed...',
    body:
      'We noticed a sign-in to your account.\nIf this was you, no action is needed.\nIf not, review account activity from github.com/settings/security.',
    suspicious: false,
  },
  {
    id: 'mail-3',
    from: 'hr-payroll@company-benefits-alerts.com',
    subject: 'Payroll correction: verify bank details today',
    preview: 'Download attached form and submit immediately...',
    body:
      'Payroll correction required.\nOpen attached file and provide your bank details immediately to avoid payment delay.',
    suspicious: true,
  },
];

const getAttackStage = (attempt: number, lockoutLimit: number): string => {
  if (attempt <= 1) return 'Recon';
  if (attempt <= Math.max(2, Math.floor(lockoutLimit * 0.35))) return 'Password Spray';
  if (attempt <= Math.max(3, Math.floor(lockoutLimit * 0.75))) return 'Credential Stuffing';
  return 'Account Pressure';
};

const INITIAL_USER_ID = 'u1';
const AKT_LOGIN_USER = 'akt';
const AKT_LOGIN_PASSWORD = '1234';

export default function AktVmPage() {
  const params = useSearchParams();
  const lessonId = params.get('lessonId');
  const courseId = params.get('courseId');
  const isLabMode = !!(lessonId || courseId);
  const desktopAppIds = isLabMode
    ? (isLab3Lesson(lessonId, courseId) ? LAB3_APPS : isLab2Lesson(lessonId, courseId) ? LAB2_APPS : LAB1_APPS)
    : (['files', 'bruteforce', 'phishing', 'browser', 'monitor', 'terminal', 'password', 'settings', 'alerts', 'notes', 'logs', 'report'] as AppId[]);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginUsername, setLoginUsername] = useState(AKT_LOGIN_USER);
  const [loginPassword, setLoginPassword] = useState(AKT_LOGIN_PASSWORD);
  const [loginError, setLoginError] = useState('');

  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [openApps, setOpenApps] = useState<AppId[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarUserMgmtOpen, setSidebarUserMgmtOpen] = useState(false);
  const [sidebarPowerOpen, setSidebarPowerOpen] = useState(false);

  const [users, setUsers] = useState<LabUser[]>([{ id: INITIAL_USER_ID, name: 'Trainee 1', password: '' }]);
  const [currentUserId, setCurrentUserId] = useState(INITIAL_USER_ID);
  const [userStates, setUserStates] = useState<Record<string, UserState>>(() => ({
    [INITIAL_USER_ID]: getDefaultUserState(params.get('lessonId'), params.get('courseId')),
  }));
  const [showCreateUserForm, setShowCreateUserForm] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pendingSwitchUserId, setPendingSwitchUserId] = useState<string | null>(null);
  const [switchPasswordInput, setSwitchPasswordInput] = useState('');
  const [switchPasswordError, setSwitchPasswordError] = useState('');
  const [changingPasswordUserId, setChangingPasswordUserId] = useState<string | null>(null);
  const [changePasswordValue, setChangePasswordValue] = useState('');
  const [targetBrowserExpanded, setTargetBrowserExpanded] = useState<Record<string, boolean>>({});
  const [targetBrowserSelectedFile, setTargetBrowserSelectedFile] = useState<string | null>(null);
  const [wifiConnected, setWifiConnected] = useState(false);
  const [wifiNetworkName, setWifiNetworkName] = useState<string | null>(null);
  const [wifiExpandedRisk, setWifiExpandedRisk] = useState<string | null>(null);

  // When opening VM with Lab 1, 2, or 3 URL, ensure brief shows the correct lab content
  useEffect(() => {
    const isLab1 = isLab1Lesson(lessonId, courseId);
    const isLab2 = isLab2Lesson(lessonId, courseId);
    const isLab3 = isLab3Lesson(lessonId, courseId);
    if (!isLab1 && !isLab2 && !isLab3) return;
    const briefText = isLab3 ? LAB3_BRIEF : isLab2 ? LAB2_BRIEF : LAB1_BRIEF;
    setUserStates((prev) => {
      const cur = prev[currentUserId] ?? getDefaultUserState(lessonId, courseId);
      const newFiles = { ...cur.files, 'brief.txt': briefText };
      return {
        ...prev,
        [currentUserId]: {
          ...cur,
          files: newFiles,
          editorContent: cur.selectedFile === 'brief.txt' ? briefText : cur.editorContent,
        },
      };
    });
  }, [lessonId, courseId, currentUserId]);

  const u = userStates[currentUserId] ?? getDefaultUserState(lessonId, courseId);
  const setU = (update: Partial<UserState> | ((prev: UserState) => Partial<UserState>)) => {
    setUserStates((prev) => {
      const current = prev[currentUserId] ?? getDefaultUserState(lessonId, courseId);
      const next = typeof update === 'function' ? { ...current, ...update(current) } : { ...current, ...update };
      return { ...prev, [currentUserId]: next };
    });
  };

  const files = u.files;
  const setFiles = (upd: Record<string, string> | ((p: Record<string, string>) => Record<string, string>)) =>
    setU(typeof upd === 'function' ? (p) => ({ files: upd(p.files) }) : { files: upd });
  const folders = u.folders ?? [];
  const setFolders = (v: string[] | ((p: string[]) => string[])) =>
    setU(typeof v === 'function' ? (p) => ({ folders: v(p.folders) }) : { folders: v });
  const newFileName = u.newFileName;
  const setNewFileName = (v: string) => setU({ newFileName: v });
  const newFolderName = u.newFolderName;
  const setNewFolderName = (v: string) => setU({ newFolderName: v });
  const selectedFile = u.selectedFile;
  const setSelectedFile = (v: string) => setU({ selectedFile: v });
  const selectedFolder = u.selectedFolder ?? '';
  const setSelectedFolder = (v: string) => setU({ selectedFolder: v });
  const expandedFolders = u.expandedFolders ?? {};
  const setExpandedFolders = (v: Record<string, boolean> | ((p: Record<string, boolean>) => Record<string, boolean>)) =>
    setU(typeof v === 'function' ? (p) => ({ expandedFolders: v(p.expandedFolders) }) : { expandedFolders: v });
  const toggleFolderExpanded = (path: string) =>
    setExpandedFolders((prev) => ({ ...prev, [path]: !prev[path] }));
  const editorContent = u.editorContent;
  const setEditorContent = (v: string) => setU({ editorContent: v });
  const clipboardBuffer = u.clipboardBuffer;
  const setClipboardBuffer = (v: string) => setU({ clipboardBuffer: v });
  const fileMessage = u.fileMessage;
  const setFileMessage = (v: string) => setU({ fileMessage: v });

  const profile = u.profile;
  const setProfile = (v: SecurityProfile) => setU({ profile: v });
  const attempts = u.attempts;
  const setAttempts = (v: number) => setU({ attempts: v });
  const isRunning = u.isRunning;
  const setIsRunning = (v: boolean) => setU({ isRunning: v });
  const isComplete = u.isComplete;
  const setIsComplete = (v: boolean) => setU({ isComplete: v });
  const result = u.result;
  const setResult = (v: 'breached' | 'blocked' | null) => setU({ result: v });
  const attackLogs = u.attackLogs;
  const setAttackLogs = (v: AttackLog[] | ((p: AttackLog[]) => AttackLog[])) =>
    setU(typeof v === 'function' ? (p) => ({ attackLogs: v(p.attackLogs) }) : { attackLogs: v });
  const currentStage = u.currentStage;
  const setCurrentStage = (v: string) => setU({ currentStage: v });
  const runHistory = u.runHistory;
  const setRunHistory = (v: Record<SecurityProfile, ScenarioSummary | null> | ((p: Record<SecurityProfile, ScenarioSummary | null>) => Record<SecurityProfile, ScenarioSummary | null>)) =>
    setU(typeof v === 'function' ? (p) => ({ runHistory: v(p.runHistory) }) : { runHistory: v });

  const browserInput = u.browserInput;
  const setBrowserInput = (v: string) => setU({ browserInput: v });
  const browserUrl = u.browserUrl;
  const setBrowserUrl = (v: string) => setU({ browserUrl: v });

  const selectedMailId = u.selectedMailId;
  const setSelectedMailId = (v: string) => setU({ selectedMailId: v });
  const mailVerdicts = u.mailVerdicts;
  const setMailVerdicts = (v: Record<string, MailVerdict> | ((p: Record<string, MailVerdict>) => Record<string, MailVerdict>)) =>
    setU(typeof v === 'function' ? (p) => ({ mailVerdicts: v(p.mailVerdicts) }) : { mailVerdicts: v });
  const mailMessage = u.mailMessage;
  const setMailMessage = (v: string) => setU({ mailMessage: v });

  const mfaEnabled = u.mfaEnabled;
  const setMfaEnabled = (v: boolean) => setU({ mfaEnabled: v });
  const alerts = u.alerts;
  const setAlerts = (v: { id: string; type: string; message: string }[] | ((p: { id: string; type: string; message: string }[]) => { id: string; type: string; message: string }[])) =>
    setU(typeof v === 'function' ? (p) => ({ alerts: v(p.alerts) }) : { alerts: v });

  const terminalInput = u.terminalInput;
  const setTerminalInput = (v: string) => setU({ terminalInput: v });
  const terminalOutput = u.terminalOutput;
  const setTerminalOutput = (v: string[] | ((p: string[]) => string[])) =>
    setU(typeof v === 'function' ? (p) => ({ terminalOutput: v(p.terminalOutput) }) : { terminalOutput: v });
  const passwordCheckInput = u.passwordCheckInput;
  const setPasswordCheckInput = (v: string) => setU({ passwordCheckInput: v });
  const simTargetPasswordInput = u.simTargetPassword ?? '';
  const setSimTargetPassword = (v: string) => setU({ simTargetPassword: v });

  const sharkPackets = u.sharkPackets ?? [];
  const setSharkPackets = (v: SharkPacket[] | ((p: SharkPacket[]) => SharkPacket[])) =>
    setU(typeof v === 'function' ? (p) => ({ sharkPackets: v(p.sharkPackets ?? []) }) : { sharkPackets: v });
  const sharkFilter = u.sharkFilter ?? '';
  const setSharkFilter = (v: string) => setU({ sharkFilter: v });
  const sharkSelectedPacketId = u.sharkSelectedPacketId ?? null;
  const setSharkSelectedPacketId = (v: string | null) => setU({ sharkSelectedPacketId: v });
  const testHttpBrowserPage = u.testHttpBrowserPage ?? null;
  const setTestHttpBrowserPage = (v: TestHttpPageId | null) => setU({ testHttpBrowserPage: v });

  const createUser = () => {
    const name = newUsername.trim() || `Trainee ${users.length + 1}`;
    if (!name) return;
    const id = 'u' + (Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    setUsers((prev) => [...prev, { id, name, password: newPassword || undefined }]);
    setUserStates((prev) => ({ ...prev, [id]: getDefaultUserState(lessonId, courseId) }));
    setCurrentUserId(id);
    setNewUsername('');
    setNewPassword('');
    setShowCreateUserForm(false);
  };

  const cancelCreateUser = () => {
    setShowCreateUserForm(false);
    setNewUsername('');
    setNewPassword('');
  };

  const switchUser = (id: string) => {
    setCurrentUserId(id);
  };

  const startSwitchUser = (targetUserId: string) => {
    if (targetUserId === currentUserId) return;
    setPendingSwitchUserId(targetUserId);
    setSwitchPasswordInput('');
    setSwitchPasswordError('');
  };

  const confirmSwitchUser = () => {
    if (!pendingSwitchUserId) return;
    const targetUser = users.find((u) => u.id === pendingSwitchUserId);
    if (!targetUser) {
      setPendingSwitchUserId(null);
      return;
    }
    const expected = targetUser.password ?? '';
    const ok = expected === '' || expected === switchPasswordInput;
    if (ok) {
      setCurrentUserId(pendingSwitchUserId);
      setPendingSwitchUserId(null);
      setSwitchPasswordInput('');
      setSwitchPasswordError('');
    } else {
      setSwitchPasswordError('Incorrect password.');
    }
  };

  const cancelSwitchUser = () => {
    setPendingSwitchUserId(null);
    setSwitchPasswordInput('');
    setSwitchPasswordError('');
  };

  const startChangePassword = (userId: string) => {
    setChangingPasswordUserId(userId);
    setChangePasswordValue('');
  };

  const confirmChangePassword = () => {
    if (!changingPasswordUserId) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === changingPasswordUserId ? { ...u, password: changePasswordValue } : u))
    );
    setChangingPasswordUserId(null);
    setChangePasswordValue('');
  };

  const cancelChangePassword = () => {
    setChangingPasswordUserId(null);
    setChangePasswordValue('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const user = loginUsername.trim();
    const pass = loginPassword.trim();
    if (user === AKT_LOGIN_USER && pass === AKT_LOGIN_PASSWORD) {
      setIsLoggedIn(true);
    } else {
      setLoginError('Invalid username or password. Use default: akt / 1234');
    }
  };

  const targetPassword = profile === 'weak' ? 'welcome123' : 'V9@r!2X#pQ7m';
  const lockoutLimit = profile === 'weak' ? 14 : 5;

  const currentWordlist = useMemo(() => {
    const raw = files['wordlist.txt'] || '';
    return raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  }, [files]);

  const selectedMail = phishingEmails.find((mail) => mail.id === selectedMailId) || phishingEmails[0];
  const phishingScore = useMemo(() => {
    let correct = 0;
    phishingEmails.forEach((mail) => {
      const verdict = mailVerdicts[mail.id];
      if (!verdict) return;
      if ((mail.suspicious && verdict === 'suspicious') || (!mail.suspicious && verdict === 'safe')) {
        correct += 1;
      }
    });
    return { correct, total: phishingEmails.length };
  }, [mailVerdicts]);

  const statusText = useMemo(() => {
    if (!isComplete) return 'Simulation not completed';
    if (result === 'breached') return 'Account breached (weak password scenario)';
    return 'Attack blocked (strong password + lockout/MFA scenario)';
  }, [isComplete, result]);

  const openApp = (app: AppId) => {
    setActiveApp(app);
    setOpenApps((prev) => (prev.includes(app) ? prev : [...prev, app]));
  };

  const closeApp = (app: AppId) => {
    setOpenApps((prev) => prev.filter((item) => item !== app));
    if (activeApp === app) setActiveApp(null);
  };

  const openFile = (name: string) => {
    openApp('files');
    setSelectedFile(name);
    setEditorContent(files[name] || '');
    setFileMessage('');
  };

  const createFile = () => {
    const name = newFileName.trim();
    if (!name) return;
    if (name.includes('/')) {
      setFileMessage('File name cannot contain "/". Use path when creating in a folder.');
      return;
    }
    const fullPath = selectedFolder ? `${selectedFolder}/${name}` : name;
    if (files[fullPath] !== undefined) {
      setFileMessage(`"${fullPath}" already exists.`);
      return;
    }
    setFiles((prev) => ({ ...prev, [fullPath]: '' }));
    setSelectedFile(fullPath);
    setEditorContent('');
    setFileMessage(`Created ${fullPath}`);
  };

  const createFolder = () => {
    const name = newFolderName.trim().replace(/\/+$/, '').replace(/^\/+/, '');
    if (!name) return;
    if (name.includes('/')) {
      setFileMessage('Folder name cannot contain "/".');
      return;
    }
    const fullPath = selectedFolder ? `${selectedFolder}/${name}` : name;
    if (folders.includes(fullPath)) {
      setFileMessage(`Folder "${fullPath}" already exists.`);
      return;
    }
    if (files[fullPath] !== undefined) {
      setFileMessage(`A file named "${fullPath}" already exists.`);
      return;
    }
    setFolders((prev) => [...prev, fullPath].sort());
    setExpandedFolders((prev) => ({ ...prev, [fullPath]: true }));
    setSelectedFolder(fullPath);
    setNewFolderName('');
    setFileMessage(`Created folder ${fullPath}`);
  };

  const deleteFolder = (path: string) => {
    const toRemove = folders.filter((f) => f === path || f.startsWith(path + '/'));
    const fileKeysToRemove = Object.keys(files).filter((k) => k === path || k.startsWith(path + '/'));
    if (fileKeysToRemove.some((k) => k === 'brief.txt')) {
      setFileMessage('Cannot delete folder containing protected brief.txt.');
      return;
    }
    setFolders((prev) => prev.filter((f) => !toRemove.includes(f)));
    setFiles((prev) => {
      const next = { ...prev };
      fileKeysToRemove.forEach((k) => delete next[k]);
      return next;
    });
    if (selectedFolder === path || selectedFolder.startsWith(path + '/')) {
      setSelectedFolder('');
    }
    if (selectedFile && fileKeysToRemove.includes(selectedFile)) {
      setSelectedFile('brief.txt');
      setEditorContent(files['brief.txt'] || '');
    }
    setFileMessage(`Deleted folder ${path}`);
  };

  const saveFile = () => {
    if (!selectedFile) return;
    setFiles((prev) => ({ ...prev, [selectedFile]: editorContent }));
    setFileMessage(`Saved ${selectedFile}`);
  };

  const deleteFile = () => {
    if (selectedFile === 'brief.txt') {
      setFileMessage('brief.txt is protected and cannot be deleted.');
      return;
    }
    setFiles((prev) => {
      const updated = { ...prev };
      delete updated[selectedFile];
      return updated;
    });
    setSelectedFile('brief.txt');
    setEditorContent(files['brief.txt'] || '');
    setFileMessage(`Deleted ${selectedFile}`);
  };

  const getChildFolders = (parentPath: string): string[] => {
    const prefix = parentPath ? parentPath + '/' : '';
    return folders.filter(
      (f) => f.startsWith(prefix) && f !== prefix && f.slice(prefix.length).indexOf('/') === -1
    );
  };
  const getChildFiles = (parentPath: string): string[] => {
    const prefix = parentPath ? parentPath + '/' : '';
    return Object.keys(files).filter(
      (k) => k.startsWith(prefix) && k.slice(prefix.length).indexOf('/') === -1
    );
  };

  const copyStarterWordlist = async () => {
    setClipboardBuffer(STARTER_WORDLIST);
    setFileMessage('Copied starter wordlist to AKT clipboard.');
    try {
      await navigator.clipboard.writeText(STARTER_WORDLIST);
    } catch {
      // in-app clipboard still set
    }
  };

  const pasteFromClipboard = async () => {
    let toPaste = clipboardBuffer;
    if (!toPaste) {
      try {
        toPaste = await navigator.clipboard.readText();
      } catch {
        // no system clipboard access
      }
    }
    if (!toPaste) {
      setFileMessage('Clipboard is empty. Click "Copy list" first or paste from system clipboard.');
      return;
    }
    setU((prev) => ({
      editorContent: prev.editorContent ? `${prev.editorContent}\n${toPaste}` : toPaste,
      clipboardBuffer: toPaste,
    }));
    setFileMessage('Pasted into current file. Click Save to keep changes.');
  };

  const resetSimulation = () => {
    setAttempts(0);
    setIsRunning(false);
    setIsComplete(false);
    setResult(null);
    setAttackLogs([]);
    setCurrentStage('Idle');
    setTargetBrowserExpanded({});
    setTargetBrowserSelectedFile(null);
  };

  const runSimulation = (overrideTarget?: string) => {
    if (isRunning) return;
    if (!currentWordlist.length) {
      setFileMessage('Create wordlist.txt and add candidate passwords first.');
      openApp('files');
      return;
    }

    const isLab1 = isLab1Lesson(lessonId, courseId);
    const effectiveTargetPassword =
      overrideTarget ?? (isLab1 ? LAB1_TARGET_PASSWORD : (u.simTargetPassword ?? '').trim() || targetPassword);

    resetSimulation();
    setIsRunning(true);
    const startMs = Date.now();

    let currentAttempt = 0;
    const maxAllowed = Math.min(lockoutLimit, currentWordlist.length);

    const timer = window.setInterval(() => {
      currentAttempt += 1;
      setAttempts(currentAttempt);

      const candidate = currentWordlist[currentAttempt - 1] || '(none)';
      const stage = getAttackStage(currentAttempt, lockoutLimit);
      const sourceIp = ATTACKER_IPS[(currentAttempt - 1) % ATTACKER_IPS.length];
      const tactic = currentAttempt <= 2 ? 'Password Spray' : 'Credential Stuffing';
      setCurrentStage(stage);

      if (candidate === effectiveTargetPassword) {
        window.clearInterval(timer);
        setIsRunning(false);
        setIsComplete(true);
        setResult('breached');
        const durationMs = Date.now() - startMs;
        setAttackLogs((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            attempt: currentAttempt,
            candidate,
            sourceIp,
            tactic,
            stage,
            status: 'success',
          },
        ]);
        setRunHistory((prev) => ({
          ...prev,
          weak: {
            attempts: currentAttempt,
            result: 'breached',
            wordlistUsed: currentWordlist.length,
            detectionScore: 42,
            durationMs,
          },
        }));
        setAlerts((prev) => [...prev, { id: crypto.randomUUID(), type: 'critical', message: 'Account compromise detected. Credential validated from brute-force attempt.' }]);
        if (!isLabMode) openApp('monitor');
        return;
      }

      if (currentAttempt >= maxAllowed) {
        window.clearInterval(timer);
        setIsRunning(false);
        setIsComplete(true);
        setResult('blocked');
        const durationMs = Date.now() - startMs;
        const detectionScore = profile === 'strong' ? 93 : 58;
        setAttackLogs((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            attempt: currentAttempt,
            candidate,
            sourceIp,
            tactic,
            stage,
            status: profile === 'strong' ? 'lockout' : 'failed',
          },
        ]);
        setRunHistory((prev) => ({
          ...prev,
          [profile]: {
            attempts: currentAttempt,
            result: 'blocked',
            wordlistUsed: currentWordlist.length,
            detectionScore,
            durationMs,
          },
        }));
        setAlerts((prev) => [...prev, { id: crypto.randomUUID(), type: 'warning', message: `Account lockout triggered after ${currentAttempt} failed attempts. Source IP blocked.` }]);
        if (!isLabMode) openApp('monitor');
        return;
      }

      setAttackLogs((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          attempt: currentAttempt,
          candidate,
          sourceIp,
          tactic,
          stage,
          status: 'failed',
        },
      ]);
    }, 700);
  };

  const markMail = (verdict: MailVerdict) => {
    setMailVerdicts((prev) => ({ ...prev, [selectedMail.id]: verdict }));
    const isCorrect =
      (selectedMail.suspicious && verdict === 'suspicious') ||
      (!selectedMail.suspicious && verdict === 'safe');
    setMailMessage(isCorrect ? 'Correct classification recorded.' : 'Classification recorded. Review indicators again.');
    if (verdict === 'suspicious')
      setAlerts((prev) => [...prev, { id: crypto.randomUUID(), type: 'info', message: `Phishing reported: "${selectedMail.subject}"` }]);
  };

  const navigateBrowser = () => {
    const value = browserInput.trim();
    if (!value) return;
    if (/^https?:\/\//i.test(value)) {
      setBrowserUrl(value);
    } else {
      setBrowserUrl(`https://${value}`);
    }
  };

  const runTerminalCommand = (cmd: string) => {
    const parts = cmd.trim().toLowerCase().split(/\s+/);
    const base = parts[0] || '';
    let out = '';
    if (base === 'help') {
      out = 'Safe commands: help, whoami, pwd, ls, cat [brief|wordlist]';
    } else if (base === 'whoami') {
      out = 'akt-trainee';
    } else if (base === 'pwd') {
      out = '/home/akt-trainee/akt-lab';
    } else if (base === 'ls') {
      const fileList = Object.keys(files).filter((k) => !k.includes('/'));
      out = fileList.length ? fileList.join('  ') : 'brief.txt  wordlist.txt  (simulated)';
    } else if (base === 'cat') {
      const file = parts[1] || 'brief';
      if (file === 'brief' || file === 'brief.txt') out = files['brief.txt']?.slice(0, 200) || '(no brief)';
      else if (file === 'wordlist' || file === 'wordlist.txt') out = (files['wordlist.txt'] || '(empty)').slice(0, 300);
      else out = `cat: ${file}: No such file (training mode)`;
    } else if (cmd.trim()) {
      out = `bash: ${base}: command not found (training mode - only help, whoami, pwd, ls, cat)`;
    }
    if (out) setTerminalOutput((prev) => [...prev, `$ ${cmd.trim()}`, out]);
  };

  const progressPercent = Math.min(100, Math.round((attempts / lockoutLimit) * 100));
  const failedCount = attackLogs.filter((log) => log.status === 'failed').length;
  const lockoutCount = attackLogs.filter((log) => log.status === 'lockout').length;
  const compromiseCount = attackLogs.filter((log) => log.status === 'success').length;

  const appLabel: Record<AppId, string> = {
    files: 'Folder Structure',
    bruteforce: 'Brute Force Lab',
    phishing: 'Phishing Lab',
    browser: 'Secure Browser',
    monitor: 'Security Monitor',
    terminal: 'Terminal',
    password: 'Password Checker',
    settings: 'Settings',
    alerts: 'Alerts',
    notes: 'Notes',
    logs: 'Log Viewer',
    report: 'Export Report',
    wifi: 'WiFi',
    shark: 'Shark',
    testHttpBrowser: 'Test HTTP Browser',
  };

  const appIcon: Record<AppId, React.ReactNode> = {
    files: <FolderOpen size={16} />,
    bruteforce: <SquareTerminal size={16} />,
    phishing: <MailWarning size={16} />,
    browser: <Globe size={16} />,
    monitor: <Shield size={16} />,
    terminal: <Terminal size={16} />,
    password: <KeyRound size={16} />,
    settings: <Settings size={16} />,
    alerts: <Bell size={16} />,
    notes: <StickyNote size={16} />,
    logs: <FileText size={16} />,
    report: <Download size={16} />,
    wifi: <Wifi size={16} />,
    shark: <Activity size={16} />,
    testHttpBrowser: <LayoutList size={16} />,
  };

  const renderFilesApp = () => {
    const renderTree = (parentPath: string, depth: number) => {
      const childFolders = getChildFolders(parentPath).sort((a, b) => a.localeCompare(b));
      const childFiles = getChildFiles(parentPath).sort((a, b) => a.localeCompare(b));
      return (
        <>
          {childFolders.map((folderPath) => {
            const name = folderPath.split('/').pop() || folderPath;
            const isExpanded = expandedFolders[folderPath];
            const isSelected = selectedFolder === folderPath;
            const folderHasChildren = getChildFolders(folderPath).length > 0 || getChildFiles(folderPath).length > 0;
            return (
              <div key={`f-${folderPath}`} className="flex flex-col">
                <div
                  className="flex items-center gap-1 py-1 group"
                  style={{ paddingLeft: `${depth * 12 + 8}px` }}
                >
                  <button
                    type="button"
                    onClick={() => toggleFolderExpanded(folderPath)}
                    className="w-5 h-5 flex items-center justify-center rounded text-slate-400 hover:text-slate-200 shrink-0"
                    aria-label={isExpanded ? 'Collapse' : 'Expand'}
                  >
                    {folderHasChildren ? (
                      isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                    ) : (
                      <span className="w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFolder(folderPath);
                      if (!expandedFolders[folderPath]) toggleFolderExpanded(folderPath);
                    }}
                    className={`flex-1 flex items-center gap-2 min-w-0 rounded px-1.5 py-1 text-left text-sm ${
                      isSelected ? 'bg-cyan-500/20 text-cyan-100' : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <FolderOpen size={14} className="text-amber-400/90 shrink-0" />
                    <span className="truncate">{name}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); deleteFolder(folderPath); }}
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded text-slate-400 hover:text-rose-300 shrink-0"
                    title="Delete folder"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                {isExpanded && (
                  <div className="flex flex-col">
                    {renderTree(folderPath, depth + 1)}
                  </div>
                )}
              </div>
            );
          })}
          {childFiles.map((filePath) => {
            const name = filePath.split('/').pop() || filePath;
            const isSelected = selectedFile === filePath;
            return (
              <button
                key={`file-${filePath}`}
                type="button"
                onClick={() => openFile(filePath)}
                className={`w-full flex items-center gap-2 py-1.5 text-left text-sm transition-colors border-l-2 ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-100 border-cyan-400'
                    : 'text-slate-200 hover:bg-white/10 border-transparent'
                }`}
                style={{ paddingLeft: `${depth * 12 + 28}px` }}
              >
                <FileText size={14} className="text-slate-400 shrink-0" />
                <span className="truncate">{name}</span>
              </button>
            );
          })}
        </>
      );
    };

    const rootFolders = getChildFolders('');
    const rootFiles = getChildFiles('');
    const isEmpty = rootFolders.length === 0 && rootFiles.length === 0;

    return (
      <div className="flex flex-col h-full min-h-0">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
          <span className="text-slate-300">Lab</span>
          {selectedFolder && (
            <>
              <span aria-hidden>/</span>
              <span className="text-slate-300">{selectedFolder}</span>
            </>
          )}
          {selectedFile && (
            <>
              <span aria-hidden>/</span>
              <span className="text-cyan-200">{selectedFile.split('/').pop()}</span>
            </>
          )}
          {!selectedFile && !selectedFolder && (
            <span className="text-slate-500">No file selected</span>
          )}
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-4 flex-1 min-h-0">
          {/* Tree / folder structure pane */}
          <div className="rounded-xl border border-white/10 bg-slate-950/50 overflow-hidden flex flex-col">
            <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
              <FolderOpen size={16} className="text-cyan-400/80 shrink-0" />
              <span className="text-sm font-medium text-slate-200">Workspace</span>
            </div>
            <div className="p-2 flex-1 min-h-0 overflow-y-auto">
              <div className="rounded-lg bg-white/5 border border-white/10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSelectedFolder('')}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 text-left text-xs font-medium border-b border-white/5 ${
                    selectedFolder === '' ? 'bg-cyan-500/15 text-cyan-100' : 'text-slate-400 hover:bg-white/5'
                  }`}
                >
                  <FolderOpen size={14} />
                  Lab
                </button>
                {isEmpty && !folders.length && Object.keys(files).length === 0 ? (
                  <p className="px-3 py-4 text-xs text-slate-500">No files or folders. Create below.</p>
                ) : (
                  <div className="py-1">{renderTree('', 0)}</div>
                )}
              </div>
            </div>
            <div className="p-2 border-t border-white/10 space-y-2">
              <input
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createFolder()}
                className="w-full rounded-lg bg-slate-900/80 border border-white/10 px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/30"
                placeholder="New folder name"
              />
              <button
                type="button"
                onClick={createFolder}
                className="w-full px-3 py-2 rounded-lg border border-amber-400/30 bg-amber-500/20 text-amber-100 text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-amber-500/30 transition-colors"
              >
                <FolderPlus size={14} />
                New folder
              </button>
              <input
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createFile()}
                className="w-full rounded-lg bg-slate-900/80 border border-white/10 px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/30"
                placeholder="e.g. wordlist.txt"
              />
              <button
                type="button"
                onClick={createFile}
                className="w-full px-3 py-2 rounded-lg border border-cyan-300/30 bg-cyan-500/20 text-cyan-100 text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-cyan-500/30 transition-colors"
              >
                <FolderPlus size={14} />
                New file
              </button>
            </div>
          </div>

          {/* Editor pane */}
          <div className="rounded-xl border border-white/10 bg-slate-950/50 overflow-hidden flex flex-col min-h-0">
            <div className="px-3 py-2 border-b border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 mr-2">Actions</span>
              <div className="flex items-center gap-1 rounded-lg bg-white/5 p-0.5">
                <button
                  type="button"
                  onClick={copyStarterWordlist}
                  className="px-2.5 py-1.5 rounded-md text-xs text-slate-200 hover:bg-white/10 inline-flex items-center gap-1.5"
                  title="Copy starter wordlist"
                >
                  <Copy size={12} />
                  Copy list
                </button>
                <button
                  type="button"
                  onClick={pasteFromClipboard}
                  className="px-2.5 py-1.5 rounded-md text-xs text-slate-200 hover:bg-white/10 inline-flex items-center gap-1.5"
                  title="Paste from clipboard"
                >
                  <Clipboard size={12} />
                  Paste
                </button>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-white/5 p-0.5">
                <button
                  type="button"
                  onClick={saveFile}
                  className="px-2.5 py-1.5 rounded-md text-xs text-cyan-100 hover:bg-cyan-500/20 inline-flex items-center gap-1.5"
                  title="Save file"
                >
                  <Save size={12} />
                  Save
                </button>
                <button
                  type="button"
                  onClick={deleteFile}
                  className="px-2.5 py-1.5 rounded-md text-xs text-rose-200 hover:bg-rose-500/20 inline-flex items-center gap-1.5"
                  title="Delete file (brief.txt is protected)"
                >
                  <Trash2 size={12} />
                  Delete
                </button>
              </div>
            </div>
            <div className="flex-1 flex flex-col min-h-0 p-3">
              {selectedFile ? (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText size={14} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-200">{selectedFile}</span>
                  </div>
                  <textarea
                    value={editorContent}
                    onChange={(e) => setEditorContent(e.target.value)}
                    rows={12}
                    className="w-full flex-1 min-h-[200px] rounded-lg border border-white/10 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/30 resize-y"
                    placeholder="File content..."
                    spellCheck={false}
                  />
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center rounded-lg border border-dashed border-white/10 bg-white/[0.02]">
                  <p className="text-sm text-slate-500 text-center px-4">
                    Select a file from the workspace or create a new one.<br />
                    <span className="text-xs mt-1 block">brief.txt — mission; wordlist.txt — for Brute Force Lab</span>
                  </p>
                </div>
              )}
            </div>
            {/* Status bar */}
            <div className="px-3 py-2 border-t border-white/10 flex flex-wrap items-center gap-3 text-xs text-slate-400 bg-black/20">
              {selectedFile && (
                <span className="inline-flex items-center gap-1.5">
                  <FileText size={12} />
                  {selectedFile}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                Wordlist lines: <span className="text-slate-200 font-medium">{currentWordlist.length}</span>
              </span>
              {fileMessage && <span className="text-cyan-200">{fileMessage}</span>}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBruteforceApp = () => {
    const isLab1 = isLab1Lesson(lessonId, courseId);
    return (
    <div className="space-y-4">
      {isLab1 ? (
        <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 space-y-2">
          <p className="text-sm font-medium text-cyan-100">Lab 1: Brute Force — Weak vs Strong</p>
          <p className="text-xs text-slate-300">
            The target account already has password <strong>&quot;password&quot;</strong>. Add it to wordlist.txt, then run Part 1 to see the breach. After access is gained, browse the target&apos;s folder structure (Documents → confidential) to locate <strong>aktEncrypted.enc</strong> (encrypted — data stays protected). Then run Part 2 to see the strong-password scenario (attack blocked).
          </p>
          <p className="text-xs text-slate-400">Target account password: <strong>password</strong> (fixed for this lab)</p>
        </div>
      ) : (
        <p className="text-sm text-slate-300">
          Simulate password attacks. Set the target account password below (or leave empty to use profile default). Use your wordlist from Folder Structure. Watch how weak vs strong passwords and lockout change the outcome.
        </p>
      )}

      {!isLab1 && (
        <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-2">
          <label className="text-xs text-slate-400 font-medium block">Target account password (simulation)</label>
          <input
            type="password"
            value={simTargetPasswordInput}
            onChange={(e) => setSimTargetPassword(e.target.value)}
            placeholder={profile === 'weak' ? 'e.g. password123 (or leave empty for default)' : 'Strong password or leave empty'}
            className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
          />
          <p className="text-[11px] text-slate-500">The password the attacker is trying to crack. If empty, simulation uses profile default.</p>
        </div>
      )}

      {!isLab1 && (
        <div className="grid sm:grid-cols-2 gap-3">
          <button
            onClick={() => { setProfile('weak'); resetSimulation(); }}
            className={`text-left rounded-lg border px-3 py-3 ${
              profile === 'weak' ? 'border-rose-300/40 bg-rose-500/10 text-rose-100' : 'border-white/10 bg-black/20 text-slate-200'
            }`}
          >
            <p className="text-sm font-semibold">Weak Password Account</p>
            <p className="text-xs opacity-90 mt-1">No lockout discipline. Higher brute-force success risk.</p>
          </button>
          <button
            onClick={() => { setProfile('strong'); resetSimulation(); }}
            className={`text-left rounded-lg border px-3 py-3 ${
              profile === 'strong' ? 'border-emerald-300/40 bg-emerald-500/10 text-emerald-100' : 'border-white/10 bg-black/20 text-slate-200'
            }`}
          >
            <p className="text-sm font-semibold">Strong Password Account</p>
            <p className="text-xs opacity-90 mt-1">Complex secret + lockout guard + MFA behavior.</p>
          </button>
        </div>
      )}

      <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-2">
        <p className="text-xs text-slate-400">Attack Progress</p>
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
        </div>
        <p className="text-xs text-slate-300">Attempts: {attempts} / {lockoutLimit}</p>
        <p className="text-xs text-slate-400">Current status: {statusText}</p>
        <p className="text-xs text-cyan-200">Current attack stage: {currentStage}</p>
      </div>

      {result === 'breached' && (
        <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500/30 flex items-center justify-center">
              <CheckCircle2 size={18} className="text-rose-200" />
            </div>
            <div>
              <p className="text-sm font-semibold text-rose-100">Access gained</p>
              <p className="text-xs text-rose-200/90">You have gained access to the target account. Locate the encrypted file in the folder structure below.</p>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/30 p-3">
            <p className="text-xs font-medium text-slate-300 mb-2">Target account files (compromised) — browse to find the file</p>
            <div className="space-y-0.5 text-xs">
              {TARGET_ACCOUNT_TREE.map((item) => {
                const depth = item.path.split('/').length - 1;
                const parentPath = item.path.includes('/') ? item.path.split('/').slice(0, -1).join('/') : '';
                const isVisible = depth === 0 || (parentPath && targetBrowserExpanded[parentPath]);
                if (!isVisible) return null;
                const paddingLeft = depth * 16 + 4;
                if (item.type === 'folder') {
                  const isExpanded = targetBrowserExpanded[item.path];
                  return (
                    <div key={item.path} className="flex items-center gap-1.5 py-1" style={{ paddingLeft }}>
                      <button
                        type="button"
                        onClick={() => setTargetBrowserExpanded((prev) => ({ ...prev, [item.path]: !prev[item.path] }))}
                        className="w-5 h-5 flex items-center justify-center rounded text-slate-400 hover:text-slate-200 shrink-0"
                        aria-label={isExpanded ? 'Collapse' : 'Expand'}
                      >
                        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      </button>
                      <FolderOpen size={14} className="text-amber-400/80 shrink-0" />
                      <span className="text-slate-200">{item.name}</span>
                    </div>
                  );
                }
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => setTargetBrowserSelectedFile(item.path)}
                    className={`flex items-center gap-1.5 py-1 w-full text-left rounded px-1 -mx-1 hover:bg-white/10 ${targetBrowserSelectedFile === item.path ? 'bg-amber-500/20 text-amber-100' : 'text-slate-200'}`}
                    style={{ paddingLeft }}
                  >
                    <span className="w-5 shrink-0" />
                    <FileText size={14} className="text-amber-400/80 shrink-0" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
            {targetBrowserSelectedFile === 'Documents/confidential/aktEncrypted.enc' && (
              <div className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
                <p className="text-xs font-medium text-amber-100 mb-1">aktEncrypted.enc (encrypted)</p>
                <p className="text-[11px] text-slate-300 mb-2">This file is encrypted. Content cannot be read without the decryption key. Even with account access, data remains protected.</p>
                <pre className="text-[11px] text-slate-500 whitespace-pre-wrap font-sans">
                  {AKT_ENCRYPTED_PLACEHOLDER}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {isLab1 ? (
          <>
            <button
              onClick={() => runSimulation(LAB1_TARGET_PASSWORD)}
              disabled={isRunning}
              className={`px-4 py-2 rounded-lg text-sm border inline-flex items-center gap-1.5 ${
                isRunning ? 'border-white/10 bg-white/5 text-slate-500 cursor-not-allowed' : 'border-rose-300/40 bg-rose-500/20 text-rose-100 hover:bg-rose-500/30'
              }`}
            >
              <Play size={13} />
              {isRunning ? 'Running...' : 'Run Part 1 (weak password)'}
            </button>
            <button
              onClick={() => runSimulation(LAB1_STRONG_PASSWORD)}
              disabled={isRunning}
              className={`px-4 py-2 rounded-lg text-sm border inline-flex items-center gap-1.5 ${
                isRunning ? 'border-white/10 bg-white/5 text-slate-500 cursor-not-allowed' : 'border-emerald-300/40 bg-emerald-500/20 text-emerald-100 hover:bg-emerald-500/30'
              }`}
            >
              <Play size={13} />
              {isRunning ? 'Running...' : 'Run Part 2 (strong password)'}
            </button>
          </>
        ) : (
          <button
            onClick={() => runSimulation()}
            disabled={isRunning}
            className={`px-4 py-2 rounded-lg text-sm border inline-flex items-center gap-1.5 ${
              isRunning ? 'border-white/10 bg-white/5 text-slate-500 cursor-not-allowed' : 'border-cyan-300/40 bg-cyan-500/20 text-cyan-100 hover:bg-cyan-500/30'
            }`}
          >
            <Play size={13} />
            {isRunning ? 'Running...' : 'Run Simulation'}
          </button>
        )}
        <button
          onClick={resetSimulation}
          className="px-4 py-2 rounded-lg text-sm border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
        >
          Reset
        </button>
        {!isLabMode && (
          <button
            onClick={() => openApp('monitor')}
            className="px-4 py-2 rounded-lg text-sm border border-purple-300/30 bg-purple-500/20 text-purple-100 hover:bg-purple-500/30"
          >
            Open Security Monitor
          </button>
        )}
      </div>

      <div className="rounded-lg border border-white/10 bg-slate-950 p-3">
        <p className="text-xs text-slate-400 mb-2">Live attempt log</p>
        <div className="max-h-48 overflow-y-auto space-y-1">
          {attackLogs.length === 0 ? (
            <p className="text-xs text-slate-500">No attempts yet. Build wordlist.txt in Folder Structure and add passwords.</p>
          ) : (
            attackLogs.map((log) => (
              <div key={log.id} className="text-xs text-slate-200 flex items-center justify-between border-b border-white/5 pb-1">
                <span>
                  #{log.attempt} [{log.stage}] {log.sourceIp} tried &quot;<span className="text-cyan-200">{log.candidate}</span>&quot;
                </span>
                <span
                  className={
                    log.status === 'success' ? 'text-emerald-300' : log.status === 'lockout' ? 'text-amber-300' : 'text-slate-400'
                  }
                >
                  {log.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
  };

  const renderPhishingApp = () => (
    <div className="grid lg:grid-cols-[260px_1fr] gap-4">
      <p className="text-xs text-slate-400 col-span-full">
        Inbox simulation: open each email and classify it as <span className="text-rose-300">Suspicious</span> or <span className="text-emerald-300">Safe</span>. Score is shown at the bottom.
      </p>
      <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-2">
        <p className="text-xs text-slate-400">Inbox</p>
        {phishingEmails.map((mail) => (
          <button
            key={mail.id}
            onClick={() => {
              setSelectedMailId(mail.id);
              setMailMessage('');
            }}
            className={`w-full text-left rounded-lg border px-2 py-2 ${
              selectedMailId === mail.id
                ? 'border-cyan-300/30 bg-cyan-500/15 text-cyan-100'
                : 'border-white/10 bg-white/5 text-slate-200'
            }`}
          >
            <p className="text-xs font-medium truncate">{mail.subject}</p>
            <p className="text-[11px] text-slate-400 truncate">{mail.from}</p>
            <p className="text-[11px] text-slate-500 truncate">{mail.preview}</p>
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-3">
        <p className="text-xs text-slate-400">From: {selectedMail.from}</p>
        <h3 className="text-sm font-semibold text-white">{selectedMail.subject}</h3>
        <p className="text-xs text-slate-300 whitespace-pre-line">{selectedMail.body}</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => markMail('suspicious')}
            className="px-3 py-1.5 rounded border border-rose-300/30 bg-rose-500/20 text-rose-100 text-sm"
          >
            Mark Suspicious
          </button>
          <button
            onClick={() => markMail('safe')}
            className="px-3 py-1.5 rounded border border-emerald-300/30 bg-emerald-500/20 text-emerald-100 text-sm"
          >
            Mark Safe
          </button>
        </div>
        <p className="text-xs text-cyan-200">{mailMessage}</p>
        <div className="rounded-md border border-white/10 bg-slate-950 p-2">
          <p className="text-xs text-slate-300 inline-flex items-center gap-1.5">
            <Check size={12} />
            Score: {phishingScore.correct} / {phishingScore.total}
          </p>
        </div>
      </div>
    </div>
  );

  const renderBrowserApp = () => (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">
        Secure browser (sandboxed). Enter a URL and open to load the page. Use for safe research only.
      </p>
      <div className="flex flex-wrap gap-2">
        <input
          value={browserInput}
          onChange={(e) => setBrowserInput(e.target.value)}
          className="flex-1 min-w-[260px] rounded border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-100"
          placeholder="https://example.com"
        />
        <button
          onClick={navigateBrowser}
          className="px-3 py-2 rounded border border-cyan-300/30 bg-cyan-500/20 text-cyan-100 inline-flex items-center gap-1.5 text-sm"
        >
          <Search size={13} />
          Open
        </button>
      </div>
      <p className="text-xs text-slate-400">Current URL: {browserUrl}</p>
      <div className="rounded-lg border border-white/10 bg-black overflow-hidden h-[52vh]">
        <iframe title="akt-secure-browser" src={browserUrl} className="w-full h-full" />
      </div>
    </div>
  );

  const renderMonitorApp = () => (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">
        Security Monitor shows events from Brute Force Lab: failed attempts, lockouts, and compromises. Run simulations to populate data.
      </p>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-lg border border-white/10 bg-black/25 p-3">
          <p className="text-xs text-slate-400">Failed Attempts</p>
          <p className="text-lg font-semibold text-white">{failedCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Wrong password tries</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/25 p-3">
          <p className="text-xs text-slate-400">Lockout Events</p>
          <p className="text-lg font-semibold text-amber-300">{lockoutCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Account locked after threshold</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/25 p-3">
          <p className="text-xs text-slate-400">Compromise Events</p>
          <p className="text-lg font-semibold text-rose-300">{compromiseCount}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Password guessed successfully</p>
        </div>
      </div>

      {!isComplete ? (
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <p className="text-sm text-slate-300">No simulation data yet. Open Brute Force Lab, build a wordlist in Folder Structure, then run the simulation. Results will appear here and in Log Viewer.</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-300">
            Profile tested: <span className="text-slate-100 font-medium">{profile}</span>
          </p>
          <p className="text-sm text-slate-300">
            Attempt count at result: <span className="text-slate-100 font-medium">{attempts}</span>
          </p>
          <p className="text-sm text-slate-300">
            Wordlist entries used: <span className="text-slate-100 font-medium">{currentWordlist.length}</span>
          </p>
          <div
            className={`rounded-lg border px-3 py-2 text-sm ${
              result === 'breached'
                ? 'border-rose-400/30 bg-rose-500/10 text-rose-100'
                : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100'
            }`}
          >
            {result === 'breached' ? (
              <p className="inline-flex items-center gap-2">
                <AlertTriangle size={14} />
                Weak account breached. Attackers succeeded with common candidates from the password file.
              </p>
            ) : (
              <p className="inline-flex items-center gap-2">
                <CheckCircle2 size={14} />
                Strong account blocked by lockout threshold + stronger secret.
              </p>
            )}
          </div>
        </>
      )}

      <div className="rounded-lg border border-white/10 bg-black/25 p-3">
        <p className="text-sm text-white mb-2">Scenario Comparison</p>
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-5 gap-2 text-slate-400">
            <span>Profile</span>
            <span>Result</span>
            <span>Attempts</span>
            <span>Detect Score</span>
            <span>Duration</span>
          </div>
          {(['weak', 'strong'] as SecurityProfile[]).map((p) => {
            const summary = runHistory[p];
            return (
              <div key={p} className="grid grid-cols-5 gap-2 text-slate-200">
                <span className="uppercase">{p}</span>
                <span>{summary?.result || '-'}</span>
                <span>{summary?.attempts ?? '-'}</span>
                <span>{summary ? `${summary.detectionScore}%` : '-'}</span>
                <span>{summary ? `${(summary.durationMs / 1000).toFixed(1)}s` : '-'}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderTerminalApp = () => (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">
        Training terminal. Allowed commands: <span className="text-cyan-200">help</span>, <span className="text-cyan-200">whoami</span>, <span className="text-cyan-200">pwd</span>, <span className="text-cyan-200">ls</span>, <span className="text-cyan-200">cat brief</span> or <span className="text-cyan-200">cat wordlist</span>.
      </p>
      <div className="rounded-lg border border-white/10 bg-black overflow-hidden font-mono text-sm">
        <div className="max-h-64 overflow-y-auto p-3 space-y-1 text-slate-200">
          {terminalOutput.map((line, i) => (
            <div key={i} className={line.startsWith('$') ? 'text-cyan-300' : ''}>
              {line}
            </div>
          ))}
        </div>
        <div className="flex border-t border-white/10">
          <span className="text-slate-500 pl-3 py-2">$</span>
          <input
            value={terminalInput}
            onChange={(e) => setTerminalInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                runTerminalCommand(terminalInput);
                setTerminalInput('');
              }
            }}
            className="flex-1 bg-transparent px-2 py-2 text-slate-100 outline-none"
            placeholder="Type command..."
          />
        </div>
      </div>
    </div>
  );

  const renderPasswordCheckerApp = () => {
    const p = passwordCheckInput;
    const lengthOk = p.length >= 8;
    const hasUpper = /[A-Z]/.test(p);
    const hasLower = /[a-z]/.test(p);
    const hasNumber = /\d/.test(p);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(p);
    const strength = [lengthOk, hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
    return (
      <div className="space-y-4">
        <p className="text-xs text-slate-400">Check password strength and policy compliance. Enter a password below to see the strength meter and checklist.</p>
        {!passwordCheckInput && (
          <div className="rounded-lg border border-white/10 bg-black/25 p-3 text-xs text-slate-400">
            <p className="text-slate-300 font-medium mb-1">Policy requirements</p>
            <ul className="list-disc list-inside space-y-0.5 text-slate-400">
              <li>At least 8 characters</li>
              <li>Uppercase and lowercase letters</li>
              <li>At least one number</li>
              <li>At least one special character (!@#$%^&* etc.)</li>
              <li>Account lockout after 5 failed attempts</li>
            </ul>
          </div>
        )}
        <input
          type="password"
          value={passwordCheckInput}
          onChange={(e) => setPasswordCheckInput(e.target.value)}
          className="w-full rounded border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-100"
          placeholder="Enter password to check"
        />
        {passwordCheckInput && (
          <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-2">
            <p className="text-xs text-slate-400">Strength: {strength}/5</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded ${i <= strength ? (strength <= 2 ? 'bg-rose-500' : strength <= 4 ? 'bg-amber-500' : 'bg-emerald-500') : 'bg-slate-700'}`}
                />
              ))}
            </div>
            <ul className="text-xs text-slate-300 space-y-1">
              <li className={lengthOk ? 'text-emerald-400' : 'text-slate-500'}>At least 8 characters</li>
              <li className={hasUpper ? 'text-emerald-400' : 'text-slate-500'}>Uppercase letter</li>
              <li className={hasLower ? 'text-emerald-400' : 'text-slate-500'}>Lowercase letter</li>
              <li className={hasNumber ? 'text-emerald-400' : 'text-slate-500'}>Number</li>
              <li className={hasSpecial ? 'text-emerald-400' : 'text-slate-500'}>Special character</li>
            </ul>
            <p className="text-xs text-slate-400 mt-2">Policy: lockout after 5 failed attempts; MFA recommended for sensitive accounts.</p>
          </div>
        )}
      </div>
    );
  };

  const renderSettingsApp = () => (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">Control this lab user’s security profile and MFA. Changes apply to Brute Force Lab and User Management.</p>
      <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-3">
        <p className="text-sm font-medium text-white">Brute Force Lab profile</p>
        <div className="flex gap-2">
          <button
            onClick={() => { setProfile('weak'); resetSimulation(); }}
            className={`px-3 py-2 rounded-lg text-sm border ${profile === 'weak' ? 'border-rose-300/40 bg-rose-500/10 text-rose-100' : 'border-white/10 bg-white/5 text-slate-200'}`}
          >
            Weak (no lockout discipline)
          </button>
          <button
            onClick={() => { setProfile('strong'); resetSimulation(); }}
            className={`px-3 py-2 rounded-lg text-sm border ${profile === 'strong' ? 'border-emerald-300/40 bg-emerald-500/10 text-emerald-100' : 'border-white/10 bg-white/5 text-slate-200'}`}
          >
            Strong (lockout + complex secret)
          </button>
        </div>
      </div>
      <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-3">
        <p className="text-sm font-medium text-white">MFA (simulated)</p>
        <label className="flex items-center gap-2 text-sm text-slate-200">
          <input
            type="checkbox"
            checked={mfaEnabled}
            onChange={(e) => setMfaEnabled(e.target.checked)}
            className="rounded border-white/20"
          />
          Multi-factor authentication enabled
        </label>
      </div>
    </div>
  );

  const renderAlertsApp = () => (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">Security alerts and notifications.</p>
      <div className="max-h-72 overflow-y-auto space-y-2">
        {alerts.length === 0 ? (
          <p className="text-xs text-slate-500">No alerts yet.</p>
        ) : (
          alerts.map((a) => (
            <div
              key={a.id}
              className={`rounded-lg border px-3 py-2 text-sm ${
                a.type === 'critical' ? 'border-rose-400/30 bg-rose-500/10 text-rose-100' :
                a.type === 'warning' ? 'border-amber-400/30 bg-amber-500/10 text-amber-100' :
                'border-white/10 bg-white/5 text-slate-200'
              }`}
            >
              {a.message}
            </div>
          ))
        )}
      </div>
    </div>
  );

  const PUBLIC_NETWORKS = [
    { id: 'coffee', name: 'Public_WiFi_CoffeeShop', secure: false },
    { id: 'airport', name: 'Airport_Free_WiFi', secure: false },
  ];
  const SECURE_NETWORK = { id: 'home', name: 'Home_Network_Secure', secure: true };

  const renderWifiApp = () => (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">
        Simulated WiFi. Connect to a public network to see what you are exposed to on untrusted hotspots.
      </p>
      {!wifiConnected ? (
        <>
          <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-2">
            <p className="text-xs text-slate-400 font-medium">Available networks</p>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                <span className="text-sm text-slate-200">{SECURE_NETWORK.name}</span>
                <span className="text-[10px] text-emerald-400">Secure</span>
              </div>
              {PUBLIC_NETWORKS.map((net) => (
                <div key={net.id} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <span className="text-sm text-slate-200">{net.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setWifiConnected(true);
                      setWifiNetworkName(net.name);
                    }}
                    className="px-3 py-1.5 rounded border border-amber-400/40 bg-amber-500/20 text-amber-100 text-xs font-medium hover:bg-amber-500/30"
                  >
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-slate-500">Connect to a public network to reveal the &quot;What you are exposed to&quot; section below.</p>
        </>
      ) : (
        <>
          <div className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 flex items-center justify-between">
            <span className="text-sm text-amber-100">Connected to {wifiNetworkName}</span>
            <button
              type="button"
              onClick={() => { setWifiConnected(false); setWifiNetworkName(null); }}
              className="text-xs text-amber-200 hover:text-white underline"
            >
              Disconnect
            </button>
          </div>
          <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 space-y-3">
            <h3 className="text-sm font-semibold text-rose-100">What you are exposed to</h3>
            <p className="text-xs text-rose-200/90">
              On this simulated public WiFi, an attacker on the same network could:
            </p>
            <ul className="space-y-2 text-xs text-slate-200">
              {[
                {
                  id: 'traffic',
                  title: 'Traffic visible to others',
                  desc: 'Unencrypted HTTP and DNS can be seen by anyone on the same network.',
                  seen: 'What could be seen: DNS lookups (e.g. bank.com, email.com), URLs of sites you visit, and any data sent over HTTP—including login forms if the site uses HTTP instead of HTTPS. An attacker could see "POST /login" with username and password in clear text.',
                },
                {
                  id: 'eviltwin',
                  title: 'Evil twin risk',
                  desc: 'Attackers can set up fake hotspots with similar names to steal passwords.',
                  seen: 'What could be seen: A fake captive portal that looks like "Starbucks WiFi – log in". When you enter your email and password, the attacker captures them. They may also see which sites you try to open and serve you a fake login page for your bank or email.',
                },
                {
                  id: 'session',
                  title: 'Session hijacking',
                  desc: 'Cookies or tokens sent over the network could be captured.',
                  seen: 'What could be seen: Session cookies or auth tokens sent with your requests. An attacker can replay them to access your accounts without your password—e.g. open your email, social media, or shopping account as if they were you, until the session expires.',
                },
                {
                  id: 'malware',
                  title: 'Malware and redirects',
                  desc: 'Rogue hotspots can redirect you to phishing or malware sites.',
                  seen: 'What could be seen: Your browser requesting a normal site (e.g. updates.example.com) is redirected to a server that serves malware or a phishing page. The attacker can inject ads, replace downloads with trojans, or show a fake "Your device is infected" page to scare you into installing malware.',
                },
              ].map((risk) => (
                <li key={risk.id} className="rounded-lg border border-white/10 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setWifiExpandedRisk((prev) => (prev === risk.id ? null : risk.id))}
                    className="w-full flex gap-2 text-left p-2.5 hover:bg-white/5 transition-colors"
                  >
                    <AlertTriangle size={14} className="text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>{risk.title}</strong> — {risk.desc}</span>
                    <span className="ml-auto text-amber-300 shrink-0">
                      {wifiExpandedRisk === risk.id ? '▼' : '▶'}
                    </span>
                  </button>
                  {wifiExpandedRisk === risk.id && (
                    <div className="border-t border-rose-400/30 bg-black/30 px-3 py-3">
                      <p className="text-xs font-medium text-amber-200/90 mb-1">What could potentially be seen:</p>
                      <p className="text-xs text-slate-200 leading-relaxed">{risk.seen}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 pt-1">
              Use a VPN, only use HTTPS sites, and avoid banking or email login on public WiFi in real life.
            </p>
          </div>
        </>
      )}
    </div>
  );

  const renderNotesApp = () => (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">Mission brief and lab instructions (read-only view of brief.txt). Edit content in File Manager.</p>
      <div className="rounded-lg border border-white/10 bg-black/25 p-3">
        <h3 className="text-sm font-semibold text-white mb-2">brief.txt</h3>
        <p className="text-sm text-slate-300 whitespace-pre-wrap">{files['brief.txt'] ?? '(empty)'}</p>
        <button
          onClick={() => openApp('files')}
          className="mt-3 px-3 py-1.5 rounded border border-cyan-300/30 bg-cyan-500/20 text-cyan-100 text-sm"
        >
          Open in Folder Structure to edit
        </button>
      </div>
    </div>
  );

  const parseSharkFilter = (filter: string): 80 | 443 | null => {
    const trimmed = filter.trim().toLowerCase();
    if (trimmed === 'tcp.port == 80' || trimmed === 'tcp.port==80') return 80;
    if (trimmed === 'tcp.port == 443' || trimmed === 'tcp.port==443') return 443;
    return null;
  };

  const filteredSharkPackets = (() => {
    const portFilter = parseSharkFilter(sharkFilter);
    if (portFilter === null) return sharkPackets;
    return sharkPackets.filter((p) => p.port === portFilter);
  })();

  const renderSharkApp = () => (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">
        Simulated packet capture. Visit sites in Test HTTP Browser and submit forms; traffic appears here. Use filter: tcp.port == 80 (HTTP) or tcp.port == 443 (HTTPS).
      </p>
      <div className="rounded-lg border border-white/10 bg-slate-950 overflow-hidden">
        <div className="flex items-center gap-2 border-b border-white/10 px-2 py-1.5 bg-slate-800/80">
          <Search size={14} className="text-slate-400 shrink-0" />
          <input
            type="text"
            value={sharkFilter}
            onChange={(e) => setSharkFilter(e.target.value)}
            placeholder="Filter (e.g. tcp.port == 80 or tcp.port == 443)"
            className="flex-1 min-w-0 bg-transparent text-sm text-slate-200 placeholder-slate-500 border-none outline-none"
          />
        </div>
        <div className="flex flex-col max-h-[50vh]">
          <div className="flex-1 min-h-0 overflow-auto">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-slate-800/95 text-slate-400 font-medium">
                <tr>
                  <th className="text-left py-1.5 px-2 w-12">No.</th>
                  <th className="text-left py-1.5 px-2 w-16">Time</th>
                  <th className="text-left py-1.5 px-2">Protocol</th>
                  <th className="text-left py-1.5 px-2">Host</th>
                  <th className="text-left py-1.5 px-2">Method</th>
                  <th className="text-left py-1.5 px-2">Port</th>
                </tr>
              </thead>
              <tbody>
                {filteredSharkPackets.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-4 px-2 text-slate-500 text-center">
                      {sharkPackets.length === 0
                        ? 'No packets yet. Open Test HTTP Browser, visit a site, and submit a form to generate traffic.'
                        : 'No packets match the filter. Try tcp.port == 80 or tcp.port == 443.'}
                    </td>
                  </tr>
                ) : (
                  filteredSharkPackets.map((p, i) => (
                    <tr
                      key={p.id}
                      onClick={() => setSharkSelectedPacketId(sharkSelectedPacketId === p.id ? null : p.id)}
                      className={`border-t border-white/5 cursor-pointer ${sharkSelectedPacketId === p.id ? 'bg-cyan-500/20 text-cyan-100' : 'text-slate-300 hover:bg-white/5'}`}
                    >
                      <td className="py-1 px-2">{i + 1}</td>
                      <td className="py-1 px-2">{p.time}</td>
                      <td className="py-1 px-2">{p.protocol}</td>
                      <td className="py-1 px-2 truncate max-w-[120px]" title={p.host}>{p.host}</td>
                      <td className="py-1 px-2">{p.method}</td>
                      <td className="py-1 px-2">{p.port}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="border-t border-white/10 p-2 bg-black/30 min-h-[80px]">
            <p className="text-[10px] text-slate-500 uppercase font-medium mb-1">Packet details</p>
            {!sharkSelectedPacketId ? (
              <p className="text-xs text-slate-500">Click a packet to view details.</p>
            ) : (() => {
              const p = sharkPackets.find((x) => x.id === sharkSelectedPacketId);
              if (!p) return <p className="text-xs text-slate-500">Packet not found.</p>;
              return (
                <div className="text-xs space-y-1 font-mono">
                  <div><span className="text-slate-500">Hypertext Transfer Protocol</span> / <span className="text-slate-400">Transport Layer Security</span></div>
                  {p.protocol === 'HTTP' && p.payload ? (
                    <pre className="text-amber-200/90 whitespace-pre-wrap break-all mt-1">{p.payload}</pre>
                  ) : (
                    <p className="text-slate-500 mt-1">Encrypted Application Data (ciphertext not readable)</p>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );

  const addSharkPacket = (protocol: 'HTTP' | 'HTTPS', method: string, host: string, path: string, payload: string | null) => {
    const port: 80 | 443 = protocol === 'HTTP' ? 80 : 443;
    const id = 'pkt-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    const time = new Date().toLocaleTimeString('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 3 }).replace(',', '.');
    setSharkPackets((prev) => [...prev, { id, time, protocol, method, host, path, port, payload }]);
  };

  const TEST_HTTP_PAGES: { id: TestHttpPageId; label: string; protocol: 'HTTP' | 'HTTPS'; path: string }[] = [
    { id: 'httptestcard.unencrypt', label: 'HTTP with card — httptestcard.unencrypt', protocol: 'HTTP', path: '/card' },
    { id: 'httptestlogin.unencrypt', label: 'HTTP with login — httptestlogin.unencrypt', protocol: 'HTTP', path: '/login' },
    { id: 'httpstestcard.encrypt', label: 'HTTPS with card — httpstestcard.encrypt', protocol: 'HTTPS', path: '/card' },
    { id: 'httpstestlogin.encrypt', label: 'HTTPS with login — httpstestlogin.encrypt', protocol: 'HTTPS', path: '/login' },
  ];

  const renderTestHttpBrowserApp = () => (
    <div className="space-y-4">
      <p className="text-xs text-slate-400">
        Fake test sites for the lab. Click a link to open the page; submit the form to generate traffic. Open Shark to see the captured traffic (plaintext for HTTP, encrypted for HTTPS).
      </p>
      <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-2">
        <h3 className="text-sm font-semibold text-white">Test sites</h3>
        {TEST_HTTP_PAGES.map((page) => (
          <button
            key={page.id}
            type="button"
            onClick={() => setTestHttpBrowserPage(testHttpBrowserPage === page.id ? null : page.id)}
            className={`w-full text-left px-3 py-2 rounded border text-sm ${testHttpBrowserPage === page.id ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-100' : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'}`}
          >
            {page.protocol === 'HTTPS' && <Lock size={12} className="inline mr-1.5 text-emerald-400" />}
            {page.label}
          </button>
        ))}
      </div>
      {testHttpBrowserPage && (() => {
        const page = TEST_HTTP_PAGES.find((p) => p.id === testHttpBrowserPage);
        if (!page) return null;
        const isLogin = page.path === '/login';
        return (
          <div className="rounded-lg border border-white/10 bg-slate-900/80 p-4 space-y-4">
            <h3 className="text-sm font-semibold text-slate-200">{page.id}</h3>
            {isLogin ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const username = (form.querySelector('[name="username"]') as HTMLInputElement)?.value ?? '';
                  const password = (form.querySelector('[name="password"]') as HTMLInputElement)?.value ?? '';
                  const payload = `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`;
                  addSharkPacket(page.protocol, 'POST', page.id, '/login', page.protocol === 'HTTP' ? payload : null);
                  setTestHttpBrowserPage(null);
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Username</label>
                  <input name="username" type="text" defaultValue="testuser" className="w-full px-2 py-1.5 rounded bg-black/40 border border-white/20 text-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Password</label>
                  <input name="password" type="password" defaultValue="fakepassword123" className="w-full px-2 py-1.5 rounded bg-black/40 border border-white/20 text-slate-200 text-sm" />
                </div>
                <button type="submit" className="px-3 py-2 rounded bg-cyan-500/30 text-cyan-100 text-sm font-medium border border-cyan-400/40 hover:bg-cyan-500/40">
                  Login
                </button>
              </form>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const fullname = (form.querySelector('[name="fullname"]') as HTMLInputElement)?.value ?? '';
                  const cardnumber = (form.querySelector('[name="cardnumber"]') as HTMLInputElement)?.value ?? '';
                  const expiry = (form.querySelector('[name="expiry"]') as HTMLInputElement)?.value ?? '';
                  const cvv = (form.querySelector('[name="cvv"]') as HTMLInputElement)?.value ?? '';
                  const payload = `fullname=${encodeURIComponent(fullname)}&cardnumber=${encodeURIComponent(cardnumber)}&expiry=${encodeURIComponent(expiry)}&cvv=${encodeURIComponent(cvv)}`;
                  addSharkPacket(page.protocol, 'POST', page.id, '/card', page.protocol === 'HTTP' ? payload : null);
                  setTestHttpBrowserPage(null);
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Name</label>
                  <input name="fullname" type="text" defaultValue="Test User" className="w-full px-2 py-1.5 rounded bg-black/40 border border-white/20 text-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Card number</label>
                  <input name="cardnumber" type="text" defaultValue="1111222233334444" className="w-full px-2 py-1.5 rounded bg-black/40 border border-white/20 text-slate-200 text-sm" />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-xs text-slate-400 mb-1">Expiry</label>
                    <input name="expiry" type="text" defaultValue="12/28" className="w-full px-2 py-1.5 rounded bg-black/40 border border-white/20 text-slate-200 text-sm" />
                  </div>
                  <div className="w-20">
                    <label className="block text-xs text-slate-400 mb-1">CVV</label>
                    <input name="cvv" type="text" defaultValue="123" className="w-full px-2 py-1.5 rounded bg-black/40 border border-white/20 text-slate-200 text-sm" />
                  </div>
                </div>
                <button type="submit" className="px-3 py-2 rounded bg-cyan-500/30 text-cyan-100 text-sm font-medium border border-cyan-400/40 hover:bg-cyan-500/40">
                  Pay
                </button>
              </form>
            )}
            <p className="text-xs text-slate-500">
              Form submitted. Open Shark and use filter tcp.port == {page.protocol === 'HTTP' ? '80' : '443'} to see this traffic.
            </p>
          </div>
        );
      })()}
    </div>
  );

  const renderLogsApp = () => (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">Auth and security event log (read-only). Entries are added when you run Brute Force Lab.</p>
      <div className="rounded-lg border border-white/10 bg-slate-950 p-3 font-mono text-xs max-h-72 overflow-y-auto space-y-1">
        <div className="text-slate-500">[AKT] System log started. Training mode.</div>
        <div className="text-slate-600">[AKT] Log viewer ready. Events will appear below after Brute Force runs.</div>
        {attackLogs.length === 0 ? (
          <div className="text-slate-500">No auth events yet. Run Brute Force Lab to generate entries.</div>
        ) : (
          attackLogs.map((log) => (
            <div key={log.id} className="text-slate-300">
              [{log.status}] attempt={log.attempt} src={log.sourceIp} stage={log.stage} candidate=&quot;{log.candidate}&quot;
            </div>
          ))
        )}
      </div>
    </div>
  );

  const renderReportApp = () => {
    const reportText = [
      '--- AKT Lab Report ---',
      `Profile: ${profile}`,
      `Brute force: ${isComplete ? (result === 'breached' ? 'Breached' : 'Blocked') : 'Not run'}`,
      `Attempts at result: ${attempts}`,
      `Phishing score: ${phishingScore.correct}/${phishingScore.total}`,
      `Alerts: ${alerts.length}`,
      '--- End report ---',
    ].join('\n');
    return (
      <div className="space-y-4">
        <p className="text-xs text-slate-400">Export a summary of this user’s lab session. Copy to clipboard or download as a text file.</p>
        <pre className="rounded-lg border border-white/10 bg-black/25 p-3 text-xs text-slate-300 whitespace-pre-wrap">
          {reportText}
        </pre>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => navigator.clipboard.writeText(reportText)}
            className="px-3 py-2 rounded-lg border border-cyan-300/30 bg-cyan-500/20 text-cyan-100 text-sm inline-flex items-center gap-1.5"
          >
            <Copy size={14} />
            Copy to clipboard
          </button>
          <button
            onClick={() => {
              const blob = new Blob([reportText], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'akt-lab-report.txt';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-slate-200 text-sm inline-flex items-center gap-1.5"
          >
            <Download size={14} />
            Download .txt
          </button>
        </div>
      </div>
    );
  };

  const renderWindowContent = () => {
    if (!activeApp) {
      return null;
    }

    return (
      <div className="rounded-2xl border border-white/15 bg-slate-950/85 overflow-hidden backdrop-blur-sm">
        <div className="h-10 border-b border-white/10 bg-slate-900/90 px-3 flex items-center justify-between">
          <p className="text-sm text-slate-100 inline-flex items-center gap-2">
            {appIcon[activeApp]} {appLabel[activeApp]}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveApp(null)}
              className="w-7 h-7 rounded text-slate-300 hover:bg-white/10 grid place-content-center"
              title="Minimize"
            >
              <span className="text-xs">_</span>
            </button>
            <button
              onClick={() => closeApp(activeApp)}
              className="w-7 h-7 rounded text-slate-300 hover:bg-rose-500/40 grid place-content-center"
              title="Close"
            >
              <X size={13} />
            </button>
          </div>
        </div>
        <div className="p-4 max-h-[66vh] overflow-y-auto">
          {activeApp === 'files' && renderFilesApp()}
          {activeApp === 'bruteforce' && renderBruteforceApp()}
          {activeApp === 'phishing' && renderPhishingApp()}
          {activeApp === 'browser' && renderBrowserApp()}
          {activeApp === 'monitor' && renderMonitorApp()}
          {activeApp === 'notes' && renderNotesApp()}
          {activeApp === 'wifi' && renderWifiApp()}
          {activeApp === 'shark' && renderSharkApp()}
          {activeApp === 'testHttpBrowser' && renderTestHttpBrowserApp()}
        </div>
      </div>
    );
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col items-center relative overflow-hidden bg-zinc-800 pt-[250px] pb-16 sm:pb-24 px-4 sm:px-6">
        {/* Host / desk background - not the VM */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-800 to-zinc-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(0,0,0,0.3)_0%,transparent_70%)]" />

        {/* VM monitor frame - same size as desktop (max-w-6xl) */}
        <div className="relative z-10 flex flex-col items-center w-full max-w-6xl">
          <div className="rounded-t-2xl bg-zinc-900 border border-zinc-700 border-b-0 px-6 py-2 flex items-center gap-3 shadow-lg w-full max-w-6xl">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/90 shadow-[0_0_8px_rgba(34,197,94,0.6)]" title="Power" />
            <span className="text-[11px] text-zinc-500 font-medium tracking-wider uppercase">AKT Virtual Machine</span>
          </div>
          <div
            className="relative rounded-b-2xl border-2 border-zinc-700 border-t-zinc-600 bg-zinc-950 p-3 shadow-2xl w-full max-w-6xl"
            style={{ boxShadow: 'inset 0 0 60px rgba(0,0,0,0.5), 0 20px 60px rgba(0,0,0,0.5)' }}
          >
            {/* VM screen area - same size as desktop: full width, min-h-[700px] */}
            <div className="relative w-full min-h-[700px] rounded-lg overflow-hidden bg-slate-950 border border-slate-700/80">
              {/* Subtle scanline / screen texture */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.03] z-10"
                style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)',
                }}
              />
              {/* VM title bar - same as desktop */}
              <div className="h-11 shrink-0 border-b border-white/10 bg-slate-800/80 flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cyan-300 to-blue-500 text-black text-[11px] font-bold grid place-content-center">
                    AKT
                  </div>
                  <span className="text-sm text-slate-200">AKT OS 2.0 — Login</span>
                </div>
                <span className="text-xs text-slate-500">Secure Lab VM</span>
              </div>
              {/* Login content - landscape, fills the big screen */}
              <div className="absolute inset-0 top-11 flex flex-row items-stretch">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `
                      radial-gradient(ellipse 80% 60% at 20% 50%, rgba(34, 211, 238, 0.08) 0%, transparent 50%),
                      radial-gradient(ellipse 50% 50% at 80% 50%, rgba(59, 130, 246, 0.04) 0%, transparent 50%)
                    `,
                  }}
                />
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-12 px-12 border-r border-white/5">
                  <div className="inline-flex w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500/25 to-blue-600/25 border border-cyan-400/25 items-center justify-center text-4xl font-bold text-cyan-200 mb-4">
                    AKT
                  </div>
                  <h1 className="text-2xl font-semibold text-white">Sign in to AKT OS</h1>
                  <p className="text-sm text-slate-500 mt-2">Training environment</p>
                </div>
                <div className="relative z-10 w-full max-w-sm flex flex-col justify-center py-12 px-12">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label htmlFor="akt-username" className="block text-sm font-medium text-slate-400 mb-2">
                        Username
                      </label>
                      <input
                        id="akt-username"
                        type="text"
                        value={loginUsername}
                        onChange={(e) => { setLoginUsername(e.target.value); setLoginError(''); }}
                        autoComplete="username"
                        className="w-full rounded-xl border border-white/10 bg-slate-800/90 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                        placeholder="akt"
                      />
                    </div>
                    <div>
                      <label htmlFor="akt-password" className="block text-sm font-medium text-slate-400 mb-2">
                        Password
                      </label>
                      <input
                        id="akt-password"
                        type="password"
                        value={loginPassword}
                        onChange={(e) => { setLoginPassword(e.target.value); setLoginError(''); }}
                        autoComplete="current-password"
                        className="w-full rounded-xl border border-white/10 bg-slate-800/90 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                        placeholder="••••"
                      />
                    </div>
                    {loginError && (
                      <p className="text-sm text-rose-400 flex items-center gap-2">
                        <AlertTriangle size={16} className="shrink-0" />
                        {loginError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-3 text-base border border-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                    >
                      Sign in
                    </button>
                  </form>
                  <p className="text-sm text-slate-500 mt-4">
                    Default: <span className="text-slate-400">akt</span> / <span className="text-slate-400">1234</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center relative overflow-hidden bg-zinc-800 pt-[250px] pb-16 sm:pb-24 px-4 sm:px-6">
      {/* Same host background as login */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-800 to-zinc-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(0,0,0,0.3)_0%,transparent_70%)]" />

      {/* Switch user password modal */}
      {pendingSwitchUserId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" aria-modal="true" role="dialog" aria-labelledby="switch-user-title">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={cancelSwitchUser} aria-hidden />
          <div className="relative w-full max-w-sm rounded-2xl border border-white/15 bg-slate-900 shadow-2xl p-6 space-y-4">
            <h2 id="switch-user-title" className="text-lg font-semibold text-white">
              Switch user
            </h2>
            <p className="text-sm text-slate-400">
              Enter password for <span className="text-slate-200 font-medium">{users.find((u) => u.id === pendingSwitchUserId)?.name ?? 'user'}</span>
            </p>
            <input
              type="password"
              value={switchPasswordInput}
              onChange={(e) => { setSwitchPasswordInput(e.target.value); setSwitchPasswordError(''); }}
              onKeyDown={(e) => e.key === 'Enter' && confirmSwitchUser()}
              placeholder="Password"
              className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
              autoFocus
            />
            {switchPasswordError && (
              <p className="text-sm text-rose-400">{switchPasswordError}</p>
            )}
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={cancelSwitchUser}
                className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-200 text-sm font-medium hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmSwitchUser}
                className="flex-1 px-4 py-2.5 rounded-xl border border-cyan-300/30 bg-cyan-500/20 text-cyan-100 text-sm font-medium hover:bg-cyan-500/30"
              >
                Switch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Same VM monitor frame as login */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-6xl">
        <div className="rounded-t-2xl bg-zinc-900 border border-zinc-700 border-b-0 px-6 py-2 flex items-center gap-3 shadow-lg w-full max-w-6xl">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/90 shadow-[0_0_8px_rgba(34,197,94,0.6)]" title="Power" />
          <span className="text-[11px] text-zinc-500 font-medium tracking-wider uppercase">AKT Virtual Machine</span>
        </div>
        <div
          className="relative rounded-b-2xl border-2 border-zinc-700 border-t-zinc-600 bg-zinc-950 p-3 shadow-2xl w-full max-w-6xl"
          style={{ boxShadow: 'inset 0 0 60px rgba(0,0,0,0.5), 0 20px 60px rgba(0,0,0,0.5)' }}
        >
          {/* VM screen - same style as login */}
          <div className="relative w-full min-h-[700px] rounded-lg overflow-hidden bg-slate-950 border border-slate-700/80">
            {/* Subtle scanline overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.02] z-[1]"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)',
              }}
            />
            <div className="relative z-0 flex flex-col h-full min-h-[700px]">
              {/* VM OS title bar (inside screen) */}
              <div className="h-11 shrink-0 border-b border-white/10 bg-slate-800/80 flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cyan-300 to-blue-500 text-black text-[11px] font-bold grid place-content-center">
                    AKT
                  </div>
                  <p className="text-sm text-slate-200">AKT OS 2.0 - Security Desktop</p>
                </div>
                <p className="text-xs text-slate-500">Secure Lab VM · course {courseId || 'n/a'}, lesson {lessonId || 'n/a'}</p>
              </div>

              <div
                className="grid flex-1 min-h-0 transition-[grid-template-columns] duration-200"
                style={{
                  gridTemplateColumns: sidebarCollapsed ? '56px 1fr' : '220px 1fr',
                }}
              >
            <aside className="border-r border-white/10 bg-slate-900/70 flex flex-col overflow-hidden shrink-0">
              <div className="p-2 flex items-center justify-center min-h-[48px]">
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed((c) => !c)}
                  className="p-2 rounded-lg text-slate-400 hover:bg-white/10 hover:text-slate-200 inline-flex items-center justify-center"
                  title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                  {sidebarCollapsed ? <PanelLeft size={20} /> : <PanelLeftClose size={20} />}
                </button>
              </div>
              {!sidebarCollapsed && (
                <div className="px-3 pb-4 flex-1 min-w-0 overflow-y-auto">
                  <button
                    type="button"
                    onClick={() => setSidebarUserMgmtOpen((o) => !o)}
                    className="w-full flex items-center justify-between gap-2 py-2.5 px-2 rounded-lg text-left text-sm font-medium text-slate-200 hover:bg-white/10"
                  >
                    <span>User Management</span>
                    {sidebarUserMgmtOpen ? <ChevronDown size={16} className="text-slate-400 shrink-0" /> : <ChevronRight size={16} className="text-slate-400 shrink-0" />}
                  </button>
                  {sidebarUserMgmtOpen && (
                    <div className="pl-2 pr-1 pb-3 space-y-2 border-l border-white/10 ml-1.5">
                      {showCreateUserForm ? (
                        <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-2">
                          <p className="text-xs text-slate-300 font-medium">New user</p>
                          <input
                            type="text"
                            value={newUsername}
                            onChange={(e) => setNewUsername(e.target.value)}
                            placeholder="Username"
                            className="w-full rounded bg-slate-900 border border-white/10 px-2 py-1.5 text-sm text-slate-100 placeholder:text-slate-500"
                          />
                          <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Password"
                            className="w-full rounded bg-slate-900 border border-white/10 px-2 py-1.5 text-sm text-slate-100 placeholder:text-slate-500"
                          />
                          <div className="flex gap-2 pt-1">
                            <button
                              type="button"
                              onClick={createUser}
                              className="flex-1 px-2 py-1.5 rounded border border-cyan-300/30 bg-cyan-500/20 text-cyan-100 text-sm"
                            >
                              Create
                            </button>
                            <button
                              type="button"
                              onClick={cancelCreateUser}
                              className="flex-1 px-2 py-1.5 rounded border border-white/10 bg-white/5 text-slate-200 text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowCreateUserForm(true)}
                          className="w-full px-3 py-2 rounded-lg border border-cyan-300/30 bg-cyan-500/20 text-cyan-100 text-sm inline-flex items-center justify-center gap-2"
                        >
                          <UserPlus size={16} />
                          Create user
                        </button>
                      )}
                      <div className="space-y-1 max-h-40 overflow-y-auto">
                        {users.map((user) => (
                          <div key={user.id} className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => startSwitchUser(user.id)}
                              className={`flex-1 min-w-0 text-left px-3 py-2 rounded-lg text-sm border inline-flex items-center gap-2 ${
                                currentUserId === user.id
                                  ? 'bg-cyan-500/20 border-cyan-300/30 text-cyan-100'
                                  : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
                              }`}
                            >
                              <User size={14} />
                              <span className="truncate">{user.name}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => startChangePassword(user.id)}
                              className="px-2 py-1.5 rounded text-xs text-slate-400 hover:bg-white/10 hover:text-slate-200 shrink-0"
                              title="Change password"
                            >
                              <KeyRound size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                      {changingPasswordUserId && (
                        <div className="rounded-lg border border-white/10 bg-black/25 p-3 space-y-2">
                          <p className="text-xs text-slate-300 font-medium">
                            New password for {users.find((u) => u.id === changingPasswordUserId)?.name}
                          </p>
                          <input
                            type="password"
                            value={changePasswordValue}
                            onChange={(e) => setChangePasswordValue(e.target.value)}
                            placeholder="New password"
                            className="w-full rounded bg-slate-900 border border-white/10 px-2 py-1.5 text-sm text-slate-100 placeholder:text-slate-500"
                          />
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={confirmChangePassword}
                              className="flex-1 px-2 py-1.5 rounded border border-cyan-300/30 bg-cyan-500/20 text-cyan-100 text-sm"
                            >
                              Set password
                            </button>
                            <button
                              type="button"
                              onClick={cancelChangePassword}
                              className="flex-1 px-2 py-1.5 rounded border border-white/10 bg-white/5 text-slate-200 text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSidebarPowerOpen((o) => !o)}
                    className="w-full flex items-center justify-between gap-2 py-2.5 px-2 rounded-lg text-left text-sm font-medium text-slate-200 hover:bg-white/10"
                  >
                    <span>Power Options</span>
                    {sidebarPowerOpen ? <ChevronDown size={16} className="text-slate-400 shrink-0" /> : <ChevronRight size={16} className="text-slate-400 shrink-0" />}
                  </button>
                  {sidebarPowerOpen && (
                    <div className="pl-2 pr-1 pb-3 space-y-2 border-l border-white/10 ml-1.5">
                      <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                        <Lock size={12} /> Real Terminal Locked
                      </p>
                      <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                        <Lock size={12} /> System Settings Locked
                      </p>
                    </div>
                  )}
                </div>
              )}
            </aside>

            <main className="relative min-h-[700px] overflow-hidden">
              {/* AKT desktop background */}
              <div
                className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
                aria-hidden
              >
                <div
                  className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800"
                  style={{
                    backgroundImage: `
                      radial-gradient(ellipse 80% 50% at 50% 50%, rgba(56, 189, 248, 0.08) 0%, transparent 55%),
                      radial-gradient(ellipse 60% 40% at 80% 20%, rgba(59, 130, 246, 0.06) 0%, transparent 50%)
                    `,
                  }}
                />
                <span className="font-display text-[clamp(6rem,18vw,14rem)] font-bold text-white/[0.04] tracking-[0.02em]">
                  AKT
                </span>
              </div>

              {/* Desktop app icons on home screen */}
              <div className="relative pt-6 pl-6 flex flex-wrap gap-x-10 gap-y-8">
                {desktopAppIds.map((app) => (
                  <button
                    key={app}
                    onClick={() => openApp(app)}
                    className="flex flex-col items-center gap-2 w-20 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded-lg p-2"
                  >
                    <div
                      className={`w-14 h-14 rounded-xl border flex items-center justify-center transition-all ${
                        activeApp === app
                          ? 'bg-cyan-500/25 border-cyan-400/40 text-cyan-200 shadow-lg shadow-cyan-500/20'
                          : 'bg-white/5 border-white/10 text-slate-200 group-hover:bg-white/10 group-hover:border-cyan-300/30'
                      }`}
                    >
                      {appIcon[app]}
                    </div>
                    <span className="text-xs text-slate-300 text-center max-w-[5rem] group-hover:text-white">
                      {appLabel[app]}
                    </span>
                  </button>
                ))}
              </div>

              {/* App window (when an app is open) */}
              {activeApp && desktopAppIds.includes(activeApp) && (
                <div className="relative mt-4 px-4 pb-4">
                  {renderWindowContent()}
                </div>
              )}
            </main>
          </div>

          <div className="h-12 border-t border-white/10 bg-slate-800/90 px-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setActiveApp(null);
                  setSidebarCollapsed((c) => !c);
                }}
                className="px-3 py-1.5 rounded bg-white/10 text-slate-200 text-xs inline-flex items-center gap-1.5"
              >
                <AppWindow size={13} />
                AKT Start
              </button>
              {openApps.filter((app) => desktopAppIds.includes(app)).map((app) => (
                <button
                  key={app}
                  onClick={() => setActiveApp(app)}
                  className={`px-3 py-1.5 rounded text-xs inline-flex items-center gap-1.5 ${
                    activeApp === app ? 'bg-cyan-500/30 text-cyan-100' : 'bg-white/10 text-slate-200'
                  }`}
                >
                  {appIcon[app]}
                  {appLabel[app]}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-300">AKT OS Secure Session</p>
          </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
