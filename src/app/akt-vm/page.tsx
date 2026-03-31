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
  return courseId === 'c-fab' && (lessonId === 'c-fab-3' || lessonId === 'c-fab-4' || lessonId === 'c-fab-5' || lessonId === 'c-fab-6' || lessonId === 'c-fab-7');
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
    from: 'security-team@urvancyber.com',
    subject: 'Mandatory Account Re-Validation',
    preview: 'Your account will be suspended in 30 minutes unless...',
    body:
      'Dear user,\nYour account will be suspended in 30 minutes.\nConfirm your password immediately using this link: http://secure-urvancyber-login.verify-now.net\n\nSecurity Team',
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
  const [termCwd, setTermCwd] = useState('/home/akt-trainee/akt-lab');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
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

  const resolveFile = (name: string): string => {
    if (!name) return '';
    if (name.startsWith('/home/akt-trainee/akt-lab/')) return name.slice('/home/akt-trainee/akt-lab/'.length);
    if (name.startsWith('./')) return name.slice(2);
    return name;
  };

  const runTerminalCommand = (cmd: string) => {
    const raw = cmd.trim();
    if (!raw) return;
    setCmdHistory((prev) => [...prev, raw]);
    setHistoryIdx(-1);

    const pipeSegments = raw.split('|').map((s) => s.trim());
    let pipeInput = '';

    for (let si = 0; si < pipeSegments.length; si++) {
      const seg = pipeSegments[si];
      let appendFile: string | null = null;
      let writeFile: string | null = null;
      let segClean = seg;

      const appendMatch = seg.match(/^(.+?)>>(.+)$/);
      const writeMatch = seg.match(/^(.+?)>([^>].*)$/);
      if (appendMatch) { segClean = appendMatch[1].trim(); appendFile = resolveFile(appendMatch[2].trim()); }
      else if (writeMatch) { segClean = writeMatch[1].trim(); writeFile = resolveFile(writeMatch[2].trim()); }

      const parts = segClean.split(/\s+/);
      const base = (parts[0] || '').toLowerCase();
      const args = parts.slice(1);
      const arg1 = args[0] || '';
      const ts = new Date().toLocaleTimeString('en-GB', { hour12: false });
      let out = '';

      // --- Navigation & filesystem ---
      if (base === 'cd') {
        const target = arg1 || '/home/akt-trainee';
        if (target === '~' || target === '/home/akt-trainee') { setTermCwd('/home/akt-trainee'); }
        else if (target === '-') { /* stay */ }
        else if (target === '..') {
          setTermCwd((prev) => { const p = prev.split('/'); p.pop(); return p.length > 1 ? p.join('/') : '/'; });
        } else if (target.startsWith('/')) { setTermCwd(target); }
        else { setTermCwd((prev) => `${prev}/${target}`); }
        out = '';
      } else if (base === 'pwd') {
        out = termCwd;
      } else if (base === 'ls') {
        const allArgs = args.join(' ');
        const longFormat = allArgs.includes('-l') || allArgs.includes('-a');
        const targetDir = args.find((a) => !a.startsWith('-')) || '';
        const prefix = targetDir ? targetDir + '/' : '';
        const fileList = Object.keys(files).filter((k) => {
          if (prefix) return k.startsWith(prefix) && k.slice(prefix.length).indexOf('/') === -1;
          return k.indexOf('/') === -1;
        });
        const folderList = folders.filter((f) => {
          if (prefix) return f.startsWith(prefix) && f.slice(prefix.length).indexOf('/') === -1;
          return f.indexOf('/') === -1;
        });
        if (longFormat) {
          out = `total ${(fileList.length + folderList.length) * 4}`;
          out += `\ndrwxr-xr-x 2 akt-trainee akt-trainee 4096 ${ts} .`;
          out += `\ndrwxr-xr-x 3 akt-trainee akt-trainee 4096 ${ts} ..`;
          folderList.forEach((f) => { out += `\ndrwxr-xr-x 2 akt-trainee akt-trainee 4096 ${ts} ${f.split('/').pop()}/`; });
          fileList.forEach((f) => { const sz = (files[f] || '').length; out += `\n-rw-r--r-- 1 akt-trainee akt-trainee ${String(sz).padStart(5)} ${ts} ${f.split('/').pop()}`; });
        } else {
          const items = [...folderList.map((f) => (f.split('/').pop() || f) + '/'), ...fileList.map((f) => f.split('/').pop() || f)];
          out = items.length ? items.join('  ') : '';
        }
      } else if (base === 'cat') {
        if (!arg1 && !pipeInput) { out = 'cat: missing operand'; }
        else if (pipeInput && !arg1) { out = pipeInput; }
        else {
          const results: string[] = [];
          for (const a of args) {
            const f = resolveFile(a);
            if (files[f] !== undefined) results.push(files[f]);
            else results.push(`cat: ${a}: No such file or directory`);
          }
          out = results.join('\n');
        }
      } else if (base === 'touch') {
        if (!arg1) { out = 'touch: missing file operand'; }
        else {
          args.forEach((a) => { const f = resolveFile(a); if (files[f] === undefined) setFiles((p) => ({ ...p, [f]: '' })); });
          out = '';
        }
      } else if (base === 'mkdir') {
        const dirArgs = args.filter((a) => !a.startsWith('-'));
        if (!dirArgs.length) { out = 'mkdir: missing operand'; }
        else {
          dirArgs.forEach((d) => {
            const f = resolveFile(d);
            if (!folders.includes(f)) { setFolders((p) => [...p, f].sort()); setExpandedFolders((p) => ({ ...p, [f]: true })); }
          });
          out = '';
        }
      } else if (base === 'rm') {
        const targets = args.filter((a) => !a.startsWith('-'));
        const recursive = args.includes('-r') || args.includes('-rf') || args.includes('-fr');
        targets.forEach((t) => {
          const f = resolveFile(t);
          if (f === 'brief.txt') { out += `rm: cannot remove 'brief.txt': Permission denied\n`; return; }
          if (files[f] !== undefined) { setFiles((p) => { const n = { ...p }; delete n[f]; return n; }); }
          else if (recursive && folders.includes(f)) {
            setFolders((p) => p.filter((x) => x !== f && !x.startsWith(f + '/')));
            setFiles((p) => { const n = { ...p }; Object.keys(n).filter((k) => k.startsWith(f + '/')).forEach((k) => delete n[k]); return n; });
          } else { out += `rm: cannot remove '${t}': No such file or directory\n`; }
        });
        out = out.trim();
      } else if (base === 'cp') {
        if (args.length < 2) { out = 'cp: missing destination file operand'; }
        else {
          const src = resolveFile(args[0]);
          const dst = resolveFile(args[1]);
          if (files[src] !== undefined) { setFiles((p) => ({ ...p, [dst]: p[src] })); out = ''; }
          else { out = `cp: cannot stat '${args[0]}': No such file or directory`; }
        }
      } else if (base === 'mv') {
        if (args.length < 2) { out = 'mv: missing destination file operand'; }
        else {
          const src = resolveFile(args[0]);
          const dst = resolveFile(args[1]);
          if (files[src] !== undefined) { setFiles((p) => { const n = { ...p, [dst]: p[src] }; delete n[src]; return n; }); out = ''; }
          else { out = `mv: cannot stat '${args[0]}': No such file or directory`; }
        }
      } else if (base === 'head') {
        const numFlag = args.find((a) => a.startsWith('-n'));
        const num = numFlag ? parseInt(numFlag.slice(2) || args[args.indexOf(numFlag) + 1] || '10') : 10;
        const file = args.find((a) => !a.startsWith('-')) || '';
        const content = pipeInput || (file ? (files[resolveFile(file)] ?? '') : '');
        if (!content && !pipeInput) { out = `head: ${file || '(stdin)'}: No such file or directory`; }
        else { out = content.split('\n').slice(0, num).join('\n'); }
      } else if (base === 'tail') {
        const numFlag = args.find((a) => a.startsWith('-n'));
        const num = numFlag ? parseInt(numFlag.slice(2) || args[args.indexOf(numFlag) + 1] || '10') : 10;
        const file = args.find((a) => !a.startsWith('-')) || '';
        const content = pipeInput || (file ? (files[resolveFile(file)] ?? '') : '');
        if (!content && !pipeInput) { out = `tail: ${file || '(stdin)'}: No such file or directory`; }
        else { const lines = content.split('\n'); out = lines.slice(Math.max(0, lines.length - num)).join('\n'); }
      } else if (base === 'wc') {
        const file = args.find((a) => !a.startsWith('-')) || '';
        const content = pipeInput || (file ? (files[resolveFile(file)] ?? '') : '');
        if (!content && !pipeInput) { out = `wc: ${file}: No such file or directory`; }
        else { const l = content.split('\n').length; const w = content.split(/\s+/).filter(Boolean).length; out = `  ${l}  ${w}  ${content.length} ${file || '(stdin)'}`; }
      } else if (base === 'grep') {
        const grepArgs = args.filter((a) => !a.startsWith('-'));
        const ignoreCase = args.includes('-i');
        const showLineNum = args.includes('-n');
        const pattern = grepArgs[0] || '';
        const file = grepArgs[1] || '';
        if (!pattern) { out = 'Usage: grep [options] PATTERN [FILE]'; }
        else {
          const content = pipeInput || (file ? (files[resolveFile(file)] ?? '') : '');
          const searchIn = file && !pipeInput ? { [file]: content } : (pipeInput ? { '(stdin)': pipeInput } : files);
          const results: string[] = [];
          Object.entries(searchIn).forEach(([name, c]) => {
            (c || '').split('\n').forEach((line, idx) => {
              const match = ignoreCase ? line.toLowerCase().includes(pattern.toLowerCase()) : line.includes(pattern);
              if (match) {
                const prefix = Object.keys(searchIn).length > 1 ? `${name}:` : '';
                results.push(`${prefix}${showLineNum ? `${idx + 1}:` : ''}${line}`);
              }
            });
          });
          out = results.length ? results.join('\n') : '';
        }
      } else if (base === 'sort') {
        const file = args.find((a) => !a.startsWith('-')) || '';
        const content = pipeInput || (file ? (files[resolveFile(file)] ?? '') : '');
        const reverse = args.includes('-r');
        const unique = args.includes('-u');
        let lines = content.split('\n');
        lines.sort((a, b) => a.localeCompare(b));
        if (reverse) lines.reverse();
        if (unique) lines = [...new Set(lines)];
        out = lines.join('\n');
      } else if (base === 'uniq') {
        const content = pipeInput || (args[0] ? (files[resolveFile(args[0])] ?? '') : '');
        const lines = content.split('\n');
        const result: string[] = [];
        lines.forEach((l, i) => { if (i === 0 || l !== lines[i - 1]) result.push(l); });
        out = result.join('\n');
      } else if (base === 'cut') {
        const dFlag = args.indexOf('-d') >= 0 ? args[args.indexOf('-d') + 1] || ',' : '\t';
        const fFlag = args.indexOf('-f') >= 0 ? parseInt(args[args.indexOf('-f') + 1] || '1') : 1;
        const content = pipeInput || '';
        out = content.split('\n').map((l) => { const cols = l.split(dFlag); return cols[fFlag - 1] || ''; }).join('\n');
      } else if (base === 'tr') {
        const from = (args[0] || '').replace(/'/g, '');
        const to = (args[1] || '').replace(/'/g, '');
        const content = pipeInput || '';
        let result = content;
        for (let i = 0; i < Math.min(from.length, to.length); i++) { result = result.split(from[i]).join(to[i]); }
        out = result;
      } else if (base === 'sed') {
        const expr = (args[0] || '').replace(/'/g, '').replace(/"/g, '');
        const file = args[1] || '';
        const content = pipeInput || (file ? (files[resolveFile(file)] ?? '') : '');
        const sedMatch = expr.match(/^s\/(.+?)\/(.*)\/([gi]*)$/);
        if (sedMatch) {
          const [, pat, rep, flags] = sedMatch;
          const regex = new RegExp(pat, flags.includes('g') ? 'g' : '');
          out = content.split('\n').map((l) => l.replace(regex, rep)).join('\n');
        } else { out = content; }
      } else if (base === 'awk') {
        const content = pipeInput || '';
        const expr = (args[0] || '').replace(/'/g, '');
        if (expr === '{print $1}') { out = content.split('\n').map((l) => l.split(/\s+/)[0] || '').join('\n'); }
        else if (expr === '{print $2}') { out = content.split('\n').map((l) => l.split(/\s+/)[1] || '').join('\n'); }
        else if (expr === '{print $NF}') { out = content.split('\n').map((l) => { const p = l.split(/\s+/); return p[p.length - 1] || ''; }).join('\n'); }
        else { out = content; }
      } else if (base === 'tee') {
        const file = resolveFile(arg1);
        if (file) setFiles((p) => ({ ...p, [file]: pipeInput }));
        out = pipeInput;
      } else if (base === 'echo') {
        out = args.join(' ').replace(/^["']|["']$/g, '');
      } else if (base === 'printf') {
        out = args.join(' ').replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/^["']|["']$/g, '');
      } else if (base === 'chmod') {
        out = '';
      } else if (base === 'chown') {
        out = '';
      } else if (base === 'ln') {
        out = '';
      } else if (base === 'find') {
        const searchDir = args.find((a) => !a.startsWith('-')) || '.';
        const nameFlag = args.indexOf('-name') >= 0 ? args[args.indexOf('-name') + 1]?.replace(/'/g, '').replace(/"/g, '') : null;
        const typeFlag = args.indexOf('-type') >= 0 ? args[args.indexOf('-type') + 1] : null;
        const allItems = [...Object.keys(files).map((f) => ({ name: f, type: 'f' })), ...folders.map((f) => ({ name: f, type: 'd' }))];
        let matches = allItems;
        if (typeFlag) matches = matches.filter((i) => i.type === typeFlag);
        if (nameFlag) {
          const pat = nameFlag.replace(/\*/g, '.*').replace(/\?/g, '.');
          const regex = new RegExp(`^${pat}$`, 'i');
          matches = matches.filter((i) => regex.test(i.name.split('/').pop() || ''));
        }
        out = matches.map((m) => `./${m.name}`).join('\n') || '';
      } else if (base === 'xargs') {
        out = pipeInput;
      }
      // --- Info commands ---
      else if (base === 'whoami') { out = 'akt-trainee'; }
      else if (base === 'id') { out = 'uid=1001(akt-trainee) gid=1001(akt-trainee) groups=1001(akt-trainee),27(sudo),1002(security-lab)'; }
      else if (base === 'hostname') { out = 'akt-seclab-vm'; }
      else if (base === 'uname') { out = args.includes('-a') || args.length === 0 ? 'Linux akt-seclab-vm 6.1.0-security #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux' : 'Linux'; }
      else if (base === 'date') { out = new Date().toString(); }
      else if (base === 'cal') {
        const now = new Date(); const m = now.toLocaleString('en', { month: 'long' }); const y = now.getFullYear();
        out = `     ${m} ${y}\nSu Mo Tu We Th Fr Sa\n                1  2\n 3  4  5  6  7  8  9\n10 11 12 13 14 15 16\n17 18 19 20 21 22 23\n24 25 26 27 28 29 30`;
      }
      else if (base === 'uptime') { out = ` ${ts} up 2:47, 1 user, load average: 0.12, 0.08, 0.05`; }
      else if (base === 'env' || base === 'printenv') {
        out = `USER=akt-trainee\nHOME=/home/akt-trainee\nSHELL=/bin/bash\nPATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\nPWD=${termCwd}\nLANG=en_US.UTF-8\nTERM=xterm-256color\nHOSTNAME=akt-seclab-vm`;
      }
      else if (base === 'export') { out = ''; }
      else if (base === 'alias') { out = "alias ll='ls -la'\nalias la='ls -A'\nalias l='ls -CF'"; }
      else if (base === 'which') { out = arg1 ? `/usr/bin/${arg1}` : 'which: missing argument'; }
      else if (base === 'type') { out = arg1 ? `${arg1} is /usr/bin/${arg1}` : ''; }
      else if (base === 'file') {
        const f = resolveFile(arg1);
        if (files[f] !== undefined) out = `${arg1}: ASCII text`;
        else if (folders.includes(f)) out = `${arg1}: directory`;
        else out = `${arg1}: cannot open (No such file or directory)`;
      }
      else if (base === 'stat') {
        const f = resolveFile(arg1);
        if (files[f] !== undefined) { out = `  File: ${arg1}\n  Size: ${files[f].length}\tBlocks: 8\t IO Block: 4096\tregular file\nAccess: (0644/-rw-r--r--)  Uid: (1001/akt-trainee)  Gid: (1001/akt-trainee)\nAccess: ${new Date().toISOString()}\nModify: ${new Date().toISOString()}`; }
        else { out = `stat: cannot statx '${arg1}': No such file or directory`; }
      }
      // --- Network ---
      else if (base === 'ifconfig' || (base === 'ip' && arg1 === 'a') || (base === 'ip' && arg1 === 'addr')) {
        out = `eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 10.0.2.15  netmask 255.255.255.0  broadcast 10.0.2.255\n        inet6 fe80::a00:27ff:fe8e:1c3b  prefixlen 64  scopeid 0x20<link>\n        ether 08:00:27:8e:1c:3b  txqueuelen 1000  (Ethernet)\n        RX packets 15847  bytes 12453892 (11.8 MiB)\n        TX packets 8234  bytes 923481 (901.8 KiB)\n\nlo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536\n        inet 127.0.0.1  netmask 255.0.0.0`;
      }
      else if (base === 'ping') {
        const host = arg1 || '127.0.0.1';
        out = `PING ${host} (${host}) 56(84) bytes of data.\n64 bytes from ${host}: icmp_seq=1 ttl=64 time=0.${Math.floor(Math.random() * 900 + 100)} ms\n64 bytes from ${host}: icmp_seq=2 ttl=64 time=0.${Math.floor(Math.random() * 900 + 100)} ms\n64 bytes from ${host}: icmp_seq=3 ttl=64 time=0.${Math.floor(Math.random() * 900 + 100)} ms\n\n--- ${host} ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2004ms`;
      }
      else if (base === 'curl') {
        const url = args.find((a) => !a.startsWith('-')) || '';
        out = `<!DOCTYPE html>\n<html><head><title>${url || 'example.com'}</title></head>\n<body><h1>Simulated response from ${url || 'example.com'}</h1></body></html>`;
      }
      else if (base === 'wget') { out = `--${ts}--  ${arg1 || 'http://example.com/'}\nResolving... 93.184.216.34\nConnecting... connected.\nHTTP request sent, awaiting response... 200 OK\nLength: 1256 (1.2K) [text/html]\nSaving to: 'index.html'\nindex.html          100%[=================>]   1.23K  --.-KB/s    in 0s\n${ts} (8.42 MB/s) - 'index.html' saved [1256/1256]`; }
      else if (base === 'dig') { out = `; <<>> DiG 9.18 <<>> ${arg1 || 'example.com'}\n;; ANSWER SECTION:\n${arg1 || 'example.com'}.    3600    IN    A    93.184.216.34\n\n;; Query time: 12 msec\n;; SERVER: 8.8.8.8#53(8.8.8.8)\n;; MSG SIZE  rcvd: 56`; }
      else if (base === 'traceroute' || base === 'tracert') { out = `traceroute to ${arg1 || '8.8.8.8'} (${arg1 || '8.8.8.8'}), 30 hops max\n 1  gateway (10.0.2.1)  0.523 ms\n 2  isp-router (172.16.0.1)  3.821 ms\n 3  core-rtr (10.220.0.1)  8.124 ms\n 4  ${arg1 || '8.8.8.8'}  12.342 ms`; }
      else if (base === 'netstat' || base === 'ss') {
        out = `Active Internet connections (servers and established)\nProto Recv-Q Send-Q Local Address           Foreign Address         State\ntcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN\ntcp        0      0 0.0.0.0:80              0.0.0.0:*               LISTEN\ntcp        0      0 0.0.0.0:443             0.0.0.0:*               LISTEN\ntcp        0      0 10.0.2.15:22            185.220.101.44:49812    ESTABLISHED\ntcp        0      0 10.0.2.15:443           91.92.109.12:52341      TIME_WAIT\nudp        0      0 0.0.0.0:53              0.0.0.0:*`;
      }
      else if (base === 'host' || base === 'nslookup') { out = `${arg1 || 'example.com'} has address 93.184.216.34\n${arg1 || 'example.com'} has IPv6 address 2606:2800:220:1:248:1893:25c8:1946\n${arg1 || 'example.com'} mail is handled by 0 .`; }
      else if (base === 'arp') { out = `Address                  HWtype  HWaddress           Flags Mask            Iface\n10.0.2.1                 ether   52:54:00:12:35:02   C                     eth0`; }
      // --- Process & system ---
      else if (base === 'ps') {
        out = `USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot           1  0.0  0.1 169532 11632 ?        Ss   08:00   0:02 /sbin/init\nroot          42  0.0  0.0  72304  3520 ?        Ss   08:00   0:00 /usr/sbin/sshd\nakt-trai+   1001  0.0  0.1  23456  8912 pts/0    Ss   ${ts}   0:00 -bash\nakt-trai+   1042  0.1  0.2  45678 15234 pts/0    S+   ${ts}   0:01 python3 monitor.py\nroot         234  0.0  0.0  65432  4280 ?        Ss   08:01   0:00 /usr/sbin/rsyslogd\nwww-data     567  0.0  0.3  98765 28416 ?        S    08:01   0:03 /usr/sbin/apache2\nroot         890  0.2  0.1  34567  9876 ?        Ssl  08:01   0:05 /usr/bin/fail2ban-server`;
      }
      else if (base === 'top' || base === 'htop') {
        out = `top - ${ts} up 2:47,  1 user,  load average: 0.12, 0.08, 0.05\nTasks:  89 total,   1 running,  88 sleeping,   0 stopped,   0 zombie\n%Cpu(s):  2.3 us,  1.0 sy,  0.0 ni, 96.5 id,  0.2 wa,  0.0 hi,  0.0 si\nMiB Mem:   4096.0 total,   2847.3 free,    821.4 used,    427.3 buff/cache\nMiB Swap:  2048.0 total,   2048.0 free,      0.0 used.   3102.8 avail Mem\n\n  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND\n 1042 akt-tra+  20   0   45678  15234  10240 S   0.3   0.4   0:01.23 python3\n  567 www-data  20   0   98765  28416  14208 S   0.1   0.7   0:03.45 apache2\n  890 root      20   0   34567   9876   7168 S   0.2   0.2   0:05.67 fail2ban`;
      }
      else if (base === 'free') { out = `              total        used        free      shared  buff/cache   available\nMem:        4194304      841420     2915132       12340      437752     3178044\nSwap:       2097152           0     2097152`; }
      else if (base === 'df') { out = `Filesystem     1K-blocks    Used Available Use% Mounted on\n/dev/sda1       41943040 8234560  33708480  20% /\ntmpfs            2097152       0   2097152   0% /dev/shm\n/dev/sda2        1048576  234560    814016  23% /boot`; }
      else if (base === 'du') { out = args.find((a) => !a.startsWith('-')) ? `4.0K\t${arg1}` : `${Object.values(files).reduce((a, c) => a + (c?.length || 0), 0)}\t.`; }
      else if (base === 'kill' || base === 'killall') { out = ''; }
      else if (base === 'jobs') { out = ''; }
      else if (base === 'bg' || base === 'fg') { out = '-bash: fg: current: no such job'; }
      else if (base === 'systemctl') { out = arg1 === 'status' ? `● ${args[1] || 'sshd'}.service - OpenSSH server daemon\n     Loaded: loaded (/lib/systemd/system/${args[1] || 'sshd'}.service; enabled)\n     Active: active (running) since ${new Date().toISOString()}\n   Main PID: 42 (sshd)\n      Tasks: 1 (limit: 4915)\n     Memory: 3.2M` : `${arg1}: command executed (simulated)`; }
      else if (base === 'journalctl') { out = `-- Journal begins at ${new Date().toISOString()} --\n${ts} akt-seclab-vm systemd[1]: Started OpenSSH server.\n${ts} akt-seclab-vm sshd[42]: Server listening on 0.0.0.0 port 22.\n${ts} akt-seclab-vm fail2ban[890]: Jail 'sshd' started.`; }
      else if (base === 'dmesg') { out = `[    0.000000] Linux version 6.1.0-security\n[    0.123456] Command line: BOOT_IMAGE=/vmlinuz root=/dev/sda1\n[    2.345678] EXT4-fs (sda1): mounted filesystem with ordered data mode`; }
      else if (base === 'lsblk') { out = `NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT\nsda      8:0    0   40G  0 disk \n├─sda1   8:1    0   39G  0 part /\n└─sda2   8:2    0    1G  0 part /boot`; }
      else if (base === 'mount') { out = `/dev/sda1 on / type ext4 (rw,relatime)\nproc on /proc type proc (rw,nosuid,nodev,noexec)\ntmpfs on /dev/shm type tmpfs (rw,nosuid,nodev)`; }
      else if (base === 'lsof') { out = `COMMAND  PID        USER   FD   TYPE DEVICE SIZE/OFF NODE NAME\nsshd      42        root    3u  IPv4  12345      0t0  TCP *:22 (LISTEN)\napache2  567    www-data    4u  IPv4  12346      0t0  TCP *:80 (LISTEN)`; }
      // --- Security tools ---
      else if (base === 'nmap') {
        const target = arg1 || '10.0.2.15';
        out = `Starting Nmap 7.94 ( https://nmap.org ) at ${new Date().toISOString().slice(0, 19)}\nNmap scan report for ${target}\nHost is up (0.0023s latency).\nNot shown: 997 closed tcp ports (conn-refused)\nPORT     STATE SERVICE     VERSION\n22/tcp   open  ssh         OpenSSH 9.2p1\n80/tcp   open  http        Apache httpd 2.4.57\n443/tcp  open  ssl/https   Apache httpd 2.4.57\n3306/tcp open  mysql       MySQL 8.0.33\n\nNmap done: 1 IP address (1 host up) scanned in 3.42 seconds`;
      }
      else if (base === 'hydra') {
        out = `Hydra v9.5 (c) 2023 by van Hauser/THC\n[WARNING] Training mode — no real attacks\n[DATA] max 4 tasks, attacking ssh://${arg1 || '10.0.2.15'}:22/\n[STATUS] ${currentWordlist.length} passwords loaded\n[INFO] Run Brute Force Lab for interactive simulation`;
      }
      else if (base === 'hashcat') { out = `hashcat (v6.2.6) starting...\n[WARNING] Training mode\n* Device #1: NVIDIA GeForce RTX 3060 (simulated)\nSpeed.#1.........: ${(Math.random() * 5000 + 8000).toFixed(0)} MH/s`; }
      else if (base === 'john') { out = `John the Ripper 1.9.0 (simulated)\nUsing default input encoding: UTF-8\nLoaded 1 password hash\nPress 'q' or Ctrl-C to abort\n[Training mode - no real cracking]`; }
      else if (base === 'nikto') { out = `- Nikto v2.5.0\n+ Target IP:          ${arg1 || '10.0.2.15'}\n+ Target Port:        80\n+ Start Time:         ${ts}\n+ Server: Apache/2.4.57\n+ /: The anti-clickjacking X-Frame-Options header is not present.\n+ /: The X-Content-Type-Options header is not set.\n+ 7915 requests: 0 error(s) and 2 item(s) reported on remote host\n+ End Time:           ${ts}`; }
      else if (base === 'sqlmap') { out = `[*] starting @ ${ts}\n[INFO] testing connection to the target URL\n[INFO] ${arg1 || 'target'}\n[WARNING] Training mode — no real injection\n[INFO] Use the lab environment for SQL injection exercises`; }
      else if (base === 'gobuster' || base === 'dirb' || base === 'dirbuster') {
        out = `===============================================================\nGobuster v3.6 (simulated)\n===============================================================\n[+] Url:             ${arg1 || 'http://10.0.2.15'}\n[+] Wordlist:        /usr/share/wordlists/dirb/common.txt\n===============================================================\n/admin                (Status: 403) [Size: 277]\n/login                (Status: 200) [Size: 1523]\n/api                  (Status: 301) [Size: 310]\n/uploads              (Status: 403) [Size: 277]\n===============================================================`;
      }
      else if (base === 'tcpdump') { out = `tcpdump: listening on eth0, link-type EN10MB (Ethernet)\n${ts} IP 10.0.2.15.22 > 185.220.101.44.49812: Flags [P.], seq 1:53, ack 1, win 501\n${ts} IP 185.220.101.44.49812 > 10.0.2.15.22: Flags [.], ack 53, win 504\n3 packets captured\n0 packets dropped by kernel`; }
      else if (base === 'openssl') { out = `OpenSSL 3.0.11 (simulated)\nUsage: openssl command [options]\nAvailable commands: enc, dgst, genrsa, req, x509, s_client, rand`; }
      else if (base === 'ssh-keygen') { out = `Generating public/private rsa key pair.\nYour identification has been saved in /home/akt-trainee/.ssh/id_rsa\nYour public key has been saved in /home/akt-trainee/.ssh/id_rsa.pub\nThe key fingerprint is:\nSHA256:${Array.from({ length: 43 }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'[Math.floor(Math.random() * 64)]).join('')} akt-trainee@akt-seclab-vm`; }
      // --- Misc ---
      else if (base === 'clear') { setTerminalOutput([]); return; }
      else if (base === 'history') { out = cmdHistory.map((c, i) => `  ${i + 1}  ${c}`).join('\n') || '(no history)'; }
      else if (base === 'man') { out = arg1 ? `${arg1.toUpperCase()}(1)\n\nNAME\n    ${arg1} - (simulated man page)\n\nDESCRIPTION\n    This is a training environment. Type 'help' for available commands.` : 'What manual page do you want?'; }
      else if (base === 'help') {
        out = `AKT SecLab Terminal — Full Linux command support (simulated)

  FILE:       ls, cd, pwd, cat, head, tail, touch, mkdir, rm, cp, mv, find, file, stat, ln, chmod, chown
  TEXT:       grep, sort, uniq, cut, tr, sed, awk, wc, tee, echo, printf
  NETWORK:   ping, curl, wget, dig, traceroute, netstat, ss, ifconfig, ip, host, nslookup, arp
  PROCESS:   ps, top, htop, kill, jobs, bg, fg, free, df, du, lsblk, mount, lsof
  SYSTEM:    whoami, id, hostname, uname, date, cal, uptime, env, export, alias, which, type, systemctl, journalctl, dmesg
  SECURITY:  nmap, hydra, hashcat, john, nikto, sqlmap, gobuster, tcpdump, openssl, ssh-keygen
  OTHER:     history, clear, man, help

  Pipes (|) and redirects (>, >>) are supported.`;
      }
      else if (base === 'true' || base === ':') { out = ''; }
      else if (base === 'false') { out = ''; }
      else if (base === 'sleep') { out = ''; }
      else if (base === 'exit' || base === 'logout') { out = 'logout\n[Process completed]'; }
      else if (raw) { out = `-bash: ${base}: command not found`; }

      if (appendFile) { setFiles((p) => ({ ...p, [appendFile!]: (p[appendFile!] || '') + out + '\n' })); out = ''; }
      if (writeFile) { setFiles((p) => ({ ...p, [writeFile!]: out + '\n' })); out = ''; }
      pipeInput = out;
    }

    setTerminalOutput((prev) => [...prev, `$ ${raw}`, ...(pipeInput ? [pipeInput] : [])]);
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
              <div key={`f-${folderPath}`}>
                <div
                  className={`flex items-center gap-0.5 py-[3px] pr-1 group cursor-pointer ${isSelected ? 'bg-[#37373d]' : 'hover:bg-[#2a2d2e]'}`}
                  style={{ paddingLeft: `${depth * 14 + 8}px` }}
                  onClick={() => { setSelectedFolder(folderPath); if (!expandedFolders[folderPath]) toggleFolderExpanded(folderPath); }}
                >
                  <button type="button" onClick={(e) => { e.stopPropagation(); toggleFolderExpanded(folderPath); }} className="w-4 h-4 flex items-center justify-center shrink-0 text-[#858585]">
                    {folderHasChildren ? (isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />) : <span className="w-3" />}
                  </button>
                  <FolderOpen size={14} className={`shrink-0 mr-1.5 ${isExpanded ? 'text-[#dcb67a]' : 'text-[#c09553]'}`} />
                  <span className="text-[13px] text-[#cccccc] truncate flex-1">{name}</span>
                  <button type="button" onClick={(e) => { e.stopPropagation(); deleteFolder(folderPath); }} className="opacity-0 group-hover:opacity-100 p-0.5 text-[#858585] hover:text-[#f48771] shrink-0" title="Delete">
                    <Trash2 size={11} />
                  </button>
                </div>
                {isExpanded && renderTree(folderPath, depth + 1)}
              </div>
            );
          })}
          {childFiles.map((filePath) => {
            const name = filePath.split('/').pop() || filePath;
            const isSelected = selectedFile === filePath;
            const ext = name.split('.').pop() || '';
            const iconColor = ext === 'txt' ? 'text-[#519aba]' : ext === 'enc' ? 'text-[#e37933]' : ext === 'yml' || ext === 'yaml' ? 'text-[#a074c4]' : ext === 'json' ? 'text-[#cbcb41]' : 'text-[#858585]';
            return (
              <button
                key={`file-${filePath}`}
                type="button"
                onClick={() => openFile(filePath)}
                className={`w-full flex items-center gap-1.5 py-[3px] text-left ${isSelected ? 'bg-[#094771]' : 'hover:bg-[#2a2d2e]'}`}
                style={{ paddingLeft: `${depth * 14 + 24}px` }}
              >
                <FileText size={14} className={`shrink-0 ${iconColor}`} />
                <span className={`text-[13px] truncate ${isSelected ? 'text-white' : 'text-[#cccccc]'}`}>{name}</span>
              </button>
            );
          })}
        </>
      );
    };

    const editorLines = editorContent.split('\n');
    const lineCount = editorLines.length;

    return (
      <div className="flex h-full min-h-0" style={{ minHeight: '500px' }}>
        {/* Sidebar - Explorer */}
        <div className="w-[220px] shrink-0 bg-[#252526] border-r border-[#1e1e1e] flex flex-col overflow-hidden">
          {/* Explorer header */}
          <div className="h-8 px-3 flex items-center justify-between border-b border-[#1e1e1e] bg-[#252526]">
            <span className="text-[11px] font-semibold text-[#bbbbbb] uppercase tracking-wider">Explorer</span>
            <div className="flex items-center gap-0.5">
              <button type="button" onClick={() => { setShowCreateUserForm(false); }} className="p-0.5 text-[#858585] hover:text-[#cccccc]" title="New File">
                <FileText size={13} />
              </button>
              <button type="button" className="p-0.5 text-[#858585] hover:text-[#cccccc]" title="New Folder">
                <FolderPlus size={13} />
              </button>
            </div>
          </div>

          {/* Workspace label */}
          <button type="button" onClick={() => setSelectedFolder('')} className={`flex items-center gap-1.5 px-2 py-1.5 text-left border-b border-[#1e1e1e] ${selectedFolder === '' ? 'bg-[#37373d]' : 'hover:bg-[#2a2d2e]'}`}>
            <ChevronDown size={12} className="text-[#cccccc]" />
            <span className="text-[11px] font-semibold text-[#cccccc] uppercase tracking-wider">AKT-Lab</span>
          </button>

          {/* File tree */}
          <div className="flex-1 overflow-y-auto py-0.5">
            {Object.keys(files).length === 0 && folders.length === 0 ? (
              <p className="px-3 py-4 text-[11px] text-[#858585]">No files yet. Create below.</p>
            ) : (
              renderTree('', 0)
            )}
          </div>

          {/* Create actions */}
          <div className="p-2 border-t border-[#1e1e1e] space-y-1.5 bg-[#1e1e1e]">
            <div className="flex gap-1">
              <input
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createFile()}
                className="flex-1 min-w-0 bg-[#3c3c3c] border border-[#3c3c3c] rounded px-2 py-1 text-[11px] text-[#cccccc] placeholder:text-[#858585] focus:border-[#007acc] focus:outline-none"
                placeholder="filename.txt"
              />
              <button type="button" onClick={createFile} className="px-2 py-1 bg-[#0e639c] hover:bg-[#1177bb] text-white text-[10px] rounded shrink-0 font-medium">+ File</button>
            </div>
            <div className="flex gap-1">
              <input
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createFolder()}
                className="flex-1 min-w-0 bg-[#3c3c3c] border border-[#3c3c3c] rounded px-2 py-1 text-[11px] text-[#cccccc] placeholder:text-[#858585] focus:border-[#007acc] focus:outline-none"
                placeholder="folder name"
              />
              <button type="button" onClick={createFolder} className="px-2 py-1 bg-[#3c3c3c] hover:bg-[#505050] text-[#cccccc] text-[10px] rounded shrink-0 font-medium">+ Dir</button>
            </div>
          </div>
        </div>

        {/* Main editor area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#1e1e1e]">
          {/* Tab bar */}
          <div className="h-[35px] shrink-0 bg-[#252526] border-b border-[#1e1e1e] flex items-end overflow-x-auto">
            {selectedFile ? (
              <div className="flex items-center gap-1.5 h-[34px] px-3 bg-[#1e1e1e] border-t-2 border-t-[#007acc] border-r border-r-[#252526] text-[12px] text-[#ffffff]">
                <FileText size={13} className="text-[#519aba] shrink-0" />
                <span>{selectedFile.split('/').pop()}</span>
                <button type="button" onClick={deleteFile} className="ml-1 p-0.5 text-[#858585] hover:text-[#ffffff] hover:bg-[#3c3c3c] rounded" title="Close">
                  <X size={12} />
                </button>
              </div>
            ) : (
              <div className="px-3 h-[34px] flex items-center text-[12px] text-[#858585]">Welcome</div>
            )}
            {/* Toolbar actions */}
            <div className="ml-auto flex items-center gap-0.5 px-2 h-full">
              <button type="button" onClick={copyStarterWordlist} className="px-1.5 py-1 text-[10px] text-[#858585] hover:text-[#cccccc] hover:bg-[#3c3c3c] rounded" title="Copy starter wordlist">
                <Copy size={12} />
              </button>
              <button type="button" onClick={pasteFromClipboard} className="px-1.5 py-1 text-[10px] text-[#858585] hover:text-[#cccccc] hover:bg-[#3c3c3c] rounded" title="Paste">
                <Clipboard size={12} />
              </button>
              <button type="button" onClick={saveFile} className="px-1.5 py-1 text-[10px] text-[#858585] hover:text-[#cccccc] hover:bg-[#3c3c3c] rounded" title="Save (Ctrl+S)">
                <Save size={12} />
              </button>
            </div>
          </div>

          {/* Breadcrumb bar */}
          {selectedFile && (
            <div className="h-[22px] shrink-0 px-3 flex items-center gap-1 text-[11px] text-[#858585] bg-[#1e1e1e] border-b border-[#2d2d2d]">
              <span className="text-[#cccccc]">AKT-Lab</span>
              {selectedFolder && <><span className="text-[#585858]">›</span><span className="text-[#cccccc]">{selectedFolder}</span></>}
              <span className="text-[#585858]">›</span>
              <span className="text-[#cccccc]">{selectedFile.split('/').pop()}</span>
            </div>
          )}

          {/* Editor body with line numbers */}
          <div className="flex-1 overflow-hidden flex min-h-0">
            {selectedFile ? (
              <div className="flex flex-1 min-h-0">
                {/* Line numbers gutter */}
                <div className="w-[50px] shrink-0 bg-[#1e1e1e] border-r border-[#2d2d2d] overflow-hidden select-none pt-1">
                  <div className="flex flex-col items-end pr-2">
                    {editorLines.map((_, i) => (
                      <div key={i} className="text-[12px] leading-[20px] text-[#858585] font-mono">{i + 1}</div>
                    ))}
                  </div>
                </div>
                {/* Text area */}
                <textarea
                  value={editorContent}
                  onChange={(e) => setEditorContent(e.target.value)}
                  className="flex-1 min-h-0 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-[13px] leading-[20px] px-3 pt-1 resize-none outline-none border-none"
                  placeholder="Start typing..."
                  spellCheck={false}
                  style={{ tabSize: 4 }}
                />
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center bg-[#1e1e1e]">
                <div className="text-[#585858] mb-4">
                  <FolderOpen size={48} />
                </div>
                <p className="text-[14px] text-[#858585] mb-1">No file open</p>
                <p className="text-[12px] text-[#585858]">Select a file from the Explorer or create a new one.</p>
                <div className="mt-4 flex gap-2 text-[11px]">
                  <kbd className="px-1.5 py-0.5 rounded bg-[#3c3c3c] text-[#cccccc] border border-[#505050]">brief.txt</kbd>
                  <span className="text-[#585858]">mission instructions</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-[#3c3c3c] text-[#cccccc] border border-[#505050]">wordlist.txt</kbd>
                  <span className="text-[#585858]">brute force lab</span>
                </div>
              </div>
            )}
          </div>

          {/* Status bar */}
          <div className="h-[22px] shrink-0 bg-[#007acc] px-2 flex items-center justify-between text-[11px] text-white">
            <div className="flex items-center gap-3">
              {fileMessage ? (
                <span className="inline-flex items-center gap-1"><CheckCircle2 size={11} /> {fileMessage}</span>
              ) : (
                <span>Ready</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              {selectedFile && <span>Ln {lineCount}, Col 1</span>}
              <span>UTF-8</span>
              <span>Wordlist: {currentWordlist.length} lines</span>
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

      <div className="rounded-lg border border-emerald-900/40 bg-[#0a0a0a] overflow-hidden font-mono">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border-b border-emerald-900/30">
          <SquareTerminal size={12} className="text-emerald-500" />
          <span className="text-[11px] text-emerald-400 font-medium">hydra-attack-log</span>
          <span className="ml-auto text-[10px] text-gray-600">{attackLogs.length} entries</span>
        </div>
        <div className="max-h-52 overflow-y-auto p-2 text-[11px] space-y-0.5">
          {attackLogs.length === 0 ? (
            <div className="text-gray-600 py-3 text-center">
              <div>[*] Waiting for attack simulation...</div>
              <div>[*] Build wordlist.txt first, then click Run</div>
            </div>
          ) : (
            <>
              <div className="text-cyan-600">[*] Hydra v9.5 starting at {new Date().toLocaleTimeString()}</div>
              <div className="text-cyan-600">[*] {currentWordlist.length} passwords loaded, target: ssh://10.0.2.15:22</div>
              {attackLogs.map((log) => (
                <div key={log.id} className={
                  log.status === 'success' ? 'text-green-400 font-semibold' :
                  log.status === 'lockout' ? 'text-amber-400' :
                  'text-gray-500'
                }>
                  {log.status === 'success' ? (
                    <>[22][ssh] host: 10.0.2.15   login: admin   password: <span className="text-green-300 bg-green-900/30 px-1 rounded">{log.candidate}</span> [SUCCESS]</>
                  ) : log.status === 'lockout' ? (
                    <>[ERROR] target ssh://10.0.2.15:22/ - ACCOUNT LOCKED after {log.attempt} attempts from {log.sourceIp}</>
                  ) : (
                    <>[ATTEMPT] #{log.attempt} target ssh://10.0.2.15 - login:admin pass:{log.candidate} [{log.stage}] <span className="text-red-600">FAILED</span></>
                  )}
                </div>
              ))}
              {isComplete && <div className="text-cyan-600 mt-1">[*] Hydra finished at {new Date().toLocaleTimeString()}</div>}
            </>
          )}
        </div>
      </div>
    </div>
  );
  };

  const renderPhishingApp = () => (
    <div className="flex flex-col h-full">
      <div className="rounded-lg border border-[#3a3a3a] bg-[#1e1e2e] overflow-hidden" style={{ minHeight: '420px' }}>
        {/* Email client toolbar */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#181825] border-b border-[#313244]">
          <MailWarning size={14} className="text-blue-400" />
          <span className="text-[11px] font-semibold text-[#cdd6f4]">SecureMail — Inbox</span>
          <span className="ml-auto text-[10px] text-[#6c7086]">{phishingEmails.length} messages · {phishingScore.correct}/{phishingScore.total} classified</span>
        </div>
        <div className="grid lg:grid-cols-[280px_1fr]" style={{ minHeight: '380px' }}>
          {/* Inbox list */}
          <div className="border-r border-[#313244] overflow-y-auto bg-[#1e1e2e]">
            {phishingEmails.map((mail) => {
              const verdict = mailVerdicts[mail.id];
              return (
                <button
                  key={mail.id}
                  onClick={() => { setSelectedMailId(mail.id); setMailMessage(''); }}
                  className={`w-full text-left px-3 py-3 border-b border-[#313244] transition-colors ${
                    selectedMailId === mail.id
                      ? 'bg-[#313244]'
                      : 'hover:bg-[#252535]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${!verdict ? 'bg-blue-400' : verdict === 'suspicious' ? 'bg-red-400' : 'bg-emerald-400'}`} />
                    <p className="text-[12px] font-semibold text-[#cdd6f4] truncate">{mail.subject}</p>
                  </div>
                  <p className="text-[11px] text-[#a6adc8] truncate pl-4">{mail.from}</p>
                  <p className="text-[10px] text-[#6c7086] truncate pl-4 mt-0.5">{mail.preview}</p>
                </button>
              );
            })}
          </div>
          {/* Email reading pane */}
          <div className="flex flex-col bg-[#11111b]">
            <div className="p-4 border-b border-[#313244]">
              <h3 className="text-sm font-bold text-[#cdd6f4] mb-2">{selectedMail.subject}</h3>
              <div className="flex items-center gap-3 text-[11px]">
                <div className="w-8 h-8 rounded-full bg-[#313244] flex items-center justify-center text-[#cdd6f4] font-bold text-xs">
                  {selectedMail.from.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-[#cdd6f4] font-medium">{selectedMail.from}</p>
                  <p className="text-[#6c7086]">To: akt-trainee@akt-seclab.local</p>
                </div>
                <span className="ml-auto text-[10px] text-[#6c7086]">{new Date().toLocaleDateString()}</span>
              </div>
            </div>
            <div className="flex-1 p-4">
              <div className="rounded-lg bg-[#1e1e2e] border border-[#313244] p-4 text-[12px] text-[#bac2de] leading-relaxed whitespace-pre-line">
                {selectedMail.body}
              </div>
            </div>
            {/* Action bar */}
            <div className="p-3 border-t border-[#313244] bg-[#181825]">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] text-[#6c7086] uppercase tracking-wider font-semibold">Classify this email:</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => markMail('suspicious')}
                  className="px-4 py-2 rounded-lg border border-red-500/40 bg-red-500/15 text-red-300 text-xs font-semibold hover:bg-red-500/25 inline-flex items-center gap-1.5"
                >
                  <AlertTriangle size={12} />
                  Report Phishing
                </button>
                <button
                  onClick={() => markMail('safe')}
                  className="px-4 py-2 rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/25 inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 size={12} />
                  Mark Legitimate
                </button>
                {mailVerdicts[selectedMail.id] && (
                  <span className={`ml-2 text-[11px] px-2 py-1 rounded ${
                    mailVerdicts[selectedMail.id] === 'suspicious' ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {mailVerdicts[selectedMail.id] === 'suspicious' ? 'Flagged as phishing' : 'Marked safe'}
                  </span>
                )}
              </div>
              {mailMessage && <p className="text-[11px] text-cyan-400 mt-2">{mailMessage}</p>}
            </div>
          </div>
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

  const renderMonitorApp = () => {
    const threatLevel = compromiseCount > 0 ? 'CRITICAL' : lockoutCount > 0 ? 'HIGH' : failedCount > 0 ? 'MEDIUM' : 'LOW';
    const threatColor = compromiseCount > 0 ? 'text-red-400' : lockoutCount > 0 ? 'text-amber-400' : failedCount > 0 ? 'text-yellow-400' : 'text-emerald-400';
    const threatBg = compromiseCount > 0 ? 'bg-red-500/20 border-red-500/40' : lockoutCount > 0 ? 'bg-amber-500/20 border-amber-500/40' : failedCount > 0 ? 'bg-yellow-500/20 border-yellow-500/40' : 'bg-emerald-500/20 border-emerald-500/40';

    return (
    <div className="space-y-3">
      {/* SIEM header bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-cyan-400" />
          <span className="text-sm font-semibold text-white">AKT-SIEM Dashboard</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">LIVE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500">Threat Level:</span>
          <span className={`text-xs font-bold ${threatColor} px-2 py-0.5 rounded border ${threatBg}`}>{threatLevel}</span>
        </div>
      </div>

      {/* Metric cards - SIEM style */}
      <div className="grid sm:grid-cols-4 gap-2">
        <div className="rounded-lg border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-3">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Total Events</p>
            <Activity size={12} className="text-cyan-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{attackLogs.length}</p>
          <div className="w-full h-1 bg-slate-700 rounded mt-2">
            <div className="h-full bg-cyan-400 rounded" style={{ width: `${Math.min(100, attackLogs.length * 7)}%` }} />
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-3">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Auth Failures</p>
            <AlertTriangle size={12} className="text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-amber-300 font-mono">{failedCount}</p>
          <div className="w-full h-1 bg-slate-700 rounded mt-2">
            <div className="h-full bg-amber-400 rounded" style={{ width: `${Math.min(100, failedCount * 10)}%` }} />
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-3">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Lockouts</p>
            <Lock size={12} className="text-orange-400" />
          </div>
          <p className="text-2xl font-bold text-orange-300 font-mono">{lockoutCount}</p>
          <div className="w-full h-1 bg-slate-700 rounded mt-2">
            <div className="h-full bg-orange-400 rounded" style={{ width: `${Math.min(100, lockoutCount * 50)}%` }} />
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-3">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[10px] uppercase tracking-wider text-red-400 font-medium">Compromised</p>
            <AlertTriangle size={12} className="text-red-400" />
          </div>
          <p className="text-2xl font-bold text-red-400 font-mono">{compromiseCount}</p>
          <div className="w-full h-1 bg-slate-700 rounded mt-2">
            <div className="h-full bg-red-500 rounded" style={{ width: `${Math.min(100, compromiseCount * 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Status and result */}
      {!isComplete ? (
        <div className="rounded-lg border border-slate-700 bg-slate-900/80 p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-slate-600 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-slate-500" />
          </div>
          <div>
            <p className="text-sm text-slate-300 font-medium">Awaiting simulation data</p>
            <p className="text-xs text-slate-500">Run Brute Force Lab to populate threat intelligence.</p>
          </div>
        </div>
      ) : (
        <div className={`rounded-lg border p-4 ${
          result === 'breached'
            ? 'border-red-500/40 bg-red-950/50'
            : 'border-emerald-500/40 bg-emerald-950/50'
        }`}>
          <div className="flex items-center gap-3 mb-3">
            {result === 'breached' ? (
              <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center">
                <AlertTriangle size={18} className="text-red-400" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                <CheckCircle2 size={18} className="text-emerald-400" />
              </div>
            )}
            <div>
              <p className={`text-sm font-semibold ${result === 'breached' ? 'text-red-300' : 'text-emerald-300'}`}>
                {result === 'breached' ? 'INCIDENT: Account Compromise Detected' : 'BLOCKED: Attack Mitigated Successfully'}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Profile: <span className="text-slate-300 font-medium">{profile}</span> · Attempts: <span className="text-slate-300 font-medium">{attempts}</span> · Wordlist: <span className="text-slate-300 font-medium">{currentWordlist.length} entries</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Scenario comparison table */}
      <div className="rounded-lg border border-white/10 bg-slate-900/80 overflow-hidden">
        <div className="px-3 py-2 bg-slate-800/80 border-b border-white/10">
          <span className="text-xs font-semibold text-slate-300">Scenario Comparison Matrix</span>
        </div>
        <table className="w-full text-xs font-mono">
          <thead className="bg-slate-800/50 text-slate-400">
            <tr>
              <th className="text-left py-2 px-3 font-medium">Profile</th>
              <th className="text-left py-2 px-3 font-medium">Result</th>
              <th className="text-left py-2 px-3 font-medium">Attempts</th>
              <th className="text-left py-2 px-3 font-medium">Detection</th>
              <th className="text-left py-2 px-3 font-medium">Duration</th>
            </tr>
          </thead>
          <tbody>
            {(['weak', 'strong'] as SecurityProfile[]).map((p) => {
              const summary = runHistory[p];
              return (
                <tr key={p} className="border-t border-white/5 hover:bg-white/5">
                  <td className="py-2 px-3 text-slate-200 uppercase font-semibold">{p}</td>
                  <td className={`py-2 px-3 font-semibold ${summary?.result === 'breached' ? 'text-red-400' : summary?.result === 'blocked' ? 'text-emerald-400' : 'text-slate-500'}`}>
                    {summary?.result?.toUpperCase() || '—'}
                  </td>
                  <td className="py-2 px-3 text-slate-300">{summary?.attempts ?? '—'}</td>
                  <td className="py-2 px-3">
                    {summary ? (
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${summary.detectionScore > 80 ? 'bg-emerald-500/20 text-emerald-300' : summary.detectionScore > 50 ? 'bg-amber-500/20 text-amber-300' : 'bg-red-500/20 text-red-300'}`}>
                        {summary.detectionScore}%
                      </span>
                    ) : '—'}
                  </td>
                  <td className="py-2 px-3 text-slate-400">{summary ? `${(summary.durationMs / 1000).toFixed(1)}s` : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
  };

  const renderTerminalApp = () => {
    const cwdShort = termCwd.replace('/home/akt-trainee', '~');
    return (
    <div className="flex flex-col h-full font-mono" style={{ minHeight: '500px' }}>
      <div className="flex flex-col flex-1 bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border-b border-[#2a2a2a] shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[11px] text-[#666] ml-2">akt-trainee@akt-seclab-vm: {cwdShort}</span>
          <span className="ml-auto text-[10px] text-[#444]">bash 5.2.15 · {Object.keys(files).length} files</span>
        </div>

        {/* Input at top */}
        <div className="flex items-center bg-[#0d0d0d] border-b border-[#1a1a1a] shrink-0">
          <span className="pl-3 py-2.5 text-[13px] text-[#27c93f] font-semibold whitespace-nowrap">akt-trainee@seclab</span>
          <span className="text-[#555]">:</span>
          <span className="text-[#5c94ce]">{cwdShort}</span>
          <span className="text-[#555] mr-1">$</span>
          <input
            value={terminalInput}
            onChange={(e) => setTerminalInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                runTerminalCommand(terminalInput);
                setTerminalInput('');
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (cmdHistory.length > 0) {
                  const newIdx = historyIdx < 0 ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1);
                  setHistoryIdx(newIdx);
                  setTerminalInput(cmdHistory[newIdx] || '');
                }
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (historyIdx >= 0) {
                  const newIdx = historyIdx + 1;
                  if (newIdx >= cmdHistory.length) { setHistoryIdx(-1); setTerminalInput(''); }
                  else { setHistoryIdx(newIdx); setTerminalInput(cmdHistory[newIdx] || ''); }
                }
              } else if (e.key === 'l' && e.ctrlKey) {
                e.preventDefault();
                setTerminalOutput([]);
              }
            }}
            className="flex-1 bg-transparent px-2 py-2.5 text-[#e0e0e0] text-[13px] outline-none caret-[#27c93f] placeholder:text-[#333]"
            placeholder="Type a command..."
            autoFocus
            spellCheck={false}
          />
          <span className="w-[7px] h-[16px] bg-[#27c93f] animate-pulse mr-3 rounded-sm" />
        </div>

        {/* Output area below */}
        <div className="flex-1 overflow-y-auto p-3 text-[13px] leading-[20px] space-y-0">
          {terminalOutput.length === 0 && (
            <div className="text-[#444] text-[12px] space-y-0.5">
              <div className="text-[#27c93f]/60">GNU bash, version 5.2.15(1)-release (x86_64-linux-gnu)</div>
              <div className="text-[#444]">Type &quot;help&quot; for available commands. Pipes (|) and redirects (&gt;, &gt;&gt;) supported.</div>
              <div className="text-[#27c93f]/40 mt-1">Last login: {new Date().toLocaleString()} from 10.0.2.1 on pts/0</div>
            </div>
          )}
          {terminalOutput.map((line, i) => (
            <div key={i} className={
              line.startsWith('$')
                ? ''
                : line.includes('LISTEN') || line.includes(' open ') || line.includes('ESTABLISHED') || line.includes('active (running)')
                  ? 'text-[#27c93f]/80'
                  : line.includes('WARNING') || line.includes('Ban ')
                    ? 'text-[#e5c07b]'
                    : line.includes('error') || line.includes('denied') || line.includes('not found') || line.includes('cannot')
                      ? 'text-[#e06c75]'
                      : line.includes('Starting Nmap') || line.includes('Hydra') || line.includes('hashcat') || line.includes('Gobuster')
                        ? 'text-[#61afef]'
                        : 'text-[#abb2bf]'
            } style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              {line.startsWith('$') ? (
                <><span className="text-[#27c93f]">akt-trainee@seclab</span><span className="text-[#555]">:</span><span className="text-[#5c94ce]">{cwdShort}</span><span className="text-[#555]">$ </span><span className="text-[#e0e0e0]">{line.slice(2)}</span></>
              ) : line}
            </div>
          ))}
        </div>

        {/* Status bar */}
        <div className="h-[20px] shrink-0 bg-[#1a1a1a] border-t border-[#2a2a2a] px-3 flex items-center justify-between text-[10px] text-[#555]">
          <div className="flex items-center gap-3">
            <span>bash</span>
            <span>{cwdShort}</span>
          </div>
          <div className="flex items-center gap-3">
            <span>{cmdHistory.length} cmds</span>
            <span>{Object.keys(files).length} files</span>
            <span>UTF-8</span>
          </div>
        </div>
      </div>
    </div>
  );
  };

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
    <div className="flex flex-col h-full">
      <div className="rounded-lg border border-emerald-900/40 bg-[#0a0a0a] overflow-hidden font-mono" style={{ minHeight: '420px' }}>
        {/* Airodump-style header */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border-b border-emerald-900/30">
          <Wifi size={12} className="text-cyan-500" />
          <span className="text-[11px] text-cyan-400 font-medium">airodump-ng wlan0mon</span>
          <span className="ml-auto text-[10px] text-gray-600">CH 6 ][ Elapsed: 12 s</span>
        </div>
        {/* Network scan table */}
        <div className="p-2">
          <table className="w-full text-[11px]">
            <thead className="text-gray-500">
              <tr className="border-b border-gray-800">
                <th className="text-left py-1 px-2">BSSID</th>
                <th className="text-left py-1 px-2">PWR</th>
                <th className="text-left py-1 px-2">CH</th>
                <th className="text-left py-1 px-2">ENC</th>
                <th className="text-left py-1 px-2">CIPHER</th>
                <th className="text-left py-1 px-2">ESSID</th>
                <th className="text-left py-1 px-2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-emerald-400">
                <td className="py-1 px-2">AA:BB:CC:11:22:33</td>
                <td className="py-1 px-2">-35</td>
                <td className="py-1 px-2">6</td>
                <td className="py-1 px-2">WPA3</td>
                <td className="py-1 px-2">CCMP</td>
                <td className="py-1 px-2 font-semibold">{SECURE_NETWORK.name}</td>
                <td className="py-1 px-2"><span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-900/40 text-emerald-400 border border-emerald-800/50">Secured</span></td>
              </tr>
              {PUBLIC_NETWORKS.map((net) => (
                <tr key={net.id} className={wifiConnected && wifiNetworkName === net.name ? 'text-amber-300' : 'text-red-400/80'}>
                  <td className="py-1 px-2">{net.id === 'coffee' ? 'DE:AD:BE:EF:CA:FE' : 'BA:DC:0F:FE:E0:00'}</td>
                  <td className="py-1 px-2">{net.id === 'coffee' ? '-52' : '-68'}</td>
                  <td className="py-1 px-2">{net.id === 'coffee' ? '1' : '11'}</td>
                  <td className="py-1 px-2 text-red-500 font-semibold">OPEN</td>
                  <td className="py-1 px-2">—</td>
                  <td className="py-1 px-2 font-semibold">{net.name}</td>
                  <td className="py-1 px-2">
                    {wifiConnected && wifiNetworkName === net.name ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-900/40 text-amber-300 border border-amber-800/50">Connected</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => { setWifiConnected(true); setWifiNetworkName(net.name); }}
                        className="text-[10px] px-2 py-0.5 rounded bg-red-900/30 text-red-300 border border-red-800/50 hover:bg-red-900/50"
                      >
                        Connect
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {wifiConnected && (
          <div className="px-2 py-1 text-[10px] text-amber-500 border-t border-gray-800">
            [WARNING] Connected to open network: {wifiNetworkName} — no encryption — traffic visible to all
            <button
              type="button"
              onClick={() => { setWifiConnected(false); setWifiNetworkName(null); }}
              className="ml-3 text-red-400 hover:text-red-300 underline"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>
      {!wifiConnected ? (
        <div className="mt-3 rounded-lg border border-gray-800 bg-[#111] p-3">
          <p className="text-xs text-gray-500">Connect to a public (OPEN) network above to reveal the threat exposure analysis.</p>
        </div>
      ) : (
        <div className="mt-3">
          <div className="rounded-xl border border-red-900/50 bg-[#0a0a0a] p-4 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle size={14} className="text-red-400" />
              <h3 className="text-sm font-semibold text-red-300">THREAT EXPOSURE ANALYSIS</h3>
              <span className="ml-auto text-[10px] px-2 py-0.5 rounded bg-red-900/40 text-red-400 border border-red-800/50">HIGH RISK</span>
            </div>
            <p className="text-xs text-gray-400">
              Network: {wifiNetworkName} · Encryption: NONE · An attacker on the same network can:
            </p>
            <ul className="space-y-2 text-xs text-slate-200">
              {[
                {
                  id: 'traffic',
                  title: 'Packet Sniffing (tcpdump/Wireshark)',
                  desc: 'All unencrypted HTTP traffic and DNS queries are visible.',
                  seen: 'DNS lookups (bank.com, email.com), full URLs, HTTP POST data including login credentials in plaintext. Attacker sees: "POST /login username=admin&password=secret123".',
                },
                {
                  id: 'eviltwin',
                  title: 'Evil Twin Attack (hostapd + dnsmasq)',
                  desc: 'Fake AP with identical SSID intercepts all traffic.',
                  seen: 'Captive portal phishing: fake login pages for banks and email providers. Attacker captures every credential entered. SSL stripping downgrades HTTPS to HTTP.',
                },
                {
                  id: 'session',
                  title: 'Session Hijacking (Bettercap/Ettercap)',
                  desc: 'ARP spoofing captures session cookies and auth tokens.',
                  seen: 'Session tokens replayed to hijack active sessions — email, social media, shopping accounts. No password needed once cookie is stolen.',
                },
                {
                  id: 'malware',
                  title: 'Payload Injection (mitmproxy)',
                  desc: 'HTTP responses modified to inject malicious content.',
                  seen: 'JavaScript injected into web pages, downloads replaced with trojans, fake "update required" popups delivering malware payloads.',
                },
              ].map((risk) => (
                <li key={risk.id} className="rounded-lg border border-gray-800 bg-[#111] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setWifiExpandedRisk((prev) => (prev === risk.id ? null : risk.id))}
                    className="w-full flex gap-2 text-left p-2.5 hover:bg-[#1a1a1a] transition-colors"
                  >
                    <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                    <span><strong className="text-red-300">{risk.title}</strong> — <span className="text-gray-400">{risk.desc}</span></span>
                    <span className="ml-auto text-gray-600 shrink-0">
                      {wifiExpandedRisk === risk.id ? '▼' : '▶'}
                    </span>
                  </button>
                  {wifiExpandedRisk === risk.id && (
                    <div className="border-t border-red-900/30 bg-red-950/20 px-3 py-3">
                      <p className="text-[10px] font-semibold text-red-400 uppercase tracking-wider mb-1">Intercepted Data Example:</p>
                      <p className="text-xs text-gray-300 leading-relaxed font-mono">{risk.seen}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <div className="rounded-lg bg-emerald-950/30 border border-emerald-900/40 p-2.5">
              <p className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">Mitigation</p>
              <p className="text-xs text-emerald-300/80">Use VPN · HTTPS only · Avoid sensitive logins on public WiFi · Verify network authenticity</p>
            </div>
          </div>
        </div>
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
    <div className="flex flex-col h-full">
      <div className="rounded-lg border border-[#3a3a3a] bg-[#f5f5f5] overflow-hidden" style={{ minHeight: '440px' }}>
        {/* Wireshark-style toolbar */}
        <div className="flex items-center gap-1 px-2 py-1 bg-[#e8e8e8] border-b border-[#c8c8c8]">
          <div className="flex items-center gap-1 mr-2">
            <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center">
              <Activity size={11} className="text-white" />
            </div>
            <span className="text-[11px] font-semibold text-[#333]">Shark Capture</span>
          </div>
          <div className="flex items-center gap-0.5 text-[10px] text-[#666]">
            <button className="px-1.5 py-0.5 hover:bg-[#d0d0d0] rounded text-[#444]">File</button>
            <button className="px-1.5 py-0.5 hover:bg-[#d0d0d0] rounded text-[#444]">Edit</button>
            <button className="px-1.5 py-0.5 hover:bg-[#d0d0d0] rounded text-[#444]">Capture</button>
            <button className="px-1.5 py-0.5 hover:bg-[#d0d0d0] rounded text-[#444]">Analyze</button>
            <button className="px-1.5 py-0.5 hover:bg-[#d0d0d0] rounded text-[#444]">Statistics</button>
          </div>
          <span className="ml-auto text-[10px] text-[#999]">eth0 · {sharkPackets.length} packets</span>
        </div>
        {/* Filter bar */}
        <div className="flex items-center gap-2 border-b border-[#c8c8c8] px-2 py-1 bg-[#f0f0f0]">
          <span className="text-[10px] font-medium text-[#555]">Display Filter:</span>
          <input
            type="text"
            value={sharkFilter}
            onChange={(e) => setSharkFilter(e.target.value)}
            placeholder="tcp.port == 80 or tcp.port == 443"
            className="flex-1 min-w-0 bg-white text-[12px] text-[#333] placeholder-[#aaa] border border-[#bbb] rounded px-2 py-1 outline-none focus:border-blue-500"
          />
          <button className="px-2 py-1 text-[10px] bg-blue-600 text-white rounded hover:bg-blue-700">Apply</button>
        </div>
        {/* Packet list */}
        <div className="flex flex-col" style={{ maxHeight: '50vh' }}>
          <div className="flex-1 min-h-0 overflow-auto bg-white">
            <table className="w-full text-[11px] font-mono">
              <thead className="sticky top-0 bg-[#e8e8e8] text-[#333] font-semibold border-b border-[#c8c8c8]">
                <tr>
                  <th className="text-left py-1 px-2 w-10">No.</th>
                  <th className="text-left py-1 px-2 w-20">Time</th>
                  <th className="text-left py-1 px-2 w-24">Source</th>
                  <th className="text-left py-1 px-2 w-24">Destination</th>
                  <th className="text-left py-1 px-2 w-14">Protocol</th>
                  <th className="text-left py-1 px-2 w-10">Port</th>
                  <th className="text-left py-1 px-2">Info</th>
                </tr>
              </thead>
              <tbody>
                {filteredSharkPackets.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-6 px-2 text-[#999] text-center text-xs">
                      {sharkPackets.length === 0
                        ? 'No packets captured. Open Test HTTP Browser and submit a form to generate traffic.'
                        : 'No packets match filter. Try: tcp.port == 80 or tcp.port == 443'}
                    </td>
                  </tr>
                ) : (
                  filteredSharkPackets.map((p, i) => {
                    const isHttp = p.protocol === 'HTTP';
                    const rowBg = sharkSelectedPacketId === p.id
                      ? 'bg-[#3875d7] text-white'
                      : isHttp
                        ? 'bg-[#e4ffc7] text-[#333] hover:bg-[#d4eeb7]'
                        : 'bg-[#dce5f8] text-[#333] hover:bg-[#ccd5e8]';
                    return (
                      <tr
                        key={p.id}
                        onClick={() => setSharkSelectedPacketId(sharkSelectedPacketId === p.id ? null : p.id)}
                        className={`border-b border-[#e0e0e0] cursor-pointer ${rowBg}`}
                      >
                        <td className="py-0.5 px-2">{i + 1}</td>
                        <td className="py-0.5 px-2">{p.time}</td>
                        <td className="py-0.5 px-2">10.0.2.15</td>
                        <td className="py-0.5 px-2 truncate max-w-[100px]" title={p.host}>{p.host}</td>
                        <td className="py-0.5 px-2 font-semibold">{isHttp ? 'HTTP' : 'TLSv1.3'}</td>
                        <td className="py-0.5 px-2">{p.port}</td>
                        <td className="py-0.5 px-2 truncate">{p.method} {p.path} {isHttp ? 'HTTP/1.1' : '(encrypted)'}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          {/* Packet detail pane */}
          <div className="border-t-2 border-[#c8c8c8] bg-white min-h-[100px]">
            <div className="px-2 py-1 bg-[#f0f0f0] border-b border-[#ddd]">
              <span className="text-[10px] font-semibold text-[#555]">Packet Details</span>
            </div>
            <div className="p-2 font-mono text-[11px]">
              {!sharkSelectedPacketId ? (
                <p className="text-[#999]">Select a packet to inspect.</p>
              ) : (() => {
                const p = sharkPackets.find((x) => x.id === sharkSelectedPacketId);
                if (!p) return <p className="text-[#999]">Packet not found.</p>;
                return (
                  <div className="space-y-1">
                    <div className="text-[#336]">
                      <span className="text-[#666]">{'\u25B6'}</span> Frame: {Math.floor(Math.random() * 200 + 60)} bytes on wire
                    </div>
                    <div className="text-[#336]">
                      <span className="text-[#666]">{'\u25B6'}</span> Ethernet II, Src: 08:00:27:8e:1c:3b, Dst: 52:54:00:12:35:02
                    </div>
                    <div className="text-[#336]">
                      <span className="text-[#666]">{'\u25B6'}</span> Internet Protocol Version 4, Src: 10.0.2.15, Dst: {p.host}
                    </div>
                    <div className="text-[#336]">
                      <span className="text-[#666]">{'\u25B6'}</span> Transmission Control Protocol, Src Port: {40000 + Math.floor(Math.random() * 20000)}, Dst Port: {p.port}
                    </div>
                    {p.protocol === 'HTTP' && p.payload ? (
                      <div className="mt-2 p-2 bg-[#fff3cd] border border-[#ffc107] rounded">
                        <div className="text-[10px] font-semibold text-[#856404] mb-1">PLAINTEXT DATA CAPTURED:</div>
                        <pre className="text-[#721c24] whitespace-pre-wrap break-all">{p.payload}</pre>
                      </div>
                    ) : (
                      <div className="mt-2 p-2 bg-[#d4edda] border border-[#28a745] rounded">
                        <div className="text-[10px] font-semibold text-[#155724] mb-1">ENCRYPTED (TLS 1.3)</div>
                        <div className="text-[#155724]">Application Data: {Array.from({ length: 32 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(' ')}</div>
                        <div className="text-[10px] text-[#155724] mt-1">Content cannot be read without session keys.</div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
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

  const renderLogsApp = () => {
    const now = new Date();
    return (
    <div className="flex flex-col h-full">
      <div className="rounded-lg border border-emerald-900/40 bg-[#0a0a0a] overflow-hidden font-mono" style={{ minHeight: '350px' }}>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] border-b border-emerald-900/30">
          <FileText size={12} className="text-cyan-500" />
          <span className="text-[11px] text-cyan-400 font-medium">/var/log/auth.log</span>
          <span className="ml-auto text-[10px] text-gray-600">tail -f</span>
        </div>
        <div className="max-h-80 overflow-y-auto p-2 text-[11px] space-y-0.5 leading-relaxed">
          <div className="text-gray-600">{now.toLocaleDateString()} {now.toLocaleTimeString()} akt-seclab-vm sshd[1042]: Server listening on 0.0.0.0 port 22.</div>
          <div className="text-gray-600">{now.toLocaleDateString()} {now.toLocaleTimeString()} akt-seclab-vm systemd[1]: Started OpenSSH server daemon.</div>
          <div className="text-gray-600">{now.toLocaleDateString()} {now.toLocaleTimeString()} akt-seclab-vm fail2ban-server[890]: INFO    jail &#39;sshd&#39; started</div>
          {attackLogs.length === 0 ? (
            <div className="text-gray-700 py-2">--- Waiting for authentication events ---</div>
          ) : (
            attackLogs.map((log, i) => {
              const ts = new Date(now.getTime() + i * 700);
              const timeStr = `${ts.toLocaleDateString()} ${ts.toLocaleTimeString()}`;
              if (log.status === 'success') {
                return (
                  <div key={log.id} className="text-red-400 font-semibold">
                    {timeStr} akt-seclab-vm sshd[{1042 + log.attempt}]: <span className="bg-red-900/30 px-1 rounded">Accepted password</span> for admin from {log.sourceIp} port {49000 + log.attempt} ssh2
                  </div>
                );
              }
              if (log.status === 'lockout') {
                return (
                  <div key={log.id} className="text-amber-400">
                    {timeStr} akt-seclab-vm fail2ban-server[890]: WARNING [sshd] Ban {log.sourceIp} (attempt #{log.attempt}, max reached)
                  </div>
                );
              }
              return (
                <div key={log.id} className="text-gray-400">
                  {timeStr} akt-seclab-vm sshd[{1042 + log.attempt}]: Failed password for admin from {log.sourceIp} port {49000 + log.attempt} ssh2 [{log.stage}]
                </div>
              );
            })
          )}
          {attackLogs.length > 0 && isComplete && (
            <div className="text-cyan-600 mt-1">--- End of simulation log ({attackLogs.length} events) ---</div>
          )}
        </div>
      </div>
    </div>
  );
  };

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
      <div className="flex flex-col h-full bg-[#1e1e2e] overflow-hidden">
        <div className="h-9 shrink-0 border-b border-[#313244] bg-[#181825] px-3 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              {appIcon[activeApp]}
            </div>
            <p className="text-[12px] text-[#cdd6f4] font-medium">{appLabel[activeApp]}</p>
            <span className="text-[10px] text-[#6c7086]">— AKT OS</span>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              onClick={() => setActiveApp(null)}
              className="w-7 h-7 rounded hover:bg-[#313244] grid place-content-center text-[#a6adc8] transition-colors"
              title="Minimize"
            >
              <span className="text-[11px] leading-none">—</span>
            </button>
            <button
              onClick={() => closeApp(activeApp)}
              className="w-7 h-7 rounded hover:bg-red-500 hover:text-white grid place-content-center text-[#a6adc8] transition-colors"
              title="Close"
            >
              <X size={13} />
            </button>
          </div>
        </div>
        <div className="flex-1 p-4 overflow-y-auto bg-[#11111b]">
          {activeApp === 'files' && renderFilesApp()}
          {activeApp === 'bruteforce' && renderBruteforceApp()}
          {activeApp === 'phishing' && renderPhishingApp()}
          {activeApp === 'browser' && renderBrowserApp()}
          {activeApp === 'monitor' && renderMonitorApp()}
          {activeApp === 'terminal' && renderTerminalApp()}
          {activeApp === 'password' && renderPasswordCheckerApp()}
          {activeApp === 'settings' && renderSettingsApp()}
          {activeApp === 'alerts' && renderAlertsApp()}
          {activeApp === 'notes' && renderNotesApp()}
          {activeApp === 'logs' && renderLogsApp()}
          {activeApp === 'report' && renderReportApp()}
          {activeApp === 'wifi' && renderWifiApp()}
          {activeApp === 'shark' && renderSharkApp()}
          {activeApp === 'testHttpBrowser' && renderTestHttpBrowserApp()}
        </div>
      </div>
    );
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col items-center relative overflow-x-clip overflow-y-auto bg-zinc-800 pt-4 sm:pt-6 pb-16 sm:pb-24 px-3 sm:px-6">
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
            <div className="relative w-full min-h-[min(85dvh,520px)] sm:min-h-[580px] lg:min-h-[700px] rounded-lg overflow-hidden bg-slate-950 border border-slate-700/80">
              {/* Subtle scanline / screen texture */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.03] z-10"
                style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)',
                }}
              />
              {/* VM title bar - same as desktop */}
              <div className="h-11 shrink-0 border-b border-white/10 bg-slate-800/80 flex items-center justify-between px-3 sm:px-4 gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cyan-300 to-blue-500 text-black text-[11px] font-bold grid place-content-center shrink-0">
                    AKT
                  </div>
                  <span className="text-sm text-slate-200 truncate">AKT OS 2.0 — Login</span>
                </div>
                <span className="text-[10px] sm:text-xs text-slate-500 shrink-0 hidden sm:inline">Secure Lab VM</span>
              </div>
              {/* Login content — stack on narrow screens */}
              <div className="md:absolute md:inset-0 md:top-11 flex flex-col md:flex-row md:items-stretch min-h-0">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `
                      radial-gradient(ellipse 80% 60% at 20% 50%, rgba(34, 211, 238, 0.08) 0%, transparent 50%),
                      radial-gradient(ellipse 50% 50% at 80% 50%, rgba(59, 130, 246, 0.04) 0%, transparent 50%)
                    `,
                  }}
                />
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-8 px-4 sm:py-12 sm:px-8 md:px-12 border-b md:border-b-0 md:border-r border-white/5">
                  <div className="inline-flex w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500/25 to-blue-600/25 border border-cyan-400/25 items-center justify-center text-4xl font-bold text-cyan-200 mb-4">
                    AKT
                  </div>
                  <h1 className="text-2xl font-semibold text-white">Sign in to AKT OS</h1>
                  <p className="text-sm text-slate-500 mt-2">Training environment</p>
                </div>
                <div className="relative z-10 w-full max-w-sm flex flex-col justify-center py-8 px-4 sm:py-12 sm:px-8 md:px-12 mx-auto md:mx-0">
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
    <div className="min-h-screen flex flex-col items-center relative overflow-x-clip overflow-y-auto bg-zinc-800 pt-4 sm:pt-6 pb-16 sm:pb-24 px-3 sm:px-6">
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
          <div className="relative w-full min-h-[min(85dvh,520px)] sm:min-h-[580px] lg:min-h-[700px] rounded-lg overflow-hidden bg-slate-950 border border-slate-700/80">
            {/* Subtle scanline overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.02] z-[1]"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)',
              }}
            />
            <div className="relative z-0 flex flex-col h-full min-h-[min(80dvh,480px)] lg:min-h-[700px]">
              {/* VM OS title bar (inside screen) */}
              <div className="h-11 shrink-0 border-b border-white/10 bg-slate-800/80 flex items-center justify-between px-3 sm:px-4 gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cyan-300 to-blue-500 text-black text-[11px] font-bold grid place-content-center shrink-0">
                    AKT
                  </div>
                  <p className="text-sm text-slate-200 truncate">AKT OS 2.0 - Security Desktop</p>
                </div>
                <p className="text-[10px] sm:text-xs text-slate-500 truncate max-w-[40%] sm:max-w-none text-right">
                  <span className="hidden sm:inline">Secure Lab VM · </span>
                  {courseId || 'n/a'}/{lessonId || 'n/a'}
                </p>
              </div>

              <div
                className="grid flex-1 min-h-0 transition-[grid-template-columns] duration-200 max-md:overflow-x-auto"
                style={{
                  gridTemplateColumns: sidebarCollapsed ? 'minmax(48px,56px) minmax(0,1fr)' : 'minmax(0,220px) minmax(0,1fr)',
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

            <main className="relative min-h-[min(75dvh,420px)] lg:min-h-[700px] overflow-hidden">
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

              {/* Desktop app icons */}
              <div className="relative pt-6 pl-6 flex flex-wrap gap-x-6 gap-y-6">
                {desktopAppIds.map((app) => (
                    <button
                      key={app}
                      onClick={() => openApp(app)}
                      className="flex flex-col items-center gap-1.5 w-[72px] group focus:outline-none rounded-lg p-1.5 hover:bg-white/5 transition-colors"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl bg-[#1e1e2e] border border-[#313244] flex items-center justify-center text-cyan-400 shadow-lg transition-all group-hover:scale-110 group-hover:border-cyan-500/40 group-hover:bg-[#252540] group-active:scale-95 ${
                          activeApp === app ? 'ring-2 ring-cyan-400/60 border-cyan-500/50 bg-[#252540]' : ''
                        }`}
                      >
                        {appIcon[app]}
                      </div>
                      <span className="text-[10px] text-slate-300 text-center leading-tight max-w-[4.5rem] group-hover:text-white drop-shadow-sm">
                        {appLabel[app]}
                      </span>
                    </button>
                  ))}
              </div>

              {/* App window — fullscreen over desktop */}
              {activeApp && desktopAppIds.includes(activeApp) && (
                <div className="absolute inset-0 z-10">
                  {renderWindowContent()}
                </div>
              )}
            </main>
          </div>

          <div className="h-11 border-t border-[#313244] bg-[#181825]/95 backdrop-blur-sm px-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 overflow-x-auto">
              <button
                onClick={() => {
                  setActiveApp(null);
                  setSidebarCollapsed((c) => !c);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-md shrink-0"
              >
                <div className="w-4 h-4 rounded bg-white/20 grid place-content-center text-[9px] font-black">A</div>
                Start
              </button>
              <div className="w-px h-6 bg-[#313244] mx-1" />
              {openApps.filter((app) => desktopAppIds.includes(app)).map((app) => (
                <button
                  key={app}
                  onClick={() => setActiveApp(app)}
                  className={`px-2.5 py-1.5 rounded-md text-[11px] inline-flex items-center gap-1.5 transition-colors shrink-0 ${
                    activeApp === app
                      ? 'bg-[#313244] text-[#cdd6f4] border-b-2 border-cyan-400'
                      : 'text-[#a6adc8] hover:bg-[#313244]/50'
                  }`}
                >
                  {appIcon[app]}
                  <span className="max-w-[80px] truncate">{appLabel[app]}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[10px] text-[#6c7086] shrink-0">
              <span className="inline-flex items-center gap-1"><Shield size={10} className="text-emerald-500" /> Secure</span>
              <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
