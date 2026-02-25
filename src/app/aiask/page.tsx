'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Bot, ImagePlus, Send, Sparkles, Trash2, User } from 'lucide-react';

type ChatRole = 'user' | 'assistant';

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};

const quickPrompts = [
  'I have "Permission denied" in Linux. What should I check?',
  'How do I analyze suspicious login activity?',
  'My npm build fails with module not found. How can I fix it?',
  'How do I secure SSH access on Ubuntu?',
];

const buildAssistantResponse = (question: string, imageName?: string): string => {
  const q = question.toLowerCase();
  const imageText = imageName
    ? `\n\nI also noticed you uploaded an image (${imageName}). I cannot read pixels directly yet, but I can still help you troubleshoot based on likely error patterns. If you paste the exact error text from the screenshot, I can give a much more precise fix.`
    : '';

  if (q.includes('permission denied')) {
    return (
      `Possible cause: file or directory permissions are too strict, or command needs elevated privileges.

Try this checklist:
1) Confirm current user and path: \`whoami && pwd\`
2) Check target permissions: \`ls -la <target>\`
3) If ownership is wrong: \`sudo chown -R <user>:<group> <target>\`
4) If mode is wrong: \`chmod <mode> <target>\` (example: 644 for files, 755 for dirs)
5) Retry command and verify output.

Security note: avoid using \`777\` unless absolutely temporary and controlled.${imageText}`
    );
  }

  if (q.includes('module not found') || q.includes('cannot find module') || q.includes('npm')) {
    return (
      `Likely causes: missing dependency, wrong import path, stale lockfile, or bad node_modules state.

Suggested fix path:
1) Verify import path spelling/case.
2) Install dependency: \`npm install <package>\`
3) Clean + reinstall: remove \`node_modules\` and run \`npm install\`
4) Check ts/js path aliases and config.
5) Run \`npm run dev\` again and share the first failing stack line if still broken.${imageText}`
    );
  }

  if (q.includes('ssh') || q.includes('secure ssh')) {
    return (
      `Great cybersecurity question. Here is a beginner-safe SSH hardening sequence:

1) Disable password auth (after key auth works).
2) Disable root login in \`/etc/ssh/sshd_config\`.
3) Change default port only as layered control (not sole security).
4) Enforce key-based authentication + strong key types.
5) Add fail2ban / rate-limiting and firewall allow-list.
6) Restart SSH service and test from a second session before closing current one.

If you want, I can give you an exact step-by-step command sequence for your distro.${imageText}`
    );
  }

  if (q.includes('phishing') || q.includes('suspicious email') || q.includes('incident')) {
    return (
      `For cybersecurity incident triage, use this structure:

1) Identify indicators (sender domain, links, payload behavior).
2) Contain quickly (block IOCs, isolate affected accounts/endpoints).
3) Preserve evidence (logs, timestamps, message headers, hashes).
4) Scope impact (who/what/when/how far).
5) Remediate + communicate + document lessons learned.

Share the exact alert text and I will help you build a concrete response plan.${imageText}`
    );
  }

  return (
    `I can help with course topics and cybersecurity troubleshooting.

To give you precise guidance, send:
1) What you are trying to do
2) Exact error text
3) Command/code you ran
4) What you expected
5) Screenshot (optional, already supported here)

Then I’ll return likely root causes + step-by-step fixes.${imageText}`
  );
};

export default function AiAskPage() {
  const [query, setQuery] = useState('');
  const [uploadedImageName, setUploadedImageName] = useState<string | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Welcome to AiAsk. Ask anything about your course or cybersecurity. You can also upload an error screenshot and I will suggest possible fixes.',
    },
  ]);

  const canSend = query.trim().length > 0;

  const onPickImage = (file: File | null) => {
    if (!file) return;
    setUploadedImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => setUploadedImagePreview(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const sendPrompt = (text?: string) => {
    const content = (text ?? query).trim();
    if (!content) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
    };
    const assistantMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: buildAssistantResponse(content, uploadedImageName || undefined),
    };
    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setQuery('');
  };

  const hasImage = useMemo(() => !!uploadedImagePreview, [uploadedImagePreview]);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <p className="text-xs uppercase tracking-wide text-urvan-200 font-semibold">AiAsk</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1 flex items-center gap-2">
            <Sparkles size={22} className="text-urvan-200" />
            Cybersecurity Learning Assistant
          </h1>
          <p className="text-gray-400 mt-2">
            Ask about lessons, tools, Linux errors, or cybersecurity concepts. Upload screenshot errors and get possible solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 h-[70vh] flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-xl p-3 border ${
                    msg.role === 'assistant'
                      ? 'bg-urvan-500/10 border-urvan-300/20'
                      : 'bg-white/[0.03] border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {msg.role === 'assistant' ? (
                      <Bot size={15} className="text-urvan-200" />
                    ) : (
                      <User size={15} className="text-gray-300" />
                    )}
                    <p className="text-xs text-gray-400">{msg.role === 'assistant' ? 'AiAsk' : 'You'}</p>
                  </div>
                  <p className="text-sm whitespace-pre-line text-gray-100">{msg.content}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 mt-4 space-y-3">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                rows={3}
                placeholder="Describe your issue, command output, or cybersecurity question..."
                className="w-full rounded-xl bg-white/5 border border-white/15 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-urvan-300"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/15 bg-white/5 text-sm text-gray-200 cursor-pointer hover:bg-white/10">
                  <ImagePlus size={15} />
                  Upload Error Image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => onPickImage(e.target.files?.[0] || null)}
                  />
                </label>
                <button
                  onClick={() => sendPrompt()}
                  disabled={!canSend}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                    canSend
                      ? 'bg-urvan-500/30 border border-urvan-300/30 text-urvan-100 hover:bg-urvan-500/40'
                      : 'bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Send size={14} />
                  Send
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <p className="text-sm text-white font-semibold mb-2">Quick Prompts</p>
              <div className="space-y-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => sendPrompt(prompt)}
                    className="w-full text-left text-xs text-gray-300 border border-white/10 rounded-lg px-3 py-2 bg-white/[0.02] hover:bg-white/10 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3">
              <p className="text-sm text-white font-semibold">Uploaded Image</p>
              {hasImage ? (
                <>
                  <img src={uploadedImagePreview || ''} alt="Uploaded error screenshot" className="rounded-lg border border-white/10 w-full object-cover max-h-56" />
                  <p className="text-xs text-gray-400">{uploadedImageName}</p>
                  <button
                    onClick={() => {
                      setUploadedImageName(null);
                      setUploadedImagePreview(null);
                    }}
                    className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-md border border-white/15 bg-white/5 text-gray-200 hover:bg-white/10"
                  >
                    <Trash2 size={13} />
                    Remove Image
                  </button>
                </>
              ) : (
                <p className="text-xs text-gray-500">No image uploaded yet.</p>
              )}
            </div>

            <div className="bg-amber-500/10 border border-amber-400/20 rounded-2xl p-4">
              <p className="text-sm text-amber-200 font-semibold mb-1 flex items-center gap-2">
                <AlertCircle size={14} />
                Best Results Tip
              </p>
              <p className="text-xs text-amber-100/90">
                Upload screenshot + paste exact error text for the most accurate troubleshooting steps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
