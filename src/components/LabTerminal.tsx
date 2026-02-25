'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  TerminalSquare,
  Sparkles,
  CheckCircle2,
  PlayCircle,
  Folder,
  FileText,
  Globe,
  Home,
  Command,
  Monitor,
  ExternalLink,
} from 'lucide-react';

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

type TerminalLine = {
  id: string;
  kind: 'prompt' | 'output' | 'error' | 'system';
  text: string;
};

type FsNode = {
  name: string;
  type: 'dir' | 'file';
  content?: string;
  children?: FsNode[];
};

type LabTerminalProps = {
  guide: LabGuide;
  selectedLessonTitle: string;
  userName?: string;
  navigationControls?: {
    onPrevious: () => void;
    onNext: () => void;
    onCourseContent: () => void;
    previousDisabled: boolean;
    nextDisabled: boolean;
    positionLabel: string;
  };
};

const DEFAULT_PROMPT_USER = 'student';
const HOME_BASE = '/home';

const sanitizeSlug = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'topic';

const splitCommandSequence = (command: string): string[] =>
  command
    .split(/&&|;/g)
    .map((part) => part.trim())
    .filter(Boolean);

const splitPath = (path: string): string[] =>
  path
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean);

const normalizePath = (raw: string, cwd: string, homePath: string): string => {
  let path = raw.trim();
  if (!path || path === '.') return cwd;
  if (path.startsWith('~/')) path = `${homePath}${path.slice(1)}`;
  else if (path === '~') path = homePath;
  else if (!path.startsWith('/')) path = `${cwd}/${path}`;

  const parts = splitPath(path);
  const stack: string[] = [];
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      stack.pop();
      continue;
    }
    stack.push(part);
  }
  return `/${stack.join('/')}`;
};

const cloneFs = (node: FsNode): FsNode => JSON.parse(JSON.stringify(node)) as FsNode;

const getNode = (root: FsNode, path: string): FsNode | null => {
  if (path === '/') return root;
  const parts = splitPath(path);
  let current: FsNode = root;
  for (const part of parts) {
    if (current.type !== 'dir') return null;
    const next = (current.children || []).find((child) => child.name === part);
    if (!next) return null;
    current = next;
  }
  return current;
};

const ensureDir = (root: FsNode, path: string, createIfMissing: boolean): FsNode | null => {
  if (path === '/') return root;
  const parts = splitPath(path);
  let current: FsNode = root;
  for (const part of parts) {
    if (current.type !== 'dir') return null;
    let next = (current.children || []).find((child) => child.name === part && child.type === 'dir');
    if (!next) {
      if (!createIfMissing) return null;
      next = { name: part, type: 'dir', children: [] };
      current.children = [...(current.children || []), next];
    }
    current = next;
  }
  return current;
};

const parentPath = (path: string): string => {
  const parts = splitPath(path);
  if (parts.length <= 1) return '/';
  return `/${parts.slice(0, -1).join('/')}`;
};

const baseName = (path: string): string => {
  const parts = splitPath(path);
  return parts[parts.length - 1] || '';
};

const addFile = (root: FsNode, path: string, content = ''): string | null => {
  const parent = ensureDir(root, parentPath(path), false);
  if (!parent || parent.type !== 'dir') return `No such directory: ${parentPath(path)}`;
  const name = baseName(path);
  if (!name) return 'Invalid file path.';
  const existing = (parent.children || []).find((child) => child.name === name);
  if (existing && existing.type === 'dir') return `Cannot overwrite directory: ${name}`;
  if (existing && existing.type === 'file') {
    existing.content = content;
    return null;
  }
  parent.children = [...(parent.children || []), { name, type: 'file', content }];
  return null;
};

const removeNode = (root: FsNode, path: string, recursive: boolean): string | null => {
  const parent = getNode(root, parentPath(path));
  if (!parent || parent.type !== 'dir') return `No such file or directory: ${path}`;
  const name = baseName(path);
  const target = (parent.children || []).find((child) => child.name === name);
  if (!target) return `No such file or directory: ${path}`;
  if (target.type === 'dir' && !recursive && (target.children || []).length > 0) {
    return `Directory not empty: ${path}`;
  }
  parent.children = (parent.children || []).filter((child) => child.name !== name);
  return null;
};

const copyFile = (root: FsNode, src: string, dest: string): string | null => {
  const source = getNode(root, src);
  if (!source) return `No such file: ${src}`;
  if (source.type !== 'file') return 'Only file copy is supported in this lab shell.';
  return addFile(root, dest, source.content || '');
};

const moveNode = (root: FsNode, src: string, dest: string): string | null => {
  const source = getNode(root, src);
  if (!source) return `No such file or directory: ${src}`;
  if (source.type === 'file') {
    const addError = addFile(root, dest, source.content || '');
    if (addError) return addError;
    return removeNode(root, src, false);
  }
  const destParent = ensureDir(root, parentPath(dest), false);
  if (!destParent || destParent.type !== 'dir') return `No such directory: ${parentPath(dest)}`;
  const srcParent = getNode(root, parentPath(src));
  if (!srcParent || srcParent.type !== 'dir') return `No such directory: ${parentPath(src)}`;
  const srcName = baseName(src);
  const destName = baseName(dest);
  srcParent.children = (srcParent.children || []).filter((child) => child.name !== srcName);
  source.name = destName;
  destParent.children = [...(destParent.children || []), source];
  return null;
};

const findNodes = (node: FsNode, currentPath: string, pattern: string, out: string[]) => {
  if (node.name.includes(pattern)) out.push(currentPath);
  if (node.type === 'dir') {
    for (const child of node.children || []) {
      findNodes(child, `${currentPath === '/' ? '' : currentPath}/${child.name}`, pattern, out);
    }
  }
};

const getInitialFs = (selectedLessonTitle: string, shellUser: string): FsNode => {
  const slug = sanitizeSlug(selectedLessonTitle);
  return {
    name: '/',
    type: 'dir',
    children: [
      {
        name: 'home',
        type: 'dir',
        children: [
          {
            name: shellUser,
            type: 'dir',
            children: [
              { name: 'Desktop', type: 'dir', children: [] },
              { name: 'Documents', type: 'dir', children: [] },
              { name: 'Downloads', type: 'dir', children: [] },
              {
                name: 'urvan-labs',
                type: 'dir',
                children: [
                  { name: slug, type: 'dir', children: [] },
                  { name: 'lesson-notes.txt', type: 'file', content: 'Lab notes will appear here.\n' },
                  { name: 'commands.log', type: 'file', content: '' },
                ],
              },
            ],
          },
        ],
      },
      { name: 'etc', type: 'dir', children: [] },
      { name: 'var', type: 'dir', children: [] },
      { name: 'tmp', type: 'dir', children: [] },
    ],
  };
};

const flattenExplorer = (node: FsNode, path: string, depth: number): Array<{ path: string; node: FsNode; depth: number }> => {
  const rows = [{ path, node, depth }];
  if (node.type === 'dir') {
    for (const child of node.children || []) {
      rows.push(...flattenExplorer(child, `${path === '/' ? '' : path}/${child.name}`, depth + 1));
    }
  }
  return rows;
};

const getCommandHints = (command: string): string[] => {
  const hints: string[] = [];
  const value = command.toLowerCase();
  if (value.includes('mkdir')) hints.push('Creates one or more folders in the current location.');
  if (value.includes('cd ')) hints.push('Moves your shell into another folder.');
  if (value.includes('ls')) hints.push('Lists files/folders so you can verify what exists.');
  if (value.includes('touch')) hints.push('Creates an empty file quickly.');
  if (value.includes('cat ')) hints.push('Reads and prints file content.');
  if (value.includes('cp ')) hints.push('Copies files, keeping the original.');
  if (value.includes('mv ')) hints.push('Moves/renames files or folders.');
  if (value.includes('rm ')) hints.push('Deletes files/folders; check carefully before running.');
  if (value.includes('find ')) hints.push('Searches through directories for matching names.');
  if (value.includes('chmod')) hints.push('Changes file permission settings.');
  if (value.includes('pwd')) hints.push('Prints your current working folder.');
  if (!hints.length) hints.push('Runs a lesson-specific practice command for this lab.');
  return hints;
};

const getCommandExpected = (command: string): string => {
  const value = command.toLowerCase();
  if (value.includes('ls')) return 'You should see files/folders listed from the target directory.';
  if (value.includes('mkdir')) return 'A new directory should be visible when you run `ls`.';
  if (value.includes('cd ')) return 'Your prompt path changes to the new location.';
  if (value.includes('touch')) return 'A new file appears in the current folder.';
  if (value.includes('cat')) return 'The file content is printed in terminal output.';
  if (value.includes('cp')) return 'A copied file should appear at the destination path.';
  if (value.includes('mv')) return 'The source path disappears and destination now exists.';
  if (value.includes('rm')) return 'Target file/folder should no longer appear in `ls` output.';
  if (value.includes('find')) return 'Matching file paths are returned in output.';
  if (value.includes('pwd')) return 'Your absolute current path is printed.';
  return 'Command executes successfully and produces output relevant to the step.';
};

const getStepDeepGuide = (step: LabStep, stepIndex: number, totalSteps: number) => {
  const parts = splitCommandSequence(step.command);
  return {
    sectionLabel: `${stepIndex + 1}.0`,
    lessonFlow: `Step ${stepIndex + 1} of ${totalSteps}`,
    concept:
      `In this step, you will practice: "${step.title}". The goal is to run the command safely, ` +
      `understand why it is used, and verify the result before moving on.`,
    breakdown: parts.map((part, index) => ({
      label: `${stepIndex + 1}.${index + 1}`,
      command: part,
      explanation: getCommandHints(part).join(' '),
      expected: getCommandExpected(part),
    })),
    safetyNote:
      'Before pressing Enter, read the command once. After running it, confirm output. If output differs, use `pwd` and `ls` to re-check context.',
  };
};

const getScenarioNarrative = (lessonTitle: string, step: LabStep): string => {
  const topic = `${lessonTitle} ${step.title} ${step.instruction}`.toLowerCase();

  if (topic.includes('encrypt') || topic.includes('encryption') || topic.includes('decrypt') || topic.includes('key')) {
    return (
      'Scenario: You are a junior security analyst at a small company. A teammate accidentally shared a sensitive file in plain text. ' +
      'Your task is to secure the data using encryption, verify that only authorized users can read it, and document the key handling process. ' +
      'In this step, focus on confidentiality: who should access the file, how encryption protects it, and how you confirm the protection works.'
    );
  }

  if (topic.includes('password') || topic.includes('mfa') || topic.includes('authentication')) {
    return (
      'Scenario: A user account was targeted with repeated login attempts. You must harden access controls, enforce stronger authentication, ' +
      'and verify that unauthorized access paths are blocked.'
    );
  }

  if (topic.includes('phishing') || topic.includes('email')) {
    return (
      'Scenario: Multiple staff received suspicious emails requesting urgent action. You are responsible for triaging indicators and guiding users ' +
      'through safe response steps to prevent credential theft.'
    );
  }

  return (
    'Scenario: You are in a guided cyber lab where a practical task must be completed safely and verifiably. ' +
    'Execute the step, validate output, and record clear evidence of what changed.'
  );
};

const toShellUserName = (input?: string): string => {
  const normalized = (input || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized || DEFAULT_PROMPT_USER;
};

export function LabTerminal({ guide, selectedLessonTitle, userName, navigationControls }: LabTerminalProps) {
  const shellUser = toShellUserName(userName);
  const homePath = `${HOME_BASE}/${shellUser}`;

  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [completedSteps, setCompletedSteps] = useState<boolean[]>([]);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [focusedStep, setFocusedStep] = useState(0);
  const [showFocusedInstruction, setShowFocusedInstruction] = useState(true);
  const [fsRoot, setFsRoot] = useState<FsNode>(getInitialFs(selectedLessonTitle, shellUser));
  const [cwd, setCwd] = useState(homePath);
  const [activeApp, setActiveApp] = useState<'terminal' | 'files' | 'browser'>('terminal');
  const [realDesktopMode, setRealDesktopMode] = useState(false);
  const [desktopStarting, setDesktopStarting] = useState(false);
  const [desktopError, setDesktopError] = useState<string | null>(null);
  const [desktopUrl, setDesktopUrl] = useState('http://localhost:3001/');
  const [browserQuery, setBrowserQuery] = useState('linux permissions basics');
  const [browserUrl, setBrowserUrl] = useState('https://duckduckgo.com/?q=linux+permissions+basics');
  const [selectedExplorerPath, setSelectedExplorerPath] = useState(homePath);
  const terminalScrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const totalSteps = guide.steps.length;
  const completedCount = completedSteps.filter(Boolean).length;
  const activeStepIndex = completedSteps.findIndex((done) => !done);
  const progressPercent = totalSteps ? Math.round((completedCount / totalSteps) * 100) : 0;

  const welcomeLines = useMemo<TerminalLine[]>(
    () => [
      { id: 'w-1', kind: 'system', text: `Welcome to the Linux Virtual Machine lab for: ${selectedLessonTitle}` },
      { id: 'w-2', kind: 'system', text: 'File explorer and terminal are synchronized in this lesson workspace.' },
      { id: 'w-3', kind: 'system', text: 'Supported commands: pwd, ls, cd, mkdir, touch, cat, echo/printf >, cp, mv, rm, find, whoami, uname, date.' },
    ],
    [selectedLessonTitle]
  );

  useEffect(() => {
    setCompletedSteps(new Array(totalSteps).fill(false));
    setLines(welcomeLines);
    setHistory([]);
    setHistoryIndex(null);
    setFocusedStep(0);
    setShowFocusedInstruction(true);
    const initialFs = getInitialFs(selectedLessonTitle, shellUser);
    setFsRoot(initialFs);
    setCwd(homePath);
    setSelectedExplorerPath(homePath);
  }, [selectedLessonTitle, totalSteps, welcomeLines, shellUser, homePath]);

  useEffect(() => {
    const container = terminalScrollRef.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
  }, [lines]);

  const addLine = (kind: TerminalLine['kind'], text: string) => {
    setLines((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, kind, text }]);
  };

  const markCurrentStepComplete = () => {
    if (activeStepIndex < 0) return;
    setCompletedSteps((prev) => {
      const next = [...prev];
      next[activeStepIndex] = true;
      return next;
    });
  };

  const runLinuxCommand = (rawCommand: string) => {
    const commands = splitCommandSequence(rawCommand);
    let nextFs = cloneFs(fsRoot);
    let nextCwd = cwd;
    const output: TerminalLine[] = [];

    const emit = (kind: TerminalLine['kind'], text: string) => {
      output.push({ id: `${Date.now()}-${Math.random()}`, kind, text });
    };

    for (const cmd of commands) {
      const tokens = cmd.trim().split(/\s+/);
      const binary = tokens[0];
      const args = tokens.slice(1);

      if (!binary) continue;

      if (binary === 'pwd') {
        emit('output', nextCwd);
        continue;
      }

      if (binary === 'whoami') {
        emit('output', shellUser);
        continue;
      }

      if (binary === 'uname') {
        emit('output', 'Linux urvan-lab 6.8.0 x86_64 GNU/Linux');
        continue;
      }

      if (binary === 'date') {
        emit('output', new Date().toString());
        continue;
      }

      if (binary === 'clear') {
        setLines([]);
        continue;
      }

      if (binary === 'ls') {
        const target = normalizePath(args[0] || '.', nextCwd, homePath);
        const node = getNode(nextFs, target);
        if (!node || node.type !== 'dir') {
          emit('error', `ls: cannot access '${args[0] || '.'}': No such directory`);
        } else {
          const names = (node.children || []).map((child) => child.name).join('  ');
          emit('output', names || '(empty)');
        }
        continue;
      }

      if (binary === 'cd') {
        const targetRaw = args[0] || '~';
        const target = normalizePath(targetRaw, nextCwd, homePath);
        const node = getNode(nextFs, target);
        if (!node || node.type !== 'dir') emit('error', `cd: ${targetRaw}: No such directory`);
        else nextCwd = target;
        continue;
      }

      if (binary === 'mkdir') {
        const isRecursive = args.includes('-p');
        const paths = args.filter((arg) => !arg.startsWith('-'));
        for (const pathArg of paths) {
          const expanded = pathArg.match(/\{(.+?)\}/)
            ? (pathArg.match(/\{(.+?)\}/)?.[1] || '')
                .split(',')
                .map((part) => pathArg.replace(/\{(.+?)\}/, part))
            : [pathArg];
          for (const one of expanded) {
            const target = normalizePath(one, nextCwd, homePath);
            const err = ensureDir(nextFs, target, isRecursive || true);
            if (!err) emit('system', `mkdir: created '${one}'`);
          }
        }
        continue;
      }

      if (binary === 'touch') {
        for (const fileArg of args) {
          const target = normalizePath(fileArg, nextCwd, homePath);
          const err = addFile(nextFs, target, '');
          if (err) emit('error', `touch: ${err}`);
        }
        continue;
      }

      if (binary === 'cat') {
        const target = normalizePath(args[0] || '', nextCwd, homePath);
        const node = getNode(nextFs, target);
        if (!node || node.type !== 'file') emit('error', `cat: ${args[0] || ''}: No such file`);
        else emit('output', node.content || '');
        continue;
      }

      if (binary === 'echo' || binary === 'printf') {
        const redirectMatch = cmd.match(/^(echo|printf)\s+(.+?)\s*(>>|>)\s+(.+)$/);
        if (redirectMatch) {
          const textRaw = redirectMatch[2].trim().replace(/^["']|["']$/g, '');
          const mode = redirectMatch[3];
          const filePath = normalizePath(redirectMatch[4].trim(), nextCwd, homePath);
          const existing = getNode(nextFs, filePath);
          const previous = existing && existing.type === 'file' ? existing.content || '' : '';
          const content = binary === 'printf' ? textRaw.replace(/\\n/g, '\n') : `${textRaw}\n`;
          const writeError = addFile(nextFs, filePath, mode === '>>' ? `${previous}${content}` : content);
          if (writeError) emit('error', `${binary}: ${writeError}`);
        } else {
          emit('output', cmd.replace(/^(echo|printf)\s+/, '').replace(/^["']|["']$/g, ''));
        }
        continue;
      }

      if (binary === 'rm') {
        const recursive = args.includes('-r') || args.includes('-rf') || args.includes('-fr');
        const targets = args.filter((arg) => !arg.startsWith('-'));
        for (const targetArg of targets) {
          const target = normalizePath(targetArg, nextCwd, homePath);
          const err = removeNode(nextFs, target, recursive);
          if (err) emit('error', `rm: ${err}`);
        }
        continue;
      }

      if (binary === 'cp') {
        if (args.length < 2) {
          emit('error', 'cp: missing source or destination');
          continue;
        }
        const src = normalizePath(args[0], nextCwd, homePath);
        const dest = normalizePath(args[1], nextCwd, homePath);
        const err = copyFile(nextFs, src, dest);
        if (err) emit('error', `cp: ${err}`);
        continue;
      }

      if (binary === 'mv') {
        if (args.length < 2) {
          emit('error', 'mv: missing source or destination');
          continue;
        }
        const src = normalizePath(args[0], nextCwd, homePath);
        const dest = normalizePath(args[1], nextCwd, homePath);
        const err = moveNode(nextFs, src, dest);
        if (err) emit('error', `mv: ${err}`);
        continue;
      }

      if (binary === 'find') {
        const start = normalizePath(args[0] || '.', nextCwd, homePath);
        const targetNode = getNode(nextFs, start);
        if (!targetNode) {
          emit('error', `find: ${args[0] || '.'}: No such file or directory`);
          continue;
        }
        const nameIndex = args.indexOf('-name');
        const pattern = nameIndex >= 0 ? (args[nameIndex + 1] || '').replace(/\*/g, '').replace(/["']/g, '') : '';
        const found: string[] = [];
        findNodes(targetNode, start, pattern, found);
        emit('output', found.join('\n') || '(no matches)');
        continue;
      }

      if (binary === 'help') {
        emit('system', 'Supported Linux commands: pwd, ls, cd, mkdir, touch, cat, echo/printf, cp, mv, rm, find, whoami, uname, date.');
        continue;
      }

      emit('system', `Simulated output: ${cmd} executed.`);
    }

    setFsRoot(nextFs);
    setCwd(nextCwd);
    if (getNode(nextFs, selectedExplorerPath) == null) setSelectedExplorerPath(nextCwd);
    if (output.length) setLines((prev) => [...prev, ...output]);
  };

  const runInput = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(null);
    addLine('prompt', `${shellUser}@urvan:${cwd.replace(homePath, '~')}$ ${trimmed}`);

    if (trimmed === 'hint') {
      if (activeStepIndex < 0) addLine('system', 'All guided activities completed for this lesson.');
      else {
        const step = guide.steps[activeStepIndex];
        addLine('system', `Next step: ${step.title}`);
        addLine('system', `Try: ${step.command}`);
      }
      return;
    }

    if (trimmed === 'status') {
      addLine('system', `Progress: ${completedCount}/${totalSteps} activities complete.`);
      return;
    }

    if (trimmed === 'reset') {
      setCompletedSteps(new Array(totalSteps).fill(false));
      setFocusedStep(0);
      setShowFocusedInstruction(true);
      addLine('system', 'Guided progress has been reset.');
      return;
    }

    runLinuxCommand(trimmed);

    const normalized = trimmed.replace(/\s+/g, ' ').trim();
    const expected = activeStepIndex >= 0 ? guide.steps[activeStepIndex].command.replace(/\s+/g, ' ').trim() : '';
    if (expected && normalized === expected) {
      markCurrentStepComplete();
      const nextIndex = activeStepIndex + 1;
      if (nextIndex < totalSteps) {
        setFocusedStep(nextIndex);
        setShowFocusedInstruction(true);
      }
    }
  };

  const submitCommand = (e: React.FormEvent) => {
    e.preventDefault();
    runInput(command);
    setCommand('');
    inputRef.current?.focus({ preventScroll: true });
  };

  const onCommandKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const next = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setCommand(history[next]);
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === null || !history.length) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(null);
        setCommand('');
      } else {
        setHistoryIndex(next);
        setCommand(history[next]);
      }
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      if (activeStepIndex >= 0) {
        setCommand(guide.steps[activeStepIndex].command);
      }
    }
  };

  const explorerRows = useMemo(() => {
    const homeNode = getNode(fsRoot, homePath);
    if (!homeNode) return [];
    return flattenExplorer(homeNode, homePath, 0);
  }, [fsRoot, homePath]);
  const selectedNode = useMemo(() => getNode(fsRoot, selectedExplorerPath), [fsRoot, selectedExplorerPath]);
  const currentStep = guide.steps[Math.max(0, Math.min(focusedStep, guide.steps.length - 1))];
  const currentStepGuide = currentStep ? getStepDeepGuide(currentStep, focusedStep, totalSteps) : null;

  const launchRealDesktop = async () => {
    setDesktopStarting(true);
    setDesktopError(null);
    try {
      const res = await fetch('/api/lab/desktop', { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Failed to start desktop environment');
      }
      setDesktopUrl(data.url || 'http://localhost:3001/');
      setRealDesktopMode(true);
    } catch (err: any) {
      setDesktopError(err?.message || 'Could not start real desktop environment.');
    } finally {
      setDesktopStarting(false);
    }
  };

  return (
    <div className="space-y-4">
      {navigationControls && (
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-wrap items-center gap-2">
          <button
            onClick={navigationControls.onPrevious}
            disabled={navigationControls.previousDisabled}
            className={`px-3 py-2 rounded-lg text-sm border transition ${
              !navigationControls.previousDisabled
                ? 'border-emerald-300/30 bg-emerald-500/10 text-emerald-100 hover:bg-emerald-500/20'
                : 'border-white/10 bg-white/5 text-gray-500 cursor-not-allowed'
            }`}
          >
            Previous Lab
          </button>
          <button
            onClick={navigationControls.onNext}
            disabled={navigationControls.nextDisabled}
            className={`px-3 py-2 rounded-lg text-sm border transition ${
              !navigationControls.nextDisabled
                ? 'border-emerald-300/30 bg-emerald-500/10 text-emerald-100 hover:bg-emerald-500/20'
                : 'border-white/10 bg-white/5 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next Lab
          </button>
          <button
            onClick={navigationControls.onCourseContent}
            className="px-3 py-2 rounded-lg text-sm border border-urvan-300/30 bg-urvan-500/15 text-urvan-100 hover:bg-urvan-500/25 transition"
          >
            Go to Course Content
          </button>
          <span className="ml-auto text-xs text-gray-400">{navigationControls.positionLabel}</span>
        </div>
      )}

      <div className="bg-gradient-to-r from-emerald-500/15 via-urvan-500/10 to-cyan-500/15 border border-emerald-300/20 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-emerald-300 font-semibold">Lab Session</p>
            <h4 className="text-xl font-semibold text-white flex items-center gap-2">
              <Sparkles size={18} className="text-emerald-300" />
              {guide.title}
            </h4>
            <p className="text-sm text-gray-300 mt-1">{guide.summary}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Progress</p>
            <p className="text-lg font-semibold text-emerald-300">{completedCount}/{totalSteps}</p>
          </div>
        </div>
        <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {currentStepGuide && (
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-emerald-300 font-semibold">
                Guided Instruction {currentStepGuide.sectionLabel}
              </p>
              <h5 className="text-white font-semibold">{currentStep?.title}</h5>
              <p className="text-xs text-gray-400">{currentStepGuide.lessonFlow}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFocusedInstruction((prev) => !prev)}
                className="px-3 py-1.5 text-xs rounded-md border border-cyan-300/30 bg-cyan-500/10 text-cyan-100 hover:bg-cyan-500/20"
              >
                {showFocusedInstruction ? 'Hide Instruction' : 'Reveal Instruction'}
              </button>
              <button
                onClick={() => {
                  setCommand(currentStep.command);
                  inputRef.current?.focus();
                }}
                className="px-3 py-1.5 text-xs rounded-md border border-emerald-300/30 bg-emerald-500/10 text-emerald-100 hover:bg-emerald-500/20"
              >
                Use This Step Command
              </button>
            </div>
          </div>

          {showFocusedInstruction ? (
            <div className="space-y-3">
              <div className="rounded-md border border-white/10 bg-white/[0.02] p-3">
                <p className="text-xs text-gray-200 leading-relaxed">{currentStepGuide.concept}</p>
                <p className="text-xs text-gray-400 mt-2">{currentStep?.instruction}</p>
              </div>
              <div className="rounded-md border border-purple-300/25 bg-purple-500/5 p-3">
                <p className="text-[11px] uppercase tracking-wide text-purple-300 font-semibold mb-1">Scene</p>
                <p className="text-xs text-purple-100 leading-relaxed">
                  {currentStep ? getScenarioNarrative(selectedLessonTitle, currentStep) : ''}
                </p>
              </div>
              {currentStepGuide.breakdown.map((part) => (
                <div key={`${part.label}-${part.command}`} className="rounded-md border border-white/10 bg-[#10131f] p-3 space-y-2">
                  <p className="text-[11px] text-cyan-300 font-semibold">Step {part.label}</p>
                  <code className="text-xs text-emerald-300 break-all block">{part.command}</code>
                  <p className="text-xs text-gray-300">{part.explanation}</p>
                  <p className="text-xs text-gray-400">Expected: {part.expected}</p>
                </div>
              ))}
              <div className="rounded-md border border-yellow-300/25 bg-yellow-500/5 p-3">
                <p className="text-xs text-yellow-100">{currentStepGuide.safetyNote}</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-gray-400">
              Instruction is hidden by default. Click <span className="text-cyan-300 font-medium">Reveal Instruction</span> to view this step in detail.
            </p>
          )}
        </div>
      )}

      <div className="border border-emerald-300/20 rounded-xl overflow-hidden bg-[#11131d]">
        <div className="px-4 py-3 border-b border-white/10 bg-black/20 flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm text-gray-200">
            <span className="text-emerald-300 font-medium">Mode:</span>{' '}
            {realDesktopMode ? 'Real Virtual Machine (Docker)' : 'Simulated Lab Desktop'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={launchRealDesktop}
              disabled={desktopStarting}
              className={`px-3 py-1.5 text-xs rounded-md border transition ${
                desktopStarting
                  ? 'border-white/10 bg-white/5 text-gray-500 cursor-not-allowed'
                  : 'border-emerald-300/30 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25'
              }`}
            >
              {desktopStarting ? 'Starting Virtual Machine...' : 'Launch Virtual Machine'}
            </button>
            {realDesktopMode && (
              <button
                onClick={() => setRealDesktopMode(false)}
                className="px-3 py-1.5 text-xs rounded-md border border-white/15 bg-white/5 text-gray-200 hover:bg-white/10"
              >
                Use Simulated Mode
              </button>
            )}
          </div>
        </div>
        {desktopError && (
          <div className="px-4 py-2 border-b border-rose-400/20 bg-rose-500/10 text-rose-200 text-xs">
            {desktopError}
          </div>
        )}

        {realDesktopMode ? (
          <div className="p-3 space-y-2">
            <div className="flex items-center justify-between text-xs text-gray-300">
              <span>Real desktop URL: {desktopUrl}</span>
              <a
                href={desktopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-white/15 bg-white/5 text-gray-200 hover:bg-white/10"
              >
                <ExternalLink size={12} />
                Open in new tab
              </a>
            </div>
            <iframe
              title="real-linux-desktop"
              src={desktopUrl}
              className="w-full h-[620px] rounded-md border border-white/10 bg-black"
            />
          </div>
        ) : (
        <>
        <div className="px-4 py-2 border-b border-white/10 bg-[#2d2f3a] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400/90" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/90" />
            <span className="w-3 h-3 rounded-full bg-green-400/90" />
            <div className="ml-3 flex items-center gap-2 text-gray-200 text-xs">
              <Monitor size={13} />
              <span>Linux Virtual Machine</span>
            </div>
          </div>
          <span className="text-[11px] text-gray-300">{shellUser}@urvan-lab</span>
        </div>

        <div className="grid lg:grid-cols-[52px_280px_1fr] min-h-[560px]">
          <div className="border-r border-white/10 bg-[#1a1d29] p-2 flex flex-col items-center gap-2">
            <button
              onClick={() => setActiveApp('files')}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition ${
                activeApp === 'files' ? 'bg-cyan-500/20 text-cyan-200' : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              <Folder size={16} />
            </button>
            <button
              onClick={() => setActiveApp('terminal')}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition ${
                activeApp === 'terminal' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              <TerminalSquare size={16} />
            </button>
            <button
              onClick={() => setActiveApp('browser')}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition ${
                activeApp === 'browser' ? 'bg-urvan-500/20 text-urvan-100' : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              <Globe size={16} />
            </button>
          </div>

          <aside className="border-r border-white/10 bg-[#191b26]">
            <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2 text-xs text-gray-300">
              <Home size={13} className="text-emerald-300" />
              <span>File Explorer</span>
            </div>
            <div className="p-2 space-y-1 max-h-[520px] overflow-y-auto">
              {explorerRows.map(({ path, node, depth }) => (
                <button
                  key={path}
                  onClick={() => {
                    setSelectedExplorerPath(path);
                    if (node.type === 'dir') setCwd(path);
                    setActiveApp('files');
                  }}
                  className={`w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-xs transition ${
                    selectedExplorerPath === path ? 'bg-emerald-500/15 text-emerald-100' : 'text-gray-300 hover:bg-white/5'
                  }`}
                  style={{ paddingLeft: `${8 + depth * 10}px` }}
                >
                  {node.type === 'dir' ? (
                    <Folder size={13} className="text-cyan-300 shrink-0" />
                  ) : (
                    <FileText size={13} className="text-emerald-300 shrink-0" />
                  )}
                  <span className="truncate">{node.name || '/'}</span>
                </button>
              ))}
            </div>
          </aside>

          <div className="bg-[#0b1020] flex flex-col">
            {activeApp === 'browser' && (
              <>
                <div className="px-4 py-3 border-b border-white/10 bg-black/20 flex items-center gap-2 text-urvan-100">
                  <Globe size={15} />
                  <span className="text-sm font-medium">Lab Browser</span>
                </div>
                <div className="p-3 space-y-2">
                  <div className="flex gap-2">
                    <input
                      value={browserQuery}
                      onChange={(e) => setBrowserQuery(e.target.value)}
                      placeholder="Search topic..."
                      className="flex-1 bg-white/5 border border-white/15 rounded-md px-2 py-1.5 text-xs text-gray-200 outline-none"
                    />
                    <button
                      onClick={() => setBrowserUrl(`https://duckduckgo.com/?q=${encodeURIComponent(browserQuery)}`)}
                      className="px-3 py-1.5 text-xs rounded-md border border-urvan-300/30 bg-urvan-500/15 text-urvan-100"
                    >
                      Search
                    </button>
                    <a
                      href={`https://duckduckgo.com/?q=${encodeURIComponent(browserQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 text-xs rounded-md border border-white/15 bg-white/5 text-gray-200"
                    >
                      Open Tab
                    </a>
                  </div>
                  <iframe title="lab-browser" src={browserUrl} className="w-full h-[440px] rounded-md border border-white/10 bg-white" />
                </div>
              </>
            )}

            {activeApp === 'files' && (
              <>
                <div className="px-4 py-3 border-b border-white/10 bg-black/20 flex items-center gap-2 text-cyan-200">
                  <Folder size={15} />
                  <span className="text-sm font-medium">File Explorer View</span>
                  <span className="text-[11px] text-gray-400 truncate">{selectedExplorerPath}</span>
                </div>
                <div className="flex-1 p-4 overflow-y-auto">
                  {selectedNode ? (
                    selectedNode.type === 'dir' ? (
                      <div className="space-y-2">
                        <p className="text-xs text-gray-400">Directory contents</p>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {(selectedNode.children || []).map((child) => (
                            <button
                              key={`${selectedExplorerPath}/${child.name}`}
                              onClick={() => setSelectedExplorerPath(`${selectedExplorerPath === '/' ? '' : selectedExplorerPath}/${child.name}`)}
                              className="text-left p-2 rounded-md border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-sm text-gray-200 flex items-center gap-2"
                            >
                              {child.type === 'dir' ? <Folder size={14} className="text-cyan-300" /> : <FileText size={14} className="text-emerald-300" />}
                              <span className="truncate">{child.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs text-gray-400">File preview</p>
                        <div className="rounded-md border border-white/10 bg-[#10131f] p-3 font-mono text-xs text-gray-200 whitespace-pre-wrap">
                          {selectedNode.content || '(empty file)'}
                        </div>
                      </div>
                    )
                  ) : (
                    <p className="text-sm text-gray-400">Select a file or folder from the explorer.</p>
                  )}
                </div>
              </>
            )}

            {activeApp === 'terminal' && (
              <>
                <div className="px-4 py-3 border-b border-white/10 bg-black/20 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <Command size={15} />
                    <span className="text-sm font-medium">Terminal</span>
                    <span className="text-[11px] text-gray-400">{cwd.replace(homePath, '~')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => runInput('help')} className="text-xs px-2 py-1 rounded-md border border-white/15 text-gray-200 hover:bg-white/10">Help</button>
                    <button onClick={() => runInput('hint')} className="text-xs px-2 py-1 rounded-md border border-white/15 text-gray-200 hover:bg-white/10">Hint</button>
                    <button onClick={() => runInput('status')} className="text-xs px-2 py-1 rounded-md border border-white/15 text-gray-200 hover:bg-white/10">Status</button>
                  </div>
                </div>

                <div ref={terminalScrollRef} className="flex-1 overflow-y-auto px-4 py-3 font-mono text-sm">
                  {lines.map((line) => (
                    <div key={line.id} className="mb-1">
                      {line.kind === 'prompt' && <p className="text-emerald-300">{line.text}</p>}
                      {line.kind === 'output' && <p className="text-gray-200 whitespace-pre-line">{line.text}</p>}
                      {line.kind === 'system' && <p className="text-cyan-300">{line.text}</p>}
                      {line.kind === 'error' && <p className="text-rose-300">{line.text}</p>}
                    </div>
                  ))}
                </div>

                <form onSubmit={submitCommand} className="border-t border-white/10 px-4 py-3">
                  <label className="sr-only" htmlFor="lab-terminal-input">Terminal input</label>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-emerald-300 text-xs sm:text-sm shrink-0">
                      {shellUser}@urvan:{cwd.replace(homePath, '~')}$ 
                    </span>
                    <input
                      id="lab-terminal-input"
                      ref={inputRef}
                      value={command}
                      onChange={(e) => setCommand(e.target.value)}
                      onKeyDown={onCommandKeyDown}
                      placeholder="Type Linux command..."
                      className="w-full bg-transparent outline-none text-gray-100 font-mono text-sm placeholder:text-gray-500"
                    />
                    <button
                      type="submit"
                      onMouseDown={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-emerald-300/30 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-100 text-xs"
                    >
                      <PlayCircle size={13} />
                      Run
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
        </>
        )}
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">Objective</p>
        <p className="text-sm text-gray-200">{guide.objective}</p>
      </div>

      <div className="bg-emerald-500/5 border border-emerald-300/20 rounded-xl p-4">
        <p className="text-xs uppercase tracking-wide text-emerald-300 mb-2">Validation Checklist</p>
        <ul className="space-y-2">
          {guide.validation.map((item, index) => (
            <li key={`${item}-${index}`} className="flex items-start gap-2 text-sm text-gray-200">
              <CheckCircle2 size={14} className="text-emerald-300 mt-0.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
