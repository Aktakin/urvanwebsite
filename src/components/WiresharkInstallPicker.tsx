'use client';

import { useState } from 'react';
import { linkify } from '@/lib/linkify';

type PlatformKey = 'windows' | 'mac' | 'linux';

type PlatformContent = {
  title: string;
  content: string;
};

type Props = {
  intro: string;
  platforms: Record<PlatformKey, PlatformContent>;
  verify: string;
};

export function WiresharkInstallPicker({ intro, platforms, verify }: Props) {
  const [selected, setSelected] = useState<PlatformKey>('windows');

  const keys: PlatformKey[] = ['windows', 'mac', 'linux'];

  return (
    <div className="space-y-6">
      <div className="text-base leading-7 text-gray-900">
        {intro.split(/\n\n+/).map((para, i) => (
          <p key={i} className={i > 0 ? 'mt-4' : ''}>{linkify(para)}</p>
        ))}
      </div>

      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Choose your operating system:</p>
        <div className="flex flex-wrap gap-2">
          {keys.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                selected === key
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-800 border-gray-300 hover:border-gray-400 hover:bg-gray-50'
              }`}
            >
              {platforms[key].title}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-gray-50/80 p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{platforms[selected].title}</h3>
        <div className="text-base leading-7 text-gray-900">
          {platforms[selected].content.split(/\n\n+/).map((para, i) => (
            <p key={i} className={i > 0 ? 'mt-4' : ''}>{linkify(para)}</p>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Verify Installation</h3>
        <div className="text-base leading-7 text-gray-900">
          {verify.split(/\n\n+/).map((para, i) => (
            <p key={i} className={i > 0 ? 'mt-4' : ''}>{linkify(para)}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
