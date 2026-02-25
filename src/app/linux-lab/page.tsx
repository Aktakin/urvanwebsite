'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, RefreshCcw, TerminalSquare } from 'lucide-react';

const DEFAULT_URL = 'http://localhost:3001/';

export default function LinuxLabPage() {
  const [isLaunching, setIsLaunching] = useState(true);
  const [labUrl, setLabUrl] = useState(DEFAULT_URL);
  const [error, setError] = useState<string | null>(null);

  const launchDesktop = async () => {
    setIsLaunching(true);
    setError(null);
    try {
      const res = await fetch('/api/lab/desktop', { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Could not launch Linux desktop.');
      }
      setLabUrl(data.url || DEFAULT_URL);
    } catch (err: any) {
      setError(err?.message || 'Could not launch Linux desktop.');
    } finally {
      setIsLaunching(false);
    }
  };

  useEffect(() => {
    launchDesktop();
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-emerald-300 font-semibold">Linux Workspace</p>
              <h1 className="text-2xl font-display font-bold text-white flex items-center gap-2">
                <TerminalSquare size={22} className="text-emerald-300" />
                Virtual Machine
              </h1>
              <p className="text-sm text-gray-300 mt-1">
                This opens your real Linux desktop container for hands-on labs.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={launchDesktop}
                disabled={isLaunching}
                className={`px-4 py-2 rounded-lg text-sm border transition ${
                  isLaunching
                    ? 'border-white/10 bg-white/5 text-gray-500 cursor-not-allowed'
                    : 'border-emerald-300/30 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <RefreshCcw size={14} className={isLaunching ? 'animate-spin' : ''} />
                  {isLaunching ? 'Launching...' : 'Relaunch'}
                </span>
              </button>
              <a
                href={labUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-sm border border-white/15 bg-white/5 text-gray-200 hover:bg-white/10 inline-flex items-center gap-2"
              >
                <ExternalLink size={14} />
                Open in New Tab
              </a>
            </div>
          </div>
          {error && (
            <div className="mt-4 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
              {error}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl border border-white/10 bg-black/30 overflow-hidden"
        >
          <iframe title="linux-lab-desktop" src={labUrl} className="w-full h-[78vh] min-h-[620px] bg-black" />
        </motion.div>
      </div>
    </div>
  );
}
